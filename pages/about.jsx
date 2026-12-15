import Link from 'next/link'
import Layout from '../components/Layout'
import Reveal from '../components/Reveal'
import { PageHero, SectionHead, Stats, StandardsList, Reviews, CTABand } from '../components/Sections'
import { standards } from '../data/services'
import { site, cities } from '../data/site'

const values = [
  { t: 'Do it once', b: 'Clean prep, the right film for the surface and post-heated edges. A redo costs you a truck day, so the job is built not to need one.' },
  { t: 'Protect the schedule', b: 'When we take a date, we show up on it. Your routes and your store hours come first, including nights and weekends.' },
  { t: 'Prove it', b: 'Every unit and every location is photographed before and after. You never have to take our word for it.' },
]

const coverage = [
  { t: 'Cobb County', b: 'Home base. Kennesaw, Marietta, Acworth, Smyrna and everything between.' },
  { t: 'Metro Atlanta', b: 'Routine. Intown, the Perimeter, the 400 corridor, Gwinnett, Henry and Douglas.' },
  { t: 'The Southeast', b: 'Regular. Birmingham, Chattanooga, Greenville, Nashville, the Carolinas and Florida.' },
  { t: 'Nationwide', b: 'For fleet programs and multi-site rollouts, with travel quoted up front.' },
]

export default function About() {
  return (
    <Layout title="Company | 301 Graphics | 3M Preferred Installer, Kennesaw GA" description="301 Graphics is a fleet and commercial graphics company in Kennesaw, Georgia. 3M Preferred Installer and 3M Fleet Graphics Preferred Installer, $1M per occurrence / $2M aggregate general liability, serving the Southeast." canonical="/about" image="/work/trailer-wrap-full-side.jpg">
      <PageHero eyebrow="Company" title="Built by an installer. <em>Run like a program.</em>"
        lede="301 Graphics is a fleet and commercial graphics company based in Kennesaw, Georgia, led by a 3M Preferred Installer. We put brands on vehicles, glass and walls across the Southeast, and every job is held to one standard."
        photo="trailer-wrap-full-side" short wide />

      {/* Mission */}
      <section className="band-light">
        <div className="shell section">
          <Reveal>
            <p className="eyebrow mb-6">Our mission</p>
            <h2 className="display text-[clamp(2rem,4.6vw,4.2rem)] max-w-[22ch]">Put every brand on the road and on the wall <em>exactly as designed.</em> On schedule. The first time.</h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-x-10 hairline">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.06} className="pt-7 pb-2">
                <span className="step-n"><span>{String(i + 1).padStart(2, '0')}</span></span>
                <h3 className="display h3 mt-5">{v.t}</h3>
                <p className="body mt-3">{v.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section">
        <div className="grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5">The company</p>
            <h2 className="display h2">Built on the work, <em>not the pitch.</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 body space-y-5 text-[1.05rem]">
            <p>301 Graphics was founded by Tony Nesser, a 3M Preferred Installer whose work runs from fleet lettering in truck yards at 5am to storefront changeovers after the mall closes, coach buses, murals on block walls and office interiors on opening week.</p>
            <p>The company is mobile by design. We work at your yard, your store or your site, and when a client wants the whole job handled we run design, print and installation as one project with production partners we trust.</p>
            <p>Tony holds two 3M credentials, Preferred Installer and Fleet Graphics Preferred Installer, and 301 Graphics is the Georgia install partner print shops, sign companies and national coordinators call when the job has to be done to spec, on the date, with proof.</p>
          </Reveal>
        </div>
      </section>

      <section className="shell section !pt-0">
        <Stats items={[
          { value: '100%', label: 'Units photographed at completion' },
          { value: '3M ×2', label: 'Installer credentials: Preferred and Fleet Graphics' },
          { value: '$1M', label: 'Liability per occurrence, $2M aggregate' },
          { value: 'Same day', label: 'Typical quote turnaround' },
        ]} />
      </section>

      <section className="bg-graphite hairline">
        <div className="shell section">
          <SectionHead eyebrow="Credentials" title="Earned on <em>the film.</em>" lede="3M's installer credentials are earned on the film, in person, against a standard. They are the reason coordinators and print shops send us work they cannot afford to redo." />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 items-end">
            <Reveal><img src="/brand/3m-preferred-installer.png" alt="3M Preferred Installer" className="h-16 w-auto" /><p className="mute text-xs mt-5 tracking-[0.14em] uppercase">Earned May 2026</p></Reveal>
            <Reveal delay={0.05}><img src="/brand/3m-fleet-graphics.png" alt="3M Fleet Graphics Preferred Installer" className="h-14 w-auto" /><p className="mute text-xs mt-5 tracking-[0.14em] uppercase">Earned March 2026</p></Reveal>
            <Reveal delay={0.1}><p className="display h3 text-white">SAM.gov registered</p><p className="mute text-xs mt-5 tracking-[0.14em] uppercase">Active for federal and public work</p></Reveal>
            <Reveal delay={0.15}><p className="display h3 text-white">Registered & insured</p><p className="mute text-xs mt-5 tracking-[0.14em] uppercase">{site.legalName} · {site.insurance}</p></Reveal>
          </div>
        </div>
      </section>

      <section className="shell section">
        <SectionHead eyebrow="Standards" title="What every job <em>gets.</em>" />
        <div className="mt-8"><StandardsList items={standards} /></div>
      </section>

      <section className="bg-graphite hairline">
        <div className="shell section grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-5">Coverage</p>
            <h2 className="display h2">Mobile by <em>design.</em></h2>
            <p className="body mt-6">We come to the work, so nothing gets shuttled across town and no truck sits idle at a shop. It also means we can be in Birmingham on Tuesday and Alpharetta on Wednesday.</p>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {cities.map(c => <Link key={c.slug} href={`/areas/${c.slug}`} className="font-display font-semibold text-xs tracking-[0.12em] uppercase text-ash hover:text-signal transition-colors">{c.name}</Link>)}
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-2 gap-x-10 hairline">
            {coverage.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.06} className="hairline-soft first:border-t-0 sm:[&:nth-child(2)]:border-t-0 py-7">
                <h3 className="display h3 text-white">{c.t}</h3>
                <p className="body mt-3">{c.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section"><Reviews /></section>

      <CTABand title="Let's talk about <em>your job.</em>" />
    </Layout>
  )
}
