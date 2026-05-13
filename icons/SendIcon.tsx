import React from "react";
import { IconProps } from "../types/IconProps";

export const SendIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#2D2C59",
  ignoreFill = false,
  className,
  style,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      className={className}
      style={{ minWidth: size, minHeight: size, ...style }}
    >
      <path
        d="M21.6264 17.7712L23.8578 11.077C25.8071 5.22914 26.7817 2.30519 25.2383 0.761739C23.6948 -0.781709 20.7709 0.19294 14.923 2.14224L8.22883 4.37362C3.50901 5.94689 1.14909 6.73353 0.478476 7.88708C-0.159492 8.98446 -0.159492 10.3398 0.478475 11.4372C1.14909 12.5907 3.509 13.3774 8.22882 14.9506C8.81376 15.1456 9.47181 15.0064 9.90982 14.5725L17.0671 7.48144C17.4698 7.08251 18.1196 7.08553 18.5186 7.4882C18.9175 7.89086 18.9145 8.54068 18.5118 8.93961L11.4701 15.9161C10.9873 16.3944 10.8345 17.1265 11.0494 17.7712C12.6226 22.491 13.4093 24.8509 14.5628 25.5215C15.6602 26.1595 17.0155 26.1595 18.1129 25.5215C19.2665 24.8509 20.0531 22.491 21.6264 17.7712Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
