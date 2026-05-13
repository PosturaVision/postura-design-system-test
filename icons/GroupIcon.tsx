import React from "react";
import { IconProps } from "../types/IconProps";

export const GroupIcon: React.FC<IconProps> = ({
  size = "1.4vw",
  fill = "#6D69F2",
  ignoreFill = false,
  className,
  style,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 26 22"
      fill="none"
      className={className}
      style={{ minWidth: size, minHeight: size, ...style }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.8911 11.0376C18.6779 11.0376 17.5391 11.285 16.5813 11.7045C19.9337 12.6833 22.307 15.0281 22.3709 17.7709C24.1163 17.545 26 16.8781 26 15.0604C26 12.8769 23.201 11.0376 19.8911 11.0376Z"
        fill={effectiveFill}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.8592 9.4888H19.8805C22.1473 9.4888 23.9992 7.61727 23.9992 5.33701C23.9992 3.04599 22.1473 1.17446 19.8805 1.17446C19.4335 1.17446 19.0078 1.24975 18.6033 1.37882C19.3377 2.47593 19.7634 3.79891 19.7634 5.22945C19.774 6.6815 19.327 8.07977 18.4863 9.24141C18.9226 9.40275 19.3803 9.4888 19.8592 9.4888Z"
        fill={effectiveFill}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.4081 11.6937C8.45026 11.285 7.3115 11.0376 6.10888 11.0376C2.79902 11.0376 0 12.8769 0 15.0604C0 16.8781 1.87311 17.5342 3.6185 17.7709C3.67171 15.0281 6.04502 12.6833 9.4081 11.6937Z"
        fill={effectiveFill}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.10888 9.4888H6.14081C6.61973 9.4888 7.07736 9.40275 7.51371 9.24141C6.70487 8.1228 6.22595 6.73528 6.22595 5.22945C6.22595 3.79891 6.65166 2.47593 7.386 1.37882C6.98158 1.24975 6.55587 1.17446 6.10888 1.17446C3.842 1.17446 2.00082 3.04599 2.00082 5.33701C2.00082 7.61727 3.842 9.4888 6.10888 9.4888Z"
        fill={effectiveFill}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.9943 12.7984C8.77871 12.7984 5.21661 15.1174 5.21661 17.8623C5.21661 21.4118 11.0701 21.4118 12.9943 21.4118C16.3339 21.4118 20.774 21.0461 20.774 17.8849C20.774 15.1271 17.2109 12.7984 12.9943 12.7984Z"
        fill={effectiveFill}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.9953 10.4634H13.0304C14.4086 10.4591 15.7028 9.9116 16.6734 8.92313C17.6451 7.93465 18.1772 6.62351 18.1719 5.23276C18.1719 2.34695 15.8507 0 12.9953 0C10.1409 0 7.81979 2.34695 7.81979 5.23276C7.81979 8.11643 10.1409 10.4634 12.9953 10.4634Z"
        fill={effectiveFill}
      />
    </svg>
  );
};
