type Props = { className?: string };

export default function Logo({ className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-baseline font-serif text-2xl tracking-tightish text-ink ${className}`}
      aria-label="Sol"
    >
      <span className="relative leading-none">
        S
        <svg
          aria-hidden
          viewBox="0 0 40 24"
          className="absolute -top-3 left-[55%] h-3.5 w-auto -translate-x-1/2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M4 18 Q 12 8, 20 14 T 36 12" />
          <g>
            <line x1="20" y1="2" x2="20" y2="6" />
            <line x1="13" y1="3.5" x2="14.5" y2="7" />
            <line x1="27" y1="3.5" x2="25.5" y2="7" />
            <line x1="8" y1="7" x2="11" y2="9" />
            <line x1="32" y1="7" x2="29" y2="9" />
          </g>
        </svg>
      </span>
      <span className="leading-none">ol</span>
    </span>
  );
}
