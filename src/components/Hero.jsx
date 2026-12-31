import { useRef, useState } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function Hero() {
  const bannerRef = useRef(null)
  const portraitRef = useRef(null)
  const metaRef = useRef(null)
  const [portraitFailed, setPortraitFailed] = useState(false)
  const { hero, name, role, availability, location, portrait } = content

  const onReveal = (tl) => {
    const root = bannerRef.current?.closest("[data-reveal-root]")
    const letters = root
      ? gsap.utils.toArray(".hero-letter", root)
      : gsap.utils.toArray(".hero-letter")

    if (bannerRef.current) {
      gsap.set(bannerRef.current, { scale: 1.08, autoAlpha: 0.7 })
      tl.to(
        bannerRef.current,
        { scale: 1, autoAlpha: 1, duration: 1.35, ease: "power3.out" },
        "content",
      )
    }

    gsap.set(letters, { yPercent: 115 })
    tl.to(
      letters,
      {
        yPercent: 0,
        duration: 0.9,
        stagger: 0.045,
        ease: "power4.out",
      },
      "content",
    )

    if (portraitRef.current) {
      gsap.set(portraitRef.current, { y: 90 })
      tl.to(
        portraitRef.current,
        { y: 0, duration: 1.1, ease: "power3.out" },
        "content+=0.08",
      )
    }

    const bits = metaRef.current?.querySelectorAll("[data-meta]")
    if (bits?.length) {
      gsap.set(bits, { autoAlpha: 0, y: 16 })
      tl.to(
        bits,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
        },
        "content+=0.18",
      )
    }
  }

  return (
    <section id="hero" className="relative overflow-hidden">
      <Reveal
        index={hero.index}
        label={hero.label}
        frameClassName="top-16 right-3 bottom-44 left-3 sm:right-4 sm:bottom-32 sm:left-4"
        onReveal={onReveal}
      >
        {hero.banner?.src && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-16 bottom-44 z-0 overflow-hidden bg-ink sm:inset-x-4 sm:bottom-32"
          >
            <img
              ref={bannerRef}
              src={hero.banner.src}
              alt={hero.banner.alt}
              className="h-full w-full object-cover object-[50%_72%] select-none"
              draggable="false"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-ink/45" />
          </div>
        )}

        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[40%] z-10 -translate-y-1/2 text-center font-heading leading-[0.8] text-paper drop-shadow-[0_12px_36px_rgba(12,12,11,0.65)] sm:top-[42%]"
        >
          <span className="inline-flex max-w-full flex-nowrap justify-center text-[clamp(3rem,13.6vw,13.25rem)]">
            {hero.word.split("").map((char, i) => (
              <span key={`${char}-${i}`} className="inline-block overflow-hidden">
                <span className="hero-letter inline-block">{char}</span>
              </span>
            ))}
          </span>
        </p>

        <div className="pointer-events-none absolute inset-x-0 top-20 bottom-44 z-20 flex items-end justify-center sm:bottom-32">
          {!portraitFailed && (
            <img
              ref={portraitRef}
              src={portrait.src}
              alt={portrait.alt}
              onError={() => setPortraitFailed(true)}
              className="h-full w-auto max-w-[min(88vw,500px)] object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.7)] select-none"
              draggable="false"
            />
          )}
        </div>

        <div ref={metaRef} className="pointer-events-none absolute inset-0 z-20">
          <p
            data-meta
            className="absolute top-[4.85rem] right-8 text-[10px] font-medium uppercase tracking-[0.22em] text-paper/80 sm:right-10"
          >
            {location}
          </p>

          <div
            data-meta
            className="absolute inset-x-0 bottom-0 flex min-h-44 flex-col justify-end gap-4 px-5 pb-5 sm:h-32 sm:min-h-0 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-8"
          >
            <div>
              <h1 className="font-heading text-[clamp(2.25rem,3.6vw,3.75rem)] leading-none tracking-wide text-paper">
                {name}
              </h1>
              <p className="mt-1.5 text-sm text-muted">{role}</p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end sm:pb-0.5">
              <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {availability}
              </p>
              <div className="pointer-events-auto flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center border border-accent bg-accent px-4 py-2 font-medium text-ink transition-colors hover:bg-transparent hover:text-accent"
                >
                  {hero.primaryCta.label}
                </a>
                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center border border-line px-4 py-2 text-paper/90 transition-colors hover:border-accent hover:text-accent"
                >
                  {hero.secondaryCta.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
