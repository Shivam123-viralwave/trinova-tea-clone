import site from '../lib/site'
import LayoutBlock from './blocks/LayoutBlock'
import ProductListBlock from './blocks/ProductListBlock'
import ProductBlock from './blocks/ProductBlock'

export default function BlockRenderer({ id, product }) {
  const block = site.blocks[id]
  if (!block) return null
  switch (block.type) {
    case 'BlockLayout':
      return <LayoutBlock id={id} block={block} />
    case 'BlockEcommerceProductList':
      return <ProductListBlock id={id} block={block} />
    case 'BlockEcommerceProduct': {
      const p = product || site.products[block.product?.id]
      return p ? <ProductBlock id={id} block={block} product={p} /> : null
    }
    default:
      return null
  }
}
