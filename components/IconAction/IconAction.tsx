import React, { useState } from "react";
import styles from "./IconAction.module.css";
import clsx from "clsx";
import { IconProps } from "../../types/IconProps";
import { Tooltip } from "../Tooltip/Tooltip";

type IconActionState = "default" | "hover" | "focused" | "disabled";
type IconActionVariant =
  | "primary"
  | "secondary"
  | "negative"
  | "positive"
  | "warning"
  | "text";
type IconActionSize = "xs" | "s" | "m" | "l" | "circle";

type IconActionProps = {
  icon?: React.ReactElement<IconProps>;
  state?: IconActionState;
  variant?: IconActionVariant;
  hoverVariant?: IconActionVariant;
  ghost?: boolean;
  size?: IconActionSize;
  label?: string;
  labelDisabled?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  useLabelAsTooltip?: boolean;
  tooltipPosition?: "top" | "bottom" | "left" | "right";
  disableTooltip?: boolean;
};
/**
 * @param icon: Icon in svg format
 * @param state?: default, hover, focused, disabled
 * @param variant?: primary, secondary, negative, positive, warning, text
 * @param hoverVariant?: select the style when hovered: primary, secondary, negative, positive, warning, text
 * @param ghost?:if true, the button will have no background color
 * @param size?: xs, s, m, l, circle
 * @param label?: the label of the button
 * @param labelDisabled?: the label of the button when disabled
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param disabled?: if true, the button will be disabled
 * @param onClick?: the function to be called when the button is clicked
 * @param useLabelAsTooltip?: if true, the button will show a tooltip with the label
 * @param tooltipPosition?: the position of the tooltip (top, right, bottom, left)
 */

export const IconAction: React.FC<IconActionProps> = ({
  icon,
  state,
  variant = "primary",
  hoverVariant,
  ghost = false,
  size = "m",
  label,
  labelDisabled,
  className,
  style,
  disabled = false,
  onClick,
  useLabelAsTooltip = false,
  tooltipPosition = "bottom",
  disableTooltip = false,
}) => {
  const [isHovered, setHovered] = useState(false);
  const [isFocused, setFocused] = useState(false);

  const iconWithSize =
    icon && size === "xs"
      ? React.cloneElement(icon, { size: "1.09375vw" })
      : icon;

  let currentState: IconActionState = "default";
  if (disabled) currentState = "disabled";
  else if (state && state !== "default") currentState = state;
  else if (isHovered) currentState = "hover";
  else if (isFocused) currentState = "focused";

  const currentVariant = isHovered && hoverVariant ? hoverVariant : variant;
  const isLabelAndIcon = label && icon && !useLabelAsTooltip;
  const isLabelOnly = label && !icon && !useLabelAsTooltip;

  const buttonClass = clsx(
    styles.iconAction,
    styles[`size-${size}`],
    styles[currentVariant],
    {
      [styles.ghost]: ghost,
      [styles[currentState]]: currentState && currentState !== "default",
      [styles.withLabel]: isLabelAndIcon,
      [styles.labelOnly]: isLabelOnly,
      [styles.circle]: size === "circle",
    },
    className
  );

  const button = (
    <button
      className={buttonClass}
      style={style}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={disabled ? undefined : onClick}
      type="button"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {iconWithSize &&
        React.cloneElement(iconWithSize, {
          fill: isHovered && hoverVariant ? "#FFF" : undefined,
        })}
      {label && !useLabelAsTooltip && (
        <span className={styles.label}>{label}</span>
      )}
    </button>
  );

  const tooltipLabel = disabled && labelDisabled ? labelDisabled : label;

  if (tooltipLabel && !disableTooltip) {
    return (
      <Tooltip title={tooltipLabel} placement={tooltipPosition}>
        {disabled ? <span>{button}</span> : <span>{button}</span>}
      </Tooltip>
    );
  }

  return button;
};
