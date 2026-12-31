import { useRef, useState } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function About() {
  const scopeRef = useRef(null)
  const [photoFailed, setPhotoFailed] = useState(false)
  const { about, initials } = content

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

  return (
    <section id="about" className="relative scroll-mt-20 py-16 sm:py-24">
      <Reveal
        label={about.label}
        contentClassName="flex min-h-[75svh] items-center"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-5 sm:px-10"
        >
          {/* Two-line Anton heading */}
          <div data-reveal-slot="Heading" data-stagger className="mb-10 sm:mb-14">
            <h2 className="font-heading text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.95] tracking-wide text-paper">
              <span className="block">{about.headingLine1}</span>
              <span className="heading-italic block">{about.headingLine2}</span>
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
            {/* Left: Details table + photo */}
            <div className="space-y-6">
              <div
                data-reveal-slot="Details"
                data-stagger
                className="glass-card overflow-hidden rounded-2xl"
              >
                <dl className="divide-y divide-paper/10">
                  {about.details.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[110px_1fr] items-baseline gap-3 px-5 py-3.5 text-sm sm:grid-cols-[124px_1fr]"
                    >
                      <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                        {row.label}
                      </dt>
                      <dd className="text-right font-medium text-paper/95 sm:text-left">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div
                data-reveal-slot="Photo"
                data-stagger
                className="glass-card relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                {!photoFailed ? (
                  <img
                    src={about.photo.src}
                    alt={about.photo.alt}
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-wine/60 via-surface to-ink text-center">
                    <span className="font-heading text-6xl tracking-wider text-accent/80">
                      {initials}
                    </span>
                    <span className="mt-2 text-[10px] uppercase tracking-[0.24em] text-muted">
                      {content.name}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Large editorial paragraph with bright red highlights */}
            <div
              data-reveal-slot="Bio"
              data-stagger
              className="flex flex-col justify-between lg:pt-2"
            >
              <p className="text-xl leading-[1.42] font-medium text-paper/90 sm:text-2xl lg:text-[2rem] lg:leading-[1.34]">
                {about.highlightedParagraph.map((part, idx) =>
                  part.accent ? (
                    <span key={idx} className="text-accent">
                      {part.text}
                    </span>
                  ) : (
                    <span key={idx}>{part.text}</span>
                  ),
                )}
              </p>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {about.secondaryLine}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/90"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em]">
                {about.links.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className={`rounded-full px-5 py-2.5 transition-all duration-200 ${
                      idx === 0
                        ? "bg-accent text-paper shadow-[0_0_24px_rgba(255,42,60,0.4)] hover:bg-accent-dim"
                        : "border border-paper/15 bg-paper/5 text-paper/90 hover:border-accent hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
