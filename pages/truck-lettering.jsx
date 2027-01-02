import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Megaphone, Handshake, PhoneCall, Copy } from 'lucide-react'
import Layout from '../components/Layout'
import Reveal from '../components/Reveal'
import QuoteForm from '../components/QuoteForm'
import { SectionHead, Split, WorkReel, TrustStrip, ProcessBand, FAQ, CTABand, HeroContact } from '../components/Sections'
import { byId, srcSetOf } from '../data/work'
import { serviceSchema, faqSchema } from '../lib/schema'
import { track } from '../lib/analytics'

// The page a local owner lands on from an email or an ad. One promise: see it on your own truck first, free.
// What the truck does for the business, answered before price comes up.
const reasons = [
  { icon: Megaphone, t: 'Paid for once', b: 'A yard sign comes down when the job ends. An ad stops when the budget does. Lettering keeps working every day the truck is on the road, for years.' },
  { icon: Handshake, t: 'Trust at the curb', b: 'People like knowing who is pulling up to their house. A clean name and number says established company before you knock.' },
  { icon: PhoneCall, t: 'Easy to call', b: 'Your name, what you do and how to reach you, sized to be read from the street. The neighbor who needs you can find you.' },
  { icon: Copy, t: 'One company look', b: 'Truck two matches truck one. One pickup or twenty, customers see the same company every time.' },
]

// Starting prices stay empty until they are approved. A filled `from` shows on the card as "From $X installed".
const tiers = [
  { eyebrow: 'Lettering', title: 'Name and number', photo: 'pickup-fleet-decals', from: '',
    body: 'Company name, phone, website and license or USDOT numbers on the doors and tailgate. Clean, readable and installed in a few hours.',
    points: ['Doors and tailgate', 'Cut vinyl in your colors', 'The lowest cost way to get lettered'] },
  { eyebrow: 'Decal kit', title: 'Logo and lettering set', photo: 'pickup-door-graphics', from: '',
    body: 'Your logo and lettering as a matched set for both sides and the rear. Reads like a wrap from the street with far less film.',
    points: ['Both sides and the rear', 'Printed logo with cut lettering', 'The same kit on every truck you add'] },
  { eyebrow: 'Partial or full wrap', title: 'The whole truck', photo: 'transit-van-full-wrap', from: '',
    body: 'Color, photos and full coverage. The truck becomes the billboard, laid out around the doors, handles and seams on your exact model.',
    points: ['Half, three-quarter or full coverage', 'Printed and laminated cast film', 'Built for years on the road'] },
]

const steps = [
  { t: 'Send a photo', b: 'Snap the side of the truck and tell us what you want on it. Text it or use the form below.' },
  { t: 'Free mock-up', b: 'We lay your name and logo out on your own vehicle, so you see it before you spend a dollar.' },
  { t: 'Price and proof', b: 'One flat price, then a to-scale proof of every word, color and placement. Nothing prints until you sign off.' },
  { t: 'Print', b: 'Produced on premium cast film by our production partner.' },
  { t: 'Install at your place', b: 'We come to your shop, yard or driveway. Most lettering and decal jobs take a few hours.' },
]

const faqs = [
  { q: 'How much does truck lettering cost?', a: 'It depends on the vehicle and how much of it you cover. Door lettering costs the least, a full wrap the most, and a decal kit sits in between. Send a photo and you get one flat price with your mock-up, installation included.' },
  { q: 'Is the mock-up really free?', a: 'Yes. One design concept on a photo of your vehicle, no charge and no obligation. Final artwork, the to-scale proof and the print files are part of the job once you book it.' },
  { q: 'Do I need a logo?', a: 'No. If you have one, send it in whatever form you have. If you do not, we build clean lettering around your company name.' },
  { q: 'Can you add my USDOT or license number?', a: 'Yes. Tell us what your vehicle has to show and it goes into the layout at a size that reads.' },
  { q: 'What do I approve before it prints?', a: 'A to-scale proof showing every word, number, color and placement on your vehicle. You sign off on it, and that is exactly what gets printed. Screens and printers show color differently, so if a color has to match your brand, give us the Pantone number before you sign.' },
  { q: 'How does payment work?', a: 'A 50% deposit starts final artwork and production. The balance is due when the install is done.' },
  { q: 'I am adding trucks later. Will they match?', a: 'Yes. Your layout, colors and files stay on record, so truck two gets the same graphics in the same place as truck one.' },
  { q: 'How long does it last?', a: 'Five to seven years is typical on vertical surfaces with quality film and a correct install. Hoods and roofs take more sun and wear sooner.' },
  { q: 'Will it hurt the paint?', a: 'Quality film is designed for sound factory paint when properly installed and removed. Repainted, aged or damaged paint can be vulnerable. We assess the surface before work begins.' },
]

