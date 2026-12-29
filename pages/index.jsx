import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import { SectionHead, TrustStrip, Ticker, WorkReel, Stats, StandardsList, ProcessBand, CaseStudy, ServiceIndex, Reviews, FAQ, CTABand } from '../components/Sections'
import { services, standards, faqs } from '../data/services'
import { byId, srcSetOf } from '../data/work'
import { localBusiness, faqSchema } from '../lib/schema'

const ticker = ['Truck lettering & decals', 'Fleet graphics', 'Vehicle wraps', 'Trailers & box trucks', 'Storefront & windows', 'Walls & interiors', 'Removal & re-brand', 'Trade install partner']

const steps = [
  { t: 'Scope', b: 'Send the vehicle list or site addresses, your artwork or ideas, and your window. Photos help most.' },
  { t: 'Design & proof', b: 'Your graphics laid out to scale on your vehicle, glass or wall. Nothing prints until you approve it.' },
  { t: 'Print', b: 'Produced on premium cast film matched to the surface and the life you need out of it.' },
  { t: 'Install', b: 'At your yard or storefront, around your routes and store hours. Nights and weekends included.' },
  { t: 'Photo report', b: 'Before and after photos of every unit or location, delivered the same day.' },
]

// The kinds of programs we have installed. Categories only: client names stay off the site by design.
const programs = ['Refrigerated trailer fleets', 'Passenger shuttles & coaches', 'Box truck & van fleets', 'Multi-location retail windows', 'Warehouse & facility walls', 'Corporate interiors']

function Door({ href, eyebrow, title, body, photo, cta }) {
  const p = byId(photo)
  return (
    <Link href={href} className="group flex flex-col h-full bg-graphite border border-white/10 hover:border-signal transition-colors duration-300">
      <div className="photo aspect-[16/10]">
        <img src={p.small} srcSet={srcSetOf(p)} sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw" alt={p.caption} loading="lazy" />
      </div>
      <div className="p-7 lg:p-8 xl:p-7 flex flex-col grow">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h3 className="display text-[clamp(1.5rem,1.75vw,1.9rem)] leading-[1] text-white">{title}</h3>
        <p className="body mt-4">{body}</p>
        <span className="btn btn-text mt-auto pt-7">{cta} <ArrowRight size={16} /></span>
      </div>
    </Link>
  )
}

export default function Home() {
  return (
    <Layout canonical="/" jsonLd={[localBusiness, faqSchema(faqs)]}>
      <Hero />
      <TrustStrip />
      <Ticker items={ticker} />

      {/* Who it is for */}
      <section className="shell section">
        <SectionHead eyebrow="Who we work for" title="From one truck <em>to the whole fleet.</em>"
          lede="Local companies lettering their first truck. Fleets and facilities that need every unit and every site branded the same. And the print shops and national coordinators who need an installer they can put their name behind." />
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 mt-12">
          <Reveal className="h-full"><Door href="/truck-lettering" eyebrow="One truck or a few" title="Truck lettering & decals" body="Name, number and logo on your work truck, van or trailer. See it mocked up on your own vehicle first, free." photo="work-truck-lettering" cta="Get a free mock-up" /></Reveal>
          <Reveal delay={0.06} className="h-full"><Door href="/commercial" eyebrow="Fleets & service companies" title="Fleet graphics & vehicle wraps" body="Vans, trucks, trailers and buses. Ten units or two hundred, installed at your yard with the same placement on every one." photo="trailer-wrap-full-side" cta="Fleet graphics" /></Reveal>
          <Reveal delay={0.12} className="h-full"><Door href="/commercial#spaces" eyebrow="Retail, offices & facilities" title="Storefronts, walls & interiors" body="Window campaigns, building lettering, murals and interior branding. Installed after close or before open, at one site or sixty." photo="warehouse-wall-mural" cta="Graphics for your space" /></Reveal>
          <Reveal delay={0.18} className="h-full"><Door href="/trade" eyebrow="Print shops & coordinators" title="You print it. We install it." body="Send the proof and the address. We install under your name, send the photos, and your client stays your client." photo="shuttle-bus-partial-wrap" cta="Trade installs" /></Reveal>
        </div>
      </section>

      {/* How a job runs */}
      <ProcessBand eyebrow="How a job runs" title="One team. <em>Five steps.</em>"
        lede="You deal with one contact from the first call to the last photo. No handoffs between a designer, a printer and an installer who have never met."
        steps={steps} note="Already have printed graphics? Skip to step four. We install what you supply."
        right={<Link href="/quote?type=business" className="btn btn-dark">Start with a quote <ArrowRight size={16} /></Link>} />

      {/* Proof: one real program */}
      <section className="shell section">
        <CaseStudy
          title="Six trailers. <em>Six days.</em> No trips to a shop."
          body="Six refrigerated trailers for a food distributor, wrapped on site at the distribution yard by a two-person crew. One trailer a day, every one photographed at completion."
          facts={[{ v: '6', l: 'Trailers wrapped' }, { v: '6', l: 'Working days' }, { v: '0', l: 'Shop visits' }]}
          photo="trailer-wrap-side-detail"
          credit="Printed by our sign-company partner. Installed by 301 Graphics." />
        <div className="mt-16">
          <Stats items={[
            { value: '100%', label: 'Units photographed at completion' },
            { value: '3M ×2', label: 'Installer credentials: Preferred and Fleet Graphics' },
            { value: '$1M', label: 'Liability per occurrence, $2M aggregate' },
            { value: 'Same day', label: 'Typical quote turnaround' },
          ]} />
        </div>
        <Reveal className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-3">
          <span className="eyebrow mr-2">Programs we have installed</span>
          {programs.map(x => <span key={x} className="font-display font-bold uppercase text-[0.72rem] tracking-[0.08em] text-white border border-white/20 px-3.5 py-2">{x}</span>)}
        </Reveal>
      </section>

      {/* Work reel */}
      <section className="shell section !pt-0">
        <SectionHead eyebrow="Selected work" title="Recent installs." right={<Link href="/work" className="btn btn-text">See all work <ArrowRight size={16} /></Link>} />
        <div className="mt-10">
          <WorkReel ids={['reefer-trailer-side-wrap', 'shuttle-bus-wrap', 'warehouse-wall-mural', 'trailer-rear-door-graphics', 'textured-wall-wrap-exterior', 'shuttle-bus-rear-graphics', 'office-art-panels', 'trailer-wrap-full-side']} />
        </div>
      </section>

      {/* Standards */}
      <section className="bg-graphite hairline">
        <div className="shell section">
          <SectionHead eyebrow="What you can hold us to" title="The install <em>is</em> the product." lede="Anyone can buy the same film. What you are paying for is the placement, the edges, the schedule and a team that answers the phone." />
          <div className="mt-8"><StandardsList items={standards} /></div>
        </div>
      </section>

      {/* Services */}
      <section className="shell section">
        <SectionHead eyebrow="Services" title="Every surface, <em>every scale.</em>" />
        <div className="mt-10"><ServiceIndex items={services.filter(s => s.audience.includes('commercial'))} /></div>
      </section>

      {/* Reviews */}
      <section className="bg-graphite hairline">
        <div className="shell section"><Reviews /></div>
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

      <CTABand title="Send the fleet list. <em>Get a number.</em>" lede="Unit count, locations, artwork status and your window. A firm quote comes back, usually the same day." cta="Get a quote" href="/quote?type=business" />
    </Layout>
  )
}
