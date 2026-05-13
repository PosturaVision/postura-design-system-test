import React from "react";
import { IconProps } from "../types/IconProps";

export const InfoIcon: React.FC<IconProps> = ({
  size = "1.4vw",
  fill = "#2D2C59",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={effectiveFill}
      xmlns="http://www.w3.org/2000/svg"
      style={{ minWidth: size, minHeight: size }}
    >
      <path
        d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM11.2305 11.0107C10.7336 11.0109 10.3302 11.4143 10.3301 11.9111C10.3301 12.3669 10.6698 12.7424 11.1094 12.8018V16.9736C11.1094 17.4706 11.5129 17.8739 12.0098 17.874H12.7881L12.8799 17.8691C13.3339 17.8232 13.6885 17.4397 13.6885 16.9736C13.6884 16.5177 13.3489 16.1412 12.9092 16.082V11.9111C12.9091 11.4143 12.5065 11.011 12.0098 11.0107H11.2305ZM11.8633 6.61523C11.0891 6.61533 10.4619 7.24338 10.4619 8.01758C10.4621 8.79165 11.0892 9.41885 11.8633 9.41895C12.6375 9.41895 13.2655 8.79171 13.2656 8.01758C13.2656 7.24332 12.6375 6.61523 11.8633 6.61523Z"
        fill={fill}
      />
    </svg>
  );
};
