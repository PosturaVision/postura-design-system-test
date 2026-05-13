import React from 'react';
import { IconProps } from '../types/IconProps';
export const DuplicateIcon: React.FC<IconProps> = ({ size = "1.171875vw", fill = "#2D2C59", bgFill = "none", ignoreFill = false }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ minWidth: size, minHeight: size }}>
    <path d="M17.4348 5C14.9377 5 12.913 7.02463 12.913 9.52174V18.5652C12.913 21.0623 14.9377 23.087 17.4348 23.087H26.4783C28.9754 23.087 31 21.0623 31 18.5652V9.52174C31 7.02463 28.9754 5 26.4783 5H17.4348Z" fill={fill}/>
    <path d="M9.52174 12.913H10.6522V18.5652C10.6522 22.312 13.6891 25.3478 17.4348 25.3478H23.087V26.4783C23.087 28.9754 21.0623 31 18.5652 31H9.52174C7.02463 31 5 28.9754 5 26.4783V17.4348C5 16.0041 5.66457 14.7279 6.70172 13.9C7.47503 13.2818 8.45533 12.913 9.52174 12.913Z" fill={fill}/>
  </svg>
);