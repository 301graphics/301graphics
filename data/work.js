// Portfolio catalog. No client names by design.
// Camera originals live in /public/photos and are sized on request by the image optimizer.
// The seven 2026 photos in /public/work are already web-sized.
export const photo = (id, w) => `/_next/image?url=${encodeURIComponent(`/photos/${id}.jpg`)}&w=${w}&q=75`
// category: fleet | vehicle | personal | windows | walls | interiors | floors | specialty
export const work = [
  { id: 'reefer-trailer-side-wrap', src: '/work/reefer-trailer-side-wrap.jpg', small: '/work/reefer-trailer-side-wrap-s.jpg', w: 1500, h: 1125, category: 'fleet', caption: 'Side wrap, refrigerated trailer', tag: 'Fleet program' },
  { id: 'bronco-raptor-iridescent-letters', src: '/work/bronco-raptor-iridescent-letters.jpg', small: '/work/bronco-raptor-iridescent-letters-s.jpg', w: 1080, h: 1080, category: 'personal', caption: 'Iridescent grille lettering, Bronco Raptor', tag: 'Accents' },
  { id: 'trailer-wrap-full-side', src: '/work/trailer-wrap-full-side.jpg', small: '/work/trailer-wrap-full-side-s.jpg', w: 1500, h: 1125, category: 'fleet', caption: 'Trailer wrap, full side', tag: 'Fleet program' },
  { id: 'trailer-rear-door-graphics', src: '/work/trailer-rear-door-graphics.jpg', small: '/work/trailer-rear-door-graphics-s.jpg', w: 1125, h: 1500, category: 'fleet', caption: 'Rear door graphics, refrigerated trailer', tag: 'Fleet' },
  { id: 'trailer-wrap-side-detail', src: '/work/trailer-wrap-side-detail.jpg', small: '/work/trailer-wrap-side-detail-s.jpg', w: 1500, h: 1125, category: 'fleet', caption: 'Trailer wrap, side detail', tag: 'Fleet' },
  { id: 'bronco-raptor-grab-bar-stripe', src: '/work/bronco-raptor-grab-bar-stripe.jpg', small: '/work/bronco-raptor-grab-bar-stripe-s.jpg', w: 1080, h: 1080, category: 'personal', caption: 'Grab handle accent stripe, Bronco Raptor', tag: 'Accents' },
  { id: 'bronco-raptor-grille-letters', src: '/work/bronco-raptor-grille-letters.jpg', small: '/work/bronco-raptor-grille-letters-s.jpg', w: 1080, h: 1080, category: 'personal', caption: 'Color-shift lettering, straight on', tag: 'Accents' },
  { id: 'coach-bus-full-wrap', src: photo('coach-bus-full-wrap', 1920), small: photo('coach-bus-full-wrap', 828), w: 2048, h: 1536, category: 'fleet', caption: 'Full wrap, 45-foot coach', tag: 'Transit' },
  { id: 'box-truck-full-wrap', src: photo('box-truck-full-wrap', 1920), small: photo('box-truck-full-wrap', 828), w: 4032, h: 3024, category: 'fleet', caption: 'Full wrap, 26-foot box truck', tag: 'Fleet' },
  { id: 'crew-cab-fleet-decals', src: photo('crew-cab-fleet-decals', 1920), small: photo('crew-cab-fleet-decals', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Cab graphics across a matched fleet', tag: 'Fleet program' },
  { id: 'shuttle-bus-partial-wrap', src: photo('shuttle-bus-partial-wrap', 1920), small: photo('shuttle-bus-partial-wrap', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Partial wrap, passenger shuttle', tag: 'Transit' },
  { id: 'fleet-pickup-partial-wrap', src: photo('fleet-pickup-partial-wrap', 1920), small: photo('fleet-pickup-partial-wrap', 828), w: 4032, h: 3024, category: 'fleet', caption: 'Partial wrap with printed accent panel', tag: 'Fleet' },
  { id: 'service-truck-partial-wrap', src: photo('service-truck-partial-wrap', 1920), small: photo('service-truck-partial-wrap', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Partial wrap, service pickup with cap', tag: 'Fleet' },
  { id: 'motorhome-graphics', src: photo('motorhome-graphics', 1920), small: photo('motorhome-graphics', 828), w: 5712, h: 4284, category: 'vehicle', caption: 'Class C motorhome stripe package', tag: 'Specialty vehicle' },
  { id: 'warehouse-building-lettering', src: photo('warehouse-building-lettering', 1920), small: photo('warehouse-building-lettering', 828), w: 4032, h: 3024, category: 'walls', caption: 'Building-front lettering, corrugated steel', tag: 'Architectural' },
  { id: 'exterior-mural-panels', src: photo('exterior-mural-panels', 1920), small: photo('exterior-mural-panels', 828), w: 4284, h: 5712, category: 'walls', caption: 'Printed exterior mural on composite panels', tag: 'Architectural' },
  { id: 'office-art-panels', src: photo('office-art-panels', 1920), small: photo('office-art-panels', 828), w: 5712, h: 4284, category: 'interiors', caption: 'Mounted art panel series, corporate office', tag: 'Interiors' },
  { id: 'event-window-graphics', src: photo('event-window-graphics', 1920), small: photo('event-window-graphics', 828), w: 4284, h: 5712, category: 'windows', caption: 'Event window graphics, second surface', tag: 'Retail & events' },
  { id: 'curved-wall-wrap-corporate', src: photo('curved-wall-wrap-corporate', 1920), small: photo('curved-wall-wrap-corporate', 828), w: 4284, h: 5712, category: 'walls', caption: 'Curved wall wrap, corporate headquarters', tag: 'Interiors' },
  { id: 'van-full-wrap', src: photo('van-full-wrap', 1920), small: photo('van-full-wrap', 828), w: 4032, h: 3024, category: 'vehicle', caption: 'Full wrap, cargo van', tag: 'Commercial vehicle' },
  { id: 'corporate-wall-lettering', src: photo('corporate-wall-lettering', 1920), small: photo('corporate-wall-lettering', 828), w: 5712, h: 4284, category: 'walls', caption: 'Dimensional-look wall lettering', tag: 'Interiors' },
  { id: 'textured-wall-wrap-exterior', src: photo('textured-wall-wrap-exterior', 1920), small: photo('textured-wall-wrap-exterior', 828), w: 5712, h: 4284, category: 'walls', caption: 'Printed stone texture, exterior wall', tag: 'Architectural' },
  { id: 'court-floor-graphics', src: photo('court-floor-graphics', 1920), small: photo('court-floor-graphics', 828), w: 4284, h: 5712, category: 'floors', caption: 'Hardwood court floor graphics', tag: 'Floors' },
  { id: 'locker-bank-wrap', src: photo('locker-bank-wrap', 1920), small: photo('locker-bank-wrap', 828), w: 5712, h: 4284, category: 'walls', caption: 'Full wrap, athletic locker bank', tag: 'Specialty' },
  { id: 'pickup-fleet-decals', src: photo('pickup-fleet-decals', 1920), small: photo('pickup-fleet-decals', 828), w: 4032, h: 3024, category: 'fleet', caption: 'Fleet decals, crew-cab pickup', tag: 'Fleet' },
  { id: 'cargo-van-full-wrap', src: photo('cargo-van-full-wrap', 1920), small: photo('cargo-van-full-wrap', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Full wrap, high-roof cargo van', tag: 'Fleet' },
  { id: 'clinic-window-graphics', src: photo('clinic-window-graphics', 1920), small: photo('clinic-window-graphics', 828), w: 4284, h: 5712, category: 'windows', caption: 'Interior window branding, medical clinic', tag: 'Windows' },
  { id: 'warehouse-wall-mural', src: photo('warehouse-wall-mural', 1920), small: photo('warehouse-wall-mural', 828), w: 5712, h: 4284, category: 'walls', caption: 'Wayfinding wall mural, fulfillment center', tag: 'Walls' },
  { id: 'promaster-van-wrap', src: photo('promaster-van-wrap', 1920), small: photo('promaster-van-wrap', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Full wrap, ProMaster van', tag: 'Fleet' },
  { id: 'day-cab-truck-graphics', src: photo('day-cab-truck-graphics', 1920), small: photo('day-cab-truck-graphics', 828), w: 4284, h: 5712, category: 'fleet', caption: 'Cab graphics, day-cab tractor', tag: 'Fleet' },
  { id: 'school-gym-mural', src: photo('school-gym-mural', 1920), small: photo('school-gym-mural', 828), w: 3024, h: 4032, category: 'walls', caption: 'Painted-block gym mural wrap', tag: 'Walls' },
  { id: 'interior-branding-panel', src: photo('interior-branding-panel', 1920), small: photo('interior-branding-panel', 828), w: 5712, h: 4284, category: 'interiors', caption: 'Backlit interior branding panel', tag: 'Interiors' },
  { id: 'custom-bus-wrap', src: photo('custom-bus-wrap', 1920), small: photo('custom-bus-wrap', 828), w: 4284, h: 5712, category: 'vehicle', caption: 'Custom full wrap, activity bus', tag: 'Specialty vehicle' },
  { id: 'pickup-door-graphics', src: photo('pickup-door-graphics', 1920), small: photo('pickup-door-graphics', 828), w: 4032, h: 3024, category: 'fleet', caption: 'Door and bed graphics, work pickup', tag: 'Fleet' },
  { id: 'museum-panel-graphic', src: photo('museum-panel-graphic', 1920), small: photo('museum-panel-graphic', 828), w: 4284, h: 5712, category: 'interiors', caption: 'Large-format exhibit panel', tag: 'Interiors' },
  { id: 'parcel-locker-finish', src: photo('parcel-locker-finish', 1920), small: photo('parcel-locker-finish', 828), w: 5712, h: 4284, category: 'specialty', caption: 'Full wrap, parcel locker bank', tag: 'Specialty' },
  { id: 'shuttle-partial-wrap', src: photo('shuttle-partial-wrap', 1920), small: photo('shuttle-partial-wrap', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Partial wrap, passenger shuttle', tag: 'Transit' },
  { id: 'retail-display-graphics', src: photo('retail-display-graphics', 1920), small: photo('retail-display-graphics', 828), w: 4284, h: 5712, category: 'interiors', caption: 'Retail display and fixture graphics', tag: 'Retail' },
  { id: 'transit-van-full-wrap', src: photo('transit-van-full-wrap', 1920), small: photo('transit-van-full-wrap', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Full wrap, Transit van', tag: 'Fleet' },
  { id: 'entrance-architectural-graphics', src: photo('entrance-architectural-graphics', 1920), small: photo('entrance-architectural-graphics', 828), w: 4032, h: 3024, category: 'walls', caption: 'Entrance canopy and column graphics', tag: 'Architectural' },
  { id: 'sedan-fleet-decals', src: photo('sedan-fleet-decals', 1920), small: photo('sedan-fleet-decals', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Fleet decals, sedan', tag: 'Fleet' },
  { id: 'work-truck-lettering', src: photo('work-truck-lettering', 1920), small: photo('work-truck-lettering', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Cut-vinyl lettering, work truck', tag: 'Fleet' },
  { id: 'shuttle-bus-wrap', src: photo('shuttle-bus-wrap', 1920), small: photo('shuttle-bus-wrap', 828), w: 5712, h: 4284, category: 'fleet', caption: 'Partial wrap, senior-living shuttle', tag: 'Transit' },
  { id: 'shuttle-bus-rear-graphics', src: photo('shuttle-bus-rear-graphics', 1920), small: photo('shuttle-bus-rear-graphics', 828), w: 4284, h: 5712, category: 'fleet', caption: 'Rear panel graphics, shuttle', tag: 'Transit' },
  { id: 'storefront-window-perf', src: photo('storefront-window-perf', 1920), small: photo('storefront-window-perf', 828), w: 4032, h: 3024, category: 'windows', caption: 'Perforated window graphics, storefront', tag: 'Windows' },
  { id: 'bronco-accent-stripes', src: photo('bronco-accent-stripes', 1920), small: photo('bronco-accent-stripes', 828), w: 4284, h: 5712, category: 'personal', caption: 'Accent stripes, SUV', tag: 'Personal' },
  { id: 'amphitheater-wall-graphics', src: photo('amphitheater-wall-graphics', 1920), small: photo('amphitheater-wall-graphics', 828), w: 5712, h: 4284, category: 'walls', caption: 'Stage wall graphics, outdoor amphitheater', tag: 'Architectural' },
  { id: 'exterior-mural-wrap', src: photo('exterior-mural-wrap', 1920), small: photo('exterior-mural-wrap', 828), w: 4284, h: 5712, category: 'walls', caption: 'Exterior mural wrap, restaurant', tag: 'Architectural' },
  { id: 'decorative-window-film-interior', src: photo('decorative-window-film-interior', 1920), small: photo('decorative-window-film-interior', 828), w: 3024, h: 4032, category: 'windows', caption: 'Decorative window film, restaurant interior', tag: 'Windows' },
  { id: 'storefront-graphics-exterior', src: photo('storefront-graphics-exterior', 1920), small: photo('storefront-graphics-exterior', 828), w: 4284, h: 5712, category: 'windows', caption: 'Storefront window graphics, exterior', tag: 'Windows' },
]

export const categories = [
  { key: 'all', label: 'All work' },
  { key: 'fleet', label: 'Fleet' },
  { key: 'vehicle', label: 'Vehicles', match: ['vehicle', 'personal'] },
  { key: 'windows', label: 'Storefront & windows' },
  { key: 'walls', label: 'Walls & architectural' },
  { key: 'interiors', label: 'Interiors & retail', match: ['interiors', 'floors', 'specialty'] },
]

export function byId(id) { return work.find(w => w.id === id) }

// srcSet with the real width of every file, so each screen downloads the smallest one that fills its slot.
const sized = (p) => p.src.startsWith('/_next/image')
export function srcSetOf(p) {
  if (sized(p)) return [828, 1200, 1920].map(w => `${photo(p.id, w)} ${w}w`).join(', ')
  return `${p.small} ${p.w >= p.h ? 800 : Math.round(800 * p.w / p.h)}w, ${p.src} ${p.w}w`
}
export function pick(ids) { return ids.map(byId).filter(Boolean) }
