import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="section-wrap text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="m-0 text-5xl font-extrabold text-navy">Page not found</h1>
      <p className="mx-auto my-4 max-w-md text-muted">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  )
}
