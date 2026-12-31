import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const CURSOR_PALETTE = [
  "#ff2a3c",
  "#f59e0b",
  "#38bdf8",
  "#a855f7",
  "#10b981",
  "#fb7185",
]

const DEFAULT_FALLBACK_SLOTS = [
  { label: "Heading", left: "8%", top: "14%", width: "42%", height: "16%" },
  { label: "Media", left: "56%", top: "14%", width: "36%", height: "42%" },
  { label: "Copy", left: "8%", top: "36%", width: "42%", height: "28%" },
  { label: "Grid", left: "8%", top: "68%", width: "84%", height: "22%" },
]

function offsetForIndex(index) {
  const vectors = [
    { x: -48, y: -32 },
    { x: 54, y: -28 },
    { x: -58, y: 30 },
    { x: 46, y: 38 },
    { x: -34, y: -44 },
    { x: 40, y: 24 },
  ]
  return vectors[index % vectors.length]
}

function createDragBoxElement(slot) {
  const box = document.createElement("div")
  box.setAttribute("data-drag-box", "")
  box.style.position = "absolute"
  box.style.left = slot.left
  box.style.top = slot.top
  box.style.width = slot.width
  box.style.height = slot.height
  box.style.borderRadius = "6px"
  box.style.border = `1px dashed ${slot.color}b3`
  box.style.backgroundColor = `${slot.color}14`
  box.style.backdropFilter = "blur(1px)"

  const badge = document.createElement("div")
  badge.style.position = "absolute"
  badge.style.top = "-14px"
  badge.style.left = "-8px"
  badge.style.display = "flex"
  badge.style.alignItems = "center"
  badge.style.gap = "4px"
  badge.style.whiteSpace = "nowrap"

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  svg.setAttribute("width", "13")
  svg.setAttribute("height", "13")
  svg.setAttribute("viewBox", "0 0 16 16")
  svg.setAttribute("aria-hidden", "true")

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
  path.setAttribute("fill", slot.color)
  path.setAttribute("stroke", "#080708")
  path.setAttribute("stroke-width", "0.9")
  path.setAttribute(
    "d",
    "M1.2 1.2v11.6l3.3-3.1 2.6 4.7 2-.9-2.7-4.7 4.4-.1z",
  )
  svg.appendChild(path)

  const tag = document.createElement("span")
  tag.textContent = slot.label
  tag.style.borderRadius = "3px"
  tag.style.padding = "2px 6px"
  tag.style.fontSize = "9px"
  tag.style.fontWeight = "600"
  tag.style.letterSpacing = "0.14em"
  tag.style.textTransform = "uppercase"
  tag.style.backgroundColor = slot.color
  tag.style.color = "#080708"
  tag.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.45)"

  badge.appendChild(svg)
  badge.appendChild(tag)
  box.appendChild(badge)

  return box
}

export default function Reveal({
  label = "Section",
  className = "",
  contentClassName = "min-h-svh",
  children,
  onReveal,
}) {
  const rootRef = useRef(null)
  const overlayRef = useRef(null)
  const onRevealRef = useRef(onReveal)

  useLayoutEffect(() => {
    onRevealRef.current = onReveal
  })

  useLayoutEffect(() => {
    const root = rootRef.current
    const overlay = overlayRef.current
    if (!root || !overlay) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) {
      overlay.innerHTML = ""
      return
    }

    const isMobile = window.innerWidth < 768
    const maxSlots = isMobile ? 3 : 6
    const slotNodes = Array.from(
      root.querySelectorAll("[data-reveal-slot]"),
    ).slice(0, maxSlots)

    const rootRect = root.getBoundingClientRect()
    const slots =
      slotNodes.length > 0 && rootRect.width > 0 && rootRect.height > 0
        ? slotNodes.map((node, i) => {
            const rect = node.getBoundingClientRect()
            return {
              label: node.getAttribute("data-reveal-slot") || label,
              color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
              left: `${Math.max(0, rect.left - rootRect.left)}px`,
              top: `${Math.max(0, rect.top - rootRect.top)}px`,
              width: `${Math.max(48, rect.width)}px`,
              height: `${Math.max(32, rect.height)}px`,
            }
          })
        : DEFAULT_FALLBACK_SLOTS.slice(0, maxSlots).map((slot, i) => ({
            ...slot,
            color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
          }))

    overlay.innerHTML = ""
    const boxes = slots.map((slot) => {
      const el = createDragBoxElement(slot)
      overlay.appendChild(el)
      return el
    })

    const content = root.querySelector("[data-reveal-content]")

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      })

      gsap.set(content, { autoAlpha: 0 })
      gsap.set(overlay, { autoAlpha: 1 })

      boxes.forEach((box, i) => {
        const offset = offsetForIndex(i)
        gsap.set(box, {
          x: offset.x,
          y: offset.y,
          scale: 0.94,
          autoAlpha: 0,
        })
      })

      tl.to(boxes, {
        autoAlpha: 1,
        duration: 0.16,
        stagger: 0.04,
        ease: "power2.out",
      })
      tl.to(
        boxes,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.56,
          stagger: 0.05,
          ease: "power3.out",
        },
        "<0.04",
      )

      tl.addLabel("content", 0.62)
      tl.to(
        content,
        { autoAlpha: 1, duration: 0.45, ease: "power2.out" },
        "content",
      )
      onRevealRef.current?.(tl)

      tl.to(
        overlay,
        {
          autoAlpha: 0,
          duration: 0.34,
          ease: "power2.out",
          onComplete: () => {
            overlay.innerHTML = ""
          },
        },
        "content+=0.2",
      )

      ScrollTrigger.create({
        trigger: root,
        start: "top 82%",
        once: true,
        animation: tl,
      })
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)

    return () => {
      ctx.revert()
      overlay.innerHTML = ""
    }
  }, [label])

  return (
    <div ref={rootRef} data-reveal-root className={`relative ${className}`}>
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      />
      <div data-reveal-content className={`relative ${contentClassName}`}>
        {children}
      </div>
    </div>
  )
}
