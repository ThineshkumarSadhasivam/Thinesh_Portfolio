import { useEffect, useRef } from "react"

const DOT_COUNT = 340
const PALETTE = [
  "#ff2a3c",
  "#ff2a3c",
  "#fb7185",
  "#f5f0eb",
  "#f59e0b",
  "#38bdf8",
  "#a855f7",
]

function buildFibonacciSphere(count) {
  const points = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i
    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
      color: PALETTE[i % PALETTE.length],
      baseSize: i % 11 === 0 ? 3.2 : i % 5 === 0 ? 2.4 : 1.75,
    })
  }
  return points
}

const POINTS = buildFibonacciSphere(DOT_COUNT)

export default function DotSphere() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    let width = 0
    let height = 0
    let angleY = 0.4
    let angleX = 0.25
    let targetBiasX = 0
    let targetBiasY = 0
    let rafId = 0
    let isVisible = true

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(200, Math.floor(rect.width))
      height = Math.max(200, Math.floor(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2
      const radius = Math.min(width, height) * 0.38
      const fov = radius * 3.1

      const cosY = Math.cos(angleY)
      const sinY = Math.sin(angleY)
      const cosX = Math.cos(angleX + targetBiasY * 0.35)
      const sinX = Math.sin(angleX + targetBiasY * 0.35)

      const projected = POINTS.map((p) => {
        const x1 = p.x * cosY - p.z * sinY
        const z1 = p.z * cosY + p.x * sinY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = z1 * cosX + p.y * sinX

        const depth = z2 * radius
        const scale = fov / (fov + depth + radius * 0.4)
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          alpha: Math.max(0.14, Math.min(1, (1 - z2) * 0.56 + 0.18)),
          size: p.baseSize * scale * 1.15,
          color: p.color,
        }
      }).sort((a, b) => b.z - a.z)

      for (const dot of projected) {
        ctx.globalAlpha = dot.alpha
        ctx.fillStyle = dot.color
        ctx.beginPath()
        ctx.arc(dot.sx, dot.sy, dot.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const tick = () => {
      if (!isVisible) {
        rafId = 0
        return
      }
      angleY += 0.0048 + targetBiasX * 0.006
      render()
      rafId = window.requestAnimationFrame(tick)
    }

    const onPointerMove = (event) => {
      if (reducedMotion) return
      const rect = container.getBoundingClientRect()
      targetBiasX = ((event.clientX - rect.left) / rect.width - 0.5) * 1.2
      targetBiasY = ((event.clientY - rect.top) / rect.height - 0.5) * 1.2
    }

    const onPointerLeave = () => {
      targetBiasX = 0
      targetBiasY = 0
    }

    resize()
    render()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      render()
    })
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false
        if (isVisible && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(tick)
        }
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(container)

    container.addEventListener("pointermove", onPointerMove)
    container.addEventListener("pointerleave", onPointerLeave)

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick)
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      container.removeEventListener("pointermove", onPointerMove)
      container.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[440px]"
      aria-label="Interactive rotating 3D sphere of colored dots"
      role="img"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,60,0.22) 0%, rgba(59,8,19,0.28) 45%, transparent 72%)",
        }}
      />
      <canvas ref={canvasRef} className="relative h-full w-full" />
    </div>
  )
}
