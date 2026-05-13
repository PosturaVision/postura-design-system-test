import React, { useState } from "react";
import styles from "./PillMultiSelect.module.css";
import clsx from "clsx";
import { CrossIcon } from "../../icons/CrossIcon";
import { DownArrowIcon } from "../../icons/DownArrowIcon";

type PillVariant = "primary" | "secondary" | "negative" | "border"; 
type PillState =
  | "default"
  | "hover"
  | "toggled"
  | "toggledHover"
  | "disabled"
  | "focused";

type PillProps = {
  variant?: PillVariant;
  state?: PillState;
  label: string; // Made required by removing optional ?
  className?: string;
  style?: React.CSSProperties;
  crossIcon?: boolean;
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  eighty?: boolean;
  width?: string;
  /** Compact size for frequency pill (1/1 + chevron) */
  compact?: boolean;
  };

/**
 * @param variant?: primary, secondary, negative
 * @param state?: default, hover, toggled, disabled
 * @param label: the label of the button (required)
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param icon?: the icon of the button
 * @param disabled?: if true, the button will be disabled
 * @param onClick?: the function to be called when the button is clicked
 * @param width?: the width of the button
 * @param eighty?: if true, the button will be eighty
 */
export const PillMultiSelect: React.FC<PillProps> = ({
  variant = "primary",
  state = "default",
  label,
  className,
  style,
  onClick,
  icon,
  crossIcon = false,
  disabled = false,
  width,
}) => {
  const [isHovered, setHovered] = useState(false);
  const [isToggled, setToggled] = useState(false);

  // Determina lo stato attuale
  let currentState: PillState = "default";

  if (disabled) {
    currentState = "disabled";
  } else if (state && state !== "default") {
    currentState = state;
  } else if (isToggled) {
    currentState = "toggled";
  } else if (isHovered) {
    currentState = "hover";
  }

  const buttonClass = clsx(
    styles.pill,
    {
      [styles[variant]]: !disabled,
      [styles[currentState]]: currentState !== "default",
      [styles.withCross]: crossIcon,
      [styles.labelOnly]: !crossIcon && !icon && label,
    },
    className
  );

  const mergedStyle = { ...style, ...(width && { width }) };

  const arrowClass = clsx(styles.accordion, {
    [styles.arrowRotated]: currentState === "toggled" || state === "toggled",
  });

  const handleClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (disabled) return;

    if (!state || state === "default") {
      setToggled(!isToggled);
    }

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <div
      className={buttonClass}
      style={mergedStyle}
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={handleClick}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => !disabled && setHovered(false)}
    >
      {crossIcon && <CrossIcon size={"1.09375vw"} />}
      {icon && icon}
      <span className={styles.label}>{label}</span>
      <div className={arrowClass}>
        <DownArrowIcon size={"1.09375vw"} />
      </div>
    </div>
  );
};
