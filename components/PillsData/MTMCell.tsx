import React from "react";
import { PillsData } from "./PillsData";

type MTMCellProps = {
  score: "veryHigh" | "high" | "moderate" | "veryLow" | "low" | "absent" | "main";
  border: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  clickable?: boolean;
  number?: number;
};

/**
 * MTMCell component that maps scores to appropriate PillsData with correct labels
 * @param score - The score level
 * @param border - Whether to show border
 * @param className - Optional CSS class
 * @param style - Optional inline styles
 * @param onClick - Optional click handler
 * @param clickable - Whether the cell is clickable (adds cursor pointer)
 */
export const MTMCell: React.FC<MTMCellProps> = ({
  score,
  border,
  className,
  style,
  onClick,
  number,
  clickable = false,
}) => {
  // Map scores to appropriate labels
  const getLabels = (score: string) => {
    switch (score) {
      case "absent":
        return { label: "-" };
      case "veryLow":
        return { label: "VA" };
      case "low":
        return { label: "NVA", smallLabel: "BR" };
      case "moderate":
        return { label: "SVA" };
      case "high":
        return { label: "NVA" };
      case "veryHigh":
        return { label: "NVA" };
      default:
        return { label: "-" };
    }
  };

  const { label, smallLabel } = getLabels(score);

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        cursor: clickable ? "pointer" : "default",
        display: "inline-block",
        ...style,
      }}
      className={className}
    >
      <PillsData
        score={score}
        border={border}
        label={label}
        smallLabel={smallLabel}
      />
    </div>
  );
};
