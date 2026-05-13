import React from "react";
import { IconProps } from "../types/IconProps";

export const RedirectIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#2D2C59", 
  bgFill = "none",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg
      width={size}
      height={size} 
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ minWidth: size, minHeight: size }}
    >
      <path
        d="M18.8595 7.51436C18.4375 7.1987 17.8652 7.14178 17.3848 7.36766C16.9046 7.59356 16.6 8.06279 16.6 8.57694V13.9616H15.2C9.01441 13.9616 4 18.7831 4 24.7308V26.0769C4 26.6215 4.3411 27.1123 4.86425 27.3207C5.38739 27.529 5.98955 27.4138 6.38995 27.0288L8.70954 24.7985C10.5474 23.0313 13.0401 22.0385 15.6392 22.0385H16.6V27.4231C16.6 27.9372 16.9046 28.4065 17.3848 28.6323C17.8652 28.8582 18.4375 28.8013 18.8595 28.4857L31.4595 19.0627C31.8005 18.8076 32 18.4154 32 18C32 17.5846 31.8005 17.1925 31.4595 16.9375L18.8595 7.51436Z"
        fill={effectiveFill}
      />
    </svg>
  );
};