function Tier({ t }) {
  const p = byId(t.photo)
  return (
    <div className="flex flex-col h-full bg-graphite border border-white/10">
      <div className="photo aspect-[16/10]">
        {p && <img src={p.small} srcSet={srcSetOf(p)} sizes="(min-width:1024px) 33vw, 100vw" alt={p.caption} loading="lazy" />}
      </div>
      <div className="p-7 lg:p-8 flex flex-col grow">
        <p className="eyebrow mb-4">{t.eyebrow}</p>
        <h3 className="display text-[clamp(1.6rem,2.1vw,2.05rem)] leading-[1] text-white">{t.title}</h3>
        <p className="body mt-4">{t.body}</p>
        <ul className="mt-6 hairline">
          {t.points.map(x => (
            <li key={x} className="hairline-soft first:border-t-0 py-3 flex gap-3 text-[0.95rem] text-ivory/90"><Check size={18} className="text-signal shrink-0 mt-0.5" strokeWidth={2.6} /><span>{x}</span></li>
          ))}
        </ul>
        <p className="mt-auto pt-7 font-display font-extrabold uppercase text-[0.86rem] tracking-[0.06em] text-signal num">
          {t.from ? `From ${t.from} installed` : 'Flat price with your mock-up'}
        </p>
      </div>
    </div>
  )
}


