import React from "react";
import { IconProps } from "../types/IconProps";

export const ThreeDotsHorizontalIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#2D2C59",
  bgFill = "none",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="27.6009"
        cy="17.9996"
        r="3.00037"
        transform="rotate(90 27.6009 17.9996)"
        fill={effectiveFill}
      />
      <circle
        cx="17.9997"
        cy="17.9997"
        r="3.00037"
        transform="rotate(90 17.9997 17.9997)"
        fill={effectiveFill}
      />
      <circle
        cx="8.39842"
        cy="17.9997"
        r="3.00037"
        transform="rotate(90 8.39842 17.9997)"
        fill={effectiveFill}
      />
    </svg>
  );
};
