import content from "../data/content"
import Modal from "./Modal"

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
          <div className="relative border border-accent/60 bg-ink p-6 sm:p-8">
            <div
              className="pointer-events-none absolute inset-2 border border-line"
              aria-hidden="true"
            />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-accent">
                  Hackathon Achievement
                </p>
                <p className="mt-4 font-heading text-3xl tracking-wide text-paper sm:text-4xl">
                  {content.name}
                </p>
                <p className="mt-2 text-sm text-muted">
                  Recognized at {certificate.issuer}
                </p>
                <p className="mt-1 text-lg font-medium text-paper">
                  {certificate.title}
                </p>
              </div>
              <div className="border border-accent/50 px-3 py-2 text-right">
                <p className="text-[9px] uppercase tracking-[0.2em] text-muted">
                  Date
                </p>
                <p className="font-heading text-2xl text-accent">
                  {certificate.date || certificate.year}
                </p>
              </div>
            </div>
            {certificate.badge && (
              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-muted">
                <span>Kongu Engineering College · B.E. CSE</span>
                <span className="border border-accent/50 bg-accent/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
                  {certificate.badge}
                </span>
              </div>
            )}
          </div>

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
                    className="cursor-pointer border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-paper/85 transition-colors hover:border-accent hover:text-accent"
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedProject && (
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5 text-[11px] uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenProject?.(relatedProject)
                }}
                className="cursor-pointer border border-accent bg-accent px-4 py-2 font-medium text-ink transition-colors hover:bg-transparent hover:text-accent"
              >
                Open Related Project: {relatedProject.title}
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}
