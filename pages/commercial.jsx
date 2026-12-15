import Link from 'next/link'
import { ArrowRight, Check, Route, Copy, Camera, FileText } from 'lucide-react'
import Layout from '../components/Layout'
import Reveal from '../components/Reveal'
import QuoteForm from '../components/QuoteForm'
import { PageHero, SectionHead, Split, WorkReel, StandardsList, TrustStrip, ProcessBand, CaseStudy, FAQ, CTABand, HeroContact } from '../components/Sections'
import { standards, faqs } from '../data/services'
import { serviceSchema, faqSchema } from '../lib/schema'

// The four things a fleet or facilities manager is actually worried about, answered before they ask.
const reasons = [
  { icon: Route, t: 'No idle trucks', b: 'We install at your yard in batches sized to your routes. Nights, weekends and early mornings are normal for us.' },
  { icon: Copy, t: 'Every unit matches', b: 'The first vehicle becomes the placement spec. Unit two and unit two hundred get the same layout.' },
  { icon: Camera, t: 'Proof without chasing', b: 'Before and after photos of every unit or location, delivered the same day.' },
  { icon: FileText, t: 'One number, one contact', b: 'A flat quote with travel spelled out, and one project lead from scope to final photo.' },
]

const process = [
  { t: 'Send the scope', b: 'Vehicle list or site addresses, artwork or coverage, and the window you need it done in. A photo of each unit helps.' },
  { t: 'Firm quote, fast', b: 'One number with travel and everything included spelled out. No hourly surprises, no change orders for things we should have seen.' },
  { t: 'Spec from unit one', b: 'On multi-vehicle work the first install becomes the placement spec. Every unit after it matches.' },
  { t: 'Install around downtime', b: 'Nights, weekends and early mornings. Trucks go back on route and stores open on time.' },
  { t: 'Photos before you ask', b: 'Before and after on every unit or location, delivered the same day.' },
]

const wholeJob = [
  { t: 'Design', b: 'Your logo and ideas laid out to scale on your actual vehicle, window or wall.' },
  { t: 'Proof', b: 'You approve the layout before anything is printed.' },
  { t: 'Print', b: 'Produced on premium cast film by our production partner.' },
  { t: 'Install', b: 'On site at your yard or storefront, by a 3M Preferred Installer.' },
]

const readiness = ['W-9 and COI with your company as certificate holder, usually same day', 'Certificate holders named as additional insured on our general liability', 'Vendor packets, NDAs and MSAs signed and returned promptly', 'Active SAM.gov registration, plus state procurement portals for public work', 'One contact for scheduling, site access and close-out photos']

