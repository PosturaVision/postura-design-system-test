import { IconProps } from "../types/IconProps";

export const DownArrow: React.FC<IconProps> = ({
  size = "1.171875vw",
  fill = "#6D69F2",
  ignoreFill,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
    >
      <path
        d="M6.8268 16.819C6.28006 16.2795 6.28006 15.4047 6.8268 14.8652C7.37353 14.3256 8.25996 14.3256 8.8067 14.8652L12.0167 18.033L12.0167 6.63158C12.0167 5.86855 12.6435 5.25 13.4167 5.25C14.1899 5.25 14.8167 5.86855 14.8167 6.63158L14.8167 18.033L18.0268 14.8652C18.5735 14.3256 19.46 14.3256 20.0067 14.8652C20.5534 15.4047 20.5534 16.2795 20.0067 16.819L14.4067 22.3453C13.86 22.8849 12.9735 22.8849 12.4268 22.3453L6.8268 16.819Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
