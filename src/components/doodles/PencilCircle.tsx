type PencilCircleProps = {
  className?: string;
  animate?: boolean;
};

export function PencilCircle({
  className = "",
  animate = false,
}: PencilCircleProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 130 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Primary uneven oval */}
      <path
        className={animate ? "stroke-draw" : undefined}
        d="M16 31.5C19.5 13.2 44.2 5.4 68.8 7.1C95.4 8.9 116.8 19.6 118.4 33.2C119.8 45.2 99.1 50.8 76.2 51.6C50.4 52.5 24.1 47.2 17.8 35.4C14.6 29.4 18.8 22.1 30.2 18.6"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.78"
      />
      {/* Overlapping second pass, slightly offset */}
      <path
        className={animate ? "stroke-draw-delay" : undefined}
        d="M22 28C28.5 15.8 50.2 10.2 72.4 11.8C92.6 13.2 109.4 22.4 110.2 32.6C110.8 40.2 97.4 44.6 81 45.4"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.42"
      />
      {/* Tiny graphite fleck */}
      <path
        d="M104 18.5C105.2 17.8 106.8 18.4 106.2 19.6"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}
