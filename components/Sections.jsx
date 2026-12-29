import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Star, Plus, Minus, Phone, Camera, BadgeCheck, Truck, ShieldCheck, Clock } from 'lucide-react'
import Reveal from './Reveal'
import { site } from '../data/site'
import { byId, srcSetOf } from '../data/work'
import { reviews, rating } from '../data/reviews'
import { track } from '../lib/analytics'

/* ---------- Text-a-photo: opens the visitor's text app with a starter line. Phones get this, desktops get the number ---------- */
export function TextPhoto({ location, className = 'btn btn-ghost', label = 'Text a photo' }) {
  return <a href={site.smsPhotoHref} onClick={() => track('sms_click', { location })} className={className}><Camera size={15} /> {label}</a>
}
export function HeroContact({ location }) {
  return (
    <>
      <TextPhoto location={location} className="btn btn-ghost lg:hidden" />
      <a href={site.phoneHref} onClick={() => track('call_click', { location })} className="btn btn-ghost hidden lg:inline-flex"><Phone size={15} /> {site.phone}</a>
    </>
  )
}

/* ---------- Trust strip: the four facts a commercial buyer checks first, directly under the hero ---------- */
const TRUST = [
  { icon: BadgeCheck, t: '3M Preferred Installer', b: 'Earned in person, on the film' },
  { icon: Truck, t: '3M Fleet Preferred Installer', b: 'The credential for fleet programs' },
  { icon: ShieldCheck, t: 'Insured $1M / $2M', b: 'COI with your company as holder' },
  { icon: Clock, t: 'Same-day quotes', b: 'Typical turnaround on a full scope' },
]
export function TrustStrip() {
  return (
    <div className="bg-carbon border-y border-white/10">
      <div className="shell grid grid-cols-2 lg:grid-cols-4">
        {TRUST.map((x, i) => (
          <div key={x.t} className={`flex items-start gap-3.5 py-5 md:py-6 pr-4 ${i % 2 ? 'pl-4 border-l border-white/10' : ''} ${i >= 2 ? 'border-t border-white/10 lg:border-t-0' : ''} ${i === 2 ? 'lg:pl-4 lg:border-l' : ''}`}>
            <x.icon size={22} className="text-signal shrink-0 mt-0.5" strokeWidth={2.2} />
            <div>
              <p className="font-display font-extrabold uppercase text-[0.8rem] md:text-[0.86rem] tracking-[0.04em] leading-tight text-white">{x.t}</p>
              <p className="text-[0.78rem] text-ivory/60 mt-1 leading-snug">{x.b}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Yellow ticker ---------- */
export function Ticker({ items }) {
  return (
    <div className="band-signal overflow-hidden py-3.5" aria-hidden="true">
      <div className="marquee">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="font-display font-extrabold uppercase text-[0.8rem] tracking-[0.12em] pl-7 whitespace-nowrap flex items-center gap-7 text-carbon">{t} <span className="inline-block w-6 h-[3px] bg-carbon -skew-x-[24deg]" /></span>
        ))}
      </div>
    </div>
  )
}

/* ---------- Inner-page hero: one full-bleed photo, headline over it ---------- */
export function PageHero({ eyebrow, title, lede, photo, cta, ctaHref = '/quote', secondary, align = 'left', short = false, wide = false }) {
  const p = byId(photo)
  return (
    <section className={`relative ${short ? 'min-h-[58vh]' : 'min-h-[74vh]'} flex items-end overflow-hidden`}>
      {p && (
        <div className="absolute inset-0 photo">
          <img src={p.src} srcSet={srcSetOf(p)} sizes="100vw" alt="" fetchPriority="high" className="!transition-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/65 to-carbon/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-carbon/90 via-carbon/45 to-transparent" />
        </div>
      )}
      <div className={`shell relative pt-36 pb-14 md:pb-20 w-full ${align === 'center' ? 'text-center' : ''}`}>
        <Reveal>
          {eyebrow && <p className={`eyebrow mb-6 ${align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</p>}
          <h1 className={`display h1 ${wide ? 'max-w-[17ch]' : 'max-w-[14ch]'}`} style={align === 'center' ? { marginInline: 'auto' } : {}} dangerouslySetInnerHTML={{ __html: title }} />
          {lede && <p className={`lede mt-7 ${align === 'center' ? 'mx-auto' : ''}`}>{lede}</p>}
          {(cta || secondary) && (
            <div className={`mt-9 flex flex-wrap gap-4 ${align === 'center' ? 'justify-center' : ''}`}>
              {cta && <Link href={ctaHref} className="btn btn-solid">{cta} <ArrowRight size={16} /></Link>}
              {secondary}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Section header ---------- */
export function SectionHead({ eyebrow, title, lede, right, className = '' }) {
  return (
    <Reveal className={`grid gap-8 lg:grid-cols-12 items-end ${className}`}>
      <div className="lg:col-span-8">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h2 className="display h2" dangerouslySetInnerHTML={{ __html: title }} />
        {lede && <p className="lede mt-6">{lede}</p>}
      </div>
      {right && <div className="lg:col-span-4 lg:text-right">{right}</div>}
    </Reveal>
  )
}

/* ---------- Horizontal reel of work ---------- */
export function WorkReel({ ids, caption = true }) {
  return (
    <div className="reel -mx-[clamp(20px,4vw,64px)] px-[clamp(20px,4vw,64px)]">
      {ids.map(id => byId(id)).filter(Boolean).map((w, i) => (
        <Link key={w.id} href={`/work?open=${w.id}`} className="group w-[78vw] sm:w-[52vw] lg:w-[36vw] max-w-[640px]">
          <div className="photo aspect-[4/3]">
            <img src={w.small} srcSet={srcSetOf(w)} sizes="(min-width:1024px) 36vw, 78vw" alt={w.caption} loading={i < 2 ? 'eager' : 'lazy'} />
          </div>
          {caption && (
            <div className="flex items-baseline justify-between gap-4 mt-4">
              <p className="text-sm font-medium text-ivory/90 group-hover:text-signal transition-colors">{w.caption}</p>
              <span className="eyebrow !text-ash !tracking-[0.14em] shrink-0">{w.tag}</span>
            </div>
          )}
        </Link>
      ))}
    </div>
  )
}

/* ---------- Photo + text split ---------- */
export function Split({ eyebrow, title, children, photo, flip = false, cta, ctaHref, aspect = 'aspect-[4/3]' }) {
  const p = byId(photo)
  return (
    <div className={`grid gap-10 lg:gap-16 lg:grid-cols-12 items-center`}>
      <Reveal className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
        {p && (
          <div className={`photo ${aspect}`}>
            <img src={p.small} srcSet={srcSetOf(p)} sizes="(min-width:1024px) 50vw, 100vw" alt={p.caption} loading="lazy" />
          </div>
        )}
      </Reveal>
      <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:order-1' : 'lg:col-start-8'}`}>
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h2 className="display h2" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="body mt-6 space-y-4">{children}</div>
        {cta && <Link href={ctaHref} className="btn btn-text mt-8">{cta} <ArrowRight size={16} /></Link>}
      </Reveal>
    </div>
  )
}

/* ---------- Stat strip ---------- */
export function Stats({ items }) {
  return (
    <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 hairline pt-10">
      {items.map(s => (
        <div key={s.label} className="pr-6">
          <p className={`stat whitespace-nowrap text-signal num ${String(s.value).length > 6 ? 'text-[clamp(2rem,3.9vw,3.5rem)] pt-[0.35em]' : 'text-[clamp(2.5rem,5vw,4.4rem)]'}`}>{s.value}</p>
          <p className="mt-3 font-display font-semibold text-[0.72rem] tracking-[0.14em] uppercase text-ivory/70">{s.label}</p>
        </div>
      ))}
    </Reveal>
  )
}

/* ---------- Standards list ---------- */
export function StandardsList({ items }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12">
      {items.map((s, i) => (
        <Reveal key={s.title} delay={(i % 3) * 0.08} className="hairline-soft py-8">
          <h3 className="display h3 text-white">{s.title}</h3>
          <p className="body mt-3">{s.body}</p>
        </Reveal>
      ))}
    </div>
  )
}

/* ---------- Numbered process on a light band: the one place the page turns white, so it gets read ---------- */
export function ProcessBand({ eyebrow, title, lede, steps, note, right }) {
  return (
    <section className="band-light">
      <div className="shell section">
        <SectionHead eyebrow={eyebrow} title={title} lede={lede} right={right} />
        <div className={`mt-12 grid gap-x-8 md:grid-cols-2 ${steps.length === 5 ? 'lg:grid-cols-5' : steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} hairline`}>
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05} className="pt-7 pb-6 md:pr-4">
              <span className="step-n"><span>{String(i + 1).padStart(2, '0')}</span></span>
              <h3 className="display h3 mt-5">{s.t}</h3>
              <p className="body mt-3 text-[0.95rem]">{s.b}</p>
            </Reveal>
          ))}
        </div>
        {note && <p className="text-sm mt-8 font-medium text-black/70">{note}</p>}
      </div>
    </section>
  )
}

