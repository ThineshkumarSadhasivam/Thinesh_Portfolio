import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function Skills({ onJumpToSkill }) {
  const scopeRef = useRef(null)
  const { skills, projects } = content

  const onReveal = (tl) => {
    const items = scopeRef.current?.querySelectorAll("[data-stagger]")
    if (items?.length) {
      gsap.set(items, { autoAlpha: 0, y: 20 })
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
  }

  const getProjectCount = (skillName) =>
    projects.items.filter(
      (project) =>
        !project.isPlaceholder &&
        (project.skills?.includes(skillName) || project.tags?.includes(skillName)),
    ).length

  return (
    <section id="skills" className="relative scroll-mt-14 overflow-hidden py-4">
      <Reveal
        index={skills.index}
        label={skills.label}
        frameClassName="top-4 right-3 bottom-4 left-3 sm:right-4 sm:left-4"
        contentClassName="flex min-h-[82svh] items-center"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-8 py-20 sm:px-14 sm:py-24"
        >
          <div className="max-w-xl border-b border-line pb-8">
            <p
              data-stagger
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
            >
              {skills.kicker}
            </p>
            <h2
              data-stagger
              className="mt-3 font-heading text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.95] tracking-wide text-paper"
            >
              {skills.heading}
            </h2>
            <p
              data-stagger
              className="mt-4 text-sm leading-relaxed text-muted sm:text-base"
            >
              {skills.lede}
            </p>
          </div>

          <div
            data-stagger
            className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-3"
          >
            {skills.groups.map((group, groupIndex) => (
              <div key={group.name} className="flex flex-col bg-surface p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <span className="text-[10px] tabular-nums tracking-[0.22em] text-accent">
                      0{groupIndex + 1}
                    </span>
                    <h3 className="mt-1 font-heading text-2xl tracking-wide text-paper">
                      {group.name}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    {group.items.length} skills
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {group.summary}
                </p>

                <ul className="mt-6 divide-y divide-line">
                  {group.items.map((skill) => {
                    const count = getProjectCount(skill.name)
                    const isLinked = count > 0
                    return (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-medium text-paper">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">{skill.note}</p>
                        </div>
                        {isLinked ? (
                          <button
                            type="button"
                            onClick={() => onJumpToSkill(skill.name)}
                            className="shrink-0 cursor-pointer border border-accent/50 bg-accent/10 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-ink"
                          >
                            {count} {count === 1 ? "proj" : "projs"}
                          </button>
                        ) : (
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-line"
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div
            data-stagger
            className="mt-8 grid gap-4 md:grid-cols-[1.3fr_0.7fr]"
          >
            <div className="flex flex-wrap items-center gap-2.5 border border-line bg-surface/60 px-6 py-5">
              <span className="mr-2 text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                Tools & Stack
              </span>
              {skills.tools.map((tool) => (
                <span
                  key={tool}
                  className="border border-line px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-paper/85"
                >
                  {tool}
                </span>
              ))}
            </div>

            {skills.softSkills?.map((soft) => (
              <div
                key={soft.title}
                className="border border-line bg-surface/60 px-6 py-5"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                  Soft Skills · {soft.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-paper/85">
                  {soft.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
