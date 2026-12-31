import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function Skills({ onJumpToSkill }) {
  const scopeRef = useRef(null)
  const { skills, projects } = content

  const onReveal = (tl) => {
    const items = scopeRef.current?.querySelectorAll("[data-stagger]")
    if (!items?.length) return
    gsap.set(items, { autoAlpha: 0, y: 20 })
    tl.to(
      items,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: "power3.out",
      },
      "content+=0.05",
    )
  }

  const getProjectCount = (skillName) =>
    projects.items.filter(
      (project) =>
        project.skills?.includes(skillName) || project.tags?.includes(skillName),
    ).length

  return (
    <section id="skills" className="relative scroll-mt-20 py-16 sm:py-24">
      <Reveal
        label={skills.label}
        contentClassName="flex min-h-[75svh] items-center"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-5 sm:px-10"
        >
          {/* Two-line Anton heading */}
          <div data-reveal-slot="Heading" data-stagger className="max-w-xl">
            <h2 className="font-heading text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.95] tracking-wide text-paper">
              <span className="block">{skills.headingLine1}</span>
              <span className="heading-italic block">
                {skills.headingLine2}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {skills.lede}
            </p>
          </div>

          {/* 3x2 frosted glass grid */}
          <div
            data-reveal-slot="Toolkit"
            data-stagger
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skills.groups.map((group) => (
              <article
                key={group.name}
                className="glass-card flex flex-col rounded-2xl p-6 transition-all duration-300 hover:border-accent/45 hover:shadow-[0_18px_48px_rgba(255,42,60,0.12)]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-heading text-2xl tracking-wide text-paper">
                    {group.name}
                  </h3>
                  <span className="h-2 w-2 rounded-full bg-accent/80" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {group.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skillName) => {
                    const count = getProjectCount(skillName)
                    if (count > 0) {
                      return (
                        <button
                          key={skillName}
                          type="button"
                          onClick={() => onJumpToSkill(skillName)}
                          className="cursor-pointer rounded-full border border-accent/35 bg-accent/12 px-3 py-1.5 text-[11px] font-medium text-paper transition-colors hover:bg-accent hover:text-paper"
                          title={`Filter projects using ${skillName}`}
                        >
                          {skillName}
                        </button>
                      )
                    }
                    return (
                      <span
                        key={skillName}
                        className="rounded-full border border-paper/12 bg-paper/5 px-3 py-1.5 text-[11px] text-paper/85"
                      >
                        {skillName}
                      </span>
                    )
                  })}
                </div>
              </article>
            ))}
          </div>

          {skills.softSkills?.length > 0 && (
            <div
              data-reveal-slot="Leadership"
              data-stagger
              className="glass-card mt-6 flex flex-col gap-2 rounded-2xl px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                {skills.softSkills[0].title}
              </span>
              <p className="text-sm text-paper/85">
                {skills.softSkills[0].detail}
              </p>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
