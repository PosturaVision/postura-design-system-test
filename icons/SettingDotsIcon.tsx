import React from "react";
import { IconProps } from "../types/IconProps";

export const DotsVerticalIcon: React.FC<IconProps> = ({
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
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
      style={{ minWidth: size, minHeight: size }}
    >
      <circle cx="17.9997" cy="8.09459" r="3.09533" fill="currentColor"/>
      <circle cx="17.9998" cy="17.9997" r="3.09533" fill="currentColor"/>
      <circle cx="17.9998" cy="27.9048" r="3.09533" fill="currentColor"/>
    </svg>
  );
};
