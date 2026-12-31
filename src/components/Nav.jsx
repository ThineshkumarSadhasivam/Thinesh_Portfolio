import { useEffect, useState } from "react"
import content from "../data/content"

export default function Nav() {
  const [activeId, setActiveId] = useState("hero")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const sections = content.nav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    )

    sections.forEach((section) => observer.observe(section))

    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0
      setProgress(ratio)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-ink/85 backdrop-blur-md">
      <div className="flex h-14 items-center gap-6 px-4 sm:px-6">
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-2 font-heading text-xl tracking-wide text-paper transition-colors hover:text-accent"
        >
          <span
            className="inline-block h-2 w-2 border border-accent bg-accent/20"
            aria-hidden="true"
          />
          {content.name}
        </a>
        <nav
          aria-label="Sections"
          className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto text-[11px] uppercase tracking-[0.18em] text-muted [scrollbar-width:none] sm:justify-end [&::-webkit-scrollbar]:hidden"
        >
          {content.nav.map((item, index) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative shrink-0 py-1 transition-colors hover:text-accent ${
                  isActive ? "text-paper" : ""
                }`}
              >
                <span
                  className={`mr-1.5 hidden text-[9px] tabular-nums sm:inline ${
                    isActive ? "text-accent" : "text-muted/60"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                  aria-hidden="true"
                />
              </a>
            )
          })}
        </nav>
      </div>
      <div
        className="pointer-events-none h-px w-full origin-left bg-accent/80"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>
  )
}
