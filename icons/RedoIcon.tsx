import React from "react";
import { IconProps } from "../types/IconProps";

export const RedoIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#6D69F2",
  ignoreFill,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ minWidth: size, minHeight: size }}
    >
      <path
        d="M26.25 18C26.25 22.1421 22.8921 25.5 18.75 25.5C16.5 25.5 14.625 24.375 13.5 22.5H16.5C16.9142 22.5 17.25 22.1642 17.25 21.75C17.25 21.3358 16.9142 21 16.5 21H10.5C10.0858 21 9.75 21.3358 9.75 21.75V27.75C9.75 28.1642 10.0858 28.5 10.5 28.5C10.9142 28.5 11.25 28.1642 11.25 27.75V23.625C12.75 26.25 15.5625 28.5 18.75 28.5C24.1205 28.5 28.5 24.1205 28.5 18.75C28.5 13.3795 24.1205 9 18.75 9C15.5625 9 12.75 11.25 11.25 13.875V16.875C11.25 17.2892 10.9142 17.625 10.5 17.625C10.0858 17.625 9.75 17.2892 9.75 16.875V13.875C9.75 10.25 13.875 7.5 18.75 7.5C23.625 7.5 26.25 10.125 26.25 18Z"
        fill={effectiveFill}
      />
    </svg>
  );
};

