import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "header" | "section" | "footer";
  id?: string;
  "aria-labelledby"?: string;
};

/** Shared page rail, ~1100px max, consistent horizontal padding. */
export function Container({
  children,
  className = "",
  as: Tag = "div",
  id,
  "aria-labelledby": ariaLabelledBy,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`mx-auto w-full max-w-[1100px] px-5 sm:px-8 ${className}`}
    >
      {children}
    </Tag>
  );
}
