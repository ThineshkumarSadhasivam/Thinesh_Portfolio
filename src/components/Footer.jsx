import content from "../data/content"

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-lg tracking-wide text-paper">
            {content.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            © {CURRENT_YEAR} · Built with mockup data in{" "}
            <code className="text-paper/80">src/data/content.js</code>
          </p>
        </div>

        <nav
          aria-label="Footer sections"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-muted"
        >
          {content.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#hero"
          className="shrink-0 border border-line px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-paper/90 transition-colors hover:border-accent hover:text-accent"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
