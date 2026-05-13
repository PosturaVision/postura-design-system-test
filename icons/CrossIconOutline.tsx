import React from "react";
import { IconProps } from "../types/IconProps";

export const CrossIconOutline: React.FC<IconProps> = ({
  size = "0.9375vw",
  fill = "",
  bgFill = "none",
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
    >
      <path
        d="M18 3C26.2843 3 33 9.71573 33 18C33 26.2843 26.2843 33 18 33C9.71573 33 3 26.2843 3 18C3 9.71573 9.71573 3 18 3ZM24.6289 11.3711C23.9565 10.6987 22.8668 10.6988 22.1943 11.3711L18 15.5654L13.8057 11.3711C13.1332 10.6988 12.0435 10.6987 11.3711 11.3711C10.6987 12.0435 10.6988 13.1332 11.3711 13.8057L15.5654 18L11.3711 22.1943C10.6988 22.8668 10.6987 23.9565 11.3711 24.6289C12.0435 25.3013 13.1332 25.3012 13.8057 24.6289L18 20.4346L22.1943 24.6289C22.8668 25.3012 23.9565 25.3013 24.6289 24.6289C25.3013 23.9565 25.3012 22.8668 24.6289 22.1943L20.4346 18L24.6289 13.8057C25.3012 13.1332 25.3013 12.0435 24.6289 11.3711Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
