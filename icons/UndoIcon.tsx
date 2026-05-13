import React from "react";
import { IconProps } from "../types/IconProps";

export const UndoIcon: React.FC<IconProps> = ({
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
        d="M9.75 18C9.75 13.8579 13.1079 10.5 17.25 10.5C19.5 10.5 21.375 11.625 22.5 13.5H19.5C19.0858 13.5 18.75 13.8358 18.75 14.25C18.75 14.6642 19.0858 15 19.5 15H25.5C25.9142 15 26.25 14.6642 26.25 14.25V8.25C26.25 7.83579 25.9142 7.5 25.5 7.5C25.0858 7.5 24.75 7.83579 24.75 8.25V12.375C23.25 9.75 20.4375 7.5 17.25 7.5C11.8795 7.5 7.5 11.8795 7.5 17.25C7.5 22.6205 11.8795 27 17.25 27C20.4375 27 23.25 24.75 24.75 22.125V19.125C24.75 18.7108 25.0858 18.375 25.5 18.375C25.9142 18.375 26.25 18.7108 26.25 19.125V22.125C26.25 25.75 22.125 28.5 17.25 28.5C12.375 28.5 9.75 25.875 9.75 18Z"
        fill={effectiveFill}
      />
    </svg>
  );
};

