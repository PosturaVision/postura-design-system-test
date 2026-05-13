import React, { useState } from "react";
import styles from "./IconToggle.module.css";
import clsx from "clsx";
import { IconProps } from "../../types/IconProps";

type IconToggleState = "default" | "hover" | "active" | "activeHover";
type IconToggleVariant =
  | "primary"
  | "secondary"
  | "negative"
  | "positive"
  | "warning"
  | "text"
  | "info";

type IconToggleProps = {
  icon?: React.ReactElement<IconProps>;
  state?: IconToggleState;
  variant?: IconToggleVariant;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  ariaLabel?: string;
};

/**
 * @param icon: Icon in svg format
 * @param state?: default, hover, active, activeHover
 * @param variant?: primary, secondary, negative, positive, warning, text, info
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param onClick?: the function to be called when the button is clicked
 * @param ariaLabel?: accessibility label for screen readers
 */

export const IconToggle: React.FC<IconToggleProps> = ({
  icon,
  state,
  variant = "primary",
  className,
  style,
  disabled = false,
  onClick,
  ariaLabel,
}) => {
  const [isHovered, setHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // Determine current state based on props and local state
  let currentState: IconToggleState = "default";

  if (disabled) {
    currentState = "default";
  } else if (state && state !== "default") {
    currentState = state;
  } else if (isActive && isHovered) {
    currentState = "activeHover";
  } else if (isActive) {
    currentState = "active";
  } else if (isHovered) {
    currentState = "hover";
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (!disabled) {
      setIsActive(!isActive);
      onClick?.(e);
    }
  };

  const buttonClass = clsx(
    styles.iconToggle,
    styles[variant],
    styles[currentState],
    {
      [styles.disabled]: disabled,
    },
    className
  );

  const button = (
    <button
      className={buttonClass}
      style={style}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      type="button"
      aria-label={ariaLabel}
      aria-pressed={isActive}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {icon && React.cloneElement(icon, { size: "1.3671875vw" })}
    </button>
  );

  return button;
};
