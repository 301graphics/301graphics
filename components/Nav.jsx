import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Phone, X, Menu } from 'lucide-react'
import { site, nav } from '../data/site'
import { track } from '../lib/analytics'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const menuButton = useRef(null)
  const mobileMenu = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [router.asPath])
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    const handleKey = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        menuButton.current?.focus()
      }
      if (event.key === 'Tab') {
        const items = [menuButton.current, ...mobileMenu.current.querySelectorAll('a[href]')]
        const current = items.indexOf(document.activeElement)
        if (current === -1 || (!event.shiftKey && current === items.length - 1) || (event.shiftKey && current === 0)) {
          event.preventDefault()
          items[event.shiftKey ? items.length - 1 : 0]?.focus()
        }
      }
    }
    closeOnDesktop()
    document.body.style.overflow = 'hidden'
    desktop.addEventListener('change', closeOnDesktop)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', closeOnDesktop)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-lux ${open ? 'bg-carbon border-b border-white/10' : scrolled ? 'bg-carbon/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}
    >
      <div className="shell flex items-center justify-between h-[76px] md:h-[88px]">
        <Link href="/" aria-label="301 Graphics home" className="flex items-center">
          <img src="/brand/logo-dark.png" alt="301 Graphics" className="h-10 md:h-12 w-auto" width="640" height="338" />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-9" aria-label="Primary">
          {nav.map(item => {
            const active = router.pathname === item.href || router.asPath.startsWith(item.href + '/')
            return (
              <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}
                className={`font-display font-bold text-[0.8rem] tracking-[0.09em] uppercase whitespace-nowrap transition-colors duration-200 ${active ? 'text-signal' : 'text-white/85 hover:text-signal'}`}>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          <a href={site.phoneHref} onClick={() => track('call_click', { location: 'nav' })}
            className="font-display font-bold text-[0.86rem] tracking-[0.04em] text-white hover:text-signal transition-colors num hidden xl:flex items-center gap-2 whitespace-nowrap">
            <Phone size={14} className="text-signal" /> {site.phone}
          </a>
          <Link href="/quote" className="btn btn-solid !py-3 !px-5">Get a quote</Link>
        </div>

        <button ref={menuButton} type="button" className="lg:hidden p-2 -mr-2 text-ivory" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

    </header>

    {/* Mobile menu: rendered outside the header because backdrop-filter would trap a fixed child inside it */}
    <div id="mobile-navigation" ref={mobileMenu} className={`lg:hidden fixed inset-0 z-40 bg-carbon pt-[76px] md:pt-[88px] transition-opacity duration-300 ${open ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`} aria-hidden={!open}>
      <div className="shell flex flex-col h-full py-8 overflow-y-auto">
        <nav className="flex flex-col" aria-label="Mobile">
          {nav.map(item => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={router.pathname === item.href || router.asPath.startsWith(item.href + '/') ? 'page' : undefined} className="display text-[1.7rem] py-4 border-b border-white/10 text-white hover:text-signal transition-colors">
              {item.label}
            </Link>
          ))}
          <Link href="/quote" onClick={() => setOpen(false)} aria-current={router.pathname === '/quote' ? 'page' : undefined} className="display text-[1.7rem] py-4 border-b border-white/10 text-signal">Get a quote</Link>
        </nav>
        <div className="mt-auto pt-8 flex flex-col gap-4">
          <a href={site.phoneHref} onClick={() => track('call_click', { location: 'mobile_menu' })} className="btn btn-ghost justify-center"><Phone size={16} /> {site.phone}</a>
          <p className="mute text-xs tracking-wide">{site.city}, {site.region}. Serving the Southeast.</p>
        </div>
      </div>
    </div>
    </>
  )
}