import { useRef, useState } from "react"
import gsap from "gsap"
import content from "../data/content"
import Reveal from "./Reveal"

const INITIAL_FORM = {
  name: "",
  email: "",
  topic: content.contact.topics[0],
  message: "",
}

export default function Contact() {
  const scopeRef = useRef(null)
  const { contact, email, phone, phoneHref, socials, availability, location, timezone } =
    content
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState("")
  const [submitted, setSubmitted] = useState(null)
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
        duration: 0.6,
        stagger: 0.08,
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
    if (error) setError("")
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and a short message.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.")
      return
    }
    setSubmitted({ ...form, timestamp: new Date().toLocaleTimeString() })
    setForm(INITIAL_FORM)
  }

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `[${form.topic}] Message from ${form.name || "Portfolio"}`,
  )}&body=${encodeURIComponent(form.message)}`

  return (
    <section
      id="contact"
      className="relative scroll-mt-14 overflow-hidden py-4"
    >
      <Reveal
        index={contact.index}
        label={contact.label}
        frameClassName="top-4 right-3 bottom-4 left-3 sm:right-4 sm:left-4"
        contentClassName="flex min-h-[82svh] items-center"
        onReveal={onReveal}
      >
        <div
          ref={scopeRef}
          className="mx-auto w-full max-w-6xl px-8 py-20 sm:px-14 sm:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p
                data-stagger
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
              >
                {contact.kicker}
              </p>
              <h2
                data-stagger
                className="mt-3 font-heading text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.95] tracking-wide text-paper"
              >
                {contact.heading}
              </h2>
              <p
                data-stagger
                className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base"
              >
                {contact.lede}
              </p>

              <div
                data-stagger
                className="mt-8 border border-line bg-surface p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-muted">
                  <span className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {availability}
                  </span>
                  <span>{timezone}</span>
                </div>
                <p className="mt-4 text-base font-semibold text-paper break-all sm:text-lg">
                  {email}
                </p>
                <p className="mt-1 text-sm text-muted">
                  <a href={phoneHref} className="transition-colors hover:text-accent">
                    +91 {phone}
                  </a>{" "}
                  · {location}
                </p>
                <p className="mt-1 text-xs text-muted">{contact.responseTime}</p>
                <div className="mt-5 flex flex-wrap gap-2.5 text-[11px] uppercase tracking-[0.18em]">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="cursor-pointer border border-accent bg-accent px-3.5 py-2 font-medium text-ink transition-colors hover:bg-transparent hover:text-accent"
                  >
                    {copiedEmail ? "Email Copied ✓" : "Copy Email"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="cursor-pointer border border-line px-3.5 py-2 text-paper/90 transition-colors hover:border-accent hover:text-accent"
                  >
                    {copiedPhone ? "Phone Copied ✓" : "Copy Phone"}
                  </button>
                  <a
                    href={`mailto:${email}`}
                    className="border border-line px-3.5 py-2 text-paper/90 transition-colors hover:border-accent hover:text-accent"
                  >
                    Mail App
                  </a>
                </div>
              </div>

              <div data-stagger className="mt-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                  Profiles & Direct Links
                </p>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {socials.map((social) => {
                    const isExternal = social.href.startsWith("http")
                    return (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noreferrer" : undefined}
                          className="group flex items-center justify-between gap-4 py-3.5 text-sm transition-colors hover:text-accent"
                        >
                          <span className="shrink-0 font-medium text-paper group-hover:text-accent">
                            {social.label}
                          </span>
                          <span className="flex min-w-0 items-center gap-2 truncate text-xs text-muted group-hover:text-accent">
                            <span className="truncate">{social.handle}</span>
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            <div data-stagger className="border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h3 className="font-heading text-2xl tracking-wide text-paper">
                  Send a Note
                </h3>
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent">
                  Preview Form
                </span>
              </div>

              {submitted ? (
                <div className="mt-6 space-y-4">
                  <div className="border border-accent/60 bg-ink p-5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                      Message Preview Saved · {submitted.timestamp}
                    </p>
                    <p className="mt-2 text-base font-medium text-paper">
                      Thanks, {submitted.name}.
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Your message about{" "}
                      <span className="text-paper">{submitted.topic}</span> was
                      captured locally. Connect this form to Formspree or your
                      own API to receive submissions directly.
                    </p>
                    <blockquote className="mt-4 border-l-2 border-accent pl-3 text-sm text-paper/85">
                      {submitted.message}
                    </blockquote>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="cursor-pointer border border-line px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-paper/90 transition-colors hover:border-accent hover:text-accent"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                        Your Name
                      </span>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Recruiter or collaborator"
                        className="mt-2 w-full border border-line bg-ink px-3.5 py-2.5 text-sm text-paper placeholder:text-muted/50 focus:border-accent focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                        Email Address
                      </span>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="mt-2 w-full border border-line bg-ink px-3.5 py-2.5 text-sm text-paper placeholder:text-muted/50 focus:border-accent focus:outline-none"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                      Topic
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {contact.topics.map((topic) => {
                        const isSelected = form.topic === topic
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, topic }))
                            }
                            className={`cursor-pointer border px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                              isSelected
                                ? "border-accent bg-accent font-medium text-ink"
                                : "border-line bg-ink text-muted hover:border-accent hover:text-paper"
                            }`}
                          >
                            {topic}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <label className="block">
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                      Message
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share details about the internship, project, or collaboration..."
                      className="mt-2 w-full resize-y border border-line bg-ink px-3.5 py-2.5 text-sm text-paper placeholder:text-muted/50 focus:border-accent focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="border border-accent/60 bg-accent/10 px-3.5 py-2 text-xs text-accent"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="cursor-pointer border border-accent bg-accent px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-transparent hover:text-accent"
                    >
                      Send Message
                    </button>
                    <a
                      href={mailtoHref}
                      className="text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                    >
                      Or use email app
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
