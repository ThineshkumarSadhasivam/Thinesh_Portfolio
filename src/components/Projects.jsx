import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"
import ProjectVisual from "./ProjectVisual"

const FAN_CLASSES = [
  "md:translate-y-3 md:-rotate-2 md:hover:z-20 md:hover:-translate-y-2 md:hover:rotate-0",
  "md:z-10 md:-translate-y-4 md:scale-[1.04] md:border-accent/60 md:shadow-[0_28px_70px_rgba(255,42,60,0.24)] md:hover:z-20 md:hover:-translate-y-6",
  "md:translate-y-3 md:rotate-2 md:hover:z-20 md:hover:-translate-y-2 md:hover:rotate-0",
]

function orderCenterRaised(items) {
  if (items.length !== 3) return items
  return [items[0], items[2], items[1]]
}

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
    gsap.set(items, { autoAlpha: 0, y: 22 })
    tl.to(
      items,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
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
        ? projects.items.filter((item) => item.category === activeFilter)
        : projects.items.filter(
            (item) =>
              item.skills?.includes(activeFilter) ||
              item.tags?.includes(activeFilter),
          )

  const displayItems = orderCenterRaised(filteredItems)

  return (
    <section id="projects" className="relative scroll-mt-20 py-16 sm:py-24">
      <Reveal
        label={projects.label}
        contentClassName="flex min-h-[72svh] items-center"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-5 sm:px-10"
        >
          {/* Header + filter pills */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div data-reveal-slot="Heading" data-stagger className="max-w-xl">
              <h2 className="font-heading text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.95] tracking-wide text-paper">
                <span className="block">{projects.headingLine1}</span>
                <span className="heading-italic block">
                  {projects.headingLine2}
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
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
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-200 ${
                      isActive
                        ? "border-accent bg-accent text-paper shadow-[0_0_16px_rgba(255,42,60,0.4)]"
                        : "border-paper/15 bg-paper/5 text-paper/75 hover:border-accent hover:text-paper"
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
                  className="cursor-pointer rounded-full border border-accent bg-accent/15 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-paper"
                >
                  Skill: {activeFilter} ×
                </button>
              )}
            </div>
          </div>

          {/* Single fanned row of clean preview cards — full details open on click */}
          <div
            data-reveal-slot="Previews"
            data-stagger
            className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3 md:items-center md:gap-5 lg:gap-7"
          >
            {displayItems.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                aria-label={`Open details for ${project.title}`}
                className={`glass-card group relative w-full cursor-pointer overflow-hidden rounded-2xl text-left shadow-[0_20px_54px_rgba(0,0,0,0.62)] transition-all duration-300 hover:border-accent/65 hover:shadow-[0_28px_72px_rgba(255,42,60,0.24)] motion-reduce:transform-none motion-reduce:transition-none ${
                  displayItems.length === 3 ? FAN_CLASSES[idx] ?? "" : ""
                }`}
              >
                <ProjectVisual
                  src={project.image}
                  alt={`${project.title} preview`}
                  pattern={project.pattern}
                  label={project.accentLabel}
                />
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-2xl tracking-wide text-paper transition-colors group-hover:text-accent">
                      {project.title}
                    </p>
                    <p className="truncate text-[11px] text-muted">
                      {project.category} · {project.year}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
                    {project.highlight?.value}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="glass-card mt-10 rounded-2xl p-10 text-center">
              <p className="text-sm text-muted">
                No projects match &ldquo;{activeFilter}&rdquo; yet.
              </p>
              <button
                type="button"
                onClick={() => onFilterChange("All")}
                className="mt-4 cursor-pointer rounded-full bg-accent px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent-dim"
              >
                Show all projects
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
