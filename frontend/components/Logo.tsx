type LogoProps = { size?: number; variant?: "light" | "dark" };

/** Brand mark: hexagon hub, rising bars (accounting) over an open book (education). */
export function LogoMark({ size = 46, variant = "light" }: LogoProps) {
  const hex = variant === "light" ? "#0C2B34" : "#F2B544";
  const bars = variant === "light" ? "#F2B544" : "#0C2B34";
  const book = variant === "light" ? "#FFFFFF" : "#0C2B34";
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Professionals Wise Hub logo">
      <path d="M60 8 L105 34 L105 86 L60 112 L15 86 L15 34 Z" fill={hex} stroke={hex} strokeWidth="8" strokeLinejoin="round" />
      <rect x="37" y="48" width="12" height="12" rx="2" fill={bars} />
      <rect x="54" y="39" width="12" height="21" rx="2" fill={bars} />
      <rect x="71" y="28" width="12" height="32" rx="2" fill={bars} />
      <path d="M58 94 C49 88 37 86 27 89 L27 66 C37 63 49 65 58 71 Z" fill={book} />
      <path d="M62 94 C71 88 83 86 93 89 L93 66 C83 63 71 65 62 71 Z" fill={book} />
    </svg>
  );
}

export function Brand({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <a href="/" className="brand">
      <LogoMark variant={variant} />
      <span className="brand-text">
        <span className="brand-top">PROFESSIONALS</span>
        <span className="brand-name">Wise Hub</span>
      </span>
    </a>
  );
}
