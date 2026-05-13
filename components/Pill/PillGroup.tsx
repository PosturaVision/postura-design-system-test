import React from "react";
import clsx from "clsx";
import { Pill } from "./MainPill";
import styles from "./PillGroup.module.css";

export type PillOption = {
  id: string;
  label: string;
  value: unknown;
};

export type PillGroupProps = {
  options: PillOption[];
  selectedValue: string | null;
  onChange: (value: string) => void;
  variant?: "primary" | "secondary" | "negative" | "ghost"  ;
  disabled?: boolean;
  /** Id delle opzioni da disabilitare (es. pillole kg che darebbero N.D.) */
  disabledIds?: string[];
  containerClassName?: string;
  pillClassName?: string;
};

export const PillGroup: React.FC<PillGroupProps> = ({
  options,
  selectedValue,
  onChange,
  variant = "secondary",
  disabled = false,
  disabledIds,
  containerClassName,
  pillClassName,
}) => {


  return (
    <div className={clsx(styles.container, containerClassName)}>
      {options.map((option) => {
        const isOptionDisabled = disabled || (disabledIds?.includes(option.id) ?? false);
        return (
          <Pill
            key={option.id}
            width={"4vw"}
            label={option.label}
            variant={variant}
            disabled={isOptionDisabled}
            controlled
            state={selectedValue === option.id ? "toggled" : "default"}
            onClick={() => !isOptionDisabled && onChange(option.id)}
          
          />
        );
      })}
    </div>
  );
};
