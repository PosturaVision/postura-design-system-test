import React, { useState } from "react";
import styles from "./MainPill.module.css";
import clsx from "clsx";
import { CrossIcon } from "@ds/icons/CrossIcon";
import { DownArrowIcon } from "@ds/icons/DownArrowIcon";

type PillVariant = "primary" | "secondary" | "negative" | "ghost";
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
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Larghezza della pillola (es. '4vw', '100px') */
  width?: string;
  crossIcon?: boolean;
  icon?: React.ReactNode;
  accordion?: boolean;
  disabled?: boolean;
  /** Quando true, lo stato è controllato dal parent: state="default" forza visivamente default e il click non modifica isToggled */
  controlled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
};

/**
 * @param variant?: primary, secondary, negative, ghost
 * @param state?: default, hover, toggled, toggledHover, disabled
 * @param label?: the label of the button
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param crossIcon?: if true, the button will have a cross icon on the right
 * @param disabled?: if true, the button will be disabled
 * @param onClick?: the function to be called when the button is clicked
 */
export const Pill: React.FC<PillProps> = ({
  variant = "primary",
  state = "default",
  label,
  className,
  style,
  width,
  onClick,
  crossIcon = false,
  icon,
  disabled = false,
  controlled = false,
}) => {
  const [isHovered, setHovered] = useState(false);
  const [isToggled, setToggled] = useState(false);

  // Determina lo stato attuale
  let currentState: PillState = "default";

  if (disabled) {
    currentState = "disabled";
  } else if (state != null && state !== "default") {
    currentState = state;
  } else if (controlled && state === "default") {
    currentState = "default";
  } else if (isToggled && isHovered) {
    currentState = "toggledHover";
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

  const handleClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (disabled) return;

    if (!controlled && (!state || state === "default")) {
      setToggled(!isToggled);
    }

    if (onClick) {
      onClick(e);
    }
  };

  const pillStyle = { ...(width != null && { width }), ...style };

  return (
    <div
      className={buttonClass}
      style={pillStyle}
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      tabIndex={disabled ? undefined : 0}
      onClick={handleClick}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => !disabled && setHovered(false)}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick(e as unknown as React.MouseEvent<HTMLDivElement, MouseEvent>);
        }
      }}
    >
      {crossIcon && <CrossIcon size="1.40625vw" />}
      {icon && icon}
      {label && <span className={styles.label}>{label}</span>}
      {/* {accordion && <DownArrowIcon size="1.40625vw" />} */}
    </div>
  );
};
