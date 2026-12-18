import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { productPrice } from '../lib/site'

export default function CartDrawer() {
  const { lines, subtotal, setQty, remove, open, setOpen } = useCart()
  const [notice, setNotice] = useState(false)
  return (
    <div className={`fixed inset-0 z-[90] ${open ? 'visible' : 'invisible'}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-white font-grotesk text-ink shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="Shopping bag"
      >
        <div className="flex items-center justify-between border-b border-[#dadce0] px-6 py-5">
          <h2 className="text-[22px]">Shopping bag</h2>
          <button className="text-3xl leading-none" aria-label="Close" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 && <p className="py-10 text-center text-[16px] text-[#727586]">Your bag is empty</p>}
          {lines.map(({ id, qty, product }) => (
            <div key={id} className="flex gap-4 border-b border-[#f2f3f6] py-5">
              <Link to={`/${product.slug}`} onClick={() => setOpen(false)} className="h-20 w-20 shrink-0">
                <img src={product.thumbnail} alt={product.title} className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <p className="text-[15px] leading-snug">{product.title}</p>
                <p className="mt-1 text-[14px]">{productPrice(product)}</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex border border-[#dadce0]">
                    <button className="h-8 w-8" aria-label="Decrease" onClick={() => setQty(id, qty - 1)}>
                      -
                    </button>
                    <span className="flex h-8 w-8 items-center justify-center text-[14px]">{qty}</span>
                    <button className="h-8 w-8" aria-label="Increase" onClick={() => setQty(id, qty + 1)}>
                      +
                    </button>
                  </div>
                  <button className="text-[13px] underline" onClick={() => remove(id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-[#dadce0] px-6 py-5">
          <div className="mb-4 flex justify-between text-[16px]">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <button className="btn-primary w-full disabled:opacity-40" disabled={!lines.length} onClick={() => setNotice(true)}>
            Checkout
          </button>
          {notice && (
            <p className="mt-3 text-[13px] text-[#727586]">
              Checkout isn&apos;t connected yet. Hook this button up to your payment provider (Razorpay, Stripe, etc.).
            </p>
          )}
        </div>
      </aside>
    </div>
  )
}
