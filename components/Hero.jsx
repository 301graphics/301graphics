import Link from 'next/link'
import { ArrowRight, Phone, Camera } from 'lucide-react'
import { motion } from 'framer-motion'
import { site } from '../data/site'
import { byId, srcSetOf } from '../data/work'
import { track } from '../lib/analytics'

// One photo, one promise, one action. A fleet buyer should know in three seconds that they are in the right place.
export default function Hero() {
  const p = byId('reefer-trailer-side-wrap')
  const ease = [0.22, 1, 0.36, 1]
  return (
    <section className="relative min-h-[80vh] md:min-h-[86vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src={p.src} srcSet={srcSetOf(p)} sizes="100vw" alt="" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/55 to-carbon/25" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.94)_0%,rgba(10,10,10,0.62)_36%,rgba(10,10,10,0)_70%)]" />
      </div>

      <div className="shell relative w-full pt-36 pb-12 md:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="eyebrow mb-6">
              Kennesaw, GA · Serving the Southeast
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.08 }} className="display h1 max-w-[15ch]">
              Fleet & commercial graphics. <em>Start to finish.</em>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.2 }} className="lede mt-7">
              Design, print and installation for fleets, storefronts and facilities.
              Installed at your yard, around your routes, with photos of every unit.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.32 }} className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/quote?type=business" onClick={() => track('quote_click', { location: 'hero' })} className="btn btn-solid">Get a quote <ArrowRight size={16} /></Link>
              <a href={site.smsPhotoHref} onClick={() => track('sms_click', { location: 'hero' })} className="btn btn-ghost lg:hidden"><Camera size={15} /> Text a photo</a>
              <a href={site.phoneHref} onClick={() => track('call_click', { location: 'hero' })} className="btn btn-ghost hidden lg:inline-flex"><Phone size={15} /> {site.phone}</a>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-5 text-sm text-ivory/70">
              One flat number, usually the same day. No hourly surprises.{' '}
              <Link href="/truck-lettering" onClick={() => track('lettering_click', { location: 'hero' })} className="text-signal font-semibold hover:text-white transition-colors whitespace-nowrap">Just one truck? See it on yours first, free.</Link>
            </motion.p>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} className="lg:col-span-3 hidden lg:flex lg:justify-end items-center gap-6">
            <img src="/brand/3m-preferred-installer.png" alt="3M Preferred Installer" className="h-11 md:h-12 w-auto" width="1200" height="368" />
            <img src="/brand/3m-fleet-graphics.png" alt="3M Fleet Graphics Preferred Installer" className="h-10 md:h-11 w-auto" width="880" height="321" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
