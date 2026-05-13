import React from "react";
import { IconProps } from "../types/IconProps";

export const DocumentIcon: React.FC<
  IconProps & {
    bgFill?: string; // opzionale come DangerIcon
    ignoreFill?: boolean;
  }
> = ({
  size = "1.09375vw",
  fill = "#A19FCC",
  bgFill = "#E0E0F0",
  ignoreFill = false,
}) => {
  const effectiveFill = ignoreFill ? "currentColor" : fill;
  const effectiveBgFill = ignoreFill ? "" : bgFill;

  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M5.31789 4.3868C4.01855 5.66251 4.01855 7.71574 4.01855 11.8222V16.1778C4.01855 20.2842 4.01855 22.3374 5.31789 23.6131C6.61723 24.8889 8.70848 24.8889 12.891 24.8889H15.1091C19.2916 24.8889 21.3828 24.8889 22.6822 23.6131C23.9815 22.3374 23.9815 20.2842 23.9815 16.1778V11.8222C23.9815 7.71574 23.9815 5.66251 22.6822 4.3868C21.3828 3.11108 19.2916 3.11108 15.1091 3.11108H12.891C8.70848 3.11108 6.61723 3.11108 5.31789 4.3868ZM9.56382 11.0055C9.10444 11.0055 8.73203 11.3712 8.73203 11.8222C8.73203 12.2732 9.10444 12.6389 9.56382 12.6389H18.4363C18.8956 12.6389 19.268 12.2732 19.268 11.8222C19.268 11.3712 18.8956 11.0055 18.4363 11.0055H9.56382ZM9.56382 15.3611C9.10444 15.3611 8.73203 15.7267 8.73203 16.1778C8.73203 16.6288 9.10444 16.9944 9.56382 16.9944H15.1091C15.5685 16.9944 15.9409 16.6288 15.9409 16.1778C15.9409 15.7267 15.5685 15.3611 15.1091 15.3611H9.56382Z" fill="#E1AF17"/>
    </svg>

  );
};
