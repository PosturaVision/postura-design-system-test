import React from "react";
import { IconProps } from "../types/IconProps";

export const CloseIconOutline: React.FC<
  IconProps & {
    bgFill?: string;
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
      viewBox="0 0 28 28"
      fill="none"
    >
      <path
        d="M14.0002 2.33325C20.4434 2.33343 25.6663 7.55703 25.6663 14.0002C25.6661 20.4433 20.4433 25.6661 14.0002 25.6663C7.55703 25.6663 2.33343 20.4434 2.33325 14.0002C2.33325 7.55692 7.55692 2.33325 14.0002 2.33325ZM19.1555 8.84399C18.6325 8.3214 17.7849 8.32117 17.262 8.84399L13.9993 12.1057L10.7375 8.84399C10.2146 8.32134 9.36694 8.3213 8.84399 8.84399C8.32144 9.36681 8.32076 10.2146 8.84302 10.7375L12.1057 14.0002L8.84302 17.262C8.32051 17.785 8.32114 18.6336 8.84399 19.1565C9.36687 19.679 10.2146 19.6789 10.7375 19.1565L13.9993 15.8938L17.262 19.1565C17.7849 19.6791 18.6326 19.6782 19.1555 19.1555C19.6783 18.6325 19.6784 17.7849 19.1555 17.262L15.8938 14.0002L19.1555 10.7375C19.6784 10.2146 19.6783 9.36701 19.1555 8.84399Z"
        fill="#EB5E5E"
      />
    </svg>
  );
};
