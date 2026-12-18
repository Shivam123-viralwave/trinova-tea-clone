import { useEffect, useRef, useState } from 'react'

/** Becomes true once the element scrolls into view (one-shot), like the original's reveal-on-scroll. */
export default function useInView(options = { threshold: 0.05, rootMargin: '0px 0px -5% 0px' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])
  return [ref, inView]
}
