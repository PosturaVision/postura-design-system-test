import React, { useState } from "react";
import styles from "./HoverTip.module.css";
import clsx from "clsx";
import { Tooltip } from "../Tooltip/Tooltip";
import { QuestionIcon } from "@ds/icons/QuestionIcon";
import { CircleExclamationIcon } from "@ds/icons/CircleExclamationIcon";
import { InfoIcon } from "@ds/icons/InfoIcon";
import { CircleExclamationIconOutline } from "@ds/icons/CircleExclamationIconOutline";
import { InfoIconOutline } from "@ds/icons/InfoIconOutline";
import { QuestionIconOutline } from "@ds/icons/QuestionIconOutline";
import { tooltipClasses } from "@mui/material/Tooltip";

type HoverTipState = "disabled" | "default" | "hover";
type HoverTipVariant =
  | "primary"
  | "negative"
  | "positive"
  | "warning"
  | "caution";

type HoverTipProps = {
  iconType?: "info" | "warning" | "question";
  state?: HoverTipState;
  variant?: HoverTipVariant;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  tooltipPosition?: "top" | "bottom" | "left" | "right";
  tooltipLabel?: string;
  tooltipTitle?: string;
  tooltipContent?: React.ReactNode;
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
 */

export const HoverTip: React.FC<HoverTipProps> = ({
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
  tooltipContent,
}) => {
  const [hovered, setHovered] = useState(false);

  // Gestione dello stato per il prop "state"
  let currentState: HoverTipState = "default";
  if (disabled) currentState = "disabled";
  else if (state && state !== "default") currentState = state;
  else if (hovered) currentState = "hover";

  // Funzione per ottenere il colore di background del tooltip basato sulla variante
  const getTooltipBackgroundColor = (variant: HoverTipVariant): string => {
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

  // Funzione per ottenere il colore dell'icona basato sulla variante e stato
  const getIconFillColor = (): string => {
    if (disabled) return "#a19fcc";

    if (hovered) {
      switch (variant) {
        case "primary":
          return "#6d69f2";
        case "negative":
          return "#eb5e5e";
        case "positive":
          return "#13bf91";
        case "warning":
          return "#e88c3c";
        case "caution":
          return "#edbf37";
        default:
          return "#6d69f2";
      }
    }

    return "#2d2c59";
  };

  const buttonClass = clsx(
    styles.hoverTip,
    {
      [styles.disabled]: disabled,
    },
    className
  );

  const containerClass = clsx(styles.mainContainer, styles[variant], {
    [styles.hover]: hovered && !disabled,
  });

  const iconFillColor = getIconFillColor();

  const button = (
    <button
      className={buttonClass}
      style={style}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={disabled ? undefined : onClick}
      type="button"
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => !disabled && setHovered(false)}
    >
      <div className={styles.iconContainer}>
        {iconType === "info" && (
          <InfoIconOutline size={"1.0938vw"} fill={iconFillColor} />
        )}
        {iconType === "warning" && (
          <CircleExclamationIconOutline
            size={"1.0938vw"}
            fill={iconFillColor}
          />
        )}
        {iconType === "question" && (
          <QuestionIconOutline size={"1.0938vw"} fill={iconFillColor} />
        )}
      </div>
    </button>
  );

  // Sempre restituire il container per avere gli stili hover
  const content = <div className={containerClass}>{button}</div>;

  if (tooltipLabel || tooltipContent) {
    // Se c'è un contenuto personalizzato, usalo
    let finalTooltipContent;

    if (tooltipContent) {
      finalTooltipContent = tooltipContent;
    } else if (tooltipTitle) {
      // Se c'è un titolo, crea un contenuto strutturato
      finalTooltipContent = (
        <div className={styles.tooltipContent}>
          <div className={styles.tooltipTitle}>{tooltipTitle}</div>
          <div className={styles.tooltipText}>{tooltipLabel}</div>
        </div>
      );
    } else {
      finalTooltipContent = (
        <div className={styles.tooltipText}>{tooltipLabel}</div>
      );
    }

    return (
      <Tooltip
        title={finalTooltipContent}
        placement={tooltipPosition}
        distance={{ y: -12 }}
        sx={{
          [`& .${tooltipClasses.tooltip}`]: {
            background: getTooltipBackgroundColor(variant),
          },
        }}
      >
        {content}
      </Tooltip>
    );
  }

  return content;
};
