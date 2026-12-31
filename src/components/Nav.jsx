import { useEffect, useState } from "react"
import content from "../data/content"

export default function Nav() {
  const [activeId, setActiveId] = useState(content.nav[0]?.id ?? "hero")
  const [menuOpen, setMenuOpen] = useState(false)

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
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex flex-col items-center px-3 sm:top-4 sm:px-6">
      <div className="pointer-events-auto flex w-full max-w-fit items-center justify-between gap-2 rounded-full border border-paper/12 bg-surface/80 px-2.5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl md:justify-center md:gap-1">
        <a
          href={`#${content.nav[0]?.id ?? "hero"}`}
          className="flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1 font-heading text-base tracking-wide text-paper transition-colors hover:text-accent md:mr-2 md:text-lg"
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgba(255,42,60,0.8)]"
            aria-hidden="true"
          />
          <span className="md:hidden">{content.name}</span>
          <span className="hidden md:inline">{content.initials}</span>
        </a>

        <nav
          aria-label="Sections"
          className="hidden items-center gap-1 md:flex"
        >
          {content.nav.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-paper shadow-[0_0_18px_rgba(255,42,60,0.45)]"
                    : "text-paper/75 hover:bg-paper/8 hover:text-paper"
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="shrink-0 cursor-pointer rounded-full border border-paper/15 bg-paper/5 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:border-accent hover:text-accent md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile sections"
          className="pointer-events-auto mt-2.5 grid w-full max-w-xs grid-cols-2 gap-1.5 rounded-2xl border border-paper/12 bg-surface/92 p-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl md:hidden"
        >
          {content.nav.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-3 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "bg-accent text-paper"
                    : "text-paper/80 hover:bg-paper/8 hover:text-paper"
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
