import Head from 'next/head'
import Nav from './Nav'
import Footer from './Footer'
import StickyBar from './StickyBar'
import { site } from '../data/site'

const DEFAULT_TITLE = '301 Graphics | Fleet & Commercial Graphics, Atlanta & the Southeast | 3M Preferred Installer'
const DEFAULT_DESC = 'Fleet and commercial graphics company based in Kennesaw, GA. Design, print and installation for fleets, storefronts and facilities across metro Atlanta and the Southeast. 3M Preferred Installer and 3M Fleet Graphics Preferred Installer.'

export default function Layout({ title, description, image = '/og.jpg', canonical, jsonLd, children, noindex = false, mainClassName = '' }) {
  const t = title || DEFAULT_TITLE
  const d = description || DEFAULT_DESC
  const url = canonical ? `${site.url}${canonical}` : site.url
  const img = image.startsWith('http') ? image : `${site.url}${image}`
  return (
    <>
      <Head>
        <title>{t}</title>
        <meta name="description" content={d} />
        <link rel="canonical" href={url} />
        {noindex && <meta name="robots" content="noindex" />}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="301 Graphics" />
        <meta property="og:title" content={t} />
        <meta property="og:description" content={d} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={img} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t} />
        <meta name="twitter:description" content={d} />
        <meta name="twitter:image" content={img} />
        <meta name="theme-color" content="#0A0A0A" />
        <link rel="icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      </Head>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-signal focus:text-carbon focus:p-4 focus:font-semibold">Skip to main content</a>
      <Nav />
      <main id="main" tabIndex={-1} className={mainClassName}>{children}</main>
      <Footer />
      <StickyBar />
    </>
  )
}
