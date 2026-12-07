import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-24 text-center">
      <p className="text-8xl font-bold text-gradient">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 mb-8 text-ink/60">
        This page or project couldn’t be found.
      </p>
      <Link to="/projects" className="contact-button">
        Browse my work
      </Link>
    </div>
  )
}
