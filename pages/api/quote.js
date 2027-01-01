// Quote request handler.
// Delivery order: Resend (with photo attachments) when RESEND_API_KEY is set, otherwise Formspree (text, with photo links when a Blob store is connected).
// Env: RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL, and BLOB_READ_WRITE_TOKEN or BLOB_STORE_ID (added by Vercel when a Blob store is connected). Formspree ID lives in data/site.js.
import { site } from '../../data/site'

export const config = { api: { bodyParser: { sizeLimit: '4.5mb' } } }

const TYPE_LABEL = { business: 'FLEET / RETAIL', trade: 'TRADE', personal: 'PERSONAL' }
// File types stored as links. Anything else is left for the customer to email.
const UPLOAD_TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', heic: 'image/heic', pdf: 'application/pdf' }

function esc(s = '') { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' })
  const b = req.body || {}
  if (b.website) return res.status(200).json({ ok: true }) // honeypot
  if (!b.name || !b.email || !b.details) return res.status(400).json({ ok: false, error: 'Name, email and details are required.' })

  // Keep the page label separate from the five optional, untrusted campaign fields.
  const campaign = {}
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = b[key]
    if (typeof value !== 'string' || value.length > 200 || /[\u0000-\u001f\u007f<>]/.test(value)) continue
    if (value.trim()) campaign[key] = value.trim()
  }
  const timeline = typeof b.timeline === 'string' && b.timeline.trim() ? b.timeline.trim() : 'Not specified'

  const files = Array.isArray(b.files) ? b.files.slice(0, 6).filter(f => f && f.name && f.data) : []
  // Photos: when a Vercel Blob store is connected to the project, each file is stored and its link rides along with the request.
  // That is what lets photos arrive on the Formspree path, which carries text only.
  const links = []
  if (files.length && (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)) {
    try {
      const { put } = await import('@vercel/blob')
      const day = new Date().toISOString().slice(0, 10)
      const who = String(b.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'request'
      for (const f of files) {
        const ext = (String(f.name).split('.').pop() || '').toLowerCase()
        if (!UPLOAD_TYPES[ext]) continue
        const safe = String(f.name).replace(/[^\w.\-]+/g, '_').slice(-80)
        const blob = await put(`quotes/${day}/${who}/${safe}`, Buffer.from(f.data, 'base64'), { access: 'public', addRandomSuffix: true, contentType: UPLOAD_TYPES[ext] })
        links.push(blob.url)
      }
    } catch (e) {
      console.error('blob upload failed', e)
    }
  }

  const typeLabel = TYPE_LABEL[b.type] || 'QUOTE'
  const subject = `[${typeLabel}] ${b.service || 'Quote request'} — ${b.name}${b.company ? ` (${b.company})` : ''}`
  const rows = [
    ['Type', typeLabel], ['Service', b.service], ['Printed graphics', b.graphics], ['Name', b.name], ['Company', b.company], ['Email', b.email], ['Phone', b.phone],
    ['Vehicle / location', b.subject], ['Units / quantity', b.units], ['Timeline', timeline], ['Referred by', b.referral], ['Sent from', b.source],
    ...Object.entries(campaign),
  ].filter(([, v]) => v)

  // ---- Path 1: Resend with attachments ----
  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import('resend')
      const resend = new Resend(process.env.RESEND_API_KEY)
      const to = process.env.QUOTE_TO_EMAIL || site.email
      const from = process.env.QUOTE_FROM_EMAIL || '301 Graphics Website <onboarding@resend.dev>'
      const attachments = files.map(f => ({ filename: f.name.replace(/[^\w.\-]+/g, '_'), content: Buffer.from(f.data, 'base64') }))
      const html = `
        <div style="font-family:Helvetica,Arial,sans-serif;color:#111;max-width:640px">
          <p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#888;margin:0 0 6px">301graphics.com quote request</p>
          <h2 style="margin:0 0 18px;font-weight:600">${esc(typeLabel)} · ${esc(b.service || 'General')}</h2>
          <table style="border-collapse:collapse;width:100%;font-size:14px">
            ${rows.map(([k, v]) => `<tr><td style="padding:7px 10px 7px 0;color:#777;white-space:nowrap;vertical-align:top;border-top:1px solid #eee">${esc(k)}</td><td style="padding:7px 0;border-top:1px solid #eee">${esc(v)}</td></tr>`).join('')}
          </table>
          <p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#888;margin:22px 0 6px">Details</p>
          <p style="white-space:pre-wrap;font-size:15px;line-height:1.5;margin:0">${esc(b.details)}</p>
          ${attachments.length ? `<p style="margin-top:22px;color:#777;font-size:13px">${attachments.length} file(s) attached.</p>` : ''}
          ${links.length ? `<p style="margin-top:10px;font-size:13px">${links.map(u => `<a href="${esc(u)}">${esc(u)}</a>`).join('<br>')}</p>` : ''}
          <p style="margin-top:26px;color:#999;font-size:12px">Reply to this email to answer ${esc(b.name)} directly.</p>
        </div>`
      const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nDetails:\n${b.details}`
      const { error } = await resend.emails.send({ from, to: [to], reply_to: b.email, subject, html, text, attachments })
      if (error) throw new Error(error.message || 'send_failed')
      return res.status(200).json({ ok: true, via: 'resend', filesSent: attachments.length })
    } catch (e) {
      console.error('resend failed', e)
      return res.status(500).json({ ok: false, error: 'send_failed' })
    }
  }

  // ---- Path 2: Formspree (text fields only; free plan does not accept files) ----
  if (site.formspreeId) {
    try {
      const payload = {
        _subject: subject,
        email: b.email, // Formspree uses this as reply-to
        name: b.name,
        type: typeLabel,
        service: b.service || '',
        printed_graphics: b.graphics || '',
        company: b.company || '',
        phone: b.phone || '',
        vehicle_or_location: b.subject || '',
        units: b.units || '',
        timeline,
        details: b.details,
        referred_by: b.referral || '',
        photos: links.length ? links.join('\n') : (files.length ? `${files.length} photo(s) were attached on the site but could not be delivered; customer was asked to text them to ${site.phone}.` : 'none'),
        sent_from: b.source || '',
        ...campaign,
      }
      const r = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await r.json().catch(() => ({}))
      if (!r.ok || data.ok === false || (data.errors && data.errors.length)) throw new Error(JSON.stringify(data))
      return res.status(200).json({ ok: true, via: 'formspree', filesSent: links.length, filesDropped: Math.max(0, files.length - links.length) })
    } catch (e) {
      console.error('formspree failed', e)
      return res.status(500).json({ ok: false, error: 'send_failed' })
    }
  }

  return res.status(503).json({ ok: false, error: 'not_configured' })
}
