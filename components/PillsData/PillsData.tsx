import React, { useState } from "react";
import styles from "./PillsData.module.css";
import clsx from "clsx";

type PillsDataProps = {
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  score: "veryHigh" | "high" | "moderate" | "veryLow" | "low" | "absent" | "main";
  border: boolean;
  fontSize?: "16" | "20";
  smallLabel?: string;
  status?: "default" | "hover" | "active";
  icon?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
};

/**
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param score?: the score of the pill
 * @param label?: the label of the pill
 * @param border?: the border of the pill
 * @param smallLabel?: the small label of the pill
 * @param status?: the status of the pill
 * @param icon?: the icon of the pill
 * @param onClick?: callback when pill is clicked
 */
export const PillsData: React.FC<PillsDataProps> = ({
  label,
  smallLabel,
  className,
  score,
  border,
  status,
  icon,
  onClick,
}) => {
  const [isHovered, setHovered] = useState(false);
  const [isActive, setActive] = useState(false);

  let currentState: PillsDataProps["status"] = "default";
  if (status && status !== "default") {
    currentState = status;
  } else if (isActive) {
    currentState = "active";
  } else if (isHovered) {
    currentState = "hover";
  }

  const pillsDataLabelClass = clsx(styles.pillsDataLabel, styles[score]);
  const pillsDataSmallLabelClass = clsx(
    styles.pillsDataSmallLabel,
    styles[score]
  );
  const pillsDataIconClass = clsx(styles.pillsDataIcon);
  const pillsDataClass = clsx(
    styles.pillsData,
    styles[score],
    icon && styles.withIcon,
    {
      [styles.border]: border,
      [styles[currentState]]: currentState && currentState !== "default",
    },
    className
  );

  const handleClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    setActive((prev) => {
      const next = !prev;
      if (onClick) {
        onClick(e);
      }
      return next;
    });
  };

  return (
    <div
      className={pillsDataClass}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      {score !== "absent" && (label || smallLabel) && (
        <div style={{ display: "flex", gap: 0, alignItems: "center" }}>
          {icon && <div className={pillsDataIconClass}>{icon}</div>}
          {label && (
            <div className={pillsDataLabelClass} style={{ marginRight: 0 }}>
              {label}
            </div>
          )}
          {smallLabel && (
            <div className={pillsDataSmallLabelClass} style={{ marginLeft: 0 }}>
              {smallLabel}
            </div>
          )}
        </div>
      )}
      {score === "absent" && <div className={pillsDataLabelClass}>--</div>}
    </div>
  );
};
