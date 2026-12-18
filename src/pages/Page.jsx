import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { pagesBySlug, productsBySlug } from '../lib/site'
import BlockRenderer from '../components/BlockRenderer'
import NotFound from './NotFound'

/** Renders a builder page (or a product page) by its URL slug. */
export default function Page() {
  const { slug = '' } = useParams()
  const page = pagesBySlug[slug]
  const product = !page ? productsBySlug[slug] : null

  useEffect(() => {
    document.title = page ? page.name : product ? product.seo_settings?.title || product.title : 'Page not found'
    window.scrollTo(0, 0)
  }, [page, product])

  if (page) {
    return page.blocks.map((id) => <BlockRenderer key={`${slug}-${id}`} id={id} />)
  }
  if (product) {
    return <BlockRenderer key={product.id} id="zxZk3-" product={product} />
  }
  return <NotFound />
}
