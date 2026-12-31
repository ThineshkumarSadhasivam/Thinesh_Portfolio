import { Suspense, lazy, useRef, useState } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

const DotSphere = lazy(() => import("./DotSphere"))

const INITIAL_FORM = {
  name: "",
  email: "",
  topic: content.contact.topics[0],
  message: "",
  botcheck: "",
}

function getFormConfig(recipientEmail) {
  const web3FormsKey = (
    import.meta.env.VITE_WEB3FORMS_KEY ||
    content.contact.web3FormsKey ||
    ""
  ).trim()
  const formEndpoint = (
    import.meta.env.VITE_FORMSPREE_ENDPOINT ||
    content.contact.formEndpoint ||
    ""
  ).trim()

  if (web3FormsKey) {
    return { provider: "web3forms", key: web3FormsKey }
  }
  if (formEndpoint) {
    return { provider: "formspree", endpoint: formEndpoint }
  }
  return {
    provider: "formsubmit",
    endpoint: `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
  }
}

function SphereFallback() {
  return (
    <div
      className="mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center rounded-full border border-accent/20"
      style={{
        background:
          "radial-gradient(circle, rgba(255,42,60,0.18) 0%, rgba(59,8,19,0.24) 48%, transparent 72%)",
      }}
      aria-hidden="true"
    >
      <div className="h-3/4 w-3/4 rounded-full border border-dashed border-accent/35" />
    </div>
  )
}

export default function Contact() {
  const scopeRef = useRef(null)
  const {
    contact,
    email,
    phone,
    phoneHref,
    resumeUrl,
    socials,
    availability,
    location,
    timezone,
  } = content

  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [submittedName, setSubmittedName] = useState("")
  const [submittedTopic, setSubmittedTopic] = useState("")
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  const onReveal = (tl) => {
    const items = scopeRef.current?.querySelectorAll("[data-stagger]")
    if (!items?.length) return
    gsap.set(items, { autoAlpha: 0, y: 20 })
    tl.to(
      items,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: "power3.out",
      },
      "content+=0.05",
    )
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phone)
      setCopiedPhone(true)
      window.setTimeout(() => setCopiedPhone(false), 2000)
    } catch {
      setCopiedPhone(false)
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (status === "error") {
      setStatus("idle")
      setErrorMessage("")
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (form.botcheck) return

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error")
      setErrorMessage("Please fill in your name, email, and a short message.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus("error")
      setErrorMessage("Please enter a valid email address.")
      return
    }

    const config = getFormConfig(email)
    setStatus("sending")
    setErrorMessage("")

    try {
      let response
      if (config.provider === "web3forms") {
        const body = new URLSearchParams({
          access_key: config.key,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `[${form.topic}] Portfolio message from ${form.name.trim()}`,
          message: form.message.trim(),
          from_name: "Portfolio Contact Form",
        })
        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body,
        })
        const data = await response.json().catch(() => ({}))
        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to send your message right now.",
          )
        }
      } else if (config.provider === "formspree") {
        response = await fetch(config.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            topic: form.topic,
            message: form.message.trim(),
            _subject: `[${form.topic}] Portfolio message from ${form.name.trim()}`,
          }),
        })
        if (!response.ok) {
          const data = await response.json().catch(() => ({}))
          throw new Error(
            data?.errors?.[0]?.message ||
              "Unable to send your message right now.",
          )
        }
      } else {
        const body = new URLSearchParams({
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
          _subject: `[${form.topic}] Portfolio message from ${form.name.trim()}`,
          _template: "table",
          _captcha: "false",
        })
        response = await fetch(config.endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body,
        })
        const data = await response.json().catch(() => ({}))
        const isSuccess =
          response.ok && (data.success === true || data.success === "true")
        if (!isSuccess) {
          throw new Error(
            data.message || "Unable to deliver your message right now.",
          )
        }
      }

      setSubmittedName(form.name.trim())
      setSubmittedTopic(form.topic)
      setForm(INITIAL_FORM)
      setStatus("success")
    } catch (err) {
      setStatus("error")
      if (err instanceof TypeError) {
        setErrorMessage(
          "Could not reach the mail service (a network issue, firewall, or browser extension may be blocking it). Please try again or use your email app below.",
        )
      } else {
        setErrorMessage(
          err instanceof Error
            ? `${err.message.replace(/\.?$/, ".")} You can also reach me directly via email.`
            : "Network error while sending. Please try again or email me directly.",
        )
      }
    }
  }

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `[${form.topic}] Message from ${form.name || "Portfolio"}`,
  )}&body=${encodeURIComponent(form.message)}`

  const isSending = status === "sending"
  const profileLinks = socials.filter(
    (s) => s.label !== "Email" && s.label !== "Phone",
  )

  return (
    <section id="contact" className="relative scroll-mt-20 py-16 sm:py-24">
      <Reveal
        label={contact.label}
        contentClassName="flex min-h-[82svh] items-center"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-5 sm:px-10"
        >
          {/* Two-line Anton heading */}
          <div data-reveal-slot="Heading" data-stagger className="max-w-xl">
            <h2 className="font-heading text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.95] tracking-wide text-paper">
              <span className="block">{contact.headingLine1}</span>
              <span className="heading-italic block">
                {contact.headingLine2}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {contact.lede}
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
            {/* Left: Contact buttons + working form */}
            <div data-reveal-slot="Form" data-stagger className="space-y-6">
              <div className="flex flex-wrap gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em]">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-pointer rounded-full bg-accent px-4 py-2 text-paper shadow-[0_0_20px_rgba(255,42,60,0.35)] transition-colors hover:bg-accent-dim"
                >
                  {copiedEmail ? "Email Copied" : "Copy Email"}
                </button>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="cursor-pointer rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-paper/90 transition-colors hover:border-accent hover:text-accent"
                >
                  {copiedPhone ? "Phone Copied" : "Copy Phone"}
                </button>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-paper/90 transition-colors hover:border-accent hover:text-accent"
                >
                  Resume PDF
                </a>
                {profileLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-paper/85 transition-colors hover:border-accent hover:text-accent"
                  >
                    {social.label}
                  </a>
                ))}
              </div>

              <div className="glass-card rounded-2xl p-6 sm:p-8">
                {status === "success" ? (
                  <div className="space-y-4" aria-live="polite">
                    <div className="rounded-xl border border-accent/45 bg-accent/10 p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                        Message Sent
                      </p>
                      <p className="mt-2 text-lg font-medium text-paper">
                        Thanks, {submittedName}.
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-paper/80">
                        Your message regarding{" "}
                        <span className="text-paper">{submittedTopic}</span> has
                        been delivered. I will reply soon.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="cursor-pointer rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/90 transition-colors hover:border-accent hover:text-accent"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={isSending}
                    className="space-y-5"
                  >
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={Boolean(form.botcheck)}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          botcheck: event.target.checked ? "1" : "",
                        }))
                      }
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                          Your Name
                        </span>
                        <input
                          type="text"
                          name="name"
                          required
                          disabled={isSending}
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Recruiter or collaborator"
                          className="mt-2 w-full rounded-xl border border-paper/12 bg-ink/80 px-4 py-2.5 text-sm text-paper placeholder:text-muted/55 focus:border-accent focus:outline-none disabled:opacity-60"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                          Email Address
                        </span>
                        <input
                          type="email"
                          name="email"
                          required
                          disabled={isSending}
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="mt-2 w-full rounded-xl border border-paper/12 bg-ink/80 px-4 py-2.5 text-sm text-paper placeholder:text-muted/55 focus:border-accent focus:outline-none disabled:opacity-60"
                        />
                      </label>
                    </div>

                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                        Topic
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {contact.topics.map((topic) => {
                          const isSelected = form.topic === topic
                          return (
                            <button
                              key={topic}
                              type="button"
                              disabled={isSending}
                              onClick={() =>
                                setForm((prev) => ({ ...prev, topic }))
                              }
                              className={`cursor-pointer rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors disabled:opacity-60 ${
                                isSelected
                                  ? "border-accent bg-accent text-paper"
                                  : "border-paper/12 bg-ink/70 text-muted hover:border-accent hover:text-paper"
                              }`}
                            >
                              {topic}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <label className="block">
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                        Message
                      </span>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        disabled={isSending}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Share details about the internship, project, or collaboration..."
                        className="mt-2 w-full resize-y rounded-xl border border-paper/12 bg-ink/80 px-4 py-2.5 text-sm text-paper placeholder:text-muted/55 focus:border-accent focus:outline-none disabled:opacity-60"
                      />
                    </label>

                    {status === "error" && errorMessage && (
                      <p
                        role="alert"
                        aria-live="assertive"
                        className="rounded-xl border border-accent/50 bg-accent/10 px-4 py-2.5 text-xs leading-relaxed text-accent"
                      >
                        {errorMessage}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={isSending}
                        className="cursor-pointer rounded-full bg-accent px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper shadow-[0_0_24px_rgba(255,42,60,0.4)] transition-colors hover:bg-accent-dim disabled:cursor-wait disabled:opacity-70"
                      >
                        {isSending ? "Sending..." : "Send Message"}
                      </button>
                      <a
                        href={mailtoHref}
                        className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
                      >
                        Or use email app
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Lazy-loaded rotating 3D sphere of colored dots */}
            <div
              data-reveal-slot="Sphere"
              data-stagger
              className="flex flex-col items-center justify-center text-center"
            >
              <Suspense fallback={<SphereFallback />}>
                <DotSphere />
              </Suspense>
              <div className="mt-4 space-y-1 text-xs text-muted">
                <p className="flex items-center justify-center gap-2 uppercase tracking-[0.18em] text-paper/85">
                  <span
                    className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgba(255,42,60,0.9)]"
                    aria-hidden="true"
                  />
                  {availability}
                </p>
                <p>
                  {email} ·{" "}
                  <a href={phoneHref} className="transition-colors hover:text-accent">
                    +91 {phone}
                  </a>
                </p>
                <p>
                  {location} · {timezone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
