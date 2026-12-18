import { useMemo, useState } from 'react'
import { productList, productUnitAmount } from '../../lib/site'
import ProductCard from '../ProductCard'
import Pagination from '../Pagination'
import Reveal from '../Reveal'
import { ChevronDown } from '../Icons'

const SORTS = {
  default: { label: 'Default', fn: (a, b) => a.order - b.order },
  priceLTH: { label: 'Price (low to high)', fn: (a, b) => productUnitAmount(a) - productUnitAmount(b) },
  priceHTL: { label: 'Price (high to low)', fn: (a, b) => productUnitAmount(b) - productUnitAmount(a) },
  recent: { label: 'Most recent', fn: (a, b) => new Date(b.updated_at) - new Date(a.updated_at) },
}

/** "All products" grid (Shop page): 5 columns, sort menu, pagination, hover-reveal buttons. */
export default function ProductListBlock({ id, block }) {
  const perPage = block.productsPerPage || 5
  const [sort, setSort] = useState('default')
  const [page, setPage] = useState(1)
  const sorted = useMemo(() => [...productList].sort(SORTS[sort].fn), [sort])
  const pages = Math.ceil(sorted.length / perPage)
  const visible = sorted.slice((page - 1) * perPage, page * perPage)

  return (
    <section id={id} className="relative" style={{ background: block.background?.color }}>
      <Reveal animation={block.animation} className="mx-auto max-w-[1256px] px-4 py-4 desk:py-8">
        <div className="mb-6 flex items-center justify-end gap-2 font-grotesk text-[14px] text-black" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <label htmlFor={`${id}-sort`}>Sort by:</label>
          <div className="relative">
            <select
              id={`${id}-sort`}
              value={sort}
              onChange={(e) => {
                setSort(e.target.value)
                setPage(1)
              }}
              className="h-[30px] w-[200px] appearance-none border border-black bg-transparent pl-3 pr-8 text-[14px] outline-none"
            >
              {Object.entries(SORTS).map(([k, s]) => (
                <option key={k} value={k}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 desk:grid-cols-5" style={{ columnGap: block.desktop?.columnGap }}>
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} ratio="square" buttonOnHover />
          ))}
        </div>
        <div className="mt-12">
          <Pagination page={page} pages={pages} onChange={setPage} />
        </div>
      </Reveal>
    </section>
  )
}
