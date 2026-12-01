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
    <img
      src="/justice-logo.png"
      alt="Justice"
      className={`object-contain ${className}`}
      draggable={false}
    />
  );
}
