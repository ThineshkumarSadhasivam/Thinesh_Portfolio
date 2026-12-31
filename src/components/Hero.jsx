import { useRef } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function Hero() {
  const portraitRef = useRef(null)
  const metaRef = useRef(null)
  const { hero, name, role, availability, portrait } = content

  const onReveal = (tl) => {
    const root = portraitRef.current?.closest("[data-reveal-root]")
    const letters = root
      ? gsap.utils.toArray(".hero-letter", root)
      : gsap.utils.toArray(".hero-letter")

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
        frameClassName="top-16 right-3 bottom-36 left-3 sm:right-4 sm:bottom-32 sm:left-4"
        onReveal={onReveal}
      >
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[56%] z-0 -translate-y-1/2 text-center font-heading leading-[0.8] text-paper sm:top-[52%]"
        >
          <span className="inline-flex max-w-full flex-nowrap justify-center text-[clamp(2.6rem,11.8vw,11.5rem)]">
            {hero.word.split("").map((char, i) => (
              <span key={`${char}-${i}`} className="inline-block overflow-hidden">
                <span className="hero-letter inline-block">{char}</span>
              </span>
            ))}
          </span>
        </p>

        <div className="pointer-events-none absolute inset-x-0 top-56 bottom-36 z-10 flex items-end justify-center sm:top-44 sm:bottom-32">
          <img
            ref={portraitRef}
            src={portrait.src}
            alt={portrait.alt}
            className="h-full w-auto max-w-[min(86vw,460px)] object-contain object-bottom select-none"
            draggable="false"
          />
        </div>

        <div ref={metaRef} className="pointer-events-none absolute inset-0 z-20">
          <div
            data-meta
            className="pointer-events-auto absolute inset-x-7 top-24 flex flex-col gap-4 sm:inset-x-12 sm:top-24 md:flex-row md:items-end md:justify-between md:gap-8"
          >
            <div className="max-w-xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
                {hero.kicker}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/95 sm:text-base">
                {hero.lede}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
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

          <div
            data-meta
            className="absolute inset-x-0 bottom-0 flex h-36 items-end justify-between gap-6 px-5 pb-5 sm:h-32 sm:px-8"
          >
            <div>
              <h1 className="font-heading text-[clamp(2.15rem,3.4vw,3.5rem)] leading-none tracking-wide">
                {name}
              </h1>
              <p className="mt-1 text-sm text-muted">{role}</p>
            </div>
            <div className="flex flex-col items-end gap-2 pb-1">
              <p className="flex items-center gap-2 text-right text-[11px] uppercase tracking-[0.18em] text-muted">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {availability}
              </p>
              <a
                href="#about"
                className="pointer-events-auto text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-accent"
              >
                Scroll to explore
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
