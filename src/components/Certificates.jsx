import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function Certificates({ onOpenCertificate }) {
  const scopeRef = useRef(null)
  const { certificates } = content

  const onReveal = (tl) => {
    const items = scopeRef.current?.querySelectorAll("[data-stagger]")
    if (!items?.length) return
    gsap.set(items, { autoAlpha: 0, y: 18 })
    tl.to(
      items,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
      },
      "content+=0.05",
    )
  }

  return (
    <section
      id="certificates"
      className="relative scroll-mt-14 overflow-hidden py-4"
    >
      <Reveal
        index={certificates.index}
        label={certificates.label}
        frameClassName="top-4 right-3 bottom-4 left-3 sm:right-4 sm:left-4"
        contentClassName="flex min-h-[75svh] items-center"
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
              {certificates.kicker}
            </p>
            <h2
              data-stagger
              className="mt-3 font-heading text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.95] tracking-wide text-paper"
            >
              {certificates.heading}
            </h2>
            <p
              data-stagger
              className="mt-4 text-sm leading-relaxed text-muted sm:text-base"
            >
              {certificates.lede}
            </p>
          </div>

          <ul className="mt-6 divide-y divide-line border-b border-line">
            {certificates.items.map((cert, idx) => (
              <li
                key={cert.id}
                data-stagger
                className="group grid gap-4 py-6 transition-colors hover:bg-surface/60 sm:grid-cols-[72px_1fr_auto] sm:items-center sm:px-4"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span className="font-heading text-2xl leading-none text-accent tabular-nums">
                    {cert.year}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted sm:mt-1 sm:block">
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-medium text-paper transition-colors group-hover:text-accent sm:text-xl">
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(cert)}
                      className="cursor-pointer text-left"
                    >
                      {cert.title}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {cert.issuer}
                    <span className="mx-2 text-line">·</span>
                    <span className="font-mono text-xs text-muted/90">
                      {cert.credentialId}
                    </span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-line px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] sm:flex-col sm:items-end">
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(cert)}
                    className="cursor-pointer border border-line px-3.5 py-2 text-paper/90 transition-colors hover:border-accent hover:text-accent"
                  >
                    Preview
                  </button>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent transition-colors hover:text-paper"
                  >
                    Verify ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
