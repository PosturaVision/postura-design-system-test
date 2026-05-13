import React from "react";
import { IconProps } from "../types/IconProps";

export const DeleteIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#2D2C59",
  bgFill = "none",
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
      style={{ minWidth: size, minHeight: size }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M28.2014 14.5478C28.2014 14.1512 27.8795 13.8293 27.4829 13.8293H8.52045C8.1224 13.8293 7.80196 14.1512 7.80196 14.5478C7.80196 15.9805 7.77609 17.3154 7.75166 18.5527C7.64532 23.9399 7.57491 27.4994 9.75195 29.7195C11.2981 31.2959 13.8373 32 17.9859 32C22.1388 32 24.6822 31.2944 26.2328 29.7152C28.4198 27.485 28.3509 23.9083 28.2488 18.4909C28.2259 17.2709 28.2014 15.956 28.2014 14.5478Z"
        fill={effectiveFill}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M29.6039 9.05388H23.6534C23.5945 8.11409 23.3344 6.78919 22.3989 5.71433C21.4102 4.57767 19.9301 4 17.9988 4C16.0689 4 14.5889 4.57767 13.6002 5.71433C12.6647 6.78919 12.4032 8.11409 12.3443 9.05388H6.39659C5.80168 9.05388 5.31885 9.53671 5.31885 10.1316C5.31885 10.7265 5.80168 11.2094 6.39659 11.2094H29.6039C30.1988 11.2094 30.6817 10.7265 30.6817 10.1316C30.6817 9.53671 30.1988 9.05388 29.6039 9.05388Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
