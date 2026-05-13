import React from "react";
import styles from "./NumberInput.module.css";
import clsx from "clsx";
import { UpDownArrow } from "@ds/icons/UpDownArrow";

type NumberInputProps = {
  state?: "unfilled" | "hover" | "inactive" | "active" | "error" | "filled";
  unit?: string;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: string) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  /** Text alignment of the input. Default "right" for numeric fields. */
  textAlign?: "left" | "right";
};

export const NumberInput: React.FC<NumberInputProps> = ({
  state,
  value,
  placeholder,
  onChange,
  onValueChange,
  onBlur,
  disabled = false,
  min,
  max,
  step = 1,
  textAlign = "right",
}) => {
  const [isHovered, setHovered] = React.useState(false);
  const [isFocused, setFocused] = React.useState(false);
  const repeatRef = React.useRef<number | null>(null);
  const holdTimeoutRef = React.useRef<number | null>(null);

  const toNum = (v: string | undefined) => {
    const n = parseFloat(String(v ?? "").replace(",", "."));
    return Number.isFinite(n) ? n : 0;
  };

  const clamp = (n: number) => {
    if (min !== undefined && n < min) n = min;
    if (max !== undefined && n > max) n = max;
    return n;
  };

  const setVal = (n: number) => {
    const str = `${n}`;
    if (onValueChange) onValueChange(str);
    else if (onChange)
      onChange({
        target: { value: str },
      } as React.ChangeEvent<HTMLInputElement>);
  };

  const inc = (mult = 1) => {
    if (disabled) return;
    const next = clamp(toNum(value) + (step ?? 1) * mult);
    setVal(next);
  };
  const dec = (mult = 1) => {
    if (disabled) return;
    const next = clamp(toNum(value) - (step ?? 1) * mult);
    setVal(next);
  };

  // press & hold
  const startRepeat = (fn: () => void) => {
    fn();
    holdTimeoutRef.current = window.setTimeout(() => {
      repeatRef.current = window.setInterval(fn, 80) as unknown as number;
    }, 300) as unknown as number;
  };
  const stopRepeat = () => {
    if (holdTimeoutRef.current) window.clearTimeout(holdTimeoutRef.current);
    if (repeatRef.current) window.clearInterval(repeatRef.current);
    holdTimeoutRef.current = null;
    repeatRef.current = null;
  };

  // click area split: top half = inc, bottom half = dec
  const onArrowMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
    const isTop = e.clientY < rect.top + rect.height / 2;
    startRepeat(isTop ? inc : dec);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      inc(e.shiftKey ? 10 : 1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      dec(e.shiftKey ? 10 : 1);
    }
  };

  const onWheel: React.WheelEventHandler<HTMLInputElement> = (e) => {
    if (!isFocused || disabled) return;
    e.preventDefault();
    if (e.deltaY < 0) inc();
    else if (e.deltaY > 0) dec();
  };

  // State machine
  let currentState: NumberInputProps["state"] = "unfilled";
  if (state && state !== "unfilled") currentState = state;
  else if (disabled) currentState = "inactive";
  else if (isFocused) currentState = "active";
  else if ((value === undefined || value === "") && isHovered)
    currentState = "hover";
  else if (value && value.length > 0) currentState = "filled";

  const inputClass = clsx(
    styles.numberInput,
    styles[currentState],
    textAlign === "left" && styles.textAlignLeft
  );

  // sanitize input (solo numeri, punto/virgola, segno meno all’inizio)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const cleaned = raw
      .replace(",", ".")
      .replace(/[^0-9.\-]/g, "")
      .replace(/(?!^)-/g, ""); // '-' solo in testa
    if (onValueChange) onValueChange(cleaned);
    else if (onChange)
      onChange({ ...e, target: { ...e.target, value: cleaned } } as any);
  };

  const numeric = toNum(value);
  const ariaValueNow = Number.isFinite(numeric) ? clamp(numeric) : undefined;

  return (
    <div
      className={inputClass}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-disabled={disabled || undefined}
    >
      <input
        type="text"
        inputMode="decimal"
        value={value ?? ""}
        placeholder={placeholder}
        onChange={handleChange}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          // Apply clamp validation on blur
          const num = toNum(value);
          const clamped = clamp(num);
          if (clamped !== num) {
            setVal(clamped);
          }
          onBlur?.(e);
        }}
        onKeyDown={onKeyDown}
        onWheel={onWheel}
        min={min}
        max={max}
        step={step}
        role="spinbutton"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={ariaValueNow}
      />
      <button
        type="button"
        className={styles.arrowButton}
        onMouseDown={onArrowMouseDown}
        onMouseUp={stopRepeat}
        onMouseLeave={stopRepeat}
        disabled={disabled}
        aria-label="Increase or decrease value"
        title="Click top to increase, bottom to decrease. Hold to repeat."
      >
        <UpDownArrow size="1.4vw" fill="#2D2C59" />
        <span className={styles.hitTop} aria-hidden />
        <span className={styles.hitBottom} aria-hidden />
      </button>
    </div>
  );
};
