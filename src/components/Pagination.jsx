import { ChevronLeft, ChevronRight } from './Icons'

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  return (
    <div className="mt-6 flex items-center justify-center gap-4 font-grotesk text-[11px] text-ink">
      <button aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)} className="p-1 disabled:opacity-40">
        <ChevronLeft className="h-5 w-5" />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          aria-label={`Go to page ${n}`}
          onClick={() => onChange(n)}
          className={`h-6 w-6 ${n === page ? 'underline underline-offset-2' : ''}`}
        >
          {n}
        </button>
      ))}
      <button aria-label="Next page" disabled={page === pages} onClick={() => onChange(page + 1)} className="p-1 disabled:opacity-40">
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}
