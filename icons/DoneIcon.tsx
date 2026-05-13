import React from "react";
import { IconProps } from "../types/IconProps";

export const DoneIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "white",
  bgFill = "none",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill={effectiveFill}
        d="M10.9687 19.2644C10.3925 19.8273 9.61457 20.1417 8.80493 20.1389C7.99529 20.136 7.21968 19.8162 6.6475 19.2492L3.2917 15.9277C2.44892 15.0935 2.46424 13.7437 3.33767 12.9398C4.16513 12.1512 5.48293 12.1815 6.27974 12.9702L8.80809 15.4727L18.661 5.72045C19.4884 4.90145 20.8216 4.90145 21.649 5.72045L21.7103 5.78112C22.5378 6.60013 22.5378 7.9348 21.695 8.7538L10.9687 19.2644Z"
      />
    </svg>
  );
};
