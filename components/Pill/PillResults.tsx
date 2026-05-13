import React from "react";
import styles from "./PillResults.module.css";
import clsx from "clsx";
import { HoverTip } from "../HoverTip/HoverTip";
import { ColorCircleIcon } from "../../icons/ColorCircleIcon";

type PillResultsProps = {
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  score:
    | "veryHigh"
    | "high"
    | "moderate"
    | "veryLow"
    | "low"
    | "absent"
    | "main";
  number: number;
  border: boolean;
  variant?: "default" | "error" | "warning" | "success";
  fontSize?: "16" | "20";
  size?: "s";
  actionTip?: React.ReactNode;
};

/**
 * @param label?: the label of the button
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param score?: the score of the pill
 * @param number?: the number of the pill
 * @param border?: the border of the pill
 * @param ActionTip?: the action tip of the pill
 * @param size?: the size of the pill
 */
export const PillResults: React.FC<PillResultsProps> = ({
  label,
  className,
  score,
  number,
  border,
  actionTip,
  size,
  fontSize,
}) => {
  const pillResultsClass = clsx(
    styles.pillResults,
    styles[score],
    {
      [styles.border]: border,
    },
    size === "s" && styles.s,
    className
  );
  const pillResultsNumberClass = clsx(
    styles.pillResultsNumber,
    styles[score],
    fontSize && styles[`fontSize${fontSize}`]
  );
  const colorCircle = (
    <div className={styles.colorCircle}>
      {score === "veryHigh" && (
        <ColorCircleIcon size="1.40625vw" fill="#1C17C0" />
      )}
      {score === "high" && <ColorCircleIcon size="1.40625vw" fill="#EB5E5E" />}
      {score === "moderate" && (
        <ColorCircleIcon size="1.40625vw" fill="#E88C3C" />
      )}
      {score === "low" && <ColorCircleIcon size="1.40625vw" fill="#E1AF17" />}
      {score === "veryLow" && (
        <ColorCircleIcon size="1.40625vw" fill="#13BF91" />
      )}
      {score === "absent" && (
        <ColorCircleIcon size="1.40625vw" fill="#8684BB" />
      )}
    </div>
  );

  const pillResultsLabelClass = clsx(
    styles.pillResultsLabel,
    size === "s" && styles.s
  );
  const showNumber =
  score !== "absent" && Number.isFinite(number);

  return (
   
  <div className={pillResultsClass}>
    <div className={styles.pillResultsIcon}>{colorCircle}</div>
    <div className={pillResultsLabelClass}>{label}</div>
  
    {showNumber ? (
      <div className={pillResultsNumberClass}>{number}%</div>
    ) : score === "absent" ? (
      <div className={pillResultsNumberClass}>--</div>
    ) : (
      <div className={pillResultsNumberClass}>0%</div>  // opzionale fallback
    )}
  
    <div className={styles.pillResultsActionTip}>{actionTip}</div>
  </div>
  );
};
