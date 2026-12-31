import { useState } from "react"
import content from "../data/content"
import Modal from "./Modal"

function CertificateImage({ certificate }) {
  const [imageFailed, setImageFailed] = useState(false)

  if (certificate.image && !imageFailed) {
    return (
      <div className="overflow-hidden rounded-xl border border-paper/15 bg-ink">
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate`}
          onError={() => setImageFailed(true)}
          className="max-h-[58svh] w-full object-contain"
        />
      </div>
    )
  }

  return (
    <div className="relative rounded-xl border border-accent/45 bg-gradient-to-br from-wine/60 via-surface to-ink p-6 sm:p-8">
      <div
        className="pointer-events-none absolute inset-2.5 rounded-lg border border-paper/10"
        aria-hidden="true"
      />
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-accent">
            Recognition
          </p>
          <p className="mt-4 font-heading text-3xl tracking-wide text-paper sm:text-4xl">
            {content.name}
          </p>
          <p className="mt-2 text-sm text-muted">
            {certificate.issuer}
          </p>
          <p className="mt-1 text-lg font-medium text-paper">
            {certificate.title}
          </p>
        </div>
        <div className="rounded-xl border border-accent/45 bg-accent/10 px-3.5 py-2 text-right">
          <p className="text-[9px] uppercase tracking-[0.2em] text-muted">
            Date
          </p>
          <p className="font-heading text-2xl text-accent">
            {certificate.date || certificate.year}
          </p>
        </div>
      </div>
      {certificate.badge && (
        <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-paper/10 pt-4 text-xs text-muted">
          <span>Kongu Engineering College · B.E. CSE</span>
          <span className="rounded-full border border-accent/45 bg-accent/12 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
            {certificate.badge}
          </span>
        </div>
      )}
    </div>
  )
}

export default function CertificateModal({
  certificate,
  onClose,
  onJumpToSkill,
  onOpenProject,
}) {
  const relatedProject = certificate?.relatedProjectId
    ? content.projects.items.find((p) => p.id === certificate.relatedProjectId)
    : null

  return (
    <Modal
      isOpen={Boolean(certificate)}
      onClose={onClose}
      title={certificate?.title ?? ""}
      subtitle={
        certificate
          ? `${certificate.issuer} · ${certificate.date || certificate.year}`
          : ""
      }
    >
      {certificate && (
        <div className="space-y-6">
          <CertificateImage key={certificate.id} certificate={certificate} />

          <p className="text-sm leading-relaxed text-paper/90">
            {certificate.summary}
          </p>

          {certificate.skills?.length > 0 && (
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                Related Skills
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {certificate.skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => {
                      onClose()
                      onJumpToSkill(skill)
                    }}
                    className="cursor-pointer rounded-full border border-paper/15 bg-paper/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-paper/85 transition-colors hover:border-accent hover:text-accent"
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedProject && (
            <div className="flex flex-wrap items-center gap-3 border-t border-paper/10 pt-5 text-[11px] font-medium uppercase tracking-[0.16em]">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenProject?.(relatedProject)
                }}
                className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-paper shadow-[0_0_20px_rgba(255,42,60,0.35)] transition-colors hover:bg-accent-dim"
              >
                View Related Project: {relatedProject.title}
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}
