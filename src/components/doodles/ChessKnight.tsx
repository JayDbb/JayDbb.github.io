type Props = { className?: string };

/** Hand-sketched chess knight, notebook marginalia */
export function ChessKnight({ className = "" }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 56 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 62.5C16 58 18.5 54 22 52.5C19 48 16.5 42 17 35C17.4 28.5 20 23 25.5 18.5C28 16.5 30.5 14.2 31 11C31.3 9.2 30.2 7.5 28.5 7C26.2 6.4 24.5 8.2 24.8 10.5C23 9.2 21.2 9.5 20 11C18.5 12.8 19.2 15.5 21.5 16.2C18 19.5 14.5 25 13.8 32C13 39.5 15.5 47 19.5 52C15.5 54.5 12.5 58.5 11 63"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
      <path
        d="M25.5 18.8C28.5 20.5 31.5 24 32.5 28.5C33.2 32 32 36 29.5 39"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M11 63.5C18 62 28 62.5 38 63.2C42 63.5 45 64.2 46 65.5C42 66.5 30 66.8 18 66.2C14 65.9 11.5 65 11 63.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d="M26.5 13.5C27.2 12.8 28.4 13.1 28.2 14.1"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
