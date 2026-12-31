import content from "../data/content"
import Modal from "./Modal"
import ProjectVisual from "./ProjectVisual"

export default function ProjectModal({ project, onClose, onSelectProject }) {
  const realProjects = content.projects.items
  const currentIndex = project
    ? realProjects.findIndex((item) => item.id === project.id)
    : -1
  const prevProject =
    currentIndex >= 0
      ? realProjects[(currentIndex - 1 + realProjects.length) % realProjects.length]
      : null
  const nextProject =
    currentIndex >= 0
      ? realProjects[(currentIndex + 1) % realProjects.length]
      : null

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? ""}
      subtitle={
        project
          ? `${project.category} · ${project.year} · ${project.client}`
          : ""
      }
    >
      {project && (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-xl border border-paper/12">
            <ProjectVisual
              src={project.image}
              alt={`${project.title} preview`}
              pattern={project.pattern}
              label={project.accentLabel}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 border-y border-line py-4 text-xs sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Role
              </p>
              <p className="mt-1 text-paper">{project.role}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Timeline
              </p>
              <p className="mt-1 text-paper">{project.duration}</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Year
              </p>
              <p className="mt-1 text-paper">{project.year}</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-paper/90">
                {project.caseStudy.overview}
              </p>
            </div>
            <div>
              <h4 className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                Challenge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.caseStudy.challenge}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
              Approach
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.caseStudy.approach}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-px border border-line bg-line">
            {project.caseStudy.outcomes.map((item) => (
              <div key={item.label} className="bg-ink p-4">
                <p className="font-heading text-2xl text-accent sm:text-3xl">
                  {item.metric}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                Highlights
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-paper/90">
                {project.caseStudy.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className="h-1 w-1 shrink-0 bg-accent"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                Stack & Tags
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-paper/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5 text-[11px] uppercase tracking-[0.18em]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-accent bg-accent px-4 py-2 font-medium text-ink transition-colors hover:bg-transparent hover:text-accent"
              >
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 border px-4 py-2 transition-colors ${
                  project.liveUrl
                    ? "border-line text-paper/90 hover:border-accent hover:text-accent"
                    : "border-accent bg-accent font-medium text-ink hover:bg-transparent hover:text-accent"
                }`}
              >
                View Repository
              </a>
            )}
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 border px-4 py-2 transition-colors ${
                  project.liveUrl || project.repoUrl
                    ? "border-line text-paper/90 hover:border-accent hover:text-accent"
                    : "border-accent bg-accent font-medium text-ink hover:bg-transparent hover:text-accent"
                }`}
              >
                Open Project Link
              </a>
            )}
          </div>

          {prevProject && nextProject && realProjects.length > 1 && (
            <div className="flex items-center justify-between border-t border-line pt-4 text-[11px] uppercase tracking-[0.18em] text-muted">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="cursor-pointer transition-colors hover:text-accent"
              >
                Prev: {prevProject.title}
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="cursor-pointer transition-colors hover:text-accent"
              >
                Next: {nextProject.title}
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}
