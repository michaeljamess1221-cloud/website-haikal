interface ShoeLogoProps {
  className?: string;
}

export function ShoeLogo({className = 'w-10 h-10'}: ShoeLogoProps) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 25.5C8 21.5 9.8 14.5 12.5 11.5C14.8 13.8 18.2 14.8 21.5 13.5C23.2 12.8 24.4 10.6 25.2 9.2C29.8 14.5 36.2 19.2 44.8 20.6C51.2 21.6 55.8 23.4 56 26.8C56.1 28.9 54.6 30.5 51.8 30.5H11.5C9.2 30.5 8 28.6 8 25.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 27.5H55.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M27.5 12.5L24.5 15.5M31.5 15.5L28.5 18.5M35.8 18L33.2 20.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M15.5 21.5C19.5 21.5 23.2 23.8 25 27.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
