import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function Journey({ onOpenProject, onOpenCertificate }) {
  const scopeRef = useRef(null)
  const { journey, projects, certificates } = content

  const onReveal = (tl) => {
    const items = scopeRef.current?.querySelectorAll("[data-stagger]")
    const spine = scopeRef.current?.querySelector("[data-timeline-spine]")
    if (spine) {
      gsap.set(spine, { scaleY: 0 })
      tl.to(spine, { scaleY: 1, duration: 0.9, ease: "power2.inOut" }, "content")
    }
    if (items?.length) {
      gsap.set(items, { autoAlpha: 0, y: 20 })
      tl.to(
        items,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        },
        "content+=0.08",
      )
    }
  }

  return (
    <section
      id="journey"
      className="relative scroll-mt-14 overflow-hidden py-4"
    >
      <Reveal
        index={journey.index}
        label={journey.label}
        frameClassName="top-4 right-3 bottom-4 left-3 sm:right-4 sm:left-4"
        contentClassName="flex min-h-[80svh] items-center"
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
              {journey.kicker}
            </p>
            <h2
              data-stagger
              className="mt-3 font-heading text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.95] tracking-wide text-paper"
            >
              {journey.heading}
            </h2>
            <p
              data-stagger
              className="mt-4 text-sm leading-relaxed text-muted sm:text-base"
            >
              {journey.lede}
            </p>
          </div>

          <div className="relative mt-12 pl-8 sm:pl-12">
            <div
              data-timeline-spine
              className="absolute top-2 bottom-2 left-2.5 w-px origin-top bg-line sm:left-3.5"
              aria-hidden="true"
            />
            <ol className="space-y-8">
              {journey.items.map((item) => {
                const relatedProject = item.relatedProjectId
                  ? projects.items.find((p) => p.id === item.relatedProjectId)
                  : null
                const relatedCert = item.relatedCertId
                  ? certificates.items.find((c) => c.id === item.relatedCertId)
                  : null

                return (
                  <li key={`${item.year}-${item.title}`} data-stagger className="relative">
                    <span
                      className="absolute top-2 -left-8 flex h-5 w-5 items-center justify-center border border-accent bg-ink sm:-left-12 sm:h-7 sm:w-7"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 bg-accent" />
                    </span>

                    <div className="border border-line bg-surface p-6 transition-colors hover:border-accent/60 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-heading text-2xl leading-none text-accent tabular-nums">
                            {item.year}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                            {item.period}
                          </span>
                        </div>
                        <span className="border border-line px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-paper/85">
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold text-paper">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                        {item.org} · {item.location}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-paper/85">
                        {item.detail}
                      </p>

                      {item.highlights?.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-sm text-muted">
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 bg-accent"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {(relatedProject || relatedCert) && (
                        <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-[11px] uppercase tracking-[0.18em]">
                          {relatedProject && (
                            <button
                              type="button"
                              onClick={() => onOpenProject(relatedProject)}
                              className="cursor-pointer border border-line px-3 py-1.5 text-accent transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                            >
                              Project: {relatedProject.title}
                            </button>
                          )}
                          {relatedCert && (
                            <button
                              type="button"
                              onClick={() => onOpenCertificate(relatedCert)}
                              className="cursor-pointer border border-line px-3 py-1.5 text-paper/85 transition-colors hover:border-accent hover:text-accent"
                            >
                              Award: {relatedCert.date || relatedCert.year}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
