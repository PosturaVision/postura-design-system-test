import React from "react";
import { IconProps } from "../types/IconProps";

export const CircleExclamationIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#2D2C59",
  bgFill = "none",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
  const effectiveBgFill = ignoreFill ? "currentColor" : bgFill;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill={effectiveFill}
    >
      <path
        d="M18 4C25.728 4 32 10.272 32 18C32 25.728 25.728 32 18 32C10.272 32 4 25.728 4 18C4 10.272 10.272 4 18 4ZM18 20.8C16.712 20.8 15.6667 21.8453 15.6667 23.1333C15.6667 24.4213 16.712 25.4667 18 25.4667C19.288 25.4667 20.3333 24.4213 20.3333 23.1333C20.3333 21.8453 19.288 20.8 18 20.8ZM18 10.0667C17.0947 10.0667 16.3667 10.7947 16.3667 11.7V17.3C16.3667 18.2053 17.0947 18.9333 18 18.9333C18.9053 18.9333 19.6333 18.2053 19.6333 17.3V11.7C19.6333 10.7947 18.9053 10.0667 18 10.0667Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
