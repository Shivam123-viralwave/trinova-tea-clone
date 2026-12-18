import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import site, { productUnitAmount } from '../lib/site'

const CartContext = createContext(null)
const STORAGE_KEY = 'trinova-cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch {
      return []
    }
  })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(() => {
    const add = (productId, qty = 1) => {
      setItems((cur) => {
        const found = cur.find((i) => i.id === productId)
        if (found) return cur.map((i) => (i.id === productId ? { ...i, qty: i.qty + qty } : i))
        return [...cur, { id: productId, qty }]
      })
      setOpen(true)
    }
    const setQty = (productId, qty) =>
      setItems((cur) => (qty <= 0 ? cur.filter((i) => i.id !== productId) : cur.map((i) => (i.id === productId ? { ...i, qty } : i))))
    const remove = (productId) => setItems((cur) => cur.filter((i) => i.id !== productId))
    const lines = items.filter((i) => site.products[i.id]).map((i) => ({ ...i, product: site.products[i.id] }))
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const subtotal = lines.reduce((n, l) => n + l.qty * productUnitAmount(l.product), 0)
    return { lines, count, subtotal, add, setQty, remove, open, setOpen }
  }, [items, open])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)
