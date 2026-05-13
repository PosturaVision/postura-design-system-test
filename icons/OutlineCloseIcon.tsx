import React from "react";
import { IconProps } from "../types/IconProps";

const OutlineCloseIcon: React.FC<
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
  const effectiveFill = ignoreFill ? "" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18 2C26.8366 2 34 9.16344 34 18C34 26.8366 26.8366 34 18 34C9.16344 34 2 26.8366 2 18C2 9.16344 9.16344 2 18 2ZM25.0713 10.9287C24.3541 10.2115 23.1909 10.2117 22.4736 10.9287L18 15.4023L13.5264 10.9287C12.8091 10.2117 11.6459 10.2115 10.9287 10.9287C10.2115 11.6459 10.2117 12.8091 10.9287 13.5264L15.4023 18L10.9287 22.4736C10.2117 23.1909 10.2115 24.3541 10.9287 25.0713C11.6459 25.7885 12.8091 25.7883 13.5264 25.0713L18 20.5977L22.4736 25.0713C23.1909 25.7883 24.3541 25.7885 25.0713 25.0713C25.7885 24.3541 25.7883 23.1909 25.0713 22.4736L20.5977 18L25.0713 13.5264C25.7883 12.8091 25.7885 11.6459 25.0713 10.9287Z"
        fill={effectiveFill}
      />
    </svg>
  );
};

export default OutlineCloseIcon;