/* ---------- Program snapshot: one real job told in numbers ---------- */
export function CaseStudy({ eyebrow = 'Program snapshot', title, body, facts, photo, credit }) {
  const p = byId(photo)
  return (
    <Reveal className="grid lg:grid-cols-12 border border-white/12 bg-graphite">
      <div className="lg:col-span-7 photo min-h-[240px] lg:min-h-[470px]">{p && <img src={p.src} srcSet={srcSetOf(p)} sizes="(min-width:1024px) 58vw, 100vw" alt={p.caption} loading="lazy" className="absolute inset-0" />}</div>
      <div className="lg:col-span-5 p-7 md:p-10 flex flex-col">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h3 className="display text-[clamp(1.7rem,2.7vw,2.5rem)]" dangerouslySetInnerHTML={{ __html: title }} />
        <p className="body mt-5">{body}</p>
        <div className="mt-8 grid grid-cols-3 gap-4 hairline pt-6">
          {facts.map(f => (
            <div key={f.l}>
              <p className="stat text-[clamp(2rem,3vw,2.7rem)] text-signal num">{f.v}</p>
              <p className="mt-2 font-display font-semibold text-[0.68rem] tracking-[0.12em] uppercase text-ivory/65">{f.l}</p>
            </div>
          ))}
        </div>
        {credit && <p className="mute text-xs mt-auto pt-8">{credit}</p>}
      </div>
    </Reveal>
  )
}

