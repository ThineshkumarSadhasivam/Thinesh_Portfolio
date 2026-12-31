import { useState } from "react"
import content from "../data/content"
import Modal from "./Modal"

export default function CertificateModal({ certificate, onClose, onJumpToSkill }) {
  const [copied, setCopied] = useState(false)

  const handleCopyId = async () => {
    if (!certificate?.credentialId) return
    try {
      await navigator.clipboard.writeText(certificate.credentialId)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Modal
      isOpen={Boolean(certificate)}
      onClose={onClose}
      title={certificate?.title ?? ""}
      subtitle={
        certificate ? `${certificate.issuer} · Issued ${certificate.year}` : ""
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
                  Certificate of Completion · Mockup
                </p>
                <p className="mt-4 font-heading text-3xl tracking-wide text-paper sm:text-4xl">
                  {content.name}
                </p>
                <p className="mt-2 text-sm text-muted">
                  has completed the requirements for
                </p>
                <p className="mt-1 text-lg font-medium text-paper">
                  {certificate.title}
                </p>
              </div>
              <div className="border border-accent/50 px-3 py-2 text-right">
                <p className="text-[9px] uppercase tracking-[0.2em] text-muted">
                  Year
                </p>
                <p className="font-heading text-2xl text-accent">
                  {certificate.year}
                </p>
              </div>
            </div>
            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-muted">
              <span>{certificate.issuer}</span>
              <span className="font-mono text-[11px] text-paper/85">
                {certificate.credentialId}
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-paper/90">
            {certificate.summary}
          </p>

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
                  {skill} ↑
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5 text-[11px] uppercase tracking-[0.18em]">
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-accent bg-accent px-4 py-2 font-medium text-ink transition-colors hover:bg-transparent hover:text-accent"
            >
              Verify Credential <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={handleCopyId}
              className="cursor-pointer border border-line px-4 py-2 text-paper/90 transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? "Credential ID Copied ✓" : "Copy Credential ID"}
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
