import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { cdn } from '../lib/site'
import type { Project } from '../lib/projects'

export function ProjectCard({
  project,
  index,
  size = 'default',
}: {
  project: Project
  index: number
  size?: 'default' | 'wide'
}) {
  const image = project.cover ?? project.image
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group block rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
    >
      <article>
        <div
          className={`relative overflow-hidden rounded-[28px] bg-paper ${
            size === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/3.4]'
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
            style={{
              background: `radial-gradient(120% 80% at 50% 110%, ${project.accent}33, transparent 70%)`,
            }}
          />
          {image && (
            <img
              src={cdn(image, size === 'wide' ? 1400 : 900)}
              alt={project.imageAlt ?? project.title}
              loading="lazy"
              className="absolute inset-0 size-full object-contain p-6 sm:p-10 transition duration-700 ease-out group-hover:scale-[1.04]"
            />
          )}
          <span className="absolute left-5 top-5 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-medium text-ink">
            {project.category}
          </span>
          <span className="absolute right-5 top-5 text-xs font-medium text-ink/40 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 pt-5 px-1">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
              {project.title}
            </h3>
            <p className="text-ink/60 mt-0.5">{project.subtitle}</p>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 grid place-items-center size-11 shrink-0 rounded-full border border-ink/10 text-ink transition duration-300 group-hover:text-white group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:rotate-45"
            style={{ '--accent': project.accent } as React.CSSProperties}
          >
            <ArrowUpRight size={18} />
          </span>
        </div>
      </article>
    </Link>
  )
}
