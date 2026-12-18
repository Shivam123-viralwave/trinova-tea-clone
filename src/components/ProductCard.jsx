import { Link } from 'react-router-dom'
import { productPrice } from '../lib/site'
import { useCart } from '../context/CartContext'

/**
 * Product tile as used by the store blocks.
 * ratio: 'square' | 'landscape' | 'contain'; align: 'center' | 'left'; buttonOnHover: show "Add to bag" only on hover.
 */
export default function ProductCard({ product, ratio = 'square', align = 'center', buttonOnHover = false }) {
  const { add } = useCart()
  const aspect = ratio === 'landscape' ? 'aspect-[16/9]' : 'aspect-square'
  const fit = ratio === 'contain' ? 'object-contain border border-[#dadce0]' : 'object-cover'
  return (
    <div className={`group flex flex-col ${align === 'left' ? 'text-left' : 'text-center'}`}>
      <Link to={`/${product.slug}`} className={`relative block overflow-hidden ${aspect}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className={`h-full w-full ${fit} transition-transform duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]`}
        />
        {product.ribbon_text && (
          <span className="absolute left-0 top-2 bg-charcoal px-2.5 py-1.5 font-grotesk text-[13px] leading-[1.3] text-white">
            {product.ribbon_text}
          </span>
        )}
      </Link>
      <Link to={`/${product.slug}`} className="mt-4 font-grotesk text-[18px] leading-[1.4] text-ink">
        {product.title}
      </Link>
      <p className="mb-2 mt-1.5 font-grotesk text-[16px] leading-[1.4] text-ink">{productPrice(product)}</p>
      <button
        className={`btn-primary w-full ${
          buttonOnHover ? 'desk:pointer-events-none desk:opacity-0 desk:group-hover:pointer-events-auto desk:group-hover:opacity-100' : ''
        }`}
        onClick={() => add(product.id)}
      >
        Add to bag
      </button>
    </div>
  )
}
