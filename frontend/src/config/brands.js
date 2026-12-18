// src/config/brands.js
export const BRAND_FLAGS = {
  haima:   { enabled: true, hideFrom: '2027-01-01T00:00:00+08:00' },
  changhe: { enabled: true, hideFrom: '2027-01-01T00:00:00+08:00' },
  // other brands later, e.g.  suzuki: { enabled: true },
}

export function isBrandActive(key) {
  const brand = BRAND_FLAGS[String(key).toLowerCase()]
  if (!brand) return true                      // brands not listed stay visible
  if (brand.enabled === false) return false    // manual off switch
  if (brand.hideFrom && Date.now() >= new Date(brand.hideFrom).getTime()) return false
  return true
}