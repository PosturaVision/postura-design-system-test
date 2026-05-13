import React from "react";
import { IconProps } from "../types/IconProps";

export const CrossIcon: React.FC<IconProps> = ({
  size = "0.9375vw",
  fill = "",
  bgFill = "none",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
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
        fill={effectiveFill}
        d="M15 28V20.5H7.5C6.11929 20.5 5 19.3807 5 18C5 16.6193 6.11929 15.5 7.5 15.5H15V8C15 6.61929 16.1193 5.5 17.5 5.5C18.8807 5.5 20 6.61929 20 8V15.5H27.5C28.8807 15.5 30 16.6193 30 18C30 19.3807 28.8807 20.5 27.5 20.5H20V28C20 29.3807 18.8807 30.5 17.5 30.5C16.1193 30.5 15 29.3807 15 28Z"
      />
    </svg>
  );
};
