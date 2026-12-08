type PencilArrowProps = {
  className?: string;
  animate?: boolean;
  direction?: "down-left" | "down-right" | "right";
};

export function PencilArrow({
  className = "",
  animate = false,
  direction = "down-left",
}: PencilArrowProps) {
  if (direction === "right") {
    return (
      <svg
        className={className}
        viewBox="0 0 68 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className={animate ? "stroke-draw" : undefined}
          d="M2.5 17.4C12 13.2 26 19.6 40 14.8C49 11.6 56 11.2 63 10.4"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          pathLength={1}
          opacity="0.78"
        />
        <path
          className={animate ? "stroke-draw-delay" : undefined}
          d="M52 4.8C57.4 7.6 61 9.8 64.2 11.4C59.6 13.6 54.4 17.2 50.2 21.4"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          opacity="0.78"
        />
        <path
          d="M8 18.8C18 16.2 30 19.4 42 16.1"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.3"
        />
      </svg>
    );
  }

  if (direction === "down-right") {
    return (
      <svg
        className={className}
        viewBox="0 0 58 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className={animate ? "stroke-draw" : undefined}
          d="M9 3.5C14.5 14.5 24 26.5 33.5 36C39 42 45.5 47.5 52 51.5"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          pathLength={1}
          opacity="0.76"
        />
        <path
          className={animate ? "stroke-draw-delay" : undefined}
          d="M39.5 43.5C45 47 49.5 49.5 53.2 52C48.2 51.2 42.8 53.2 38.5 56"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          opacity="0.76"
        />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 58 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        className={animate ? "stroke-draw" : undefined}
        d="M49 4C43.5 15.5 33 28 22.5 37.5C16 43.5 10.5 48 5.5 52"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.76"
      />
      <path
        className={animate ? "stroke-draw-delay" : undefined}
        d="M17.5 42C12.5 46 8 49.5 4.2 52.2C9.5 51.2 14.5 53.5 18.8 56.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        opacity="0.76"
      />
      <path
        d="M44 10C39 18 32 27 24 35"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.28"
      />
    </svg>
  );
}