export default function Commercial() {
  return (
    <Layout
      title="Fleet Graphics & Commercial Vehicle Wraps | Atlanta & the Southeast | 301 Graphics"
      description="Fleet graphics, vehicle wraps, storefront and wall graphics for businesses across metro Atlanta and the Southeast. Design, print and install as one project, installed at your yard by a 3M Fleet Graphics Preferred Installer. Photo-documented on every unit."
      canonical="/commercial"
      image="/work/reefer-trailer-side-wrap.jpg"
      jsonLd={[serviceSchema('Fleet graphics and commercial vehicle wraps', 'Fleet graphics, vehicle wraps, retail rollouts, storefront and wall graphics, designed, printed and installed on site by a 3M Fleet Graphics Preferred Installer.'), faqSchema(faqs)]}
    >
      <PageHero wide eyebrow="Fleet graphics · Vehicle wraps · Storefronts · Interiors" title="Fleet graphics, installed at your yard. <em>Trucks stay on route.</em>"
        lede="One work truck or two hundred. We run design, print and install as one project, or install the graphics you already have. On spec, on schedule, with photos of every unit."
        photo="reefer-trailer-side-wrap" cta="Get a fleet quote" ctaHref="#quote" secondary={<HeroContact location="commercial_hero" />} />
      <TrustStrip />

      <section className="shell section">
        <SectionHead eyebrow="Why fleet managers hire us" title="Branded right, <em>without the downtime.</em>" />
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

      <section className="bg-graphite hairline">
        <div className="shell section grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5">The whole job</p>
            <h2 className="display h2">Design, print <em>and install.</em></h2>
            <div className="body mt-6 space-y-4">
              <p>Need it designed and printed too? We run design, proof, print and install as one project, with one contact and one invoice.</p>
              <p>Already have the graphics from your own printer or your franchise? Send them over and we install what you supply.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/quote?type=business&graphics=need" className="btn btn-solid">Quote the whole job <ArrowRight size={16} /></Link>
              <Link href="/quote?type=business&graphics=have" className="btn btn-ghost">I have the graphics</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="hairline">
              {wholeJob.map((s, i) => (
                <div key={s.t} className="hairline-soft first:border-t-0 py-5 flex gap-5 items-start">
                  <span className="step-n mt-0.5"><span>{String(i + 1).padStart(2, '0')}</span></span>
                  <div><p className="font-display font-bold text-white text-[1.05rem]">{s.t}</p><p className="body text-sm mt-1">{s.b}</p></div>
                </div>
              ))}
            </div>
            <p className="mute text-sm mt-6">A 50% deposit starts design and production. The balance is due when the install is done.</p>
          </Reveal>
        </div>
      </section>

      <section className="shell section">
        <Split eyebrow="Fleet programs" title="Same placement on <em>every</em> unit." photo="trailer-wrap-full-side" cta="Quote a fleet" ctaHref="/quote?type=business&service=fleet-graphics">
          <p>Fleet work is a consistency problem. Cab lettering, partial wraps, DOT numbers and sponsorship panels have to land in the same place on truck one and truck two hundred. We build the spec from the first vehicle and hold every unit to it.</p>
          <p>Installed by a 3M Fleet Graphics Preferred Installer. We work in your yard or at your upfitter, in batches sized to your routes, so nothing sits idle waiting on us.</p>
        </Split>
      </section>

      <section className="shell section !pt-0">
        <CaseStudy
          title="Six trailers. <em>Six days.</em> No trips to a shop."
          body="Six refrigerated trailers for a food distributor, wrapped on site at the distribution yard by a two-person crew. One trailer a day, every one photographed at completion."
          facts={[{ v: '6', l: 'Trailers wrapped' }, { v: '6', l: 'Working days' }, { v: '0', l: 'Shop visits' }]}
          photo="trailer-wrap-side-detail"
          credit="Printed by our sign-company partner. Installed by 301 Graphics." />
      </section>

      <ProcessBand eyebrow="How a job runs" title="Five steps, <em>no surprises.</em>" steps={process} />

      <section id="spaces" className="shell section scroll-mt-24">
        <Split flip eyebrow="Retail rollouts" title="The store opens with the <em>new campaign up.</em>" photo="storefront-window-perf" cta="Quote a rollout" ctaHref="/quote?type=business&service=storefront-windows">
          <p>Seasonal window changeovers, perforated film, frosted privacy film, event takeovers and grand-opening packages. Installed after close or before open, with the old graphics removed and the glass cleaned as part of the job.</p>
          <p>Multi-location? We coordinate installers we have personally vetted and hold every site to the same spec and the same photo documentation.</p>
        </Split>
      </section>

      <section className="shell section !pt-0">
        <Split eyebrow="Walls, buildings & interiors" title="Graphics that live at <em>eye level.</em>" photo="warehouse-wall-mural" cta="Quote a space" ctaHref="/quote?type=business&service=walls-architectural">
          <p>Building lettering on corrugated steel, printed murals on composite panel, textured wall wraps, lobby branding, wayfinding and fixture graphics. Every substrate takes film differently, so we test before we quote and use the right product for the surface.</p>
        </Split>
      </section>

      <section className="bg-graphite hairline">
        <div className="shell section grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5">Vendor ready</p>
            <h2 className="display h2">Paperwork <em>handled.</em></h2>
            <p className="body mt-6">Procurement teams and national accounts need a vendor they can onboard in an afternoon. We keep the documents current so your project manager never waits on us.</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ul className="hairline">
              {readiness.map(r => (
                <li key={r} className="hairline-soft first:border-t-0 py-5 flex gap-4 text-ivory/90"><Check size={20} className="text-signal shrink-0 mt-0.5" strokeWidth={2.6} /><span>{r}</span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="shell section">
        <SectionHead eyebrow="Commercial work" title="From the field." right={<Link href="/work" className="btn btn-text">All work <ArrowRight size={16} /></Link>} />
        <div className="mt-10">
          <WorkReel ids={['trailer-wrap-full-side', 'shuttle-bus-wrap', 'reefer-trailer-side-wrap', 'warehouse-wall-mural', 'shuttle-bus-partial-wrap', 'trailer-rear-door-graphics', 'textured-wall-wrap-exterior', 'office-art-panels']} />
        </div>
      </section>

      {/* The ask, on the page: ad visitors should not have to click away to start */}
      <section id="quote" className="bg-graphite hairline scroll-mt-20">
        <div className="shell section grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5">Get a fleet quote</p>
            <h2 className="display h2">Send the scope. <em>Get one number.</em></h2>
            <p className="lede mt-6">Tell us what you are branding and where. A firm quote comes back, usually the same day.</p>
            <ul className="mt-8 hairline">
              {['One flat number, travel included and spelled out', 'No hourly billing and no surprise change orders', 'W-9 and insurance certificate ready when you are'].map(x => (
                <li key={x} className="hairline-soft first:border-t-0 py-4 flex gap-4 text-ivory/90"><Check size={20} className="text-signal shrink-0 mt-0.5" strokeWidth={2.6} /><span>{x}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7"><QuoteForm compact source="commercial_page" /></Reveal>
        </div>
      </section>

      <section className="shell section">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-5">Questions</p>
            <h2 className="display h2">Straight answers.</h2>
          </Reveal>
          <div className="lg:col-span-8"><FAQ items={faqs} /></div>
        </div>
      </section>

      <section className="shell section !pt-0">
        <SectionHead eyebrow="Why 301" title="What you are actually <em>buying.</em>" />
        <div className="mt-8"><StandardsList items={standards} /></div>
      </section>

      <CTABand title="Send the fleet list <em>or the store list.</em>" lede="Unit count, locations, artwork status and your window. A firm number comes back, usually the same day." cta="Get a quote" href="#quote" />
    </Layout>
  )
}
