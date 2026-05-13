import React, { useState } from "react";
import styles from "./Checkbox.module.css";
import clsx from "clsx";
import { DoneIcon } from "@ds/icons/DoneIcon";

type CheckboxState =
  | "default"
  | "hover"
  | "active"
  | "disabled"
  | "activeDisabled"
  | "error"
  | "activeError";
type CheckboxSize = "s" | "m";
type CheckboxVariant =
  | "main"
  | "secondary"
  | "neutral"
  | "negative"
  | "positive"
  | "warning"
  | "caution";

export type CheckboxProps = {
  state?: CheckboxState;
  size?: CheckboxSize;
  variant?: CheckboxVariant;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  /** Controllato: valore e callback (se forniti, lo stato interno viene ignorato) */
  checked?: boolean;
  onChange?: (checked: boolean) => void;
};
/**
 * @param state?: default, active, disabled, activeDisabled, error, activeError
 * @param size?: s, m
 * @param variant?: main, secondary, neutral, negative, positive, warning, caution
 * @param className?: the class name of the checkbox
 * @param onClick?: the function to be called when the checkbox is clicked
 * @param disabled?: if true, the checkbox will be disabled
 *
 */
export const MainCheckbox: React.FC<CheckboxProps> = ({
  state = "default",
  size = "m",
  variant = "main",
  label,
  className,
  style,
  disabled = false,
  onClick,
  checked: controlledChecked,
  onChange,
}) => {
  const [isHovered, setHovered] = useState(false);
  const [internalChecked, setInternalChecked] = useState(state === "active" || state === "activeDisabled");

  const isControlled = controlledChecked !== undefined && onChange !== undefined;
  const isChecked = isControlled ? controlledChecked : internalChecked;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (disabled) return;
    if (state === "activeDisabled") return;

    const nextChecked = !isChecked;
    if (isControlled) {
      onChange?.(nextChecked);
    } else {
      setInternalChecked(nextChecked);
    }
    onClick?.(e);
  };

  // Determina lo stato visivo in base a `disabled`, `hover`, e `isChecked`
  let currentState: CheckboxState = "default";

  if (disabled) {
    currentState = "disabled";
  } else if (isChecked) {
    currentState = "active";
  } else if (state === "error") {
    currentState = isHovered ? "hover" : "error";
  } else if (state === "activeError") {
    currentState = "activeError"; // niente hover
  } else if (isHovered && state === "default") {
    currentState = "hover";
  } else {
    currentState = state;
  }

  const buttonClass = clsx(
    styles.checkbox,
    styles[`size-${size}`],
    styles[variant],
    styles[`${variant}-${currentState}`],
    className
  );

  return (
    <button
      className={buttonClass}
      style={style}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      type="button"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {isChecked && <DoneIcon />}
    </button>
  );
};
