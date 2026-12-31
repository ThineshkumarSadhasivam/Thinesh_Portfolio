import content from "../data/content"

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const giantName = content.name.toUpperCase()

  return (
    <footer className="relative overflow-hidden border-t border-paper/10 pt-12 pb-6 sm:pt-16 sm:pb-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 100%, rgba(120, 14, 34, 0.32), transparent 72%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-paper/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-paper">{content.name}</p>
            <p className="mt-1 text-xs text-muted">
              © {CURRENT_YEAR} · {content.role}
            </p>
          </div>

          <nav
            aria-label="Footer sections"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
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
            className="shrink-0 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/90 transition-colors hover:border-accent hover:text-accent"
          >
            Back to top
          </a>
        </div>
      </div>

      {/* Giant red outlined name across the bottom edge */}
      <div className="relative mt-6 w-full select-none px-2 sm:mt-8 sm:px-4">
        <svg
          viewBox="0 0 1400 210"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={giantName}
        >
          <text
            x="700"
            y="175"
            textAnchor="middle"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "178px",
              letterSpacing: "0.03em",
              fill: "transparent",
              stroke: "#ff2a3c",
              strokeWidth: "2.5px",
              filter: "drop-shadow(0 0 22px rgba(255, 42, 60, 0.28))",
            }}
          >
            {giantName}
          </text>
        </svg>
      </div>
    </footer>
  )
}
