type PencilStarProps = {
  className?: string;
  animate?: boolean;
};

export function PencilStar({
  className = "",
  animate = false,
}: PencilStarProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        className={animate ? "stroke-draw" : undefined}
        d="M15.1 2.8L16.9 11.2L24.8 9.6L18.9 15.2L23.6 21.8L15 18.2L8.6 23.6L11.2 15.4L3.8 11.6L12.2 12.1L15.1 2.8Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        opacity="0.72"
      />
      <path
        d="M14.8 5.5L16 11.5L21.5 10.4"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}
