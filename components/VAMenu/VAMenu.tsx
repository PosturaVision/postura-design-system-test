import React, { useState, useRef, useEffect } from "react";
import styles from "./VAMenu.module.css";
import { Strip } from "../Strip/Strip";
import { MTMCell } from "../PillsData/MTMCell";
import { PillsData } from "../PillsData/PillsData";
import DiamondIcon from "../../icons/DiamondIcon";
import { HoverTip } from "../HoverTip/HoverTip";
import { createPortal } from "react-dom";

export type VAScore =
  | "veryHigh"
  | "high"
  | "moderate"
  | "veryLow"
  | "low"
  | "absent";

export interface VAMenuProps {
  className?: string;
  style?: React.CSSProperties;
  /** Controlled value coming from parent */
  score?: VAScore | null;
  /** Callback to update parent state */
  onScoreSelect?: (score: VAScore) => void;
  /** (Optional) legacy names for backward-compat */
  selectedScore?: VAScore;
  onScoreChange?: (score: VAScore) => void;
  placeholder?: string;
  /** Callback when menu opens or closes */
  onOpenChange?: (isOpen: boolean) => void;
}

interface VAMenuOption {
  score: VAScore;
  label: string;
  description: string;
  smallLabel?: string;
}

const menuOptions: VAMenuOption[] = [
  { score: "absent", label: "Undefined", description: "Not defined" },
  { score: "veryLow", label: "Value Added", description: "VA" },
  { score: "moderate", label: "Semi Value Added", description: "SVA" },
  { score: "high", label: "Non Added Value", description: "NVA" },
  {
    score: "low",
    label: "NVA But Required",
    description: "NVA",
    smallLabel: "BR",
  },
];

export function DropdownPortal({
  anchorRef,
  children,
}: {
  anchorRef: React.RefObject<HTMLElement>;
  children: React.ReactNode;
}) {
  const [pos, setPos] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 0,
  });

  useEffect(() => {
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
      data-va-menu-dropdown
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

export const VAMenu: React.FC<VAMenuProps> = ({
  className,
  style,
  score,
  onScoreSelect,
  // legacy aliases (support both)
  selectedScore,
  onScoreChange,
  placeholder = "Seleziona il tipo di Valore",
  onOpenChange,
}) => {
  // prefer 'score', fallback to legacy 'selectedScore'
  const controlledValue = score ?? selectedScore ?? null;
  const triggerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const prevIsOpenRef = useRef<boolean | undefined>(undefined);

  // Notify parent when menu opens/closes (only on actual state change)
  useEffect(() => {
    if (prevIsOpenRef.current !== undefined && prevIsOpenRef.current !== isOpen) {
      onOpenChange?.(isOpen);
    }
    prevIsOpenRef.current = isOpen;
  }, [isOpen, onOpenChange]);

  // Close on click outside (root container)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideTrigger =
        triggerRef.current && triggerRef.current.contains(target);
      const isInsideDropdown = document
        .querySelector("[data-va-menu-dropdown]")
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

  const handleSelect = (newScore: VAScore) => {
    // notify both new + legacy callbacks
    onScoreSelect?.(newScore);
    onScoreChange?.(newScore);
    setIsOpen(false);
  };

  const selectedOption = menuOptions.find((o) => o.score === controlledValue);

  return (
    <div
      ref={triggerRef}
      className={`${styles.vamenuContainer} ${className || ""}`}
      style={style}
    >
      {/* Trigger */}
      <div
        className={styles.triggerContainer}
        onClick={() => setIsOpen((o) => !o)}
      >
        {controlledValue ? (
          <PillsData
            score={controlledValue}
            border={true}
            label={
              controlledValue === "absent"
                ? "--"
                : selectedOption?.description || "--"
            }
            smallLabel={selectedOption?.smallLabel || ""}
          />
        ) : (
          <div className={styles.placeholder}>{placeholder}</div>
        )}
      </div>

      {/* Dropdown in portal */}
      {isOpen && (
        <DropdownPortal anchorRef={triggerRef}>
          <div className={styles.dropdownMenu}>
            <Strip
              size="s"
              variant="heading"
              label="Seleziona il tipo di Valore"
              noPadding={true}
              icon={<DiamondIcon size="1.09375vw" fill="#8684BB" />}
              rightIconAction={<HoverTip iconType="question" />}
            />
            {menuOptions.map((option) => (
              <div
                key={option.score}
                className={styles.menuOption}
                onClick={() => handleSelect(option.score)}
              >
                <Strip
                  label={option.label}
                  noPadding={true}
                  content={<MTMCell score={option.score} border={true} />}
                />
              </div>
            ))}
          </div>
        </DropdownPortal>
      )}
    </div>
  );
};
