import { IconProps } from "../types/IconProps";

export const UpArrow: React.FC<IconProps> = ({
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
        d="M20.0067 11.181C20.5534 11.7205 20.5534 12.5953 20.0067 13.1348C19.46 13.6744 18.5735 13.6744 18.0268 13.1348L14.8167 9.96701L14.8167 21.3684C14.8167 22.1314 14.1899 22.75 13.4167 22.75C12.6436 22.75 12.0167 22.1314 12.0167 21.3684L12.0167 9.96701L8.8067 13.1348C8.25997 13.6744 7.37353 13.6744 6.8268 13.1348C6.28006 12.5953 6.28006 11.7205 6.8268 11.181L12.4268 5.65466C12.9735 5.11511 13.86 5.11511 14.4067 5.65466L20.0067 11.181Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
