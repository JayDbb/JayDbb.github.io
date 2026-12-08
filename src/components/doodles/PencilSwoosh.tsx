type PencilSwooshProps = {
  className?: string;
  animate?: boolean;
};

export function PencilSwoosh({
  className = "",
  animate = false,
}: PencilSwooshProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        className={animate ? "stroke-draw" : undefined}
        d="M18 48C28 28 48 14 72 11C96 8 118 16 128 34C134 45 128 56 112 60"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.62"
      />
      <path
        className={animate ? "stroke-draw-delay" : undefined}
        d="M26 42C36 27 54 17 74 15C93 13 111 20 119 32"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.28"
      />
    </svg>
  );
}
