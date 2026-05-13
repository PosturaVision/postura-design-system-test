import { IconProps } from "../types/IconProps";

export const UploadIcon: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#6D69F2",
  ignoreFill,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;

  return (
    <svg
      // width={size}
      // height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      // preserveAspectRatio="xMidYMid meet"
      style={{
        minWidth: size,
        minHeight: size,
        flexShrink: 0,
        width: size,
        height: size,
      }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2 18C2 10.4575 2 6.68629 4.34315 4.34315C6.68629 2 10.4575 2 18 2C25.5425 2 29.3137 2 31.6569 4.34315C34 6.68629 34 10.4575 34 18C34 25.5425 34 29.3137 31.6569 31.6569C29.3137 34 25.5425 34 18 34C10.4575 34 6.68629 34 4.34315 31.6569C2 29.3137 2 25.5425 2 18ZM18 27.2C18.6627 27.2 19.2 26.6627 19.2 26V17.6971L21.9515 20.4485C22.4201 20.9172 23.1799 20.9172 23.6485 20.4485C24.1172 19.9799 24.1172 19.2201 23.6485 18.7515L18.8485 13.9515C18.6235 13.7264 18.3183 13.6 18 13.6C17.6817 13.6 17.3765 13.7264 17.1515 13.9515L12.3515 18.7515C11.8828 19.2201 11.8828 19.9799 12.3515 20.4485C12.8201 20.9172 13.5799 20.9172 14.0485 20.4485L16.8 17.6971V26C16.8 26.6627 17.3373 27.2 18 27.2ZM11.6 11.2C10.9373 11.2 10.4 10.6627 10.4 10C10.4 9.33726 10.9373 8.8 11.6 8.8H24.4C25.0627 8.8 25.6 9.33726 25.6 10C25.6 10.6627 25.0627 11.2 24.4 11.2H11.6Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
