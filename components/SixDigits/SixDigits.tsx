import React, { useRef, useEffect, useState } from "react";
import styles from "./SixDigits.module.css";
import clsx from "clsx";

type SixDigitsProps = {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  size?: "s" | "m" | "l" | "large";
  labelUnder?: string;
  autoFocus?: boolean;
};

export const SixDigits: React.FC<SixDigitsProps> = ({
  value = "",
  onChange,
  disabled = false,
  error = false,
  size = "m",
  labelUnder,
  autoFocus = false,
}) => {
  const [digits, setDigits] = useState<string[]>(value.split("").slice(0, 6));
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Update digits when value prop changes
  useEffect(() => {
    const newDigits = value.split("").slice(0, 6);
    setDigits(newDigits);
    if (newDigits.length < 6) {
      setActiveIndex(newDigits.length);
    }
  }, [value]);

  // Auto focus first input when component mounts
  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0]?.focus();
    }
  }, [autoFocus]);

  const handleInputChange = (index: number, digit: string) => {
    if (disabled) return;

    const newDigits = [...digits];

    // Only allow single digits
    if (digit.length > 1) {
      digit = digit.slice(-1);
    }

    // Only allow numbers
    if (!/^\d*$/.test(digit)) {
      return;
    }

    newDigits[index] = digit;
    setDigits(newDigits);

    // Move to next input if digit was entered
    if (digit && index < 5) {
      setActiveIndex(index + 1);
      inputRefs.current[index + 1]?.focus();
    }

    // Call onChange with the complete code
    const completeCode = newDigits.join("");
    onChange?.(completeCode);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (disabled) return;

    if (e.key === "Backspace") {
      e.preventDefault();

      if (digits[index]) {
        // Clear current digit
        const newDigits = [...digits];
        newDigits[index] = "";
        setDigits(newDigits);
        const completeCode = newDigits.join("");
        onChange?.(completeCode);
      } else if (index > 0) {
        // Move to previous input and clear it
        const newDigits = [...digits];
        newDigits[index - 1] = "";
        setDigits(newDigits);
        setActiveIndex(index - 1);
        inputRefs.current[index - 1]?.focus();
        const completeCode = newDigits.join("");
        onChange?.(completeCode);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      setActiveIndex(index - 1);
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      e.preventDefault();
      setActiveIndex(index + 1);
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    if (disabled) return;

    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    const numbers = pastedData.replace(/\D/g, "").slice(0, 6);

    const newDigits = [...digits];
    for (let i = 0; i < 6; i++) {
      newDigits[i] = numbers[i] || "";
    }

    setDigits(newDigits);
    const completeCode = newDigits.join("");
    onChange?.(completeCode);

    // Focus the next empty input or the last one
    const nextIndex = Math.min(numbers.length, 5);
    setActiveIndex(nextIndex);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleFocus = (index: number) => {
    if (disabled) return;
    setActiveIndex(index);
  };

  const containerClass = clsx(
    styles.container,
    styles[size],
    error && styles.error
  );

  return (
    <div className={styles.wrapper}>
      <div className={containerClass}>
        {Array.from({ length: 6 }, (_, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digits[index] || ""}
            onChange={(e) => handleInputChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => handleFocus(index)}
            disabled={disabled}
            className={clsx(
              styles.digitInput,
              activeIndex === index && styles.active,
              error && styles.error
            )}
          />
        ))}
      </div>
      {labelUnder && (
        <div className={clsx(styles.labelUnder, error && styles.error)}>
          {labelUnder}
        </div>
      )}
    </div>
  );
};
