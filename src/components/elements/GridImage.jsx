import { useEffect, useState } from 'react'

export default function GridImage({ element }) {
  const [open, setOpen] = useState(false)
  const { settings, desktop } = element
  const lightbox = settings.clickAction === 'lightbox'

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div
        className={`grid-image hover-zoom ${lightbox ? 'cursor-pointer' : ''}`}
        style={{
          '--radius': desktop.borderRadius || 0,
          boxShadow: element.layoutVars?.['--box-shadow'],
        }}
        title={settings.alt}
        onClick={lightbox ? () => setOpen(true) : undefined}
      >
        <img src={element.src} alt={settings.alt || ''} loading="lazy" />
      </div>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-6"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-label={settings.alt}
        >
          <button
            className="absolute right-6 top-5 text-4xl leading-none text-white"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          <img src={element.src} alt={settings.alt || ''} className="max-h-[90vh] max-w-[90vw] object-contain" />
        </div>
      )}
    </>
  )
}
