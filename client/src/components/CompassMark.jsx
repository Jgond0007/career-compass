export default function CompassMark({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <path d="M12 4 L14.2 12 L12 20 L9.8 12 Z" fill="currentColor" opacity="0.9" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}