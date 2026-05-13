import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./FrequencyMenu.module.css";
import { Strip } from "../Strip/Strip";
import DiamondIcon from "../../icons/DiamondIcon";
import { HoverTip } from "../HoverTip/HoverTip";
import { PillMultiSelect } from "../Pill/PillMultiSelect";
import { Radio } from "../Radio/Radio";
import { IconAction } from "../IconAction/IconAction";
import { TextInput } from "../TextInput/TextInput";
import { InfoIcon } from "../../icons/InfoIcon";
import { useTranslation } from "react-i18next";

export type FrequencyValue = `1/${number}`;

export interface FrequencyMenuProps {
  className?: string;
  style?: React.CSSProperties;
  /** Controlled value coming from parent */
  frequency?: FrequencyValue | null;
  /** Callback to update parent state */
  onFrequencySelect?: (frequency: FrequencyValue) => void;
  /** (Optional) legacy names for backward-compat */
  selectedFrequency?: FrequencyValue;
  onFrequencyChange?: (frequency: FrequencyValue) => void;
  placeholder?: string;
}

type FrequencyType = "every" | "custom";

// DropdownPortal: positions children absolutely below anchorRef
function DropdownPortal({
  anchorRef,
  children,
}: {
  anchorRef: React.RefObject<HTMLElement>;
  children: React.ReactNode;
}) {
  const [pos, setPos] = useState<{
    top: number;
    left: number;
    width: number;
  }>({ top: 0, left: 0, width: 0 });

  useLayoutEffect(() => {
    const el = anchorRef?.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({
      top: r.bottom + window.scrollY,
      left: r.left + window.scrollX,
      width: r.width,
    });
  }, [anchorRef, anchorRef?.current]);

  const dropdown = (
    <div
      data-frequency-menu-dropdown
      style={{
        position: "absolute",
        top: pos.top,
        left: pos.left,
        minWidth: pos.width,
        zIndex: 9999,
      }}
    >
      {children}
    </div>
  );

  return createPortal(dropdown, document.body);
}

export const FrequencyMenu: React.FC<FrequencyMenuProps> = ({
  className,
  style,
  frequency,
  onFrequencySelect,
  // legacy aliases (support both)
  selectedFrequency,
  onFrequencyChange,
  placeholder = "1/1",
}) => {
  // prefer 'frequency', fallback to legacy 'selectedFrequency', default to "1/1"
  const controlledValue = frequency ?? selectedFrequency ?? "1/1";
  const { t } = useTranslation();
  const triggerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<FrequencyType | null>(null);
  const [customValue, setCustomValue] = useState<string>("");
  const [tempFrequency, setTempFrequency] = useState<FrequencyValue | null>(
    null
  );

  // Initialize state based on current value
  useEffect(() => {
    if (controlledValue === "1/1") {
      setSelectedType("every");
      setTempFrequency("1/1");
    } else if (controlledValue && controlledValue !== "1/1") {
      setSelectedType("custom");
      setTempFrequency(controlledValue);
      // Extract number from "1/n" format
      const match = controlledValue.match(/^1\/(\d+)$/);
      if (match) {
        setCustomValue(match[1]);
      }
    } else {
      // Default to "1/1" if no value is set
      setSelectedType("every");
      setTempFrequency("1/1");
      setCustomValue("");
    }
  }, [controlledValue]);

  // Close on click outside (trigger or dropdown)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideTrigger =
        triggerRef.current && triggerRef.current.contains(target);
      const isInsideDropdown = document
        .querySelector("[data-frequency-menu-dropdown]")
        ?.contains(target);

      if (!isInsideTrigger && !isInsideDropdown) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleTypeSelect = (type: FrequencyType) => {
    setSelectedType(type);
    if (type === "every") {
      setTempFrequency("1/1");
    } else {
      setTempFrequency(null);
    }
  };

  const handleCustomValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomValue(value);

    // Only update temp frequency if it's a valid number
    if (value && !isNaN(Number(value)) && Number(value) > 0) {
      setTempFrequency(`1/${value}` as FrequencyValue);
    } else {
      setTempFrequency(null);
    }
  };

  const handleConfirm = () => {
    if (tempFrequency) {
      // notify both new + legacy callbacks
      onFrequencySelect?.(tempFrequency);
      onFrequencyChange?.(tempFrequency);
    }
    setIsOpen(false);
  };

  const getDisplayLabel = () => {
    return controlledValue || "1/1";
  };

  return (
    <div
      ref={triggerRef}
      className={`${styles.frequencyMenuContainer} ${className || ""}`}
      style={style}
    >
      {/* Trigger */}
      <div
        className={styles.triggerContainer}
        onClick={() => setIsOpen((o) => !o)}
      >
        <PillMultiSelect label={getDisplayLabel()} width="2.5vw" variant="primary" />
      </div>

      {/* Dropdown via Portal */}
      {isOpen && (
        <DropdownPortal anchorRef={triggerRef}>
          <div className={styles.dropdownMenu}>
            <Strip
              size="s"
              variant="heading"
              label={t("frequency")}
              noPadding={true}
              rightIconAction={<HoverTip iconType="question" />}
            />

            {/* Ogni ciclo option */}
            <Strip
              icon={
                <Radio
                  checked={selectedType === "every"}
                  onChange={() => handleTypeSelect("every")}
                  showLabel={false}
                />
              }
              noPadding={true}
              label={t("everyCycle")}
            />

            {/* Ogni n cicli option */}
            <Strip
              icon={
                <Radio
                  checked={selectedType === "custom"}
                  onChange={() => handleTypeSelect("custom")}
                  showLabel={false}
                />
              }
              label={t("everyNCycles")}
              textInput={
                <TextInput
                  placeholder="n"
                  size="xsmallShort"
                  value={customValue}
                  onChange={handleCustomValueChange}
                  disabled={selectedType !== "custom"}
                />
              }
              noPadding={true}
            />

            {/* Confirm button */}
            <Strip
              label={t("cycleContribution")}
              icon={<InfoIcon fill="#8684BB" ignoreFill={false} />}
              noPadding={true}
            />
            <Strip />
            <Strip
              label=""
              borderBottom={true}
              noPadding={true}
              content={
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    width: "100%",
                  }}
                >
                  <IconAction
                    label={t("confirm")}
                    size="s"
                    onClick={handleConfirm}
                    disabled={!tempFrequency}
                  />
                </div>
              }
            />
          </div>
        </DropdownPortal>
      )}
    </div>
  );
};
