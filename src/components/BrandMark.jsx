// Northgrove mark: a path rising through three steps — one journey, 3 to 18.
// Original SVG, works at favicon size and in monochrome (currentColor stroke).
export default function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="30" height="30" focusable="false">
        <path d="M7 38 C16 36, 18 28, 24 26 C30 24, 32 14, 41 10" fill="none" stroke="#f2c078" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="7" cy="38" r="3.4" fill="#fff" />
        <circle cx="24" cy="26" r="3.4" fill="#fff" />
        <circle cx="41" cy="10" r="3.4" fill="#fff" />
      </svg>
    </span>
  )
}
