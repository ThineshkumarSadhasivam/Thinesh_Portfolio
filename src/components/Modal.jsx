import { useEffect } from "react"

export default function Modal({ isOpen, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex max-h-[88svh] w-full max-w-3xl flex-col border border-accent/80 bg-surface shadow-2xl">
        <div
          className="pointer-events-none absolute inset-1.5 border border-accent/25"
          aria-hidden="true"
        />
        <div className="relative flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
          <div className="min-w-0">
            {subtitle && (
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                {subtitle}
              </p>
            )}
            <h3 className="mt-1 font-heading text-2xl tracking-wide text-paper sm:text-3xl">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="shrink-0 cursor-pointer border border-line px-2.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            Close ×
          </button>
        </div>
        <div className="relative overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          {children}
        </div>
      </div>
    </div>
  )
}
