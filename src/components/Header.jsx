import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import site, { navLinks } from '../lib/site'
import { useCart } from '../context/CartContext'
import { BagIcon } from './Icons'

const logo = site.blocks.header.settings.logoSrc

function CartButton() {
  const { count, setOpen } = useCart()
  return (
    <button className="relative flex h-6 w-6 items-center justify-center text-black" title="Go to cart" onClick={() => setOpen(true)}>
      <BagIcon className="h-6 w-6" />
      {count > 0 && (
        <span className="absolute -right-2 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-charcoal px-1 font-grotesk text-[11px] text-white">
          {count}
        </span>
      )}
    </button>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setMenuOpen(false), [location.pathname])
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 bg-mist">
      {/* Desktop */}
      <div className="mx-auto hidden h-[112px] max-w-[1240px] items-center px-4 desk:flex">
        <Link to="/" className="block w-[166px] shrink-0">
          <img src={logo} alt="TRINOVA" className="h-[52px] w-full object-contain object-left" />
        </Link>
        <nav className="ml-auto mr-16">
          <ul className="flex items-center gap-10">
            {navLinks.map((l) => (
              <li key={l.path}>
                <NavLink
                  to={l.path}
                  end
                  className={({ isActive }) => `nav-link font-grotesk text-[14px] leading-[1.4] text-black ${isActive ? 'active' : ''}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mr-4">
          <CartButton />
        </div>
      </div>

      {/* Mobile */}
      <div className="flex h-[98px] items-center gap-6 px-4 py-6 desk:hidden">
        <Link to="/" className="block w-[86px]">
          <img src={logo} alt="TRINOVA" className="h-[26px] w-full object-contain object-left" />
        </Link>
        <div className="ml-auto">
          <CartButton />
        </div>
        <button className="relative h-6 w-6" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
          <span className={`absolute left-0.5 right-0.5 top-[6px] h-[2px] bg-black transition-transform duration-300 ${menuOpen ? 'translate-y-[5px] rotate-45' : ''}`} />
          <span className={`absolute left-0.5 right-0.5 top-[11px] h-[2px] bg-black transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`absolute left-0.5 right-0.5 top-[16px] h-[2px] bg-black transition-transform duration-300 ${menuOpen ? '-translate-y-[5px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[98px] z-40 bg-mist transition-all duration-300 desk:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="flex flex-col items-end gap-8 px-4 pt-6">
          {navLinks.map((l) => (
            <li key={l.path}>
              <NavLink to={l.path} end className={({ isActive }) => `nav-link font-grotesk text-[14px] text-black ${isActive ? 'active' : ''}`}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
