import { useId } from "react";

type QryntexLogoProps = { size?: number; className?: string };

export function QryntexLogo({ size = 36, className = "" }: QryntexLogoProps) {
  const gradientId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Qryntex"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0052FF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <polygon
        points="32,5 55,18.5 55,45.5 32,59 9,45.5 9,18.5"
        fill="#0F1623"
        stroke={`url(#${gradientId})`}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 5 L32 14 M55 18.5 L47 23 M55 45.5 L47 41 M32 59 L32 50 M9 45.5 L17 41 M9 18.5 L17 23"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M32 16a15.5 15.5 0 1 0 11 26.5l4.5 4.5-3.6 3.6-4.6-4.6A15.5 15.5 0 0 0 32 16Zm0 6.2a9.3 9.3 0 1 1 0 18.6 9.3 9.3 0 0 1 0-18.6Z"
        fill="#F8FAFC"
      />
      <circle cx="32" cy="32" r="4.5" fill="#10B981" />
      <circle cx="32" cy="32" r="7.5" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}
