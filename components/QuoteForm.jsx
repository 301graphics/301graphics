import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { Upload, X, ArrowRight, Check, Phone, Mail, Camera } from 'lucide-react'
import { site } from '../data/site'
import { services } from '../data/services'
import { track } from '../lib/analytics'
import { readQuoteAttribution, isQuoteInternalTest } from '../lib/quote-attribution'

const TYPES = [
  { key: 'business', label: 'My business' },
  { key: 'trade', label: 'Print shop / coordinator' },
  { key: 'personal', label: 'My own vehicle' },
]
// Asked of businesses only: tells us in the first message whether this is an install or the whole job.
const GRAPHICS = [
  { key: 'have', label: 'Yes, I have them' },
  { key: 'need', label: 'No, I need design and print' },
  { key: 'unsure', label: 'Not sure yet' },
]
const TIMELINES = ['As soon as possible', 'Within 2 weeks', 'Within a month', 'Flexible / planning ahead']
const MAX_FILES = 6
const MAX_TOTAL = 2800000 // conservative binary budget for Vercel's 4.5MB request limit
const FILE_TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', heic: 'image/heic', heif: 'image/heif', pdf: 'application/pdf' }
const ACCEPT = 'image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif,.pdf,application/pdf'
const ext = file => file.name.split('.').pop().toLowerCase()
const asMB = bytes => (bytes / 1000000).toFixed(2) + ' MB'

const serviceOptions = type => {
  const base = services.filter(s => s.audience.includes(type === 'business' ? 'commercial' : type === 'trade' ? 'trade' : 'personal')).map(s => ({ value: s.slug, label: s.name }))
  if (type === 'trade') base.push({ value: 'trade-guide', label: 'Trade pricing guide request' })
  base.push({ value: 'other', label: 'Something else' })
  return base
}

// Decode on capable devices; iPhones may return JPEG or original HEIC. Preserve
// small transparent logos and PDFs, resize large photos, and keep small HEIC
// files if the browser cannot decode them. Never silently omit a chosen photo.
async function prepareFile(file, remaining) {
  const kind = FILE_TYPES[ext(file)]
  if (!kind) throw new Error('Choose a JPG, PNG, WebP, HEIC/HEIF photo or PDF. Email original artwork separately.')
  if (!file.size) throw new Error('This file is empty. Choose another copy.')
  if (file.size > 25000000) throw new Error('This file is over 25 MB. Choose a smaller image or email it.')
  if (kind === 'application/pdf' || (kind === 'image/png' && file.size <= Math.min(450000, remaining))) {
    if (file.size > remaining) throw new Error('Not enough upload space for this file. Remove a file or email it separately.')
    return new File([file], file.name, { type: kind })
  }
  let bitmap, objectUrl
  try {
    if (typeof createImageBitmap === 'function') bitmap = await createImageBitmap(file).catch(() => null)
    if (!bitmap) {
      objectUrl = URL.createObjectURL(file)
      const img = new Image()
      img.src = objectUrl
      await img.decode()
      bitmap = img
    }
    const w = bitmap.width, h = bitmap.height
    if (!w || !h || w * h > 80000000) throw new Error('Image too large to resize')
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Image resize unavailable')
    const max = Math.min(470000, remaining)
    for (const [dim, quality] of [[1600,.84],[1400,.76],[1200,.68],[1000,.62],[800,.54]]) {
      const scale = Math.min(1, dim / Math.max(w,h))
      canvas.width = Math.max(1,Math.round(w*scale)); canvas.height = Math.max(1,Math.round(h*scale))
      ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height)
      ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
      const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/jpeg',quality))
      if (blob && blob.size <= max) return new File([blob],file.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg'})
    }
  } catch (_) {
    // Small originals remain attachable even if a browser cannot decode HEIC.
  } finally {
    bitmap?.close?.()
    if (objectUrl) URL.revokeObjectURL(objectUrl)
  }
  if (file.size <= remaining && file.size <= 600000) return new File([file],file.name,{type:kind})
  throw new Error(kind === 'image/heic' || kind === 'image/heif'
    ? 'This HEIC photo could not be resized. Choose a smaller photo, a screenshot/JPG, or email the original separately.'
    : 'That photo could not fit. Remove a file, pick a smaller image, or email it separately.')
}

const toBase64 = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(',')[1]); r.onerror = rej; r.readAsDataURL(file) })

