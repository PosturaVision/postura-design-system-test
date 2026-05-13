import React from "react";
import { IconProps } from "../types/IconProps";

const FlagIconCompleted: React.FC<
  IconProps & {
    bgFill?: string; // opzionale come DangerIcon
    ignoreFill?: boolean;
  }
> = ({
  size = "1.875vw",
  fill = "#13BF91",
  bgFill = "#E0E0F0",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ minWidth: size, minHeight: size }}
    >
      <path
        d="M3 24C3 12.402 12.402 3 24 3C35.598 3 45 12.402 45 24C45 35.598 35.598 45 24 45C12.402 45 3 35.598 3 24Z"
        fill="#CEF2E8"
      />
      <path
        d="M24 1.5C36.4264 1.5 46.5 11.5736 46.5 24C46.5 36.4264 36.4264 46.5 24 46.5C11.5736 46.5 1.5 36.4264 1.5 24C1.5 11.5736 11.5736 1.5 24 1.5Z"
        stroke="#95E6D0"
        strokeWidth="3"
      />
      <path
        d="M16.0465 10.665C16.5631 10.665 16.9819 11.0954 16.9819 11.6263V13.9973L19.1279 13.5563C21.1865 13.1332 23.3203 13.3345 25.2695 14.1357L25.7849 14.3476C27.562 15.0781 29.518 15.2145 31.3748 14.7374C32.1618 14.5353 32.7937 15.4118 32.3764 16.1266L30.7818 18.8576C30.3559 19.5871 30.1429 19.9518 30.0924 20.3486C30.0714 20.5141 30.0714 20.6817 30.0924 20.8471C30.1429 21.2439 30.3559 21.6086 30.7818 22.3381L32.7282 25.6718C33.1159 26.3357 32.7692 27.1958 32.0383 27.3835L31.9134 27.4156C29.7064 27.9826 27.3817 27.8205 25.2695 26.9523C23.3203 26.1511 21.1865 25.9497 19.1279 26.3728L16.9819 26.8139V37.2594C16.9819 37.7902 16.5631 38.2206 16.0465 38.2206C15.5299 38.2206 15.1111 37.7902 15.1111 37.2594V11.6263C15.1111 11.0954 15.5299 10.665 16.0465 10.665Z"
        fill={effectiveFill}
      />
    </svg>
  );
};

export default FlagIconCompleted;
