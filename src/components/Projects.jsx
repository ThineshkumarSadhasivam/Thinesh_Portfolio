import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"
import ProjectVisual from "./ProjectVisual"

export default function Projects({
  activeFilter,
  onFilterChange,
  onOpenProject,
}) {
  const scopeRef = useRef(null)
  const { projects } = content

  const onReveal = (tl) => {
    const items = scopeRef.current?.querySelectorAll("[data-stagger]")
    if (!items?.length) return
    gsap.set(items, { autoAlpha: 0, y: 24 })
    tl.to(
      items,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
      },
      "content+=0.05",
    )
  }

  const isCategoryFilter = projects.categories.includes(activeFilter)
  const filteredItems =
    activeFilter === "All"
      ? projects.items
      : isCategoryFilter
        ? projects.items.filter(
            (item) => !item.isPlaceholder && item.category === activeFilter,
          )
        : projects.items.filter(
            (item) =>
              !item.isPlaceholder &&
              (item.skills?.includes(activeFilter) ||
                item.tags?.includes(activeFilter)),
          )

  return (
    <section
      id="projects"
      className="relative scroll-mt-14 overflow-hidden py-4"
    >
      <Reveal
        index={projects.index}
        label={projects.label}
        frameClassName="top-4 right-3 bottom-4 left-3 sm:right-4 sm:left-4"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-8 py-20 sm:px-14 sm:py-24"
        >
          <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p
                data-stagger
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
              >
                {projects.kicker}
              </p>
              <h2
                data-stagger
                className="mt-3 font-heading text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.95] tracking-wide text-paper"
              >
                {projects.heading}
              </h2>
              <p
                data-stagger
                className="mt-4 text-sm leading-relaxed text-muted sm:text-base"
              >
                {projects.lede}
              </p>
            </div>

            <div
              data-stagger
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap gap-2"
            >
              {projects.categories.map((category) => {
                const isActive = activeFilter === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onFilterChange(category)}
                    className={`cursor-pointer border px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      isActive
                        ? "border-accent bg-accent font-medium text-ink"
                        : "border-line text-muted hover:border-accent hover:text-paper"
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
              {!isCategoryFilter && activeFilter !== "All" && (
                <button
                  type="button"
                  onClick={() => onFilterChange("All")}
                  className="cursor-pointer border border-accent bg-accent/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-accent transition-colors hover:bg-accent hover:text-ink"
                >
                  Skill: {activeFilter} ×
                </button>
              )}
            </div>
          </div>

          <div
            data-stagger
            className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredItems.map((project, idx) => {
              if (project.isPlaceholder) {
                return (
                  <article
                    key={project.id}
                    className="flex flex-col border border-dashed border-line bg-surface/35 transition-colors hover:border-accent/50"
                  >
                    <div className="relative flex aspect-[16/10] w-full items-center justify-center border-b border-dashed border-line bg-ink/70 p-6">
                      <div className="text-center">
                        <p className="font-heading text-4xl tracking-wider text-line">
                          {project.slotNumber}
                        </p>
                        <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-muted">
                          Reserved Slot
                        </p>
                      </div>
                      <span
                        className="absolute top-3 left-3 h-3 w-3 border-t border-l border-accent/40"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute top-3 right-3 h-3 w-3 border-t border-r border-accent/40"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-accent/40"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-accent/40"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-muted">
                        <span>
                          {project.slotNumber} · {project.category}
                        </span>
                        <span className="tabular-nums text-muted/75">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-3 font-heading text-2xl tracking-wide text-paper/75">
                        {project.title}
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-dashed border-line px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-muted/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="mt-5 border-t border-dashed border-line pt-4 text-[10px] uppercase tracking-[0.18em] text-muted">
                        Add project in{" "}
                        <code className="text-paper/70">content.js</code>
                      </p>
                    </div>
                  </article>
                )
              }

              return (
                <article
                  key={project.id}
                  className="group flex flex-col border border-line bg-surface transition-colors hover:border-accent/70"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="block cursor-pointer text-left"
                    aria-label={`Open details for ${project.title}`}
                  >
                    <ProjectVisual
                      pattern={project.pattern}
                      label={project.accentLabel}
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-muted">
                      <span>
                        {String(idx + 1).padStart(2, "0")} · {project.category}
                      </span>
                      <span className="tabular-nums text-accent">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl tracking-wide text-paper transition-colors group-hover:text-accent">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="cursor-pointer text-left"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-xs text-muted">{project.role}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/85">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-line px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[11px] uppercase tracking-[0.18em]">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="cursor-pointer font-medium text-accent transition-colors hover:text-paper"
                      >
                        Details
                      </button>
                      <div className="flex items-center gap-3 text-muted">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="transition-colors hover:text-accent"
                          >
                            Live
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="transition-colors hover:text-accent"
                          >
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="mt-10 border border-dashed border-line p-10 text-center">
              <p className="text-sm text-muted">
                No projects match &ldquo;{activeFilter}&rdquo; yet.
              </p>
              <button
                type="button"
                onClick={() => onFilterChange("All")}
                className="mt-4 cursor-pointer border border-accent px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-accent transition-colors hover:bg-accent hover:text-ink"
              >
                Show all 6 slots
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
