import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function About() {
  const scopeRef = useRef(null)
  const { about, location, timezone } = content

  const onReveal = (tl) => {
    const items = scopeRef.current?.querySelectorAll("[data-stagger]")
    if (!items?.length) return
    gsap.set(items, { autoAlpha: 0, y: 22 })
    tl.to(
      items,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      },
      "content+=0.05",
    )
  }

  return (
    <section id="about" className="relative scroll-mt-14 overflow-hidden py-4">
      <Reveal
        index={about.index}
        label={about.label}
        frameClassName="top-4 right-3 bottom-4 left-3 sm:right-4 sm:left-4"
        contentClassName="flex min-h-[82svh] items-center"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-8 py-20 sm:px-14 sm:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
            <div>
              <p
                data-stagger
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
              >
                {about.kicker}
              </p>
              <h2
                data-stagger
                className="mt-3 font-heading text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.95] tracking-wide text-paper"
              >
                {about.heading}
              </h2>
              <p
                data-stagger
                className="mt-5 max-w-xl text-xl leading-snug font-medium text-paper sm:text-2xl"
              >
                {about.headline}
              </p>
              <div
                data-stagger
                className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base"
              >
                {about.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              <div data-stagger className="mt-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                  Areas of Interest
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="border border-line bg-surface px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-paper/90"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div
                data-stagger
                className="mt-8 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.18em]"
              >
                {about.links.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className={`inline-flex items-center gap-2 transition-colors ${
                      idx === 0
                        ? "border border-accent bg-accent px-4 py-2.5 font-medium text-ink hover:bg-transparent hover:text-accent"
                        : "border border-line px-4 py-2.5 text-paper/90 hover:border-accent hover:text-accent"
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div
                data-stagger
                className="grid grid-cols-2 gap-px border border-line bg-line"
              >
                {about.stats.map((stat) => (
                  <div key={stat.label} className="bg-surface p-5 sm:p-6">
                    <p className="font-heading text-3xl leading-none tracking-wide text-accent sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div data-stagger className="border border-line bg-surface/60 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-[10px] uppercase tracking-[0.22em] text-muted">
                  <span>Education</span>
                  <span className="text-accent">
                    {location} · {timezone}
                  </span>
                </div>
                <ul className="mt-4 divide-y divide-line">
                  {about.education.map((edu) => (
                    <li key={edu.degree} className="py-4 first:pt-1 last:pb-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold tracking-wide text-paper">
                          {edu.degree}
                        </h3>
                        <span className="text-[11px] tabular-nums text-accent">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted">{edu.school}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-paper/80">
                        {edu.score}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-line pt-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                    Leadership
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {about.leadership}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
