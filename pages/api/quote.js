// Quote delivery: attachments go directly to the owner mailbox; no public storage.
// The free Formspree route remains available for text-only inquiries when Resend is absent.
import { createHash } from 'node:crypto'
import { site } from '../../data/site'

export const config = { api: { bodyParser: { sizeLimit: '4mb' } } }
const TYPE_LABEL = { business: 'FLEET / RETAIL', trade: 'TRADE', personal: 'PERSONAL' }
const MAX_FILES = 6
const MAX_BYTES = 2800000 // base64 ~3.74MB, safely below Vercel's 4.5MB ingress limit
const LENGTHS = { name: 120, company: 180, email: 254, phone: 60, service: 180, graphics: 80, subject: 240, units: 120, timeline: 120, details: 3000, referral: 180, zip: 20, source: 80, utm_source: 150, utm_medium: 150, utm_campaign: 150, utm_term: 150, utm_content: 150, gclid: 256, gbraid: 256, wbraid: 256, requestId: 100 }
const MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', heic: 'image/heic', heif: 'image/heif', pdf: 'application/pdf' }
const HEIC_BRANDS = new Set(['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'mif1', 'msf1'])
function esc(s = '') { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }
function safeHeader(s) { return s.replace(/[\r\n\x00-\x1f\x7f]/g, ' ').trim() }
function isImageOrPdf(ext, buf) {
  if (ext === 'jpg' || ext === 'jpeg') return buf.length >= 4 && buf[0] === 255 && buf[1] === 216 && buf[2] === 255 && buf[buf.length-2] === 255 && buf[buf.length-1] === 217
  if (ext === 'png') return buf.length >= 24 && buf.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) && buf.subarray(12,16).toString() === 'IHDR'
  if (ext === 'webp') return buf.length >= 16 && buf.subarray(0,4).toString() === 'RIFF' && buf.subarray(8,12).toString() === 'WEBP'
  if (ext === 'pdf') return buf.length >= 9 && buf.subarray(0,5).toString() === '%PDF-'
  if (ext === 'heic' || ext === 'heif') {
    if (buf.length < 16 || buf.subarray(4,8).toString() !== 'ftyp') return false
    const end = buf.readUInt32BE(0)
    if (end < 16 || end > Math.min(256,buf.length)) return false
    const brands = [buf.subarray(8,12).toString()]
    for (let i=16; i+4<=end; i+=4) brands.push(buf.subarray(i,i+4).toString())
    return brands.some(x=>HEIC_BRANDS.has(x)) && !brands.some(x=>['avif','avis'].includes(x))
  }
  return false
}
export function validateFiles(input) {
  if (input == null) return []
  if (!Array.isArray(input) || input.length > MAX_FILES) throw new Error('file_limit')
  let total = 0
  return input.map((file,index) => {
    if (!file || typeof file.name !== 'string' || typeof file.data !== 'string' || !file.data.length || file.name.length > 180) throw new Error('invalid_file')
    const ext = file.name.split('.').pop().toLowerCase()
    if (!MIME[ext] || (file.type && file.type !== MIME[ext] && !( ['heic','heif'].includes(ext) && ['image/heic','image/heif','application/octet-stream'].includes(file.type)))) throw new Error('invalid_file')
    // Strict canonical encoding, then validate the declared suffix against the bytes.
    if (file.data.length > Math.ceil(MAX_BYTES/3)*4 || (file.data.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(file.data))) throw new Error('invalid_file')
    const buf = Buffer.from(file.data,'base64')
    total += buf.length
    if (!buf.length || total > MAX_BYTES) throw new Error('file_limit')
    if (buf.toString('base64') !== file.data || !isImageOrPdf(ext,buf)) throw new Error('invalid_file')
    const stem = file.name.split(/[\\/]/).pop().replace(/\.[^.]+$/,'').replace(/[^A-Za-z0-9_-]+/g,'_').replace(/^_+|_+$/g,'').slice(0,80) || 'attachment'
    return {filename: `${index+1}-${stem}.${ext}`, content: file.data, content_type: MIME[ext]}
  })
}
export function createHandler({ fetcher = (...a) => fetch(...a), env = process.env, configSite = site } = {}) {
  return async function handler(req,res) {
    res.setHeader('Cache-Control','no-store')
    if (req.method !== 'POST') {res.setHeader('Allow','POST');return res.status(405).json({ok:false,error:'method_not_allowed'})}
    if (!(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) return res.status(415).json({ok:false,error:'invalid_request'})
    // Blocks simple cross-site browser requests. Add distributed rate limiting at the Vercel firewall.
    if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).json({ok:false,error:'invalid_request'})
    const raw = req.body
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return res.status(400).json({ok:false,error:'invalid_request'})
    if (raw.website) return res.status(200).json({ok:true,filesSent:0,via:'filtered'}) // honeypot: no actual send
    const b = {}
    for (const [k,max] of Object.entries(LENGTHS)) {
      if (raw[k] == null) continue
      if (typeof raw[k] !== 'string' || raw[k].length > max) return res.status(400).json({ok:false,error:'invalid_fields'})
      b[k] = raw[k].trim()
    }
    if (!Object.hasOwn(TYPE_LABEL,raw.type) || !b.name || !b.details || !b.email || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(b.email) || /[\r\n]/.test(b.email)) return res.status(400).json({ok:false,error:'invalid_fields'})
    // Campaign values are untrusted; preserve only known bounded plain-text parameters.
    for (const k of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid']) if (b[k] && /[\u0000-\u001f\u007f<>]/.test(b[k])) delete b[k]
    const timeline = b.timeline || 'Not specified'
    let attachments
    try { attachments = validateFiles(raw.files) } catch (e) {return res.status(e.message === 'file_limit' ? 413 : 400).json({ok:false,error:e.message})}
    if (attachments.length && !env.RESEND_API_KEY) return res.status(503).json({ok:false,error:'attachments_unavailable'})
    const typeLabel = TYPE_LABEL[raw.type]
    const subject = safeHeader(`[${typeLabel}] ${b.service || 'Quote request'} - ${b.name}${b.company ? ' (' + b.company + ')' : ''}`).slice(0,250)
    const rows = [
      ['Type',typeLabel],['Service',b.service],['Printed graphics',b.graphics],['Name',b.name],['Company',b.company],['Email',b.email],['Phone',b.phone],
      ['Vehicle / location',b.subject],['Installation ZIP / city',b.zip],['Units / quantity',b.units],['Timeline',timeline],['Referred by',b.referral],['Sent from',b.source],
      ['utm_source',b.utm_source],['utm_medium',b.utm_medium],['utm_campaign',b.utm_campaign],['utm_term',b.utm_term],['utm_content',b.utm_content],['gclid',b.gclid],['gbraid',b.gbraid],['wbraid',b.wbraid],
      ['Attachments',attachments.length ? `${attachments.length}: ${attachments.map(x=>x.filename).join(', ')}` : 'None'],
    ].filter(([,v])=>v)
    const text = rows.map(([k,v])=>`${k}: ${v}`).join('\n')+`\n\nDetails:\n${b.details}`
    if (env.RESEND_API_KEY) {
      const html = `<div style="font-family:Arial,sans-serif;color:#111;max-width:640px"><h2>301graphics.com quote request</h2><table style="width:100%;font-size:14px;border-collapse:collapse">${rows.map(([k,v])=>`<tr><td style="border-top:1px solid #eee;padding:7px;vertical-align:top;color:#777">${esc(k)}</td><td style="border-top:1px solid #eee;padding:7px">${esc(v)}</td></tr>`).join('')}</table><h3>Details</h3><p style="white-space:pre-wrap">${esc(b.details)}</p><p>Reply to answer ${esc(b.name)} directly.</p></div>`
      const mail = { from:env.QUOTE_FROM_EMAIL || '301 Graphics Website <onboarding@resend.dev>',to:[env.QUOTE_TO_EMAIL || configSite.email],reply_to:b.email,subject,html,text,attachments }
      const key = 'quote/'+createHash('sha256').update(JSON.stringify([b.requestId || '',mail])).digest('hex')
      try {
        const response = await fetcher('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify(mail)})
        const result = await response.json().catch(()=>({}))
        // A provider-accepted ID is necessary; actual inbox receipt is verified separately.
        if (!response.ok || typeof result.id !== 'string' || !result.id) return res.status(502).json({ok:false,error:'send_failed'})
        return res.status(200).json({ok:true,via:'resend',filesSent:attachments.length})
      } catch (_) {return res.status(502).json({ok:false,error:'send_failed'})}
    }
    // Legacy text route is allowed only when there are zero attachments; never drop files or upload public links.
    if (configSite.formspreeId) {
      try {
        const payload = {_subject:subject,email:b.email,name:b.name,type:typeLabel,service:b.service||'',printed_graphics:b.graphics||'',company:b.company||'',phone:b.phone||'',vehicle_or_location:b.subject||'',installation_zip:b.zip||'',units:b.units||'',timeline,details:b.details,referred_by:b.referral||'',photos:'none',sent_from:b.source||''}
        for (const k of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid']) if (b[k]) payload[k]=b[k]
        const response = await fetcher('https://formspree.io/f/'+configSite.formspreeId,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)})
        const result = await response.json().catch(()=>({}))
        if (!response.ok || result.ok !== true || result.errors?.length) return res.status(502).json({ok:false,error:'send_failed'})
        return res.status(200).json({ok:true,via:'formspree',filesSent:0})
      } catch (_) {return res.status(502).json({ok:false,error:'send_failed'})}
    }
    return res.status(503).json({ok:false,error:'not_configured'})
  }
}
export default createHandler()
