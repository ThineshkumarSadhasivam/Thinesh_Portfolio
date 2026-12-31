import { useRef, useState } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

export default function Hero() {
  const wordRef = useRef(null)
  const portraitRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const cornersRef = useRef(null)
  const [portraitFailed, setPortraitFailed] = useState(false)

  const { hero, name, role, availability, portrait } = content
  const letters = hero.word.split("")
  const letterPositions = [162, 284, 408, 526, 634, 750, 862, 944, 1038]

  const onReveal = (tl) => {
    const svgLetters = wordRef.current
      ? gsap.utils.toArray(".hero-outline-letter", wordRef.current)
      : []

    if (svgLetters.length) {
      gsap.set(svgLetters, {
        strokeDasharray: 900,
        strokeDashoffset: 900,
        fillOpacity: 0,
        strokeOpacity: 1,
      })
      tl.to(
        svgLetters,
        {
          strokeDashoffset: 0,
          duration: 0.72,
          stagger: 0.04,
          ease: "power2.inOut",
        },
        "content-=0.08",
      )
      tl.to(
        svgLetters,
        {
          fillOpacity: 1,
          strokeOpacity: 0.35,
          duration: 0.48,
          stagger: 0.035,
          ease: "power2.out",
        },
        "content+=0.34",
      )
    }

    if (portraitRef.current) {
      gsap.set(portraitRef.current, { y: 64, autoAlpha: 0 })
      tl.to(
        portraitRef.current,
        { y: 0, autoAlpha: 1, duration: 0.78, ease: "power3.out" },
        "content+=0.14",
      )
    }

    const fadeTargets = [
      cornersRef.current,
      leftRef.current,
      rightRef.current,
    ].filter(Boolean)

    if (fadeTargets.length) {
      gsap.set(fadeTargets, { y: 18, autoAlpha: 0 })
      tl.to(
        fadeTargets,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: "power2.out",
        },
        "content+=0.18",
      )
    }
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <Reveal
        label={hero.label}
        contentClassName="flex min-h-svh flex-col justify-between px-5 pt-24 pb-10 sm:px-10 sm:pt-28 sm:pb-12"
        onReveal={onReveal}
      >
        {/* Ambient wine-red stage glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 50% at 50% 42%, rgba(255, 42, 60, 0.16), rgba(75, 9, 24, 0.28) 42%, transparent 74%)",
          }}
        />

        {/* Top corners: role (left) and availability (right) */}
        <div
          ref={cornersRef}
          className="relative z-20 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          <span>{role}</span>
          <span className="flex items-center gap-2 text-paper/85">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(255,42,60,0.9)]"
              aria-hidden="true"
            />
            {availability}
          </span>
        </div>

        {/* Centerpiece: huge red outlined -> filled PORTFOLIO with cut-out portrait */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center py-10 sm:py-12">
          <div
            data-reveal-slot="Wordmark"
            className="relative w-full max-w-6xl select-none"
          >
            <svg
              ref={wordRef}
              viewBox="0 0 1200 280"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label={hero.word}
            >
              {letters.map((char, index) => (
                <text
                  key={`${char}-${index}`}
                  x={letterPositions[index] ?? 120 + index * 120}
                  y="222"
                  textAnchor="middle"
                  className="hero-outline-letter"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "238px",
                    letterSpacing: "0.02em",
                    fill: "#ff2a3c",
                    fillOpacity: 1,
                    stroke: "#ff2a3c",
                    strokeWidth: "3px",
                    paintOrder: "stroke fill",
                  }}
                >
                  {char}
                </text>
              ))}
            </svg>
          </div>

          {!portraitFailed && (
            <div className="pointer-events-none absolute inset-x-0 -bottom-10 z-20 flex justify-center sm:-bottom-14">
              <img
                ref={portraitRef}
                src={portrait.src}
                alt={portrait.alt}
                onError={() => setPortraitFailed(true)}
                className="h-[min(56svh,480px)] w-auto max-w-[min(86vw,440px)] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.8)] select-none"
                draggable="false"
              />
            </div>
          )}
        </div>

        {/* Bottom flanks: left intro + right 3 real stats */}
        <div className="relative z-20 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div
            ref={leftRef}
            data-reveal-slot="Intro"
            className="max-w-md"
          >
            <p className="font-script text-2xl leading-none text-accent sm:text-3xl">
              {hero.greeting}
            </p>
            <h1 className="mt-1.5 font-heading text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.95] tracking-wide text-paper">
              {name}
            </h1>
            <p className="mt-2 text-sm font-medium text-paper/90 sm:text-base">
              {role}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {hero.line}
            </p>
          </div>

          <div
            ref={rightRef}
            data-reveal-slot="Stats"
            className="grid grid-cols-3 gap-4 border-t border-line pt-5 sm:gap-8 md:border-t-0 md:border-l md:pt-0 md:pl-8"
          >
            {hero.stats.map((stat) => (
              <div key={stat.label} className="md:text-right">
                <p className="font-heading text-3xl leading-none tracking-wide text-accent tabular-nums sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
