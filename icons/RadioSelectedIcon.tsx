import React from "react";
import { IconProps } from "../types/IconProps";

export const RadioSelectedIcon: React.FC<IconProps> = ({
  size = "1.40625vw",
  className,
  style,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
    >
      <circle cx="18" cy="18" r="14" fill="#6D69F2" />
      <circle cx="18.0002" cy="18.0013" r="6" fill="white" />
    </svg>
  );
};
