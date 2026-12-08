type PencilSketchProps = {
  className?: string;
};

/** Small abstract notebook sketch for the footer */
export function PencilSketch({ className = "" }: PencilSketchProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 84 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 38C14 24 24 15 37 13C51 11 64 16 72 26"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M17 11C19.5 18.5 18.2 28 16 36"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M44 7C46.5 14 47.5 23 45 33"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M28 21C34 18.5 41 20 47 23.5"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle
        cx="61"
        cy="13"
        r="3.6"
        stroke="currentColor"
        strokeWidth="1.05"
        opacity="0.5"
      />
      <path
        d="M58.2 10.6L63.8 15.8M63.6 10.4L58.6 15.9"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}
