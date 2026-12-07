import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projectBySlug, projects } from '../../lib/projects'
import { cdn, pageMeta } from '../../lib/site'
import { hasToolIcons, ToolIcons } from '../../components/ToolIcons'

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const project = projectBySlug(params.slug)
    if (!project) throw notFound()
    return { slug: project.slug }
  },
  head: ({ loaderData }) => {
    const project = loaderData && projectBySlug(loaderData.slug)
    return project
      ? pageMeta(`${project.title} — ${project.subtitle}`, project.description)
      : {}
  },
  component: ProjectDetail,
})

function ProjectDetail() {
  const { slug } = Route.useLoaderData()
  const project = projectBySlug(slug)!
  const i = projects.indexOf(project)
  const next = projects[(i + 1) % projects.length]
  const prev = projects[(i - 1 + projects.length) % projects.length]

  return (
    <article>
      <header
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(180deg, ${project.accent}14 0%, transparent 100%)`,
        }}
      >
        <div className="max-w-6xl mx-auto px-5 pt-10 sm:pt-14 pb-12">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All work
          </Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p
                className="text-sm font-medium uppercase tracking-[0.2em] mb-4"
                style={{ color: project.accent }}
              >
                {project.category}
              </p>
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-ink uppercase">
                {project.title}
              </h1>
              <p className="mt-3 text-xl sm:text-2xl text-ink/60">
                {project.subtitle}
              </p>
            </div>
            <p className="text-lg text-ink/70 leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5">
        {project.image && (
          <figure className="rounded-[32px] bg-paper overflow-hidden">
            <img
              src={cdn(project.image, 1800)}
              alt={project.imageAlt ?? project.title}
              className="w-full max-h-[1400px] object-contain p-4 sm:p-12"
            />
          </figure>
        )}

        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_2fr]">
          <aside className="space-y-8 lg:sticky lg:top-24 self-start">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 mb-3">
                Role
              </h2>
              <p className="text-ink">{project.category}</p>
            </div>
            {project.tools.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 mb-3">
                  Tools
                </h2>
                {hasToolIcons(project.tools) ? (
                  <ToolIcons tools={project.tools} />
                ) : (
                  <ul className="flex flex-wrap gap-2">
                    {project.tools.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-ink/10 px-3 py-1 text-sm text-ink/80"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {project.tags.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 mb-3">
                  Focus
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-paper px-3 py-1 text-sm text-ink/80"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-white transition hover:-translate-y-0.5"
                style={{ background: project.accent }}
              >
                {project.linkLabel ?? 'Full case study on Behance'}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </aside>
          <div
            className="prose prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-ink prose-p:text-ink/75 prose-li:text-ink/75 prose-strong:text-ink"
            dangerouslySetInnerHTML={{ __html: project.html }}
          />
        </div>
      </div>

      <nav
        aria-label="More projects"
        className="border-t border-ink/5"
      >
        <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-2">
          <Link
            to="/projects/$slug"
            params={{ slug: prev.slug }}
            className="group py-10 sm:pr-8 flex flex-col gap-1 border-b sm:border-b-0 sm:border-r border-ink/5"
          >
            <span className="inline-flex items-center gap-2 text-sm text-ink/50">
              <ArrowLeft size={16} aria-hidden="true" /> Previous
            </span>
            <span className="text-2xl font-semibold text-ink group-hover:text-violet transition">
              {prev.title}
            </span>
          </Link>
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="group py-10 sm:pl-8 flex flex-col gap-1 sm:items-end text-right"
          >
            <span className="inline-flex items-center gap-2 text-sm text-ink/50">
              Next <ArrowRight size={16} aria-hidden="true" />
            </span>
            <span className="text-2xl font-semibold text-ink group-hover:text-violet transition">
              {next.title}
            </span>
          </Link>
        </div>
      </nav>
    </article>
  )
}
