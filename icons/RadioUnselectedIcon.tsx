import React from "react";
import { IconProps } from "../types/IconProps";

export const RadioUnselectedIcon: React.FC<IconProps> = ({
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
      className={className}
      style={style}
    >
      <circle
        cx="18"
        cy="18"
        r="12.5"
        fill="white"
        stroke="#2D2C59"
        strokeWidth="3"
      />
    </svg>
  );
};
