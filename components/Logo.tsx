interface PrimeLexLogoProps {
  className?: string;
}

export default function Logo({ className = "w-8 h-8" }: PrimeLexLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`text-[color:var(--logo-mark,var(--primary))] shrink-0 ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="10" />
      <rect x="44.5" y="7" width="11" height="26" rx="5.5" />
      <rect
        x="44.5"
        y="7"
        width="11"
        height="26"
        rx="5.5"
        transform="rotate(45 50 50)"
        opacity="0.42"
      />
      <rect
        x="44.5"
        y="7"
        width="11"
        height="26"
        rx="5.5"
        transform="rotate(90 50 50)"
        opacity="0.42"
      />
      <rect
        x="44.5"
        y="7"
        width="11"
        height="26"
        rx="5.5"
        transform="rotate(135 50 50)"
        opacity="0.42"
      />
      <rect
        x="44.5"
        y="7"
        width="11"
        height="26"
        rx="5.5"
        transform="rotate(180 50 50)"
        opacity="0.42"
      />
      <rect
        x="44.5"
        y="7"
        width="11"
        height="26"
        rx="5.5"
        transform="rotate(225 50 50)"
      />
      <rect
        x="44.5"
        y="7"
        width="11"
        height="26"
        rx="5.5"
        transform="rotate(270 50 50)"
      />
      <rect
        x="44.5"
        y="7"
        width="11"
        height="26"
        rx="5.5"
        transform="rotate(315 50 50)"
      />
    </svg>
  );
}
