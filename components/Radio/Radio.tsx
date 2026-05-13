import React, { useState } from "react";
import styles from "./Radio.module.css";
import { RadioUnselectedIcon } from "../../icons/RadioUnselectedIcon";
import { RadioSelectedIcon } from "../../icons/RadioSelectedIcon";
import { RadioHoverIcon } from "../../icons/RadioHoverIcon";

export interface RadioProps {
  /** Whether the radio button is selected */
  checked?: boolean;
  /** Whether the radio button is disabled */
  disabled?: boolean;
  /** The value of the radio button */
  value?: string;
  /** The name attribute for the radio button group */
  name?: string;
  /** Callback fired when the radio button is clicked */
  onChange?: (checked: boolean, value?: string) => void;
  /** Additional CSS class */
  className?: string;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Size of the radio button icon */
  size?: string;
  /** Label text for the radio button */
  label?: string;
  /** Whether to show the label */
  showLabel?: boolean;
}

/**
 * Radio button component with custom SVG icons for different states
 *
 * @param checked - Whether the radio button is selected
 * @param disabled - Whether the radio button is disabled
 * @param value - The value of the radio button
 * @param name - The name attribute for the radio button group
 * @param onChange - Callback fired when the radio button is clicked
 * @param className - Additional CSS class
 * @param style - Inline styles
 * @param size - Size of the radio button icon
 * @param label - Label text for the radio button
 * @param showLabel - Whether to show the label
 */
export const Radio: React.FC<RadioProps> = ({
  checked = false,
  disabled = false,
  value,
  name,
  onChange,
  className,
  style,
  size,
  label,
  showLabel = true,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    onChange?.(!checked, value);
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const renderIcon = () => {
    if (checked) {
      return <RadioSelectedIcon size={size} />;
    }

    if (isHovered && !disabled) {
      return <RadioHoverIcon size={size} />;
    }

    return <RadioUnselectedIcon size={size} />;
  };

  return (
    <div
      className={`${styles.radioContainer} ${className || ""}`}
      style={style}
    >
      <button
        type="button"
        className={`${styles.radioButton} ${disabled ? styles.disabled : ""}`}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        disabled={disabled}
        aria-checked={checked}
        aria-disabled={disabled}
        role="radio"
        data-value={value}
        data-name={name}
      >
        {renderIcon()}
      </button>

      {showLabel && label && (
        <label
          className={`${styles.radioLabel} ${disabled ? styles.disabled : ""}`}
          onClick={handleClick}
        >
          {label}
        </label>
      )}
    </div>
  );
};
