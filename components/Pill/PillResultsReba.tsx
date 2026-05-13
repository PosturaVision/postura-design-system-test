import React from "react";
import styles from "./PillResultsReba.module.css";
import clsx from "clsx";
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
  size?: "s" | "xs";
  actionTip?: React.ReactNode;
  percentage?: boolean;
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
export const PillResultsReba: React.FC<PillResultsProps> = ({
  label,
  className,
  score,
  number,
  border,
  actionTip,
  size,
  fontSize,
  percentage,
}) => {
  const pillResultsClass = clsx(
    styles.pillResults,
    styles[score],
    {
      [styles.border]: border,
    },
    size === "s" && styles.s,
    size === "xs" && styles.xs,
    className
  );
  const pillResultsNumberClass = clsx(
    styles.pillResultsNumber,
    styles[score],
    fontSize && styles[`fontSize${fontSize}`]
  );
  const iconSize = size === "xs" ? "1.09375vw" : "1.40625vw";
  const colorCircle = (
    <div className={styles.colorCircle}>
      {score === "veryHigh" && (
        <ColorCircleIcon size={iconSize} fill="#1C17C0" />
      )}
      {score === "high" && <ColorCircleIcon size={iconSize} fill="#EB5E5E" />}
      {score === "moderate" && (
        <ColorCircleIcon size={iconSize} fill="#E88C3C" />
      )}
      {score === "low" && <ColorCircleIcon size={iconSize} fill="#E1AF17" />}
      {score === "veryLow" && (
        <ColorCircleIcon size={iconSize} fill="#13BF91" />
      )}
      {score === "absent" && <ColorCircleIcon size={iconSize} fill="#8684BB" />}
    </div>
  );

  const pillResultsLabelClass = clsx(
    styles.pillResultsLabel,
    size === "s" && styles.s
  );
  const showNumber = score !== "absent" && Number.isFinite(number);

  return (
    <div className={pillResultsClass}>
      <div className={styles.pillResultsIcon}>{colorCircle}</div>
      {label ? <div className={pillResultsLabelClass}>{label}</div> : null}

      {showNumber ? (
        <div className={pillResultsNumberClass}>
          {percentage ? `${number}%` : number}
        </div>
      ) : score === "absent" ? (
        <div className={pillResultsNumberClass}>-</div>
      ) : (
        <div className={pillResultsNumberClass}>{percentage ? "0%" : 0}</div> // opzionale fallback
      )}

      <div className={styles.pillResultsActionTip}>{actionTip}</div>
    </div>
  );
};
