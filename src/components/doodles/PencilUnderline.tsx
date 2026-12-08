type PencilUnderlineProps = {
  className?: string;
  animate?: boolean;
  variant?: "single" | "double" | "wobbly";
};

export function PencilUnderline({
  className = "",
  animate = false,
  variant = "single",
}: PencilUnderlineProps) {
  if (variant === "double") {
    return (
      <svg
        className={className}
        viewBox="0 0 100 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          className={animate ? "stroke-draw" : undefined}
          d="M1.5 4.8C19 2.6 42 6.1 59 4.2C75 2.4 89 6.2 98.5 3.9"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          pathLength={1}
          opacity="0.78"
        />
        <path
          className={animate ? "stroke-draw-delay" : undefined}
          d="M3.5 11.2C21 8.6 40 12.1 58 10.2C74 8.5 90 12.4 97 9.8"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
          pathLength={1}
          opacity="0.5"
        />
      </svg>
    );
  }

  if (variant === "wobbly") {
    return (
      <svg
        className={className}
        viewBox="0 0 120 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          className={animate ? "stroke-draw" : undefined}
          d="M1 7.2C11 3.4 23 8.6 36 5.1C49 1.8 60 8.9 73 5.6C85 2.6 97 8.2 118.5 4.8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          pathLength={1}
          opacity="0.76"
        />
        <path
          className={animate ? "stroke-draw-delay" : undefined}
          d="M8 8.8C22 6.2 38 9.4 54 7.1C70 4.9 86 9.1 104 6.6"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeLinecap="round"
          pathLength={1}
          opacity="0.32"
        />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 100 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        className={animate ? "stroke-draw" : undefined}
        d="M1.2 5.4C17 2.8 39 6.6 56 4.1C73 1.8 88 6.2 98.8 3.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        pathLength={1}
        opacity="0.78"
      />
      <path
        d="M12 6.8C28 5.2 44 7.4 61 5.6"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.28"
      />
    </svg>
  );
}
