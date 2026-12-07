import { allProjects } from 'content-collections'

export type Project = (typeof allProjects)[number]

export const projects: Project[] = [...allProjects].sort(
  (a, b) => a.order - b.order || a.title.localeCompare(b.title),
)

export const categories = Array.from(new Set(projects.map((p) => p.category)))

export function projectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug)
}
