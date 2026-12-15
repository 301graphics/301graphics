import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Layout from '../../components/Layout'
import Reveal from '../../components/Reveal'
import { PageHero, SectionHead, WorkReel, ServiceIndex, StandardsList, CTABand } from '../../components/Sections'
import { services, standards } from '../../data/services'
import { cities, site } from '../../data/site'
import { localBusiness } from '../../lib/schema'

export async function getStaticPaths() {
  return { paths: cities.map(c => ({ params: { city: c.slug } })), fallback: false }
}
export async function getStaticProps({ params }) {
  return { props: { city: cities.find(c => c.slug === params.city) } }
}

const heroByCity = { kennesaw: 'reefer-trailer-side-wrap', marietta: 'trailer-wrap-full-side', smyrna: 'shuttle-bus-wrap', acworth: 'trailer-wrap-side-detail', alpharetta: 'warehouse-wall-mural', atlanta: 'shuttle-bus-partial-wrap', 'cobb-county': 'textured-wall-wrap-exterior' }

export default function CityPage({ city }) {
  const ld = { ...localBusiness, areaServed: [{ '@type': 'City', name: city.name }] }
  return (
    <Layout
      title={`Fleet Graphics & Vehicle Wraps in ${city.name}, GA | Storefront & Wall Graphics | 301 Graphics`}
      description={`3M Preferred Installer serving ${city.name}, Georgia. Fleet graphics, vehicle wraps, storefront and wall graphics installed on site. Insured. Quotes usually back the same day.`}
      canonical={`/areas/${city.slug}`}
      jsonLd={ld}
    >
      <PageHero eyebrow={`Serving ${city.name}, Georgia`} title={`Fleet & commercial graphics in <em>${city.name}.</em>`}
        lede={`${city.blurb} 3M Preferred Installer and 3M Fleet Graphics Preferred Installer, based in ${site.city}. We come to you.`}
        photo={heroByCity[city.slug] || 'reefer-trailer-side-wrap'} cta="Request a quote" short />

      <section className="shell section">
        <SectionHead eyebrow={`What we install in ${city.name}`} title="Every surface, <em>every scale.</em>" />
        <div className="mt-12"><ServiceIndex items={services.filter(s => s.audience.includes('commercial'))} /></div>
      </section>

      <section className="shell section !pt-0">
        <SectionHead eyebrow="Nearby work" title="Installed around <em>metro Atlanta.</em>" right={<Link href="/work" className="btn btn-text">All work <ArrowRight size={16} /></Link>} />
        <div className="mt-12"><WorkReel ids={['reefer-trailer-side-wrap', 'shuttle-bus-wrap', 'warehouse-wall-mural', 'trailer-wrap-full-side', 'office-art-panels', 'textured-wall-wrap-exterior']} /></div>
      </section>

      <section className="shell section !pt-0">
        <SectionHead eyebrow="Why 301" title={`What ${city.name} businesses <em>get.</em>`} />
        <div className="mt-8"><StandardsList items={standards} /></div>
        <Reveal className="mt-14 flex flex-wrap gap-x-6 gap-y-2">
          <span className="eyebrow !text-ash">Also serving</span>
          {cities.filter(c => c.slug !== city.slug).map(c => <Link key={c.slug} href={`/areas/${c.slug}`} className="text-xs tracking-[0.14em] uppercase text-ivory/70 hover:text-signal transition-colors">{c.name}</Link>)}
        </Reveal>
      </section>

      <CTABand title={`Working in <em>${city.name}?</em>`} lede="Send the vehicle or the address, coverage and your window. A firm number comes back, usually the same day." />
    </Layout>
  )
}
