type Props = { className?: string };

/** Lightweight freehand outline of Jamaica */
export function JamaicaOutline({ className = "" }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 28C12 22 18 18 26 16C34 14 42 12 50 13C58 14 66 16 74 15C80 14.5 86 16 90 20C93 23 94 27 92 30C89 34 82 35 76 34C70 33 64 31 58 32C52 33 46 35 40 34C33 33 26 30 20 31C15 31.5 11 30 8 28Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d="M14 26C20 22 28 19 36 18C48 16.5 60 18 72 17.5C80 17 86 19 89 22"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.32"
      />
      <path
        d="M48 20C49 22 48.5 25 47 27"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}
