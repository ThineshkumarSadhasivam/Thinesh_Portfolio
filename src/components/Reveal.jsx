import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const BRACKETS = [
  "top-0 left-0 border-l border-t",
  "top-0 right-0 border-r border-t",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-r border-b",
]

function Outline({ className = "inset-0" }) {
  return (
    <div className={`absolute ${className}`}>
      <span
        data-reveal-line="x"
        className="absolute top-0 left-0 h-px w-full origin-left bg-accent"
      />
      <span
        data-reveal-line="y"
        className="absolute top-0 right-0 h-full w-px origin-top bg-accent"
      />
      <span
        data-reveal-line="x"
        className="absolute right-0 bottom-0 h-px w-full origin-right bg-accent"
      />
      <span
        data-reveal-line="y"
        className="absolute bottom-0 left-0 h-full w-px origin-bottom bg-accent"
      />
    </div>
  )
}

function Cursor({ label, className, fromX, fromY, flip = false }) {
  return (
    <div
      data-reveal-cursor
      data-from-x={fromX}
      data-from-y={fromY}
      className={`absolute flex items-center gap-1.5 text-accent ${className}`}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={flip ? "-scale-x-100 -scale-y-100" : undefined}
      >
        <path
          fill="currentColor"
          d="M1.1 1.1v11.4l3.3-3 2.7 4.8 1.9-.9-2.8-4.7 4.2-.1z"
        />
      </svg>
      <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
        {label}
      </span>
    </div>
  )
}

export default function Reveal({
  index = "01",
  label = "Section",
  className = "",
  frameClassName = "inset-3",
  contentClassName = "min-h-svh",
  children,
  onReveal,
}) {
  const rootRef = useRef(null)
  const onRevealRef = useRef(onReveal)

  useLayoutEffect(() => {
    onRevealRef.current = onReveal
  })

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const content = root.querySelector("[data-reveal-content]")
    const xLines = root.querySelectorAll('[data-reveal-line="x"]')
    const yLines = root.querySelectorAll('[data-reveal-line="y"]')
    const boxes = root.querySelectorAll("[data-reveal-box]")
    const cursors = root.querySelectorAll("[data-reveal-cursor]")

    if (motion.matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      })

      gsap.set(xLines, { scaleX: 0 })
      gsap.set(yLines, { scaleY: 0 })
      gsap.set(boxes, { scale: 0, autoAlpha: 0, transformOrigin: "center" })
      gsap.set(content, { autoAlpha: 0 })
      cursors.forEach((cursor) => {
        gsap.set(cursor, {
          x: Number(cursor.dataset.fromX),
          y: Number(cursor.dataset.fromY),
          autoAlpha: 0,
        })
      })

      tl.to(xLines, { scaleX: 1, duration: 0.7, stagger: 0.08, ease: "power2.inOut" })
      tl.to(
        yLines,
        { scaleY: 1, duration: 0.65, stagger: 0.08, ease: "power2.inOut" },
        "-=0.45",
      )
      tl.to(
        boxes,
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "back.out(2)",
        },
        "-=0.45",
      )
      cursors.forEach((cursor, i) => {
        tl.to(
          cursor,
          { x: 0, y: 0, autoAlpha: 1, duration: 0.7 },
          i === 0 ? "-=0.4" : "<0.08",
        )
      })

      tl.addLabel("content", "-=0.12")
      tl.to(content, { autoAlpha: 1, duration: 0.45 }, "content")
      onRevealRef.current?.(tl)

      ScrollTrigger.create({
        trigger: root,
        start: "top 82%",
        once: true,
        animation: tl,
      })
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      data-reveal-root
      className={`relative ${className}`}
    >
      <div
        className={`pointer-events-none absolute z-30 ${frameClassName}`}
        aria-hidden="true"
      >
        <Outline />
        <Outline className="inset-2 opacity-50" />
        {BRACKETS.map((bracket) => (
          <span
            key={bracket}
            data-reveal-box
            className={`absolute h-4 w-4 border-accent ${bracket}`}
          />
        ))}
        <Cursor
          label={index}
          fromX={-46}
          fromY={-28}
          className="top-3 left-3"
        />
        <Cursor
          label={label}
          fromX={42}
          fromY={26}
          flip
          className="right-3 bottom-3 flex-row-reverse"
        />
      </div>
      <div data-reveal-content className={`relative ${contentClassName}`}>
        {children}
      </div>
    </div>
  )
}
