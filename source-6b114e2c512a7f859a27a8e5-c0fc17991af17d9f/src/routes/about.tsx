import { createFileRoute, Link } from '@tanstack/react-router'
import { allEducations, allJobs } from 'content-collections'
import {
  ArrowRight,
  BookOpen,
  Compass,
  Mail,
  Phone,
  Scissors,
  Sparkles,
} from 'lucide-react'
import { chronologicalEntries, formatMonth } from '../lib/chronology'
import { cdn, pageMeta, site } from '../lib/site'

export const Route = createFileRoute('/about')({
  component: About,
  head: () =>
    pageMeta(
      'About',
      'About Akshaya — background, interests, work experience, education, skills and tools.',
    ),
})

const interests = [
  {
    icon: Scissors,
    title: 'Crocheting',
    body: 'It teaches patience, precision and an eye for detail — all of which I carry into my design process.',
  },
  {
    icon: BookOpen,
    title: 'Journaling',
    body: 'A way to organise my thoughts, capture ideas and discover more about myself.',
  },
  {
    icon: Compass,
    title: 'Travelling',
    body: 'Exploring new places, meeting people from different backgrounds and experiencing local cultures sparks fresh design approaches.',
  },
  {
    icon: Sparkles,
    title: 'Everyday discoveries',
    body: 'A hidden café, a new recipe, a spontaneous creative project — curiosity is a way of living for me.',
  },
]

function range(start: string, end?: string) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
}

function About() {
  return (
    <div>
      {/* Intro */}
      <section className="max-w-6xl mx-auto px-5 py-16 sm:py-24 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -left-6 -top-6 size-40 rounded-full bg-charcoal"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 -bottom-6 size-56 rounded-full bg-gradient-brand opacity-90 blur-xl"
          />
          <img
            src={cdn('/img/akshaya-portrait.jpg', 900)}
            alt={`Portrait of ${site.name}`}
            className="relative w-full max-w-md aspect-[4/5] object-cover rounded-[28px] shadow-2xl"
          />
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet mb-3">
            About me
          </p>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-ink">
            Hello, I’m {site.name}.
          </h1>
          <div className="mt-8 space-y-5 text-lg text-ink/70 leading-relaxed">
            <p>
              I’m an engineer by training who got pulled into design through a
              curiosity for how people use digital products. That curiosity led
              me to explore design and digital tools, and then to a Master of
              Interaction Design at Monash University.
            </p>
            <p>
              Over about two years, I’ve worked across SaaS and education,
              designing and researching experiences that make complex systems
              easier to use. My engineering mindset helps me think in systems,
              work closely with developers and ground decisions in evidence.
            </p>
            <p>
              Now I’m evolving into an AI experience designer, focused on
              shaping how people interact with intelligent and agentic products.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="contact-button">
              Get in touch <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 font-medium text-ink hover:bg-ink/5"
            >
              See my work
            </Link>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="grain bg-charcoal text-white">
        <div className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/50 mb-3">
            Interests
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Curiosity shapes how I design — with empathy, creativity and
            openness.
          </h2>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {interests.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-3xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition"
              >
                <span className="grid place-items-center size-11 rounded-full bg-gradient-brand">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-white/65 leading-relaxed">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CV */}
      <section
        aria-labelledby="cv"
        className="max-w-6xl mx-auto px-5 py-20 sm:py-24"
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet mb-3">
          CV
        </p>
        <h2
          id="cv"
          className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink"
        >
          Experience & education
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-14">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 mb-6">
                Work experience
              </h3>
              <ol className="relative border-l border-ink/10 space-y-10">
                {chronologicalEntries(allJobs).map((job) => (
                  <li key={job._meta.path} className="pl-8 relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[7px] top-1.5 size-3.5 rounded-full bg-gradient-brand ring-4 ring-white"
                    />
                    <p className="text-sm text-ink/50">
                      {range(job.startDate, job.endDate)}
                    </p>
                    <h4 className="mt-1 text-xl font-semibold text-ink">
                      {job.jobTitle}
                    </h4>
                    <p className="text-ink/70 font-medium">
                      {job.company}
                      {job.location ? ` · ${job.location}` : ''}
                    </p>
                    <p className="mt-3 text-ink/70">{job.summary}</p>
                    <div
                      className="prose max-w-none prose-p:text-ink/70 prose-p:my-1 prose-ul:my-2 prose-li:text-ink/70 prose-li:my-1 prose-li:marker:text-violet"
                      dangerouslySetInnerHTML={{ __html: job.html }}
                    />
                    {job.tags.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {job.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full bg-paper px-3 py-1 text-xs text-ink/70"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 mb-6">
                Education
              </h3>
              <ul className="divide-y divide-ink/5 rounded-3xl border border-ink/10">
                {chronologicalEntries(allEducations).map((e) => (
                  <li
                    key={e._meta.path}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold text-ink">{e.summary}</p>
                      <p className="text-ink/60">{e.school}</p>
                    </div>
                    <p className="text-sm text-ink/50 shrink-0">
                      {range(e.startDate, e.endDate)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-10">
            <div className="rounded-3xl bg-paper p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 mb-5">
                Skills
              </h3>
              <ul className="flex flex-wrap gap-2">
                {site.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-white px-3 py-1.5 text-sm text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-paper p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 mb-5">
                Tools
              </h3>
              <ul className="flex flex-wrap gap-2">
                {site.tools.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-white px-3 py-1.5 text-sm text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-charcoal text-white p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-5">
                Contact
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 hover:underline break-all"
                  >
                    <Mail size={16} aria-hidden="true" /> {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-2 hover:underline"
                  >
                    <Phone size={16} aria-hidden="true" /> {site.phone}
                  </a>
                </li>
                <li className="flex gap-4 pt-2">
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={site.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    Behance
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
