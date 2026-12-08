type PencilFrameProps = {
  className?: string;
  animate?: boolean;
};

/** Imperfect hand-drawn rectangular frame for photos */
export function PencilFrame({
  className = "",
  animate = false,
}: PencilFrameProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        className={animate ? "stroke-draw" : undefined}
        d="M14 18C48 12 92 16 138 13C162 11 182 15 188 22C194 48 190 110 191 168C192 204 188 236 182 246C168 254 110 250 62 248C34 247 16 242 12 232C8 198 10 120 9 72C8 42 10 26 14 18Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        opacity="0.72"
      />
      <path
        className={animate ? "stroke-draw-delay" : undefined}
        d="M18 24C52 19 96 22 140 20C160 19 178 22 183 28C188 52 185 112 186 166C187 200 183 230 178 240"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.35"
      />
    </svg>
  );
}
