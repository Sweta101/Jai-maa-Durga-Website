export function GoogleMapsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      focusable="false"
    >
      <path
        fill="#34A853"
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
      />
      <path
        fill="#EA4335"
        d="M12 2c-.7 0-1.37.12-2 .34V22s2-2.1 2-2.1 7-7.75 7-13c0-3.87-3.13-7-7-7z"
        opacity="0.9"
      />
      <circle cx="12" cy="9" r="3.1" fill="#FBBC05" />
      <circle cx="12" cy="9" r="1.6" fill="#4285F4" />
    </svg>
  );
}
