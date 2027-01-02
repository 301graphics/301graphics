import Link from 'next/link'
import { useRouter } from 'next/router'
import { Phone, Camera, ArrowRight } from 'lucide-react'
import { site } from '../data/site'
import { track } from '../lib/analytics'

// Phone-only action bar. The three ways to start a job stay one thumb away on every page.
// On the quote page the form is already on screen, so only Call and Text show.
export default function StickyBar() {
  const router = useRouter()
  const onQuote = router.pathname === '/quote'
  // On the truck lettering page the offer is the mock-up, and the form is on the page.
  const onLettering = router.pathname === '/truck-lettering'
  const cell = 'flex flex-col items-center justify-center gap-1.5 h-[60px] text-[0.62rem] tracking-[0.14em] uppercase font-semibold'
  return (
    <>
      <div className="lg:hidden" style={{ height: 'calc(60px + env(safe-area-inset-bottom, 0px))' }} aria-hidden="true" />
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-carbon/95 backdrop-blur-md border-t border-[var(--hairline)]" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className={`grid ${onQuote ? 'grid-cols-2' : 'grid-cols-3'}`}>
          <a href={site.phoneHref} onClick={() => track('call_click', { location: 'sticky_bar' })} className={`${cell} text-ivory border-r border-white/10`}>
            <Phone size={18} className="text-signal" /> Call
          </a>
          <a href={site.smsPhotoHref} onClick={() => track('sms_click', { location: 'sticky_bar' })} className={`${cell} text-ivory ${onQuote ? '' : 'border-r border-white/10'}`}>
            <Camera size={18} className="text-signal" /> Text a photo
          </a>
          {!onQuote && (onLettering ? (
            <a href="#mockup" onClick={() => track('quote_click', { location: 'sticky_bar_lettering' })} className={`${cell} bg-signal text-carbon`}>
              <ArrowRight size={18} /> Free mock-up
            </a>
          ) : (
            <Link href="/quote" onClick={() => track('quote_click', { location: 'sticky_bar' })} className={`${cell} bg-signal text-carbon`}>
              <ArrowRight size={18} /> Get a quote
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
