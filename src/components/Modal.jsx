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
        className="absolute inset-0 bg-ink/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="glass-card relative z-10 flex max-h-[88svh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-accent/40 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
        <div className="relative flex items-start justify-between gap-4 border-b border-paper/10 px-6 py-5 sm:px-8">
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
            className="shrink-0 cursor-pointer rounded-full border border-paper/15 bg-paper/5 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/85 transition-colors hover:border-accent hover:text-accent"
          >
            Close
          </button>
        </div>
        <div className="relative overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          {children}
        </div>
      </div>
    </div>
  )
}
