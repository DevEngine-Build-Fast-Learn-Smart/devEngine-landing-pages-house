/** Static SVG rendition of the NEXORA sphere, used when canvas is unavailable. */
export function OrbFallback({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={`block h-full w-full ${className}`}>
      <defs>
        <radialGradient id="orb-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c7ff4d" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#a48aff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#090b10" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#orb-core)" />
      <g fill="none" strokeWidth="1">
        <circle cx="200" cy="200" r="130" stroke="#a48aff" strokeOpacity="0.45" />
        <ellipse cx="200" cy="200" rx="130" ry="50" stroke="#c7ff4d" strokeOpacity="0.35" />
        <ellipse cx="200" cy="200" rx="50" ry="130" stroke="#a48aff" strokeOpacity="0.3" />
        <ellipse cx="200" cy="200" rx="172" ry="44" stroke="#a48aff" strokeOpacity="0.25" transform="rotate(-18 200 200)" />
      </g>
      <g fill="#c7ff4d">
        <circle cx="200" cy="70" r="3" />
        <circle cx="290" cy="150" r="2.5" />
        <circle cx="120" cy="240" r="2.5" fillOpacity="0.7" />
        <circle cx="330" cy="200" r="3" />
        <circle cx="200" cy="330" r="2" fillOpacity="0.6" />
      </g>
    </svg>
  )
}
