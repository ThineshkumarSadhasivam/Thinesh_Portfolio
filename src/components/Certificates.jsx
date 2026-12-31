import { useRef, useState } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

function CertificateThumbnail({ item }) {
  const [imageFailed, setImageFailed] = useState(false)

  if (item.image && !imageFailed) {
    return (
      <img
        src={item.image}
        alt={`${item.title} certificate`}
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        draggable="false"
      />
    )
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-wine/65 via-surface to-ink p-5 text-left">
      <div
        className="pointer-events-none absolute inset-2.5 rounded-lg border border-accent/25"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-accent">
        <span>{item.date || item.year}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      </div>
      <div className="relative">
        <p className="font-heading text-xl leading-tight tracking-wide text-paper sm:text-2xl">
          {item.issuer}
        </p>
        <p className="mt-1 text-[11px] font-medium text-paper/80">
          {item.badge}
        </p>
      </div>
      <p className="relative text-[9px] uppercase tracking-[0.22em] text-muted">
        {content.name}
      </p>
    </div>
  )
}

export default function Certificates({ onOpenCertificate }) {
  const scopeRef = useRef(null)
  const { certificates } = content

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
    <section
      id="certificates"
      className="relative scroll-mt-20 py-16 sm:py-24"
    >
      <Reveal
        label={certificates.label}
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
              <span className="block">{certificates.headingLine1}</span>
              <span className="heading-italic block">
                {certificates.headingLine2}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {certificates.lede}
            </p>
          </div>

          {/* Thumbnail grid */}
          <div
            data-reveal-slot="Thumbnails"
            data-stagger
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {certificates.items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenCertificate(item)}
                className="glass-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left transition-all duration-300 hover:border-accent/55 hover:shadow-[0_20px_50px_rgba(255,42,60,0.16)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-paper/10">
                  <CertificateThumbnail item={item} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                    <span className="truncate">{item.date || item.year}</span>
                    {item.badge && (
                      <span className="shrink-0 text-accent">{item.badge}</span>
                    )}
                  </div>
                  <h3 className="mt-2 font-heading text-xl leading-snug tracking-wide text-paper transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
