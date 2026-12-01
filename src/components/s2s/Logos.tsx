export function S2SMark({ className = "" }: { className?: string }) {
  return (
    <img
      src="/s2s-logo.png?v=3"
      alt="S2S SOUTH"
      className={`object-contain ${className}`}
      draggable={false}
    />
  );
}

export function JusticeLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="Justice">
      <path
        d="M32 4 L56 14 V32 C56 46 45 56 32 60 C19 56 8 46 8 32 V14 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M32 16 V46 M20 24 H44 M20 24 L15 36 H25 Z M44 24 L39 36 H49 Z M24 46 H40"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  );
}
