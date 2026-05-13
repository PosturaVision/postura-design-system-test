import React from "react";
import { IconProps } from "../types/IconProps";

export const CloseIcon: React.FC<
  IconProps & {
    bgFill?: string; // opzionale come DangerIcon
    ignoreFill?: boolean;
  }
> = ({
  size = "1.171875vw",
  fill = "#A19FCC",
  bgFill = "#E0E0F0",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      style={{ minWidth: size, minHeight: size }}
    >
      <path
        d="M23.4934 8.48948C24.4753 7.68874 25.9239 7.74611 26.8391 8.66135C27.8151 9.63761 27.8151 11.2203 26.8391 12.1965L21.5354 17.4992L26.8391 22.803L27.01 22.9934C27.811 23.9753 27.7544 25.4238 26.8391 26.3391C25.9238 27.2544 24.4753 27.311 23.4934 26.51L23.303 26.3391L17.9993 21.0354L12.6965 26.3391L12.5071 26.51C11.5252 27.3111 10.0768 27.2543 9.16138 26.3391C8.18507 25.3628 8.18507 23.7793 9.16138 22.803L14.4641 17.4992L9.16138 12.1965L8.9895 12.0071C8.18853 11.0251 8.24605 9.57668 9.16138 8.66135C10.0767 7.74603 11.5251 7.68851 12.5071 8.48948L12.6965 8.66135L17.9993 13.9641L23.303 8.66135L23.4934 8.48948Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
