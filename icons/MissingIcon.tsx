import React from "react";
import { IconProps } from "../types/IconProps";

export const MissingIcon: React.FC<
  IconProps & {
    bgFill?: string; 
    ignoreFill?: boolean;
  }
> = ({
  size = "1.171875vw",
  fill = "#A19FCC",
  bgFill = "#F6F5FF",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg
      width= {size}
      height= {size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="18" cy="18" r="12" fill={effectiveBgFill} />
      <path
        d="M18 4C25.732 4 32 10.268 32 18C32 25.732 25.732 32 18 32C10.268 32 4 25.732 4 18C4 10.268 10.268 4 18 4ZM13 16.5C12.1716 16.5 11.5 17.1716 11.5 18C11.5 18.8284 12.1716 19.5 13 19.5H23C23.8284 19.5 24.5 18.8284 24.5 18C24.5 17.1716 23.8284 16.5 23 16.5H13Z"
        fill={effectiveFill}
      />
    </svg>
  );
};

