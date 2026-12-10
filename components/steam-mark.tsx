interface SteamMarkProps {
  className?: string;
}

/**
 * Simple double steam ribbon echo from the Rè chá pouch packaging.
 * Used sparingly as a brand connector.
 */
export function SteamMark({ className = "h-5 w-5" }: SteamMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 46C14 34 26 30 37 26C47 22 50 15 44 8C53 15 53 26 42 32C31 38 19 38 12 46Z"
        fill="currentColor"
      />
      <path
        d="M8 56C12 43 26 40 38 37C50 34 55 27 52 19C60 27 57 38 44 43C31 48 18 47 8 56Z"
        fill="currentColor"
      />
      <circle cx="53" cy="11" r="2.75" fill="currentColor" />
    </svg>
  );
}
