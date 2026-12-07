import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../lib/projects'
import { site, pageMeta, cdn } from '../lib/site'

export const Route = createFileRoute('/')({
  component: PortfolioHome,
  head: () => pageMeta('Portfolio', site.description),
})

const disciplines = [
  'Mobile App Design',
  'Web Design',
  'UX Research',
  'AR Interfaces',
  'Brand Identity',
  'Prototyping',
  'Motion Design',
  'Usability Testing',
]

function PortfolioHome() {
  const [lead, ...rest] = projects
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-charcoal text-white">
        <img
          src={cdn('/img/cover-wave.png', 1600)}
          alt=""
          aria-hidden="true"
          className="animate-drift pointer-events-none absolute -right-[20%] top-1/2 -translate-y-1/2 w-[130%] max-w-none sm:w-[95%] sm:-right-[10%] opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/70 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-5 pt-20 pb-24 sm:pt-28 sm:pb-32 min-h-[80vh] flex flex-col justify-center">
          <p className="animate-rise inline-flex items-center gap-2 self-start rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-white/80 backdrop-blur">
            <span className="size-2 rounded-full bg-emerald-400" />
            Available for UI/UX roles across Australia
          </p>
          <h1
            className="animate-rise mt-8 text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
            style={{ animationDelay: '80ms' }}
          >
            Hi, I’m {site.name}.
            <br />
            <span className="text-gradient">I design</span> for
            <br className="sm:hidden" /> people.
          </h1>
          <p
            className="animate-rise mt-8 max-w-xl text-lg sm:text-xl text-white/75 leading-relaxed"
            style={{ animationDelay: '160ms' }}
          >
            {site.summary}
          </p>
          <div
            className="animate-rise mt-10 flex flex-wrap gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-6 py-3.5 font-medium hover:bg-white/90 transition"
            >
              View my work <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-medium hover:bg-white/10 transition"
            >
              About me
            </Link>
          </div>
          <a
            href="#work"
            className="hidden sm:inline-flex absolute bottom-8 left-5 items-center gap-2 text-sm text-white/50 hover:text-white"
          >
            <ArrowDown size={16} aria-hidden="true" /> Scroll to selected work
          </a>
        </div>
      </section>

      {/* Disciplines marquee */}
      <div className="border-b border-ink/5 bg-white overflow-hidden py-5">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-ink/50 font-medium">
          {[...disciplines, ...disciplines].map((d, i) => (
            <span key={i} className="flex items-center gap-10">
              {d}
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gradient-brand"
              />
            </span>
          ))}
        </div>
      </div>

      {/* Selected work */}
      <section
        id="work"
        aria-labelledby="featured-work"
        className="max-w-6xl mx-auto px-5 py-20 sm:py-28 scroll-mt-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet mb-3">
              Selected work
            </p>
            <h2
              id="featured-work"
              className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink max-w-2xl"
            >
              Apps, websites and identities — designed end to end.
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-medium text-ink hover:text-violet"
          >
            All {projects.length} projects{' '}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        {lead && (
          <div className="mb-14">
            <ProjectCard project={lead} index={0} size="wide" />
          </div>
        )}
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {rest.slice(0, 4).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i + 1} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/projects" className="contact-button">
            Explore all work <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* About teaser */}
      <section className="bg-paper">
        <div className="max-w-6xl mx-auto px-5 py-20 sm:py-28 grid gap-12 md:gap-16 md:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[36px] bg-gradient-brand opacity-80 blur-2xl"
            />
            <img
              src={cdn('/img/akshaya-portrait.jpg', 800)}
              alt={`Portrait of ${site.name}`}
              className="relative w-full aspect-[4/5] object-cover rounded-[28px]"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet mb-3">
              About me
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
              Self-taught start, user-centred mindset.
            </h2>
            <p className="mt-6 text-lg text-ink/70 leading-relaxed">
              I’m an engineer by training who got pulled into design through a
              curiosity for how people use digital products. That curiosity led
              me to explore design and digital tools, and then to a Master of
              Interaction Design at Monash University. Over about two years,
              I’ve worked across SaaS and education, designing and researching
              experiences that make complex systems easier to use.
            </p>
            <p className="mt-4 flex items-center gap-2 text-ink/60">
              <MapPin size={16} aria-hidden="true" /> {site.location}
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 font-medium text-ink hover:text-violet"
            >
              Experience, skills & CV{' '}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
