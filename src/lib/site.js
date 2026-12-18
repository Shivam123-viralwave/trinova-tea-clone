import site from '../data/site.json'

export default site

export const pagesBySlug = Object.fromEntries(
  Object.values(site.pages).map((p) => [p.slug === 'home' ? '' : p.slug, p]),
)

export const productList = site.productOrder.map((id) => site.products[id])
export const productsBySlug = Object.fromEntries(productList.map((p) => [p.slug, p]))

/** Header navigation (visible items only), resolved to { label, path }. */
export const navLinks = site.nav
  .filter((n) => !n.isHidden)
  .map((n) => {
    const page = site.allPages[n.linkedPageId]
    return { label: page.name, path: page.slug === 'home' ? '/' : `/${page.slug}` }
  })

export function formatPrice(variant) {
  const price = variant.prices[0]
  const amount = (price.sale_amount ?? price.amount) / 100
  return `₹${amount.toFixed(2)}`
}

export function productPrice(product) {
  return formatPrice(product.variants[0])
}

export function productUnitAmount(product) {
  const p = product.variants[0].prices[0]
  return (p.sale_amount ?? p.amount) / 100
}
