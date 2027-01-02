// Capture only known campaign fields; do not send contact details to analytics.
const KEYS = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid']
const STORAGE_KEY = '301graphics_quote_attribution'
export function readQuoteAttribution() {
  if (typeof window === 'undefined') return {}
  const search = new URLSearchParams(window.location.search)
  const current = Object.fromEntries(KEYS.flatMap(k=>{
    const vals=search.getAll(k)
    if (vals.length!==1) return []
    const value=vals[0].trim()
    return value && !/[\u0000-\u001f\u007f<>]/.test(value) ? [[k,value.slice(0,k.endsWith('clid')||k.endsWith('braid')?256:150)]] : []
  }))
  try {
    if (KEYS.some(k=>search.has(k))) {
      window.sessionStorage.setItem(STORAGE_KEY,JSON.stringify(current))
      return current
    }
    const saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY)||'{}')
    return Object.fromEntries(KEYS.filter(k=>typeof saved[k]==='string' && !/[\u0000-\u001f\u007f<>]/.test(saved[k])).map(k=>[k,saved[k].slice(0,k.endsWith('clid')||k.endsWith('braid')?256:150)]))
  } catch (_) { return current }
}

// Match the Ads project's labelled QA convention, not ordinary leads.
export const isQuoteInternalTest = (tags, details) => ['prelaunch_test','mobile_qa','prelaunch_retest'].includes(tags?.utm_content) &&
  typeof details === 'string' && details.startsWith('TEST-301-')
