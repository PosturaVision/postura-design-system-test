import React, { useState } from "react";
import styles from "./Strip.module.css";
import clsx from "clsx";
import { IconProps } from "../../types/IconProps";
import { IconAction } from "@ds/components/IconAction/IconAction";
import { CheckBox } from "@components/InfoTab/InfoTab";
import { TextInput } from "@ds/components/TextInput/TextInput";
import { SixDigits } from "@ds/components/SixDigits/SixDigits";

type StripVariant =
  | "heading"
  | "input"
  | "number"
  | "calc"
  | "action"
  | "button"
  | "text"
  | "empty"
  | "textInput"
  | "sixDigits";
type StripSize = "s" | "m" | "l";

type StripProps = {
  variant?: StripVariant;
  icon?: React.ReactElement<IconProps> | React.ReactElement<typeof CheckBox>;
  size?: StripSize;
  className?: string;
  style?: React.CSSProperties;
  label?: string | React.ReactNode;
  rightIconAction?:
    | React.ReactElement<typeof IconAction>
    | React.ReactNode
    | React.ReactElement<IconProps>;
  // TextInput variant props
  textInput?: React.ReactElement<typeof TextInput>;
  // SixDigits variant props
  sixDigits?: React.ReactElement<typeof SixDigits>;
  // Padding control
  noPadding?: boolean;
  borderVariant?: "primary" | "negative" | "positive";
  // Action variant props
  onActionClick?: () => void;
  fontSize?: "16" | "20";
  content?: React.ReactNode;
  borderBottom?: boolean;
  labelClassName?: string;
  // Interactive props
  onClick?: () => void;
  clickable?: boolean;
  fontWeight?: 400 | 700;
};

/**
 * @param variant?: heading, input, number, calc, action, button, text, empty, textInput, sixDigits
 * @param icon?: Icon in svg format
 * @param size?: s, m, l
 * @param className?: Additional CSS classes
 * @param style?: Additional inline styles
 * @param label?: Content to be displayed in the strip
 * @param rightIconAction?: IconAction component
 * @param content?: Content to be displayed in the strip
 * @param textInput?: TextInputProps (textInput variant)
 * @param sixDigits?: SixDigitsProps (sixDigits variant)
 * @param noPadding?: Remove padding for all sizes
 * @param onActionClick?: Callback for action button click (action variant)
 * @param borderVariant?: border variant
 * @param fontSize?: font size
 * @param fontWeight?: font weight
 * @param borderBottom?: border bottom
 * @param labelClassName?: label class name
 * @param onClick?: callback function for click events
 * @param clickable?: if true, the strip will be clickable with hover effects
 */
export const Strip: React.FC<StripProps> = ({
  variant = "empty",
  icon,
  size = "m",
  className,
  style,
  label,
  content,
  rightIconAction,
  onActionClick,
  textInput,
  sixDigits,
  noPadding = false,
  borderVariant = "primary",
  fontSize,
  fontWeight = 400,
  borderBottom = false,
  labelClassName,
  onClick,
  clickable = false,
}) => {
  const stripClass = clsx(
    styles.strip,
    styles[variant],
    styles[`size-${size}`],
    {
      [styles.withIcon]: icon && variant === "heading",
      [styles.withoutIcon]: !icon && variant === "heading",
      [styles.withTextInput]: textInput,
      [styles.withSixDigits]: sixDigits,
      [styles.noPadding]: noPadding,
      [styles[`border-${borderVariant}`]]: borderVariant,
      [styles[`fontSize-${fontSize}`]]: fontSize,
      [styles[`fontWeight-${fontWeight}`]]: fontWeight,
      [styles.borderBottom]: borderBottom,
      [styles.clickable]: clickable || onClick,
    },
    className
  );
  return (
    <div
      className={stripClass}
      style={style}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {icon && <div className={styles.iconContainer}>{icon}</div>}

      {content}

      <div className={clsx(styles.content, labelClassName)}>{label}</div>

      {/* TextInput variant - positioned on the right */}
      {textInput && (
        <div className={styles.textInputContainer}>{textInput}</div>
      )}

      {/* SixDigits variant - positioned on the right */}
      {sixDigits && (
        <div className={styles.sixDigitsContainer}>{sixDigits}</div>
      )}

      {/* Action variant */}
      {/* {variant === "action" && (
        <div className={styles.actionContainer}>
          {/* TODO: implementa tip  */}

      {rightIconAction && typeof rightIconAction === "object" && (
        <div className={styles.rightIconAction} onClick={onActionClick}>
          {rightIconAction}
        </div>
      )}
    </div>
  );
};
