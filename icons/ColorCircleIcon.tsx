import React from "react";
import { IconProps } from "../types/IconProps";

export const ColorCircleIcon: React.FC<IconProps> = ({
  size = "1.40625vw",
  fill = "#EB5E5E",
  bgFill = "#FBFAFF",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
  const effectiveBgFill = ignoreFill ? "currentColor" : bgFill;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill={effectiveFill}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M25.7 18C25.7 22.4183 22.1182 26 17.7 26C13.2817 26 9.69995 22.4183 9.69995 18C9.69995 13.5817 13.2817 10 17.7 10C22.1182 10 25.7 13.5817 25.7 18Z"
        fill={effectiveFill}
      />
      <path
        d="M17.7002 10C22.1184 10.0001 25.7002 13.5818 25.7002 18C25.7002 22.4182 22.1184 25.9999 17.7002 26C13.2819 26 9.7002 22.4183 9.7002 18C9.7002 13.5817 13.2819 10 17.7002 10ZM17.7002 12C14.3865 12 11.7002 14.6863 11.7002 18C11.7002 21.3137 14.3865 24 17.7002 24C21.0138 23.9999 23.7002 21.3136 23.7002 18C23.7002 14.6864 21.0138 12.0001 17.7002 12Z"
        fill={effectiveBgFill}
      />
    </svg>
  );
};