// Temporary branch-only DOM overflow probe: displays dimensions, no site or analytics requests.
function LayoutDebug() {
  const [report, setReport] = useState('')
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has('layoutdebug')) return
    let timer
    const measure = () => {
      const doc = document.documentElement
      const limit = doc.clientWidth
      const rows = Array.from(document.querySelectorAll('body *')).filter(e => !e.closest('#layout-debug') && !e.closest('.reel'))
        .map(e => {
          const r = e.getBoundingClientRect(), css = getComputedStyle(e)
          if (!r.width || css.visibility === 'hidden' || css.display === 'none') return null
          const overshoot = Math.max(r.right - limit, e.scrollWidth - e.clientWidth, -r.left)
          if (overshoot <= 8) return null
          const ancestor = e.closest('section')
          const clipped = (() => { for(let a=e.parentElement; a && a!==document.body; a=a.parentElement){const c=getComputedStyle(a); if(['hidden','clip','auto','scroll'].includes(c.overflowX))return a.className?.toString().slice(0,55)} return '' })()
          return { overshoot, row: e.tagName+(e.id?'#'+e.id:'')+' '+String(e.className?.baseVal || e.className).slice(0,95)+' r='+Math.round(r.right)+' l='+Math.round(r.left)+' w='+Math.round(r.width)+' sw='+e.scrollWidth+' cw='+e.clientWidth+' section='+String(ancestor?.id||ancestor?.className||'').slice(0,30)+' clippedBy='+clipped }
        }).filter(Boolean).sort((a,b)=>b.overshoot-a.overshoot)
      setReport(['doc client='+limit+' scroll='+doc.scrollWidth+' body scroll='+document.body.scrollWidth+' inner='+window.innerWidth+' visual='+Math.round(window.visualViewport?.width||0)+' scale='+window.visualViewport?.scale, ...rows.slice(0,30).map(x=>x.row)].join('\n'))
    }
    timer = setTimeout(measure, 2800)
    return () => clearTimeout(timer)
  }, [])
  if (!report) return null
  return <pre id="layout-debug" style={{position:'fixed',inset:'88px 0 auto 0',zIndex:10000,maxHeight:'72vh',overflow:'auto',background:'white',color:'black',fontSize:11,lineHeight:1.3,padding:8,whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{report}</pre>
}

export default function TruckLettering() {
  const hero = byId('work-truck-lettering')
  return (
    <Layout
      title="Truck Lettering, Decals & Wraps in Kennesaw & Metro Atlanta | Free Mock-Up | 301 Graphics"
      description="Truck lettering, decal kits and wraps for work trucks, vans, box trucks and trailers in Kennesaw and metro Atlanta. Free mock-up on a photo of your own vehicle. Designed, printed and installed at your place by a 3M Preferred Installer."
      canonical="/truck-lettering"
      mainClassName="truck-lettering-page"
      jsonLd={[serviceSchema('Truck lettering, decals and wraps', 'Lettering, decal kits and wraps for work trucks, vans, box trucks and trailers, with a free mock-up on a photo of the vehicle. Designed, printed and installed on site by a 3M Preferred Installer.'), faqSchema(faqs)]}
    >
      <LayoutDebug />
      {/* Hero: words on the left, the product on the right, so the lettering is never hidden behind the headline */}
      <section className="relative overflow-hidden">
        <div className="shell pt-32 md:pt-40 pb-14 md:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow mb-6">Truck lettering · Decals · Wraps</p>
              <h1 className="display h1 !text-[clamp(2.45rem,5.1vw,4.8rem)] max-w-[13ch]">Your name on your truck. <em>See it first, free.</em></h1>
              <p className="lede mt-7">Lettering, decals and wraps for work trucks, vans, box trucks and trailers in Kennesaw and metro Atlanta. Send a photo of your vehicle for one free design concept, with no obligation.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#mockup" onClick={() => track('quote_click', { location: 'lettering_hero' })} className="btn btn-solid">Get my free mock-up <ArrowRight size={16} /></a>
                <HeroContact location="lettering_hero" />
              </div>
              <p className="mt-5 text-sm text-ivory/70">One truck or the whole fleet. Installed by a 3M Fleet Graphics Preferred Installer. One flat price before anything prints.</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="photo aspect-[4/3]">
                {hero && <img src={hero.src} srcSet={srcSetOf(hero)} sizes="(min-width:1024px) 50vw, 100vw" alt={hero.caption} fetchPriority="high" />}
              </div>
              <p className="mute text-xs mt-3">Cut-vinyl lettering on a work truck. Installed by 301 Graphics.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <TrustStrip />

      {/* Why it pays */}
      <section className="shell section">
        <SectionHead eyebrow="Why letter the truck" title="The sign you <em>already own.</em>"
          lede="Your truck sits in front of your customer's neighbors all day. Right now it is either telling them who you are, or telling them nothing." />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.06} className="bg-graphite border border-white/10 p-7">
              <r.icon size={28} className="text-signal" strokeWidth={2.2} />
              <h3 className="display h3 mt-6 text-white">{r.t}</h3>
              <p className="body mt-3 text-[0.95rem]">{r.b}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Three ways to do it */}
      <section className="bg-graphite/40 hairline">
        <div className="shell section">
          <SectionHead eyebrow="Three ways to do it" title="Pick the coverage. <em>We handle the rest.</em>"
            lede="Every option comes with the layout on your vehicle, a proof you approve, the film and installation at your place." />
          <div className="grid lg:grid-cols-3 gap-4 lg:gap-5 mt-12">
            {tiers.map((t, i) => <Reveal key={t.title} delay={i * 0.08} className="h-full"><Tier t={t} /></Reveal>)}
          </div>
          <p className="mute text-xs mt-6">Photos are our installs. The graphics in them were printed by our print partners and clients.</p>
        </div>
      </section>

      {/* How it works */}
      <ProcessBand eyebrow="How it works" title="Photo to finished truck. <em>Five steps.</em>"
        lede="One contact from the first photo to the last squeegee pass. You see the design and the price before you commit to anything."
        steps={steps} note="Adding trucks later? The first one becomes the spec, so every truck after it matches."
        right={<a href="#mockup" onClick={() => track('quote_click', { location: 'lettering_process' })} className="btn btn-dark">Start with a photo <ArrowRight size={16} /></a>} />

      {/* Box trucks and trailers */}
      <section className="shell section">
        <Split eyebrow="Box trucks & trailers" title="The biggest sign <em>you own.</em>" photo="box-truck-full-wrap" cta="Mock up my box truck or trailer" ctaHref="#mockup">
          <p>A box truck or an enclosed trailer has more flat space than anything else you drive. Lettering, a decal kit or a full wrap, laid out around the doors, rivets and hardware on your exact unit.</p>
          <p>Installed at your yard, so the truck is not stuck across town for a week.</p>
        </Split>
      </section>

      {/* From one truck to a fleet */}
      <section className="bg-graphite hairline">
        <div className="shell section grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-5">Growing companies</p>
            <h2 className="display h2">One truck today. <em>Ten next year.</em></h2>
            <p className="body mt-6">When you add a truck, it gets the same graphics in the same place as the first one. Larger fleets get a placement spec from unit one and a photo report on every unit, installed at your yard around your routes.</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 flex flex-wrap gap-4 lg:justify-end">
            <Link href="/commercial" className="btn btn-ghost">Fleet programs <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      {/* Work */}
      <section className="shell section">
        <SectionHead eyebrow="Recent installs" title="Trucks, vans <em>& trailers.</em>" right={<Link href="/work" className="btn btn-text">All work <ArrowRight size={16} /></Link>} />
        <div className="mt-10">
          <WorkReel ids={['service-truck-partial-wrap', 'cargo-van-full-wrap', 'fleet-pickup-partial-wrap', 'promaster-van-wrap', 'trailer-wrap-full-side', 'van-full-wrap', 'work-truck-lettering', 'transit-van-full-wrap']} />
        </div>
      </section>

      {/* The ask, on the page */}
      <section id="mockup" className="bg-graphite hairline scroll-mt-20">
        <div className="shell section grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5">Free mock-up</p>
            <h2 className="display h2">Send a photo. <em>See it on your truck.</em></h2>
            <p className="lede mt-6">Tell us what should be on it. Your mock-up and one flat price come back to you.</p>
            <ul className="mt-8 hairline">
              {['The mock-up is free, with no obligation', 'One flat price, installation at your place included', 'A proof you sign before anything prints'].map(x => (
                <li key={x} className="hairline-soft first:border-t-0 py-4 flex gap-4 text-ivory/90"><Check size={20} className="text-signal shrink-0 mt-0.5" strokeWidth={2.6} /><span>{x}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <QuoteForm compact source="lettering_page" fallbackService="Truck lettering / free mock-up" presetGraphics="need" submitLabel="Get my free mock-up"
              unitsLabel="How many vehicles" unitsPlaceholder="1 pickup, 2 vans and a trailer…"
              detailsLabel="What should be on it" detailsPlaceholder="Company name, phone and website on both doors, logo on the tailgate. White F-150, logo file attached…"
              filesLabel="A photo of the vehicle, and your logo if you have one"
              sentLede="Your request is in. Your mock-up and a flat price are on the way." />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="shell section">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-5">Questions</p>
            <h2 className="display h2">Straight answers.</h2>
          </Reveal>
          <div className="lg:col-span-8"><FAQ items={faqs} /></div>
        </div>
      </section>

      <CTABand title="Send a photo. <em>See it on your truck.</em>" lede="The side of the vehicle and what you want on it. Your mock-up and one flat price come back to you." cta="Get my free mock-up" href="#mockup" />
    </Layout>
  )
}
