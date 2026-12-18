import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 bg-mist px-4 text-center font-grotesk text-ink">
      <h1 className="text-[52px] leading-tight">404</h1>
      <p className="text-[16px]">This page could not be found.</p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </section>
  )
}
