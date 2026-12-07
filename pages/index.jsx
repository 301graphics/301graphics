import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import { SectionHead, WorkReel, Stats, StandardsList, ServiceIndex, Reviews, InstagramStrip, FAQ, CTABand, TextPhoto } from '../components/Sections'
import { services, standards, faqs } from '../data/services'
import { byId } from '../data/work'
import { localBusiness, faqSchema } from '../lib/schema'
import { site } from '../data/site'
import { track } from '../lib/analytics'

const steps = [
  { n: '01', t: 'Send a photo', b: 'Text it or use the quote form. The vehicle, storefront or wall, and where it is.' },
  { n: '02', t: 'Get one flat number', b: 'Travel and everything included, spelled out. Usually the same day.' },
  { n: '03', t: 'We come to you', b: 'Your yard, your storefront or your driveway, on the date we gave you.' },
]

const ticker = ['Fleet graphics', 'Vehicle wraps', 'Storefront & windows', 'Walls & architectural', 'Interiors & retail', 'Color change', 'Removal & re-brand', 'Trade install partner']

function Door({ href, eyebrow, title, body, photo, cta }) {
  const p = byId(photo)
  return (
    <Link href={href} className="group relative block overflow-hidden photo aspect-[4/5] sm:aspect-[16/10] lg:aspect-[3/4]">
      <img src={p.small} srcSet={`${p.small} 800w, ${p.src} 1500w`} sizes="(min-width:1024px) 33vw, 100vw" alt={p.caption} loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-carbon from-[8%] via-carbon/80 via-[48%] to-carbon/0" />
      <div className="absolute inset-x-0 bottom-0 p-7 lg:p-8 [text-shadow:0_1px_14px_rgba(11,10,9,0.85)]">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h3 className="display text-[clamp(2rem,2.7vw,2.7rem)] leading-[1.04] text-ivory group-hover:text-champagne-light transition-colors duration-500">{title}</h3>
        <p className="body mt-4 max-w-[34em]">{body}</p>
        <span className="btn btn-text mt-6">{cta} <ArrowRight size={16} /></span>
      </div>
    </Link>
  )
}

export default function Home() {
  return (
    <Layout canonical="/" jsonLd={[localBusiness, faqSchema(faqs)]}>
      <Hero />

      {/* Ticker */}
      <div className="hairline hairline-b overflow-hidden py-4 border-b border-[var(--hairline)]" aria-hidden="true">
        <div className="marquee">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="eyebrow !text-ivory/60 px-8 whitespace-nowrap flex items-center gap-8">{t} <span className="w-1 h-1 rounded-full bg-champagne inline-block" /></span>
          ))}
        </div>
      </div>

      {/* Three doors */}
      <section className="shell section">
        <SectionHead eyebrow="Who we work for" title="Three ways in. <em>One standard.</em>"
          lede="Businesses that need trucks, windows or walls done. Print shops and coordinators who need an installer they can count on. And people who want their own vehicle done right." />
        <div className="grid lg:grid-cols-3 gap-4 lg:gap-5 mt-14">
          <Reveal><Door href="/commercial" eyebrow="For your business" title="Fleet, storefront & wall graphics" body="Bring your own graphics, or let us handle design and print through our print partner. One contact, installed at your yard or storefront." photo="reefer-trailer-side-wrap" cta="Graphics for your business" /></Reveal>
          <Reveal delay={0.08}><Door href="/trade" eyebrow="For print shops & coordinators" title="You print it. We install it." body="Send the proof and the address. We install under your name, send the photos, and your client stays your client." photo="coach-bus-full-wrap" cta="Trade installs" /></Reveal>
          <Reveal delay={0.16}><Door href="/personal" eyebrow="For your ride" title="Color change, stripes & accents" body="Satin, matte and gloss color changes, stripes and chrome delete. Most accent work happens right in your driveway." photo="matte-color-change-truck" cta="Wraps for your vehicle" /></Reveal>
        </div>
      </section>

      {/* How it starts */}
      <section className="bg-graphite/40 hairline">
        <div className="shell py-[clamp(56px,7vw,96px)]">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow mb-5">How it starts</p>
              <h2 className="display h2">A photo and <em>two minutes.</em></h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 flex flex-wrap gap-4 lg:justify-end">
              <TextPhoto location="home_steps" className="btn btn-solid lg:hidden" />
              <Link href="/quote" className="btn btn-ghost lg:hidden">Use the quote form <ArrowRight size={15} /></Link>
              <Link href="/quote" className="btn btn-solid hidden lg:inline-flex">Request a quote <ArrowRight size={15} /></Link>
              <a href={site.phoneHref} onClick={() => track('call_click', { location: 'home_steps' })} className="btn btn-ghost hidden lg:inline-flex"><Phone size={15} /> {site.phone}</a>
            </Reveal>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-x-10 hairline">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06} className="pt-7 pb-2 md:pr-6">
                <p className="display text-3xl text-champagne num">{s.n}</p>
                <h3 className="display h3 mt-4">{s.t}</h3>
                <p className="body mt-3 text-[0.95rem]">{s.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Work reel */}
      <section className="shell section">
        <SectionHead eyebrow="Selected work" title="Recent installs." right={<Link href="/work" className="btn btn-text">See all work <ArrowRight size={16} /></Link>} />
        <div className="mt-12">
          <WorkReel ids={['reefer-trailer-side-wrap', 'bronco-raptor-iridescent-letters', 'sponsorship-fleet-pickup', 'coach-bus-full-wrap', 'exterior-mural-panels', 'motorhome-graphics', 'storefront-window-perf', 'curved-wall-wrap-corporate', 'shuttle-bus-partial-wrap', 'bronco-accent-stripes']} />
        </div>
      </section>

      {/* Stats + standards */}
      <section className="shell section !pt-0">
        <Stats items={[
          { value: '1,000+', label: 'Installs completed' },
          { value: '3M ×2', label: 'Preferred Installer & Fleet Certified' },
          { value: '$1M', label: 'Liability per occurrence, $2M aggregate' },
          { value: 'Same day', label: 'Typical quote turnaround' },
        ]} />
        <div className="mt-20">
          <SectionHead eyebrow="How we work" title="The install <em>is</em> the product." lede="Anyone can buy the same film. What you are paying for is the placement, the edges, the schedule and the person who answers the phone." />
          <div className="mt-8"><StandardsList items={standards} /></div>
        </div>
      </section>

      {/* Services */}
      <section className="shell section !pt-0">
        <SectionHead eyebrow="Services" title="Every surface, <em>every scale.</em>" />
        <div className="mt-12"><ServiceIndex items={services} /></div>
      </section>

      {/* Reviews */}
      <section className="bg-graphite/40 hairline">
        <div className="shell section"><Reviews /></div>
      </section>

      {/* Instagram */}
      <section className="shell section">
        <InstagramStrip ids={['bronco-raptor-grille-letters', 'trailer-wrap-side-detail', 'warehouse-building-lettering', 'office-art-panels']} />
      </section>

      {/* FAQ */}
      <section className="shell section !pt-0">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-5">Questions</p>
            <h2 className="display h2">Straight answers.</h2>
          </Reveal>
          <div className="lg:col-span-8"><FAQ items={faqs} /></div>
        </div>
      </section>

      <CTABand />
    </Layout>
  )
}
