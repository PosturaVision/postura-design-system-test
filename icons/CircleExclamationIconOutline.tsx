import React from "react";
import { IconProps } from "../types/IconProps";

export const CircleExclamationIconOutline: React.FC<IconProps> = ({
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
      fill="none"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18 5C10.8203 5 5 10.8203 5 18C5 25.1797 10.8203 31 18 31C25.1797 31 31 25.1797 31 18C31 10.8203 25.1797 5 18 5ZM7.88889 18C7.88889 12.4158 12.4158 7.88889 18 7.88889C23.5842 7.88889 28.1111 12.4158 28.1111 18C28.1111 23.5842 23.5842 28.1111 18 28.1111C12.4158 28.1111 7.88889 23.5842 7.88889 18ZM18 20.8C16.712 20.8 15.6667 21.8453 15.6667 23.1333C15.6667 24.4213 16.712 25.4667 18 25.4667C19.288 25.4667 20.3333 24.4213 20.3333 23.1333C20.3333 21.8453 19.288 20.8 18 20.8ZM18 10.0667C17.0947 10.0667 16.3667 10.7947 16.3667 11.7V17.3C16.3667 18.2053 17.0947 18.9333 18 18.9333C18.9053 18.9333 19.6333 18.2053 19.6333 17.3V11.7C19.6333 10.7947 18.9053 10.0667 18 10.0667Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
