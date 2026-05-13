import React from "react";
import styles from "./StepperElement.module.css";
import clsx from "clsx";
import { IconProps } from "../../types/IconProps";

type StepperElementState =
  | "default"
  | "hover"
  | "disabled"
  | "active"
  | "completed"
  | "completedHover"
  | "completedActive";

type StepperElementProps = {
  icon?: React.ReactElement<IconProps>;
  state?: StepperElementState;

  disabled?: boolean;
  completed?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
};

/**
 * @param icon: Icon in svg format
 * @param state?: default, hover, disabled, completed
 * @param disabled?: if true, the element will be disabled
 * @param completed?: if true, the element will show as completed
 * @param className?: the class name of the element
 * @param style?: the style of the element
 * @param onClick?: the function to be called when the element is clicked
 */
export const StepperElement: React.FC<StepperElementProps> = ({
  icon,
  state,
  disabled = false,
  completed = false,
  className,
  style,
  onClick,
}) => {
  let currentState: StepperElementState = "default";
  if (disabled) currentState = "disabled";
  else if (completed) currentState = "completed";
  else if (state === "active") currentState = "active";
  else if (state === "completedHover") currentState = "completedHover";
  else if (state === "completedActive") currentState = "completedActive";
  else if (state && state !== "default") currentState = state;

  const containerClass = clsx(
    styles.stepperElement,
    styles[currentState],
    {
      [styles.disabled]: disabled,
      [styles.completed]: completed,
    },
    className
  );

  const iconClass = clsx(
    styles.iconContainer,
    styles[currentState],
    {
      [styles.disabled]: disabled,
      [styles.completed]: completed,
    },
    className
  );

  return (
    <div
      className={containerClass}
      style={style}
      onClick={disabled ? undefined : onClick}
      role={onClick ? "button" : undefined}
      tabIndex={disabled || !onClick ? -1 : 0}
    >
      {icon && <div className={iconClass}>{icon}</div>}
    </div>
  );
};
