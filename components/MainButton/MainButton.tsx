import React, { useState } from "react";
import styles from "./MainButton.module.css";
import clsx from "clsx";
import { IconProps } from "../../types/IconProps";
import { Tooltip } from "../Tooltip/Tooltip";
import { ClipLoader } from "react-spinners";
import { t } from "i18next";
import { GenericCardVariant } from "../GenericCard/GenericCard";

type ButtonState = "default" | "hover" | "focused" | "disabled";
type ButtonVariant =
  | "primary"
  | "secondary"
  | "negative"
  | "positive"
  | "warning"
  | "text";
type ButtonWidth = "default" | "full" | "half";

type ButtonProps = {
  icon?: React.ReactElement<IconProps>;
  state?: ButtonState;
  variant?: ButtonVariant | GenericCardVariant;
  hoverVariant?: ButtonVariant;
  ghost?: boolean;
  label?: string;
  labelDisabled?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  forceCircle?: boolean;
  iconOnTheRight?: boolean;
  width?: ButtonWidth;
  loading?: boolean;
  tooltipLabel?: string;
  tooltipLabelDisabled?: string;
};

/**
 * @param icon: Icon in svg format
 * @param state?: default, hover, focused, disabled
 * @param variant?: primary, secondary, negative, positive, warning, text
 * @param hoverVariant?: select the style when hovered: primary, secondary, negative, positive, warning, text
 * @param ghost?:if true, the button will have no background color
 * @param label?: the label of the button
 * @param labelDisabled?: the label of the button when disabled
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param disabled?: if true, the button will be disabled
 * @param onClick?: the function to be called when the button is clicked
 * @param forceCircle?: if true, the button will be a circle, **label and icon will be ignored
 * @param iconOnTheRight?: if true, the icon will be on the right side of the button
 * @param width?: 'default' or 'full' to control button width
 * @param loading?: if true, the button will show a loading spinner **label and icon will be ignored
 * @param useLabelAsTooltip?: if true, the button will show a tooltip with the label
 * @param tooltipLabel?: the label of the button when disabled
 * @param tooltipLabelDisabled?: the label of the button when disabled
 */
export const MainButton: React.FC<ButtonProps> = ({
  icon,
  state,
  variant = "primary",
  hoverVariant,
  ghost = false,
  label,
  labelDisabled,
  className,
  style,
  disabled = false,
  onClick,
  forceCircle = false,
  iconOnTheRight = false,
  width = "default",
  loading = false,
  tooltipLabel,
  tooltipLabelDisabled,
}) => {
  const [isHovered, setHovered] = useState(false);
  const [isFocused, setFocused] = useState(false);

  let currentState: ButtonState = "default";
  if (disabled || loading) currentState = "disabled";
  else if (state && state !== "default") currentState = state;
  else if (isHovered) currentState = "hover";
  else if (isFocused) currentState = "focused";

  const currentVariant = isHovered && hoverVariant ? hoverVariant : variant;
  const isLabelAndIcon = (label || loading) && icon;
  const isLabelOnly = (label || loading) && !icon;

  const buttonClass = clsx(
    styles.button,
    styles[currentVariant],
    {
      [styles.ghost]: ghost,
      [styles[currentState]]: currentState && currentState !== "default",
      [styles.withLabel]: isLabelAndIcon && !forceCircle,
      [styles.labelOnly]: isLabelOnly && !forceCircle,
      [styles.circle]: forceCircle,
      [styles.iconOnTheRight]: iconOnTheRight && !forceCircle,
      [styles.full]: width === "full",
      [styles.half]: width === "half",
      [styles.loading]: loading,
    },
    className
  );

  const button = (
    <button
      className={buttonClass}
      style={style}
      disabled={disabled || loading}
      tabIndex={disabled || loading ? -1 : 0}
      onClick={disabled || loading ? undefined : onClick}
      type="button"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {loading ? (
        <ClipLoader color="#FFFFFF" size="0.78125vw" speedMultiplier={0.5} />
      ) : (
        <>
          {!iconOnTheRight &&
            icon &&
            React.cloneElement(icon, {
              fill: isHovered && hoverVariant ? "#FFF" : undefined,
            })}
          {label && !forceCircle && (
            <span className={styles.label}>{label}</span>
          )}
          {iconOnTheRight &&
            icon &&
            React.cloneElement(icon, {
              fill: isHovered && hoverVariant ? "#FFF" : undefined,
            })}
        </>
      )}
    </button>
  );

  if (tooltipLabel && !disabled && !loading) {
    return <Tooltip title={tooltipLabel}>{button}</Tooltip>;
  } else if (tooltipLabelDisabled && (disabled || loading)) {
    return <Tooltip title={tooltipLabelDisabled}>{button}</Tooltip>;
  }

  return button;
};
