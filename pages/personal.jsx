import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Layout from '../components/Layout'
import Reveal from '../components/Reveal'
import { PageHero, SectionHead, Split, WorkReel, FAQ, CTABand, HeroContact } from '../components/Sections'
import { serviceSchema } from '../lib/schema'

const faqs = [
  { q: 'How much does it cost?', a: 'It depends on the vehicle and how much of it you want covered. Send a few photos and what you are after and you will get a firm number, not a range.' },
  { q: 'Where does the work happen?', a: 'At your home or office. Stripes, lettering, chrome delete and small graphics are mobile work.' },
  { q: 'Will it hurt my paint?', a: 'Not on healthy factory paint. Premium cast film from 3M or Avery Dennison protects the paint underneath and removes clean. If your vehicle has been repainted or has clear-coat damage, we will tell you before we start.' },
  { q: 'How long does it take?', a: 'Most stripe, lettering and accent jobs are a few hours. You will know the schedule before you commit.' },
]

export default function Personal() {
  return (
    <Layout
      title="Vehicle Stripes, Lettering & Accents in Kennesaw & Atlanta | 301 Graphics"
      description="Stripe packages, cut lettering, chrome delete and roof wraps for your personal vehicle, installed at your driveway by a 3M Preferred Installer based in Kennesaw, GA."
      canonical="/personal"
      image="/work/bronco-raptor-iridescent-letters.jpg"
      jsonLd={serviceSchema('Personal vehicle stripes, lettering and accents', 'Stripe packages, lettering and accent graphics for personal vehicles in metro Atlanta.')}
    >
      <PageHero eyebrow="Personal vehicles" title="Stripes, lettering <em>& accents.</em>"
        lede="Stripe packages, cut lettering, chrome delete and roof wraps, installed at your driveway by a 3M Preferred Installer."
        photo="bronco-raptor-iridescent-letters" cta="Get a quote" ctaHref="/quote?type=personal" secondary={<HeroContact location="personal_hero" />} />

      <section className="shell section">
        <Split eyebrow="Stripes, accents & delete" title="The details that make it <em>look like yours.</em>" photo="bronco-accent-stripes" cta="Quote my vehicle" ctaHref="/quote?type=personal&service=accents-ppf">
          <p>Racing stripes, hood and fender graphics, grille and tailgate lettering, roof wraps, blackout packages and chrome delete. Most of this is a half-day at your driveway or office, and it changes the whole stance of the vehicle.</p>
          <p>Premium cast films only, in the finish you want.</p>
        </Split>
      </section>

      <section className="shell section !pt-0">
        <SectionHead eyebrow="Personal & specialty" title="Recent work." right={<Link href="/work?filter=vehicle" className="btn btn-text">More vehicles <ArrowRight size={16} /></Link>} />
        <div className="mt-10">
          <WorkReel ids={['bronco-raptor-iridescent-letters', 'bronco-raptor-grab-bar-stripe', 'bronco-stripes-detail', 'motorhome-graphics', 'bronco-raptor-grille-letters', 'bronco-accent-stripes']} />
        </div>
      </section>

      <section className="shell section !pt-0">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4"><p className="eyebrow mb-5">Questions</p><h2 className="display h2">Before you book.</h2></Reveal>
          <div className="lg:col-span-8"><FAQ items={faqs} /></div>
        </div>
      </section>

      <CTABand title="Send a photo. <em>Get a number.</em>" lede="Year, make, model, the look you want, and a couple of photos. A firm quote comes back fast." cta="Quote my vehicle" href="/quote?type=personal" />
    </Layout>
  )
}
