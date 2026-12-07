import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { pageMeta, site } from '../lib/site'

export const Route = createFileRoute('/contact')({
  component: Contact,
  head: () =>
    pageMeta(
      'Contact',
      'Get in touch with Akshaya about a UI/UX role, project or collaboration.',
    ),
})

function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-16 sm:py-24 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet mb-3">
          Contact
        </p>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-ink">
          Let’s work <span className="text-gradient">together</span>.
        </h1>
        <p className="mt-6 text-lg text-ink/65 leading-relaxed max-w-md">
          Have a role, project or idea in mind? Send me a message and I’ll get
          back to you.
        </p>
        <ul className="mt-10 space-y-4 text-ink">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-3 hover:text-violet break-all"
            >
              <span className="grid place-items-center size-10 rounded-full bg-paper">
                <Mail size={18} aria-hidden="true" />
              </span>
              {site.email}
            </a>
          </li>
          <li className="inline-flex items-center gap-3">
            <span className="grid place-items-center size-10 rounded-full bg-paper">
              <MapPin size={18} aria-hidden="true" />
            </span>
            {site.location}
          </li>
        </ul>
        <div className="mt-8 flex gap-3">
          {[
            ['LinkedIn', site.linkedin],
            ['Behance', site.behance],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium hover:bg-ink hover:text-white transition"
            >
              {label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <ContactForm />
    </div>
  )
}