/* ---------- Service index ---------- */
export function ServiceIndex({ items, ctaHref = '/quote' }) {
  return (
    <div className="hairline">
      {items.map((s, i) => {
        const p = byId(s.photo)
        return (
          <Reveal key={s.slug} className="hairline-soft first:border-t-0">
            <Link href={s.href || `${ctaHref}?service=${s.slug}`} className="group grid gap-6 md:grid-cols-12 items-center py-8 md:py-6">
              <div className="md:col-span-2 photo aspect-[16/9] md:aspect-[5/4] md:max-w-[220px]">
                {p && <img src={p.small} alt={p.caption} loading="lazy" />}
              </div>
              <div className="md:col-span-4">
                <h3 className="display h3 group-hover:text-signal transition-colors">{s.name}</h3>
              </div>
              <p className="md:col-span-5 body">{s.short}</p>
              <div className="md:col-span-1 md:text-right"><ArrowUpRight className="inline text-signal transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={24} strokeWidth={2.4} /></div>
            </Link>
          </Reveal>
        )
      })}
    </div>
  )
}

/* ---------- Reviews ---------- */
export function Reviews({ compact = false }) {
  if (!reviews.length) return null
  return (
    <div className={`grid gap-10 lg:grid-cols-12 ${compact ? '' : 'items-start'}`}>
      <Reveal className="lg:col-span-4">
        <p className="eyebrow mb-5">Reviews</p>
        <div className="flex items-center gap-1 text-signal">
          {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" strokeWidth={0} />)}
          <span className="ml-3 text-sm font-semibold text-white num">{rating.value.toFixed(1)} on Google</span>
        </div>
        <h2 className="display h2 mt-6">In their words.</h2>
        <p className="body mt-5">Every review is a real customer on Google. Read them all, and if we have worked together, add yours.</p>
        <div className="mt-7 flex flex-wrap gap-4">
          <a href={site.reviewsUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">Read on Google <ArrowUpRight size={15} /></a>
          {site.writeReviewUrl && <a href={site.writeReviewUrl} target="_blank" rel="noreferrer" className="btn btn-text">Leave a review <ArrowUpRight size={15} /></a>}
        </div>
      </Reveal>
      <div className="lg:col-span-7 lg:col-start-6 grid gap-5 md:grid-cols-2">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.08} className="bg-graphite border border-white/10 p-7">
            <div className="flex items-center gap-1 text-signal">{[...Array(r.stars)].map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}</div>
            <p className="text-[1.12rem] leading-snug font-medium mt-5 text-white">“{r.excerpt}{r.full ? '' : '…'}”</p>
            <p className="mt-6 font-display font-semibold text-[0.7rem] tracking-[0.12em] uppercase text-ash">{r.name} · {r.source} · {r.date}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

/* ---------- Instagram ---------- */
export function InstagramStrip({ ids }) {
  const feedId = process.env.NEXT_PUBLIC_INSTAGRAM_FEED_ID
  return (
    <div>
      <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <div>
          <p className="eyebrow mb-4">On Instagram</p>
          <h2 className="display h2">Fresh off the squeegee.</h2>
        </div>
        <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost">Follow {site.instagramHandle} <ArrowUpRight size={15} /></a>
      </Reveal>
      {feedId ? (
        <div data-behold-id={feedId} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {ids.map(id => byId(id)).filter(Boolean).map(w => (
            <a key={w.id} href={site.instagram} target="_blank" rel="noreferrer" className="photo aspect-square">
              <img src={w.small} alt={w.caption} loading="lazy" />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------- FAQ ---------- */
export function FAQ({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="hairline">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className="hairline-soft first:border-t-0">
            <button className="w-full flex items-center justify-between gap-6 py-5 text-left group" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} id={`faq-${i}`}>
              <span className="display h3 group-hover:text-signal transition-colors">{f.q}</span>
              <span className="text-signal shrink-0">{isOpen ? <Minus size={20} strokeWidth={2.6} /> : <Plus size={20} strokeWidth={2.6} />}</span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-300 ease-lux ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden"><p className="body pb-7 max-w-[62ch]">{f.a}</p></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------- Closing ask: the only full-yellow block on a page, so it cannot be missed ---------- */
export function CTABand({ title = 'Send the job. <em>Get a number.</em>', lede = 'Vehicle or site, coverage and location. A firm quote comes back, usually the same day.', cta = 'Request a quote', href = '/quote' }) {
  return (
    <section className="band-signal">
      <div className="shell py-[clamp(60px,7.5vw,108px)]">
        <Reveal className="grid lg:grid-cols-12 gap-8 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="display h2 !text-[clamp(2.2rem,5vw,4.6rem)]" dangerouslySetInnerHTML={{ __html: title }} />
            <p className="lede mt-5 font-medium">{lede}</p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-4 lg:justify-end">
            <Link href={href} className="btn btn-dark">{cta} <ArrowRight size={16} /></Link>
            <a href={site.phoneHref} onClick={() => track('call_click', { location: 'cta_band' })} className="btn btn-ghost"><Phone size={15} /> {site.phone}</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