// `compact` is the short version used on the fleet page: business only, six fields and photos.
// The wording props let another page (truck lettering) reuse it for a free mock-up request.
export default function QuoteForm({ compact = false, source = 'quote_page', fallbackService = 'Fleet / commercial quote', presetGraphics = '', submitLabel, unitsLabel, unitsPlaceholder, detailsLabel, detailsPlaceholder, filesLabel, sentLede, sentNoFilesLede }) {
  const router = useRouter()
  const [type, setType] = useState('business')
  const [form, setForm] = useState({ service: '', graphics: presetGraphics, name: '', company: '', email: '', phone: '', subject: '', units: '', timeline: '', zip: '', details: '', referral: '', website: '' })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | fallback
  const [sentCount, setSentCount] = useState(0)
  const [preparing, setPreparing] = useState(false)
  const [fileMessages, setFileMessages] = useState([])
  const [fieldError, setFieldError] = useState('')
  const prepLock = useRef(false)
  const submitLock = useRef(false)
  const requestId = useRef(null)
  const attribution = useRef({})

  const [msg, setMsg] = useState('')
  const [drag, setDrag] = useState(false)
  const fileRef = useRef(null)

  useEffect(() => {
    if (!router.isReady) return
    const q = router.query
    attribution.current = readQuoteAttribution()
    if (q.type && TYPES.some(t => t.key === q.type)) setType(q.type)
    else if (q.service && services.find(s => s.slug === q.service)?.audience.includes('personal') && !services.find(s => s.slug === q.service)?.audience.includes('commercial')) setType('personal')
    if (q.service) setForm(f => ({ ...f, service: q.service }))
    if (q.graphics && GRAPHICS.some(g => g.key === q.graphics)) setForm(f => ({ ...f, graphics: q.graphics }))
  }, [router.isReady, router.query])

  const set = e => { const {name,value} = e.target; setForm(old => ({...old,[name]:value})); setFieldError('') }
  const options = serviceOptions(type)
  const serviceValid = options.some(o => o.value === form.service)
  const graphicsLabel = type === 'business' ? (GRAPHICS.find(g => g.key === form.graphics)?.label || '') : ''

  const addFiles = async incoming => {
    if (prepLock.current || submitLock.current) return
    prepLock.current = true; setPreparing(true); setFileMessages([])
    const next = [...files]
    const problems = []
    try {
      for (const raw of incoming) {
        if (next.length >= MAX_FILES) { problems.push('Limit: six files. Email any remaining originals separately.'); break }
        const remaining = MAX_TOTAL - next.reduce((sum,x)=>sum+x.size,0)
        try {
          const f = await prepareFile(raw,remaining)
          if (!next.some(x=>x.name===f.name && x.size===f.size)) next.push(f)
        } catch (error) { problems.push(raw.name + ': ' + error.message) }
      }
      setFiles(next)
    } finally {
      setFileMessages(problems); setPreparing(false); prepLock.current = false
    }
  }

  const submit = async e => {
    e.preventDefault()
    if (submitLock.current || prepLock.current) return
    if (!form.name.trim() || !form.details.trim() || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(form.email.trim()) || (!compact && !serviceValid)) {
      setFieldError('Please enter your name, a valid email, project details and the requested service.')
      return
    }
    submitLock.current = true
    if (!requestId.current) requestId.current = crypto.randomUUID()
    setStatus('sending'); setMsg('')
    try {
      const payload = { ...form, type, graphics: graphicsLabel, service: serviceValid ? options.find(o => o.value === form.service).label : (form.service || (compact ? fallbackService : '')), source, ...attribution.current, requestId: requestId.current,
        files: await Promise.all(files.map(async f => ({ name: f.name, type: f.type, data: await toBase64(f) }))) }
      const body = JSON.stringify(payload)
      if (new TextEncoder().encode(body).length > 4000000) throw new Error('file_limit')
      const res = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok && ['resend','formspree'].includes(data.via) && data.filesSent === files.length) {
        setSentCount(data.filesSent); setStatus('sent');
        if (!isQuoteInternalTest(attribution.current,form.details)) track('quote_submit', { type, service: payload.service, files: data.filesSent, via: data.via, source });
        return
      }
      if (res.status === 503 && data.error === 'not_configured' && !files.length) { setStatus('fallback'); return }
      throw new Error(data.error || (res.status === 413 ? 'file_limit' : 'send_failed'))
    } catch (err) {
      setStatus('error')
      const messages = { attachments_unavailable: 'Photo email delivery is temporarily unavailable. Your request and selected files are still here. Retry later, or email the request and attach your photos manually.', file_limit: 'The files are too large to send together. Remove one and retry, or email the originals.', invalid_file: 'One of the files is not a valid supported photo/PDF. Try removing it and selecting a JPG or PNG.', invalid_fields: 'Some information is invalid or too long. Check the highlighted required fields and try again.' }
      setMsg(messages[err.message] || 'Your request could not be sent. Your details and files are still here. Please retry or email your request and photos manually.')
    } finally { submitLock.current = false }
  }

  const mailtoBody = encodeURIComponent(`Type: ${TYPES.find(t => t.key === type)?.label}\nService: ${form.service}${graphicsLabel ? `\nPrinted graphics: ${graphicsLabel}` : ''}\nName: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nVehicle / location: ${form.subject}\nUnits: ${form.units}\nInstallation ZIP / city: ${form.zip}\nTimeline: ${form.timeline || 'Not specified'}\n\n${form.details}`)

  if (status === 'sent') {
    const firstName = form.name.trim().split(/\s+/)[0]
    const waitingForPhoto = Boolean(sentNoFilesLede && sentCount === 0)
    const nextSteps = [
      [waitingForPhoto ? 'Send a clear side photo of your vehicle' : 'We go through your photos and scope', waitingForPhoto ? 'Please include your name so we can match it to this request.' : 'If something is missing, we will ask.'],
      ['You get one flat number', 'Travel and everything included, spelled out. No hourly surprises.'],
      ['You pick the date', type === 'personal' ? 'At your driveway or office, on a date that works for you.' : 'Around your downtime or store hours. It holds.'],
    ]
    return (
      <div className="border border-signal/30 p-8 md:p-12">
        <Check className="text-signal" size={28} />
        <h2 className="display h2 mt-6">Got it{firstName ? `, ${firstName}` : ''}.</h2>
        <p className="lede mt-5">{(waitingForPhoto ? sentNoFilesLede : sentLede) || 'Your request is in. You will hear back with a number, usually today.'}</p>
        {sentCount > 0 && <p className="mt-5 text-sm text-signal-light" role="status">{sentCount} {sentCount===1 ? 'file was' : 'files were'} accepted with your request.</p>}
        <p className="eyebrow mt-10 mb-4">What happens next</p>
        <ol className="hairline">
          {nextSteps.map(([t, b], i) => (
            <li key={t} className="hairline-soft first:border-t-0 py-4 flex gap-5">
              <span className="display text-2xl text-signal num leading-none pt-0.5">{i + 1}</span>
              <div><p className="text-ivory">{t}</p><p className="body text-sm mt-1">{b}</p></div>
            </li>
          ))}
        </ol>
        {(
          <div className="mt-8 border border-white/10 p-5">
            <p className="text-ivory">{waitingForPhoto ? 'Send your vehicle photo' : 'Want a faster, firmer number?'}</p>
            <p className="body text-sm mt-1">{waitingForPhoto ? 'Text a clear photo of the side of the vehicle and include your name. You can also send your logo if you have it.' : type === 'personal' ? 'Text a photo of each side of the vehicle.' : 'Text a photo of each side of the vehicle, or the whole wall or window with something in the frame for scale.'}</p>
            <a href={`${site.smsHref}?&body=${encodeURIComponent(`${waitingForPhoto ? 'Photo for my truck mock-up request' : 'More photos for my quote request'} - ${form.name}`)}`} onClick={() => track('sms_click', { location: 'quote_success_more' })} className="btn btn-ghost !py-3 !px-5 mt-4"><Camera size={15} /> {waitingForPhoto ? 'Text vehicle photo' : 'Text more photos'}</a>
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={site.phoneHref} onClick={() => track('call_click', { location: 'quote_success' })} className="btn btn-solid"><Phone size={15} /> {site.phone}</a>
          {site.calendlyUrl && <a href={site.calendlyUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">Book a call</a>}
        </div>
      </div>
    )
  }

  if (status === 'fallback') {
    return (
      <div className="border border-signal/30 p-8 md:p-12">
        <h2 className="display h2">One more step.</h2>
        <p className="lede mt-5">Our form delivery is being set up. Tap below and your request opens in your email app, ready to send.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={`mailto:${site.email}?subject=${encodeURIComponent('Quote request — ' + form.name)}&body=${mailtoBody}`} className="btn btn-solid"><Mail size={15} /> Send by email</a>
          <a href={site.phoneHref} className="btn btn-ghost"><Phone size={15} /> {site.phone}</a>
        </div>
        {files.length > 0 && <p className="mute text-sm mt-6">Attach your {files.length} photo{files.length > 1 ? 's' : ''} to that email and you are set.</p>}
      </div>
    )
  }

  const personal = type === 'personal'

  return (
    <form onSubmit={submit} className={`grid ${compact ? 'gap-6' : 'gap-8'}`}>
      <fieldset disabled={status === 'sending'} className={`grid ${compact ? 'gap-6' : 'gap-8'} min-w-0`}>
      {!compact && (<>
      <div className="field">
        <label>This is for</label>
        <div className="segmented" role="group" aria-label="Request type">
          {TYPES.map(t => <button type="button" key={t.key} id={`type-${t.key}`} aria-pressed={type === t.key} onClick={() => { setType(t.key); setForm(f => ({ ...f, service: '' })) }}>{t.label}</button>)}
        </div>
      </div>

      <div className="field">
        <label htmlFor="q-service">What do you need</label>
        <select id="q-service" name="service" value={serviceValid ? form.service : ''} onChange={set} required>
          <option value="">Choose one</option>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      </>)}

      {type === 'business' && (
        <div className="field">
          <label>Do you already have the printed graphics?</label>
          <div className="segmented" role="group" aria-label="Printed graphics">
            {GRAPHICS.map(g => <button type="button" key={g.key} id={`graphics-${g.key}`} aria-pressed={form.graphics === g.key} onClick={() => setForm(f => ({ ...f, graphics: f.graphics === g.key ? '' : g.key }))}>{g.label}</button>)}
          </div>
          {form.graphics === 'need' && <p className="mute text-xs mt-1">No problem. We run design, proof, print and install as one project. A logo file helps if you have one.</p>}
        </div>
      )}

      <div className={`grid sm:grid-cols-2 gap-x-6 ${compact ? 'gap-y-6' : 'gap-y-8'}`}>
        <div className="field"><label htmlFor="q-name">Your name</label><input id="q-name" name="name" maxLength={120} value={form.name} onChange={set} required autoComplete="name" /></div>
        {!personal && <div className="field"><label htmlFor="q-company">Company</label><input id="q-company" name="company" maxLength={180} value={form.company} onChange={set} autoComplete="organization" /></div>}
        <div className="field"><label htmlFor="q-email">Email</label><input id="q-email" type="email" name="email" maxLength={254} value={form.email} onChange={set} required autoComplete="email" /></div>
        <div className="field"><label htmlFor="q-phone">Phone</label><input id="q-phone" type="tel" name="phone" maxLength={60} value={form.phone} onChange={set} autoComplete="tel" /></div>
        {!compact && <div className="field"><label htmlFor="q-subject">{personal ? 'Year, make & model' : 'Location (city or address)'}</label><input id="q-subject" name="subject" maxLength={240} value={form.subject} onChange={set} placeholder={personal ? '2024 Ford Bronco' : 'Marietta, GA'} /></div>}
        <div className="field">
          {personal ? (
            <><label htmlFor="q-timeline">When</label><select id="q-timeline" name="timeline" value={form.timeline} onChange={set}><option value="">Not specified</option>{TIMELINES.map(t => <option key={t}>{t}</option>)}</select></>
          ) : (
            <><label htmlFor="q-units">{unitsLabel || 'How many vehicles or locations'}</label><input id="q-units" name="units" maxLength={120} value={form.units} onChange={set} placeholder={unitsPlaceholder || '12 vans, 1 storefront…'} /></>
          )}
        </div>
        {!personal && <div className="field"><label htmlFor="q-timeline2">When do you need it? (optional)</label><select id="q-timeline2" name="timeline" value={form.timeline} onChange={set}><option value="">Not specified</option>{TIMELINES.map(t => <option key={t}>{t}</option>)}</select></div>}
        <div className="field"><label htmlFor="q-zip">Installation ZIP or city <span className="normal-case">(optional)</span></label><input id="q-zip" name="zip" value={form.zip} onChange={set} maxLength={20} autoComplete="postal-code" placeholder="30152 or Kennesaw" /></div>
      </div>

      <div className="field">
        <label htmlFor="q-details">{personal ? 'What are you going for' : (detailsLabel || 'Scope')}</label>
        <textarea id="q-details" name="details" maxLength={3000} value={form.details} onChange={set} required placeholder={personal ? 'Hood stripes and tailgate lettering, matte black, chrome delete on the trim…' : (detailsPlaceholder || 'Partial wraps on 12 Transit vans, artwork ready, install at our yard in Marietta, need it done before Oct 15…')} />
      </div>

      {/* Files */}
      <div className="field">
        <label htmlFor="q-files">{personal ? 'Photos of the vehicle' : (filesLabel || 'Photos, artwork or a PDF')} <span className="normal-case tracking-normal">(optional)</span></label>
        <p className="body text-sm">Good light and clear views of both sides, the front and rear of the vehicle help us give a better quote. For a wall or window, show the whole area.</p>
        <div
          onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); addFiles(Array.from(e.dataTransfer.files)) }}
          className={`border border-dashed p-5 text-center transition-colors ${drag ? 'border-signal bg-signal/5' : 'border-white/20'}`}
        >
          <button type="button" disabled={preparing || files.length>=MAX_FILES} onClick={() => fileRef.current?.click()} className="btn btn-solid mx-auto !py-3 !px-5"><Camera size={18} /> Choose photos / files</button>
          <p className="mt-3 text-sm font-medium text-white">Use your camera or photo library, or drop files here</p>
          <p className="mute text-xs mt-1">Up to 6 files. JPG, PNG, WebP, HEIC/HEIF or PDF. Photos may be resized. Originals can be emailed separately. Upload only photos or artwork you are authorized to share.</p>
          <input ref={fileRef} id="q-files" type="file" multiple accept={ACCEPT} className="sr-only" tabIndex={-1} onChange={e => { addFiles(Array.from(e.target.files)); e.target.value = '' }} />
        </div>
        {preparing && <p className="text-sm text-signal-light" role="status">Preparing your photos…</p>}
        {fileMessages.length > 0 && <div role="alert" className="text-sm text-signal-light">{fileMessages.map((message,i)=><p key={i}>{message}</p>)}<button className="underline mt-2" type="button" onClick={()=>setFileMessages([])}>Continue with selected files only</button></div>}
        <p className="mute text-xs mt-2">{files.length} / {MAX_FILES} files · {asMB(files.reduce((n,f)=>n+f.size,0))} / {asMB(MAX_TOTAL)} total after resizing</p>

        {files.length > 0 && (
          <ul className="mt-3 grid sm:grid-cols-2 gap-2">
            {files.map((f, i) => (
              <li key={f.name + i} className="flex items-center justify-between gap-3 border border-white/10 px-3 py-2 text-sm">
                <span className="truncate text-ivory/85">{f.name} <span className="mute">· {(f.size / 1024).toFixed(0)}KB</span></span>
                <button type="button" disabled={preparing} onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`} className="text-ash hover:text-signal"><X size={15} /></button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {!compact && <div className="field"><label htmlFor="q-referral">How did you hear about us <span className="normal-case tracking-normal text-ash/70">(optional)</span></label><input id="q-referral" name="referral" maxLength={180} value={form.referral} onChange={set} placeholder="Google, 3M installer locator, a print shop, Instagram…" /></div>}
      <input type="text" name="website" value={form.website} onChange={set} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {fieldError && <p className="text-sm text-signal-light" role="alert">{fieldError}</p>}
      {msg && <div className="text-sm text-signal-light" role="alert"><p>{msg}</p><p className="mt-3"><a className="underline" href={`mailto:${site.email}?subject=${encodeURIComponent('Quote request - '+form.name)}&body=${mailtoBody}`}>Open email with my request</a> (attach your photos manually), or <a className="underline" href={site.phoneHref}>call ${site.phone}</a>.</p></div>}

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn-solid" disabled={status === 'sending' || preparing || fileMessages.length>0}>{status === 'sending' ? 'Sending…' : (submitLabel || (compact ? 'Get my quote' : 'Send request'))} <ArrowRight size={16} /></button>
        <p className="mute text-xs max-w-[28em]">Your request goes straight to our install team. <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-signal-light">Privacy notice<span className="sr-only"> (opens in a new tab)</span></a>.</p>
      </div>
      </fieldset>
    </form>
  )
}
