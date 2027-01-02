import { cities, site } from '../data/site'

const routes = ['', '/truck-lettering', '/commercial', '/trade', '/personal', '/work', '/about', '/quote', '/privacy', ...cities.map(c => `/areas/${c.slug}`)]

export async function getServerSideProps({ res }) {
  // Omit lastmod unless sourced from the actual date of a significant page update.
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${site.url}${r}</loc></url>`).join('\n')}\n</urlset>`
  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate')
  res.write(xml)
  res.end()
  return { props: {} }
}
export default function Sitemap() { return null }
