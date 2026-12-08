type Props = { className?: string };

/** Imperfect audio waveform sketch */
export function Waveform({ className = "" }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 18H10M14 12V24M18 8V28M22 14V22M26 5V31M30 11V25M34 16V20M38 7V29M42 13V23M46 4V32M50 10V26M54 15V21M58 6V30M62 12V24M66 17V19M70 9V27M74 14V22M78 11V25M82 16V20M86 18H92"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M15 13V23M27 7V29M39 9V27M47 6V30M59 8V28M71 11V25"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.32"
      />
    </svg>
  );
}
