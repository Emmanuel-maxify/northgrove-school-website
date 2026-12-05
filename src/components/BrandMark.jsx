// Northgrove mark: an arched doorway with the door standing open.
// Original SVG — the arch is stroked in currentColor so the mark works
// in navy on light backgrounds, in ivory on the navy footer, and in
// monochrome; the open door leaf carries the single terracotta accent.
export default function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="32" height="32" focusable="false">
        <path d="M11 43 V23 a13 13 0 0 1 26 0 V43" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M24 17.5 L32.5 21 V43 H24 Z" fill="#c2521e" />
        <line x1="5" y1="43" x2="43" y2="43" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      </svg>
    </span>
  )
}
