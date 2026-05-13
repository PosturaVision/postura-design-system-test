import React from "react";
import styles from "./StatusPill.module.css";
import clsx from "clsx";
import { HoverTip } from "../HoverTip/HoverTip";

type StatusPillProps = {
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  iconLeft?: React.ReactNode;
  tipLabel?: string;
  tip?: React.ReactNode; // hovertip or actiontip
  variant?: "default" | "error" | "warning" | "success";
  fontSize?: "16" | "20";
};

/**
 * @param label?: the label of the button
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param iconLeft?: the icon on the left
 * @param tipLabel?: the label of the tip
 * @param tip?: hover tip component or action tip component
 * @param variant?: the variant of the pill
 * @param fontSize?: the font size (16 or 20)
 */
export const StatusPill: React.FC<StatusPillProps> = ({
  label,
  className,
  iconLeft,
  tipLabel,
  tip,
  variant = "default",
  fontSize,
}) => {
  const statusPillClass = clsx(
    styles.statusPill,
    styles[variant],
    {
      [styles[`fontSize-${fontSize}`]]: fontSize,
    },
    className
  );

  return (
    <div className={statusPillClass}>
      <div className={styles.statusPillIcon}>{iconLeft}</div>
      <div className={styles.statusPillLabel}>{label}</div>
      <div className={styles.statusPillActions}>{tipLabel && tip}</div>
    </div>
  );
};
