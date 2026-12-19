
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/portfolio'
import { API_BASE } from '../lib/api'

type Project = {
  _id?: string
  id?: string
  title: string
  description: string
  category: string
  techStack: string[]
  featured?: boolean
  liveUrl?: string
  githubUrl?: string
  image?: string
  year?: string | number
  order?: number
  highlights?: string[]
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="group flex flex-col rounded-xl border overflow-hidden transition-all duration-200"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = '0 12px 32px -8px rgba(0,0,0,0.10)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          height: '190px',
          backgroundColor: 'var(--surface-elevated)',
        }}
      >
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        )}

        <div className="absolute top-3 left-3">
          <span
            className="text-caption font-medium px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: 'var(--surface)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border)',
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 px-5 py-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3
            className="text-[16px] font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {project.title}
          </h3>

          {project.year && (
            <span
              className="text-[12px] font-mono shrink-0"
              style={{ color: 'var(--text-muted)' }}
            >
              {project.year}
            </span>
          )}
        </div>

        <p
          className="text-small flex-1 mb-4"
          style={{ color: 'var(--text-muted)' }}
        >
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {(project.techStack || []).map(tech => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div
            className="flex items-center gap-4 pt-4 border-t"
            style={{ borderColor: 'var(--border)' }}
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-small font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                Live demo <ArrowUpRightIcon />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-small font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                <GithubIcon /> Source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function ProjectsPreview() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    fetch(`${API_BASE}/projects`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch projects')
        }
        return response.json()
      })
      .then(result => {
        const data: Project[] = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : []

        if (!cancelled) {
          const source = data.length > 0 ? data : (PROJECTS as Project[])
          const featuredProjects = source
            .filter(project => project.featured === true)
            .sort((a, b) => {
              const orderDifference =
                (a.order ?? 9999) - (b.order ?? 9999)

              if (orderDifference !== 0) return orderDifference

              return Number(b.year ?? 0) - Number(a.year ?? 0)
            })
            .slice(0, 3)

          setProjects(featuredProjects)
        }
      })
      .catch(() => {
        if (!cancelled) {
          const fallback = (PROJECTS as Project[])
            .filter(project => project.featured === true)
            .slice(0, 3)
          setProjects(fallback)
          setError(false)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section
      id="projects"
      className="py-20 md:py-28 scroll-mt-20"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <p
              className="text-small font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'var(--accent)' }}
            >
              My Work
            </p>

            <h2
              className="text-h1"
              style={{ color: 'var(--text-primary)' }}
            >
              Featured <span style={{ color: 'var(--accent)' }}>projects.</span>
            </h2>

            <p
              className="text-body mt-3 max-w-xl"
              style={{ color: 'var(--text-muted)' }}
            >
              A selection of projects I have worked on.
            </p>
          </div>

          <Link
            to="/projects"
            className="btn-outline inline-flex items-center gap-2 self-start sm:self-auto"
          >
            View all projects <ArrowUpRightIcon />
          </Link>
        </div>

        {loading ? (
          <p
            className="text-small py-12 text-center"
            style={{ color: 'var(--text-muted)' }}
          >
            Loading projects...
          </p>
        ) : error ? (
          <p
            className="text-small py-12 text-center"
            style={{ color: 'var(--text-muted)' }}
          >
            Unable to load projects right now.
          </p>
        ) : projects.length === 0 ? (
          <p
            className="text-small py-12 text-center"
            style={{ color: 'var(--text-muted)' }}
          >
            No featured projects available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map(project => (
              <ProjectCard
                key={project.id ?? project._id ?? project.title}
                project={project}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
