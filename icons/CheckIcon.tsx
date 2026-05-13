import React from "react";
import { IconProps } from "../types/IconProps";
// questa verrà usata in vari colori
export const CheckIcon: React.FC<IconProps & { hideCircle?: boolean }> = ({
  size = "1.3671875vw",
  fill = "#2D2C59",
  bgFill = "none",
  ignoreFill = false,
  hideCircle = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
  const effectiveBgFill = ignoreFill ? "currentColor" : bgFill;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill={effectiveBgFill}
    >
      {!hideCircle && <circle cx="18" cy="18" r="12" fill={effectiveBgFill} />}
      <path
        d="M18 4C25.732 4 32 10.268 32 18C32 25.732 25.732 32 18 32C10.268 32 4 25.732 4 18C4 10.268 10.268 4 18 4ZM25.3848 12.4287C24.7169 11.7678 23.6405 11.7678 22.9727 12.4287L15.0205 20.3008L12.9795 18.2803C12.3363 17.6439 11.2723 17.6193 10.6045 18.2559C9.8996 18.9047 9.8872 19.9947 10.5674 20.668L13.2764 23.3486C13.7382 23.8062 14.3641 24.0641 15.0176 24.0664C15.6711 24.0687 16.2986 23.8147 16.7637 23.3604L25.4219 14.877C26.1017 14.2159 26.1013 13.1394 25.4336 12.4785L25.3848 12.4287Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
