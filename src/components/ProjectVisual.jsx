export default function ProjectVisual({ pattern = "grid", label = "PLATE" }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-ink">
      <svg
        viewBox="0 0 480 300"
        className="h-full w-full text-accent"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`dots-${pattern}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#2c2a26" />
          </pattern>
        </defs>
        <rect width="480" height="300" fill={`url(#dots-${pattern})`} />

        {pattern === "grid" && (
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="44" y="42" width="160" height="216" stroke="#f3efe6" strokeOpacity="0.22" />
            <rect x="224" y="42" width="212" height="100" strokeOpacity="0.7" />
            <rect x="224" y="160" width="98" height="98" stroke="#f3efe6" strokeOpacity="0.28" />
            <rect x="338" y="160" width="98" height="98" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.8" />
            <line x1="64" y1="78" x2="184" y2="78" strokeOpacity="0.9" strokeWidth="2" />
            <line x1="64" y1="104" x2="160" y2="104" stroke="#f3efe6" strokeOpacity="0.35" />
            <line x1="64" y1="126" x2="176" y2="126" stroke="#f3efe6" strokeOpacity="0.2" />
            <circle cx="387" cy="209" r="24" strokeOpacity="0.85" />
            <circle cx="387" cy="209" r="4" fill="currentColor" />
          </g>
        )}

        {pattern === "editorial" && (
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="48" y="34" width="384" height="232" stroke="#f3efe6" strokeOpacity="0.2" />
            <line x1="48" y1="112" x2="432" y2="112" strokeOpacity="0.55" />
            <text
              x="68"
              y="92"
              fill="#f3efe6"
              fillOpacity="0.88"
              fontFamily="Anton, sans-serif"
              fontSize="48"
              letterSpacing="3"
            >
              INDEX 02
            </text>
            <line x1="68" y1="142" x2="220" y2="142" stroke="#f3efe6" strokeOpacity="0.35" />
            <line x1="68" y1="162" x2="205" y2="162" stroke="#f3efe6" strokeOpacity="0.25" />
            <line x1="68" y1="182" x2="215" y2="182" stroke="#f3efe6" strokeOpacity="0.25" />
            <rect x="262" y="132" width="148" height="110" fill="currentColor" fillOpacity="0.08" strokeOpacity="0.7" />
            <line x1="262" y1="242" x2="410" y2="132" strokeOpacity="0.45" />
          </g>
        )}

        {pattern === "waves" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="240" cy="150" r="96" stroke="#f3efe6" strokeOpacity="0.18" />
            <circle cx="240" cy="150" r="68" strokeOpacity="0.45" />
            <circle cx="240" cy="150" r="40" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.9" />
            <path
              d="M36 150 Q 96 76, 156 150 T 276 150 T 396 150 T 456 150"
              strokeOpacity="0.85"
            />
            <path
              d="M36 150 Q 96 224, 156 150 T 276 150 T 396 150 T 456 150"
              stroke="#f3efe6"
              strokeOpacity="0.3"
            />
            <line x1="240" y1="26" x2="240" y2="274" stroke="#f3efe6" strokeOpacity="0.14" strokeDasharray="4 4" />
          </g>
        )}

        {pattern === "blueprint" && (
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="52" y="48" width="108" height="58" stroke="#f3efe6" strokeOpacity="0.35" />
            <rect x="186" y="48" width="108" height="58" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.85" />
            <rect x="320" y="48" width="108" height="58" stroke="#f3efe6" strokeOpacity="0.35" />
            <path d="M106 106 V148 H240 V106" strokeOpacity="0.55" />
            <path d="M374 106 V148 H240" strokeOpacity="0.55" />
            <path d="M240 148 V192" strokeOpacity="0.9" />
            <rect x="132" y="192" width="216" height="60" strokeOpacity="0.8" />
            <circle cx="154" cy="222" r="7" fill="currentColor" />
            <line x1="176" y1="216" x2="324" y2="216" stroke="#f3efe6" strokeOpacity="0.45" />
            <line x1="176" y1="230" x2="276" y2="230" stroke="#f3efe6" strokeOpacity="0.25" />
          </g>
        )}
      </svg>

      <div className="pointer-events-none absolute top-3 left-3 border border-line bg-ink/85 px-2 py-1 text-[9px] uppercase tracking-[0.22em] text-muted">
        {label}
      </div>
      <div className="pointer-events-none absolute right-3 bottom-3 text-[9px] uppercase tracking-[0.22em] text-accent/80">
        Mockup Plate
      </div>
    </div>
  )
}
