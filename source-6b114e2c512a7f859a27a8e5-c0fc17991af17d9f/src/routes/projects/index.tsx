import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ProjectCard } from '../../components/ProjectCard'
import { categories, projects } from '../../lib/projects'
import { pageMeta } from '../../lib/site'

export const Route = createFileRoute('/projects/')({
  component: Projects,
  head: () =>
    pageMeta(
      'Work',
      'Selected UI/UX projects by Akshaya: mobile apps, websites, AR interfaces and brand identities.',
    ),
})

function Projects() {
  const [filter, setFilter] = useState<string>('All')
  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <div className="max-w-6xl mx-auto px-5 py-16 sm:py-24">
      <header className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet mb-3">
          Work
        </p>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-ink">
          Things I’ve <span className="text-gradient">designed</span>.
        </h1>
        <p className="mt-6 text-lg text-ink/65 leading-relaxed">
          A collection of mobile apps, websites, an AR concept and a festival
          identity — each one shaped around the people who use it.
        </p>
      </header>

      <div
        role="group"
        aria-label="Filter projects by discipline"
        className="mt-12 flex flex-wrap gap-2"
      >
        {['All', ...categories].map((c) => {
          const count =
            c === 'All'
              ? projects.length
              : projects.filter((p) => p.category === c).length
          const active = filter === c
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-violet ${
                active
                  ? 'bg-ink text-white'
                  : 'bg-paper text-ink/70 hover:text-ink hover:bg-ink/5'
              }`}
            >
              {c} <span className="opacity-50 tabular-nums">{count}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={projects.indexOf(project)}
          />
        ))}
      </div>
    </div>
  )
}
