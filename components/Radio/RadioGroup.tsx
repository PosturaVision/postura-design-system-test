import React from "react";
import styles from "./Radio.module.css";
import { Radio, RadioProps } from "./Radio";

export interface RadioGroupProps {
  /** The name attribute for the radio button group */
  name: string;
  /** The currently selected value */
  value?: string;
  /** Callback fired when the selection changes */
  onChange?: (value: string) => void;
  /** Array of radio button options */
  options: Array<{
    value: string;
    label: string;
    disabled?: boolean;
  }>;
  /** Whether the radio group is disabled */
  disabled?: boolean;
  /** Layout direction */
  direction?: "vertical" | "horizontal";
  /** Additional CSS class */
  className?: string;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Size of the radio button icons */
  size?: string;
}

/**
 * Radio group component for managing multiple radio buttons
 *
 * @param name - The name attribute for the radio button group
 * @param value - The currently selected value
 * @param onChange - Callback fired when the selection changes
 * @param options - Array of radio button options
 * @param disabled - Whether the radio group is disabled
 * @param direction - Layout direction
 * @param className - Additional CSS class
 * @param style - Inline styles
 * @param size - Size of the radio button icons
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  value,
  onChange,
  options,
  disabled = false,
  direction = "vertical",
  className,
  style,
  size = "1.25vw",
}) => {
  const handleRadioChange = (checked: boolean, radioValue?: string) => {
    if (checked && radioValue && onChange) {
      onChange(radioValue);
    }
  };

  return (
    <div
      className={`${styles.radioGroup} ${
        direction === "horizontal" ? styles.horizontal : ""
      } ${className || ""}`}
      style={style}
      role="radiogroup"
    >
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          checked={value === option.value}
          disabled={disabled || option.disabled}
          onChange={handleRadioChange}
          label={option.label}
          size={size}
        />
      ))}
    </div>
  );
};
