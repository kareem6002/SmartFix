export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span
      className="lg"
      style={{ width: size, height: size }}
      role="img"
      aria-label="SmartFix"
    >
      <svg
        width={size * 0.56}
        height={size * 0.56}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.4-.6-.6-2.4z" />
      </svg>
    </span>
  );
}
