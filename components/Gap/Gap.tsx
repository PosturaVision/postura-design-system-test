import React from "react";

type GapProps = {
  /**
   * Spacing size: use "4", "8", "16", "32", or "64".
   */
  size: 4 | 8 | 16 | 32 | 64;
  /**
   * Optional: axis, either 'vertical' (default) or 'horizontal'
   */
  axis?: "vertical" | "horizontal";
  /**
   * Optional: style override
   */
  style?: React.CSSProperties;
  /**
   * Optional: add className
   */
  className?: string;
};

const sizeToVw: Record<GapProps['size'], string> = {
  4: "0.15625vw",
  8: "0.3125vw",
  16: "0.625vw",
  32: "1.25vw",
  64: "2.5vw",
};

/**
 * Gap component.
 * Example: <Gap size={16} /> creates a vertical space with height 0.625vw.
 * You can also use axis="horizontal" for width gap.
 * No children, just an empty space.
 */
export const Gap: React.FC<GapProps> = ({
  size,
  axis = "vertical",
  style,
  className,
}) => {
  const gapStyle: React.CSSProperties =
    axis === "vertical"
      ? { display: "block", height: sizeToVw[size], width: "100%", ...style }
      : { display: "inline-block", width: sizeToVw[size], height: "100%", ...style };

  return <div className={className} style={gapStyle} aria-hidden="true" />;
};