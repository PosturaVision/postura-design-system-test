// state : unfilled, hover, inactive, active, error, filled
//size: small, medium, large
//radius: small, full
//required: bool
//unit
//icon
//tips
//labelUnder
//closeIcon
//value
import React from "react";
import styles from "./TextInput.module.css";
import clsx from "clsx";
import { IconProps } from "../../types/IconProps";
import { InfoButton } from "@components/InfoTab/InfoTab";
import { IconAction } from "@ds/index";

type TextInputProps = {
  state?: "unfilled" | "hover" | "inactive" | "active" | "error" | "filled";
  size?: "s" | "m" | "l" | "large" | "xsmall" | "xsmallShort" | "description" | "cadency" | "expert";
  radius?: "small" | "full";
  required?: boolean;
  unit?: string;
  icon?: React.ReactElement<IconProps>;
  tips?: string;
  fontSize?: string;
  labelUnder?: string;
  IconAction?: React.ReactElement<typeof IconAction>;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<any>) => void;
  onFocus?: (e: React.FocusEvent<any>) => void;
  onBlur?: (e: React.FocusEvent<any>) => void;
  disabled?: boolean;
  error?: boolean;
  onClose?: () => void;
  noBorder?: boolean;
  textAlignRight?: boolean;
};

/**
 * @param icon: Icon in svg format
 * @param tips: tips text
 * @param labelUnder: label under the input
 * @param closeIcon: close icon
 * @param value: value of the input
 * @param state: state of the input
 * @param size: size of the input
 * @param radius: radius of the input
 * @param unit: unit of the input
 * @param icon: icon of the input
 * @param tips: tips of the input
 * @param onClose: function to close the input
 * @param fontSize: font size of the input
 *
 */

export const TextInput: React.FC<TextInputProps> = ({
  state,
  size = "m",
  radius = "small",
  required = false,
  unit,
  icon,
  tips,
  fontSize,
  labelUnder,
  IconAction,
  value,
  placeholder,
  onChange,
  onFocus,
  onBlur,
  disabled = false,
  error = false,
  onClose,
  noBorder = false,
  textAlignRight = false,
}) => {
  const [isHovered, setHovered] = React.useState(false);
  const [isFocused, setFocused] = React.useState(false);

  // Wrapper function to handle both input and textarea events
  const handleChange = (e: React.ChangeEvent<any>) => {
    if (onChange) {
      onChange(e);
    }
  };

  const handleFocus = (e: React.FocusEvent<any>) => {
    setFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<any>) => {
    setFocused(false);
    onBlur?.(e);
  };

  // State logic (priority: error > inactive > active > hover (only if unfilled) > filled > unfilled)
  let currentState: TextInputProps["state"] = "unfilled";
  if (state && state !== "unfilled") {
    currentState = state;
  } else if (error) {
    currentState = "error";
  } else if (disabled) {
    currentState = "inactive";
  } else if (isFocused) {
    currentState = "active";
  } else if ((value === undefined || value === "") && isHovered) {
    currentState = "hover";
  } else if (value && value.length > 0) {
    currentState = "filled";
  }

  const inputClass = clsx(
    styles.textInput,
    styles[size],
    styles[radius],
    styles[currentState],
    { [styles.noBorder]: noBorder },
    { [styles.textAlignRight]: textAlignRight }
  );

  return (
    <div className={styles.columnWrapper}>
      <div className={styles.rowWrapper}>
        <div
          className={inputClass}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className={styles.inputWrapper}>
            {required && <span className={styles.required}>*</span>}
            {icon && <span className={styles.icon}>{icon}</span>}
            {size === "description" ? (
              <textarea
                value={value}
                placeholder={placeholder}
                onChange={handleChange}
                disabled={disabled}
                onFocus={handleFocus}
                onBlur={handleBlur}
                rows={2}
                style={{
                  resize: "none",
                  overflow: "hidden",
                  fontFamily: "inherit",
                  fontSize: fontSize ?? "inherit",
                  color: "inherit",
                  border: "none",
                  background: "transparent",
                  outline: "none",
                  width: "100%",
                  minHeight: "1.2vw",
                  lineHeight: "1.2",
                  padding: 0,
                  margin: 0,
                }}
              />
            ) : (
              <input
                type="text"
                value={value}
                placeholder={placeholder}
                onChange={handleChange}
                disabled={disabled}
                onFocus={handleFocus}
                onBlur={handleBlur}
                style={fontSize ? { fontSize } : undefined}
              />
            )}
            {unit && <span className={styles.unit}>{unit}</span>}
            {IconAction && IconAction}
          </div>
        </div>
        {tips && (
          <div className={styles.infoWrapper}>
            {/* @ts-ignore */}
            <InfoButton info={tips} std={true} />
          </div>
        )}
      </div>
      {labelUnder && <div className={styles.labelUnder}>{labelUnder}</div>}
    </div>
  );
};