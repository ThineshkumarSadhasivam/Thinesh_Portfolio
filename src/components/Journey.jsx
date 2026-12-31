import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import content from "../data/content"
import Reveal from "./Reveal"

gsap.registerPlugin(ScrollTrigger)

const DESKTOP_WAVE_PATH =
  "M 50 0 C 86 125, 14 250, 50 375 C 86 500, 14 625, 50 750 C 86 875, 14 950, 50 1000"
const MOBILE_WAVE_PATH =
  "M 20 0 C 34 125, 6 250, 20 375 C 34 500, 6 625, 20 750 C 34 875, 6 950, 20 1000"

export default function Journey({ onOpenProject, onOpenCertificate }) {
  const scopeRef = useRef(null)
  const timelineRef = useRef(null)
  const { journey, projects, certificates } = content

  useLayoutEffect(() => {
    const container = timelineRef.current
    if (!container) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const paths = container.querySelectorAll("[data-wave-draw]")
    if (!paths.length || motion.matches) return

    const ctx = gsap.context(() => {
      paths.forEach((path) => {
        const length = path.getTotalLength()
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        })
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.55,
          },
        })
      })
    }, container)

    return () => ctx.revert()
  }, [])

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
        stagger: 0.07,
        ease: "power3.out",
      },
      "content+=0.05",
    )
  }

  return (
    <section id="journey" className="relative scroll-mt-20 py-16 sm:py-24">
      <Reveal
        label={journey.label}
        contentClassName="min-h-[82svh]"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-5 sm:px-10"
        >
          {/* Two-line Anton heading */}
          <div data-reveal-slot="Heading" data-stagger className="max-w-xl">
            <h2 className="font-heading text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.95] tracking-wide text-paper">
              <span className="block">{journey.headingLine1}</span>
              <span className="heading-italic block">
                {journey.headingLine2}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {journey.lede}
            </p>
          </div>

          <div
            ref={timelineRef}
            data-reveal-slot="Timeline"
            className="relative mt-14 sm:mt-16"
          >
            {/* Desktop wavy red path (center) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden h-full w-24 -translate-x-1/2 overflow-visible md:block"
            >
              <path
                d={DESKTOP_WAVE_PATH}
                fill="none"
                stroke="#3b0813"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                data-wave-draw
                d={DESKTOP_WAVE_PATH}
                fill="none"
                stroke="#ff2a3c"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{
                  filter: "drop-shadow(0 0 8px rgba(255, 42, 60, 0.7))",
                }}
              />
            </svg>

            {/* Mobile wavy red path (left) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 40 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 bottom-0 left-0 h-full w-10 overflow-visible md:hidden"
            >
              <path
                d={MOBILE_WAVE_PATH}
                fill="none"
                stroke="#3b0813"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                data-wave-draw
                d={MOBILE_WAVE_PATH}
                fill="none"
                stroke="#ff2a3c"
                strokeWidth="2.8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{
                  filter: "drop-shadow(0 0 8px rgba(255, 42, 60, 0.65))",
                }}
              />
            </svg>

            <ol className="relative space-y-10 pl-12 md:space-y-14 md:pl-0">
              {journey.items.map((item, idx) => {
                const isLeft = idx % 2 === 0
                const relatedProject = item.relatedProjectId
                  ? projects.items.find((p) => p.id === item.relatedProjectId)
                  : null
                const relatedCert = item.relatedCertId
                  ? certificates.items.find((c) => c.id === item.relatedCertId)
                  : null

                return (
                  <li
                    key={item.year}
                    data-stagger
                    className="relative md:grid md:grid-cols-2 md:items-center md:gap-16"
                  >
                    {/* Glowing red year dot */}
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[2.2rem] z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-ink shadow-[0_0_16px_rgba(255,42,60,0.85)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                    >
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </span>

                    {/* Card positioned alternating left/right on desktop */}
                    <div
                      className={`${
                        isLeft
                          ? "md:col-start-1 md:pr-2"
                          : "md:col-start-2 md:pl-2"
                      }`}
                    >
                      <article className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_20px_50px_rgba(255,42,60,0.12)] sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-baseline gap-3">
                            <span className="font-heading text-3xl leading-none text-accent tabular-nums">
                              {item.year}
                            </span>
                            <span className="text-[11px] uppercase tracking-[0.16em] text-muted">
                              {item.period}
                            </span>
                          </div>
                          <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
                            {item.tag}
                          </span>
                        </div>

                        <h3 className="mt-3 font-heading text-2xl leading-tight tracking-wide text-paper">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                          {item.org} · {item.location}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-paper/85">
                          {item.detail}
                        </p>

                        {item.highlights?.length > 0 && (
                          <ul className="mt-4 space-y-1.5 text-sm text-muted">
                            {item.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5"
                              >
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {(relatedProject || relatedCert) && (
                          <div className="mt-5 flex flex-wrap gap-2 border-t border-paper/10 pt-4 text-[11px] font-medium uppercase tracking-[0.14em]">
                            {relatedProject && (
                              <button
                                type="button"
                                onClick={() => onOpenProject(relatedProject)}
                                className="cursor-pointer rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-accent transition-colors hover:bg-accent hover:text-paper"
                              >
                                {relatedProject.title}
                              </button>
                            )}
                            {relatedCert && (
                              <button
                                type="button"
                                onClick={() => onOpenCertificate(relatedCert)}
                                className="cursor-pointer rounded-full border border-paper/15 bg-paper/5 px-3.5 py-1.5 text-paper/85 transition-colors hover:border-accent hover:text-accent"
                              >
                                Award: {relatedCert.date || relatedCert.year}
                              </button>
                            )}
                          </div>
                        )}
                      </article>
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
