import { useState } from "react"

export default function ProjectVisual({
  src,
  alt = "",
  pattern = "grid",
  label = "PROJECT",
}) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
      {src && !imageFailed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-top"
          draggable="false"
        />
      ) : (
        <svg
          viewBox="0 0 480 300"
          className="h-full w-full text-accent"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`glow-${pattern}`} cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#ff2a3c" stopOpacity="0.26" />
              <stop offset="60%" stopColor="#3b0813" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#080708" stopOpacity="1" />
            </radialGradient>
            <pattern
              id={`dots-${pattern}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="#3a2027" />
            </pattern>
          </defs>
          <rect width="480" height="300" fill={`url(#glow-${pattern})`} />
          <rect width="480" height="300" fill={`url(#dots-${pattern})`} opacity="0.65" />

          {pattern === "grid" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="44" y="42" width="160" height="216" stroke="#f5f0eb" strokeOpacity="0.24" />
              <rect x="224" y="42" width="212" height="100" strokeOpacity="0.72" />
              <rect x="224" y="160" width="98" height="98" stroke="#f5f0eb" strokeOpacity="0.28" />
              <rect x="338" y="160" width="98" height="98" fill="currentColor" fillOpacity="0.14" strokeOpacity="0.85" />
              <line x1="64" y1="78" x2="184" y2="78" strokeOpacity="0.9" strokeWidth="2" />
              <line x1="64" y1="104" x2="160" y2="104" stroke="#f5f0eb" strokeOpacity="0.38" />
              <circle cx="387" cy="209" r="24" strokeOpacity="0.85" />
              <circle cx="387" cy="209" r="4" fill="currentColor" />
            </g>
          )}

          {pattern === "waves" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.3">
              <circle cx="240" cy="150" r="96" stroke="#f5f0eb" strokeOpacity="0.2" />
              <circle cx="240" cy="150" r="68" strokeOpacity="0.48" />
              <circle cx="240" cy="150" r="40" fill="currentColor" fillOpacity="0.14" strokeOpacity="0.9" />
              <path
                d="M36 150 Q 96 76, 156 150 T 276 150 T 396 150 T 456 150"
                strokeOpacity="0.9"
              />
              <path
                d="M36 150 Q 96 224, 156 150 T 276 150 T 396 150 T 456 150"
                stroke="#f5f0eb"
                strokeOpacity="0.32"
              />
            </g>
          )}

          {pattern === "blueprint" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="52" y="48" width="108" height="58" stroke="#f5f0eb" strokeOpacity="0.36" />
              <rect x="186" y="48" width="108" height="58" fill="currentColor" fillOpacity="0.14" strokeOpacity="0.88" />
              <rect x="320" y="48" width="108" height="58" stroke="#f5f0eb" strokeOpacity="0.36" />
              <path d="M106 106 V148 H240 V106" strokeOpacity="0.58" />
              <path d="M374 106 V148 H240" strokeOpacity="0.58" />
              <path d="M240 148 V192" strokeOpacity="0.92" />
              <rect x="132" y="192" width="216" height="60" strokeOpacity="0.85" />
              <circle cx="154" cy="222" r="7" fill="currentColor" />
              <line x1="176" y1="216" x2="324" y2="216" stroke="#f5f0eb" strokeOpacity="0.45" />
              <line x1="176" y1="230" x2="276" y2="230" stroke="#f5f0eb" strokeOpacity="0.26" />
            </g>
          )}
        </svg>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
      <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-paper/15 bg-ink/75 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-paper/90 backdrop-blur-sm">
        {label}
      </div>
    </div>
  )
}
