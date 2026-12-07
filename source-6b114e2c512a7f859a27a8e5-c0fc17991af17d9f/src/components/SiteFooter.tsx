import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-6xl mx-auto px-5 py-16 grid gap-10 md:grid-cols-[1.4fr_1fr] items-end">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-white/50 mb-4">
            Open to opportunities
          </p>
          <p className="text-3xl sm:text-5xl font-semibold leading-tight">
            Let’s design something{' '}
            <span className="text-gradient">people love</span> to use.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-ink px-6 py-3 font-medium hover:bg-white/90 transition"
          >
            Start a conversation <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-3 text-white/80 md:justify-self-end">
          <li>
            <a className="hover:text-white" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <a
              className="hover:text-white"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </li>
          <li>
            <a
              className="hover:text-white"
              href={site.behance}
              target="_blank"
              rel="noopener noreferrer"
            >
              Behance ↗
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-5 py-6 text-sm text-white/50">
          © {new Date().getFullYear()} {site.fullName} · {site.role} ·{' '}
          {site.location}
        </p>
      </div>
    </footer>
  )
}
