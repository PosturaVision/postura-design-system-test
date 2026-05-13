import React, { useState } from "react";
import styles from "./ActionTip.module.css";
import clsx from "clsx";
import { Tooltip } from "../Tooltip/Tooltip";
import { QuestionIcon } from "@ds/icons/QuestionIcon";
import { CircleExclamationIcon } from "@ds/icons/CircleExclamationIcon";
import { InfoIcon } from "@ds/icons/InfoIcon";

type ActionTipState = "disabled" | "default" | "hover";
type ActionTipVariant =
  | "primary"
  | "negative"
  | "positive"
  | "warning"
  | "caution";

type ActionTipProps = {
  iconType?: "info" | "warning" | "question";
  state?: ActionTipState;
  variant?: ActionTipVariant;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  tooltipPosition?: "top" | "bottom" | "left" | "right";
  tooltipLabel?: string;
  tooltipTitle?: string;
};
/**
 * @param iconType?: info, warning, question
 * @param state?: disabled, default, hover
 * @param variant?: primary, negative, positive, warning, caution
 * @param className?: the class name of the button
 * @param style?: the style of the button
 * @param disabled?: if true, the button will be disabled
 * @param onClick?: the function to be called when the button is clicked
 * @param tooltipPosition?: the position of the tooltip (top, right, bottom, left)
 * @param tooltipLabel?: the text content of the tooltip
 * @param tooltipTitle?: the title of the tooltip (optional)
 */

export const ActionTip: React.FC<ActionTipProps> = ({
  iconType,
  state,
  variant = "primary",
  className,
  style,
  disabled = false,
  onClick,
  tooltipPosition = "bottom",
  tooltipLabel,
  tooltipTitle,
}) => {
  const [hovered, setHovered] = useState(false);

  // Gestione dello stato per il prop "state"
  let currentState: ActionTipState = "default";
  if (disabled) currentState = "disabled";
  else if (state && state !== "default") currentState = state;
  else if (hovered) currentState = "hover";

  // Funzione per calcolare la luminosità di un colore hex
  const getLuminance = (hexColor: string): number => {
    const hex = hexColor.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    // Formula per calcolare la luminosità relativa
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance;
  };

  // Funzione per ottenere il colore di background del tooltip basato sulla variante
  const getTooltipBackgroundColor = (variant: ActionTipVariant): string => {
    switch (variant) {
      case "primary":
        return "#6D69F2";
      case "negative":
        return "#EB5E5E";
      case "positive":
        return "#13BF91";
      case "warning":
        return "#E88C3C";
      case "caution":
        return "#EDBF37";
      default:
        return "#6D69F2";
    }
  };

  const buttonClass = clsx(
    styles.actionTip,
    {
      [styles.disabled]: disabled,
    },
    className
  );

  const containerClass = clsx(styles.mainContainer, styles[variant], {
    [styles.hover]: hovered && !disabled,
  });

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (onClick) {
      onClick(e);
    }
  };

  const button = (
    <button
      className={buttonClass}
      style={style}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      type="button"
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => !disabled && setHovered(false)}
    >
      <div className={styles.iconContainer}>
        {iconType === "info" && <InfoIcon size={"1.0938vw"} />}
        {iconType === "warning" && <CircleExclamationIcon size={"1.0938vw"} />}
        {iconType === "question" && <QuestionIcon size={"1.0938vw"} />}
      </div>
    </button>
  );

  // Sempre restituire il container per avere gli stili hover
  const content = <div className={containerClass}>{button}</div>;

  if (tooltipLabel) {
    const backgroundColor = getTooltipBackgroundColor(variant);
    const textColor = "#FFFFFF";

    // Se c'è un titolo, crea un contenuto strutturato
    const tooltipContent = tooltipTitle ? (
      <div className={styles.tooltipContent}>
        <div className={styles.tooltipTitle}>{tooltipTitle}</div>
        <div className={styles.tooltipText}>{tooltipLabel}</div>
      </div>
    ) : (
      <div className={styles.tooltipText}>{tooltipLabel}</div>
    );

    return (
      <Tooltip
        title={tooltipContent}
        placement={tooltipPosition}
        distance={{ y: -8 }}
        sx={{
          [`& .MuiTooltip-tooltip`]: {
            backgroundColor: backgroundColor,
            color: textColor,
            display: "flex",
            width: "14.06vw",
            maxWidth: "14.06vw",
            minHeight: "1.41vw",
            padding: "0.47vw",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "0.63vw",
            borderRadius: "0.3125vw",
            border: "none",
            boxShadow: "0px 2px 8px 0px rgba(33, 32, 64, 0.18)",
            whiteSpace: "normal",
            wordBreak: "break-word",
          },
        }}
      >
        {content}
      </Tooltip>
    );
  }

  return content;
};
