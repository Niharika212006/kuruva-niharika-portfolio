interface MonogramLogoProps {
  size?: number;
  className?: string;
}

export function MonogramLogo({ size = 36, className = '' }: MonogramLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#0D1426" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#243044" strokeWidth="2" />
      <path
        d="M17 18V46M17 32L29 18M22 26.5L30.5 46"
        stroke="#60A5FA"
        strokeWidth="3.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 46V18L48 46V18"
        stroke="#A78BFA"
        strokeWidth="3.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
