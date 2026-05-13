import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./CodeMenu.module.css";
import { Strip } from "../Strip/Strip";
import { PillsData } from "../PillsData/PillsData";
import { HoverTip } from "../HoverTip/HoverTip";
import SearchBar from "@components/SearchBar/SearchBar";
import { CodeType, menuOptions } from "./codesData";
import { DividerSmall } from "@components/AnalysisSelector/AnalysisSelector";

export interface CodeMenuProps {
  className?: string;
  style?: React.CSSProperties;
  /** Controlled value coming from parent */
  code?: CodeType | null;
  /** Callback to update parent state */
  onCodeSelect?: (code: CodeType) => void;
  /** (Optional) legacy names for backward-compat */
  selectedCode?: CodeType;
  onCodeChange?: (code: CodeType) => void;
  /** Callback when menu opens or closes */
  onOpenChange?: (isOpen: boolean) => void;
}

// DropdownPortal component: positions children absolutely below anchorRef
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
      data-code-menu-dropdown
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

export const CodeMenu: React.FC<CodeMenuProps> = ({
  className,
  style,
  code,
  onCodeSelect,
  // legacy aliases (support both)
  selectedCode,
  onCodeChange,
  onOpenChange,
}) => {
  // prefer 'code', fallback to legacy 'selectedCode', default to "AA"
  const controlledValue = code ?? selectedCode ?? "AA";

  const triggerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const prevIsOpenRef = useRef<boolean | undefined>(undefined);
  
  // Notify parent when menu opens/closes (only on actual state change)
  useEffect(() => {
    if (prevIsOpenRef.current !== undefined && prevIsOpenRef.current !== isOpen) {
      onOpenChange?.(isOpen);
    }
    prevIsOpenRef.current = isOpen;
  }, [isOpen, onOpenChange]);
  
  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideTrigger =
        triggerRef.current && triggerRef.current.contains(target);
      const isInsideDropdown = document
        .querySelector("[data-code-menu-dropdown]")
        ?.contains(target);

      if (!isInsideTrigger && !isInsideDropdown) {
        setIsOpen(false);
        setSearch(""); // Clear search when closing
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleSelect = (newCode: CodeType) => {
    // notify both new + legacy callbacks
    onCodeSelect?.(newCode);
    onCodeChange?.(newCode);
    setIsOpen(false);
    setSearch(""); // Clear search when selecting
  };

  const selectedOption = menuOptions.find((o) => o.code === controlledValue);

  // Filter menu options based on search
  const filteredOptions = menuOptions.filter((option) => {
    const searchLower = search.toLowerCase().trim();
    if (!searchLower) return true; // Show all if no search

    return (
      option.code.toLowerCase().includes(searchLower) ||
      option.label.toLowerCase().includes(searchLower) ||
      option.description.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div
      ref={triggerRef}
      className={`${styles.codeMenuContainer} ${className || ""}`}
      style={style}
    >
      {/* Trigger */}
      <div
        className={styles.triggerContainer}
        onClick={() => setIsOpen((o) => !o)}
      >
        <PillsData score="main" border={true} label={controlledValue} />
      </div>

      {/* Dropdown in portal */}
      {isOpen && (
        <DropdownPortal anchorRef={triggerRef}>
          <div className={styles.dropdownMenu}>
            <Strip
              label="Seleziona il codice"
              noPadding={true}
              // rightIconAction={<HoverTip iconType="question" />}
              borderBottom={true}
            />
            <SearchBar
              onSearch={(searchValue: string) => {
                setSearch(searchValue);
              }}
              bg="transparent"
              className="w-full"
              placeholder="Cerca per @code"
            />
            {/* //TODO: Add divider between search bar and options */}
            {filteredOptions.length > 0 ? (
              <div className={styles.scrollableContainer}>
                {filteredOptions.map((option) => (
                  <div
                    key={option.code}
                    className={styles.menuOption}
                    onClick={() => handleSelect(option.code)}
                  >
                    <Strip
                      label={option.label}
                      noPadding={true}
                      content={
                        <PillsData
                          score="main"
                          border={true}
                          label={option.description}
                        />
                      }
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.noResults}>
                <span>Nessun risultato trovato</span>
              </div>
            )}
          </div>
        </DropdownPortal>
      )}
    </div>
  );
};
