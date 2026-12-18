import { useState } from 'react'
import { productList, productPrice } from '../../lib/site'
import { useCart } from '../../context/CartContext'
import ProductCard from '../ProductCard'
import Pagination from '../Pagination'
import Reveal from '../Reveal'

const PER_PAGE = 4

function QuantityPicker({ value, onChange }) {
  const box = 'flex h-10 w-10 items-center justify-center border border-[#dadce0] bg-white font-grotesk text-[14px] text-ink'
  return (
    <div className="flex">
      <button className={box} aria-label="Decrease quantity" onClick={() => onChange(Math.max(1, value - 1))}>
        -
      </button>
      <input
        aria-label="Quantity"
        className={`${box} border-x-0 text-center outline-none`}
        value={value}
        onChange={(e) => onChange(Math.max(1, parseInt(e.target.value, 10) || 1))}
      />
      <button className={box} aria-label="Increase quantity" onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

/**
 * Single product block. On Home it is the centred "featured product" (landscape image);
 * on product pages it is the left-aligned detail view (contained image) with "Curated Pairings".
 */
export default function ProductBlock({ id, block, product }) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [page, setPage] = useState(1)
  const featured = block.imageRatio === 'landscape'
  const center = block.settings?.styles?.textAlign === 'center'
  const pages = Math.ceil(productList.length / PER_PAGE)
  const related = productList.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const description = product.description

  return (
    <section id={id} className="relative" style={{ background: block.background?.color }}>
      <Reveal
        animation={block.animation}
        className={`mx-auto max-w-[1256px] px-4 ${featured ? 'py-4 desk:py-8' : 'py-14 desk:py-[100px]'}`}
      >
        <div className="grid grid-cols-1 gap-8 desk:grid-cols-2 desk:gap-[84px]">
          <div className={featured ? '' : 'border border-[#dadce0]'}>
            <img
              src={product.images[0]?.url || product.thumbnail}
              alt={product.title}
              className={`w-full ${featured ? 'aspect-[4/3] object-cover' : 'aspect-square object-contain'}`}
            />
          </div>
          <div className={`flex flex-col ${center ? 'items-center text-center' : 'items-start text-left'}`}>
            <h1 className="font-grotesk text-[22px] font-normal leading-[1.3] text-ink desk:text-[28px]">{product.title}</h1>
            {featured && product.subtitle && (
              <p className="mt-1.5 font-grotesk text-[17px] leading-[1.4] text-ink desk:text-[18px]">{product.subtitle}</p>
            )}
            <p className={`font-grotesk text-[16px] text-ink ${featured ? 'mt-6' : 'mt-2'}`}>{productPrice(product)}</p>
            <div className="mt-8">
              <QuantityPicker value={qty} onChange={setQty} />
            </div>
            <button className="btn-primary mt-7" onClick={() => add(product.id, qty)}>
              Add to bag
            </button>
            <div
              className="mt-14 font-grotesk text-[16px] leading-[1.75] text-ink [&_p]:m-0"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>
        </div>

        <h2
          className={`mt-16 font-grotesk text-[22px] font-normal leading-[1.3] text-ink desk:mt-20 desk:text-[28px] ${
            center ? 'text-center' : 'text-left'
          }`}
        >
          {featured ? 'You may also like' : 'Curated Pairings for You'}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 desk:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} ratio={featured ? 'landscape' : 'contain'} align={center ? 'center' : 'left'} />
          ))}
        </div>
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Reveal>
    </section>
  )
}
