import React from "react";
import styles from "./GenericCard.module.css";
import clsx from "clsx";
import { Strip } from "@ds/components/Strip/Strip";
import { MainButton } from "@ds/components/MainButton/MainButton";
export type GenericCardRadius = "small" | "medium" | "large";
export type GenericCardVariant = "default" | "main" | "negative" | "positive";
export type HeadingSize = "s" | "m" | "l";
type GenericCardProps = {
  radius?: GenericCardRadius;
  width?: string;
  height?: string;
  heading?: string;
  graphicBox?: boolean;
  iconToggle?: React.ReactNode;
  content?: React.ReactNode;
  buttonLabel?: string;
  buttonDisabled?: boolean;
  className?: string;
  topHeading?: boolean;
  border?: boolean;
  variant?: GenericCardVariant;
  headingSize?: HeadingSize;
  tooltipLabelDisabled?: string;
  onClick?: () => void;
};
/**
 * @param radius?: small, medium, large
 * @param width?: the width of the card
 * @param heading?: the heading of the card
 * @param graphicBox?: the graphic box of the card
 * @param iconToggle?: the icon toggle of the card
 * @param content?: the content of the card
 * @param buttonLabel?: the label of the main button of the card
 * @param className?: the class name of the card
 * @param topHeading?: whether to show heading at the top
 * @param border?: whether to show border (default: true)
 * @param variant?: default, main, negative, positive
 * @param headingSize?: the size of the heading
 * @param tooltipLabelDisabled?: the label of the button when disabled
 */

export const GenericCard: React.FC<GenericCardProps> = ({
  radius = "medium",
  width = "auto",
  height = "auto",
  heading,
  graphicBox,
  iconToggle,
  content,
  buttonLabel,
  buttonDisabled,
  className,
  topHeading = false,
  border = true,
  variant = "default",
  headingSize = "s",
  tooltipLabelDisabled,
  onClick,
}) => {
  const cardContainer = clsx(
    styles.genericCard,
    styles[`genericCard--${radius}`],
    border
      ? styles[`border-${variant}`] // es: border-negative
      : styles[`noborder-${variant}`], // es: noborder-negative
    className
  );

  const cardContent = clsx(styles.cardContent);
  const headingClass = clsx(styles.topHeading);
  const graphicBoxClass = clsx(styles.graphicBox);
  const iconToggleClass = clsx(styles.iconToggle);
  const contentClass = clsx(styles.content);
  const mainButtonClass = clsx(styles.mainButton);

  return (
    <div className={cardContainer} style={{ width, height }}>
      <div className={cardContent}>
        {topHeading && heading && (
          <div className={headingClass}>
            {
              <Strip
                variant="heading"
                label={heading}
                noPadding={true}
                size={headingSize}
                fontSize="20"
                borderVariant={
                  variant === "default" || variant === "main"
                    ? "primary"
                    : variant
                }
              />
            }
          </div>
        )}
        {graphicBox && (
          <div className={graphicBoxClass}>
            {
              <img
                src={process.env.REACT_APP_RESOURCES_BUCKET + "WorkerTable.png"}
                alt="Refresh"
                style={{ width: "11.4vw", height: "13.1vw" }}
              />
            }
          </div>
        )}
        {topHeading !== true && heading && (
          <div className={headingClass}>
            {
              <Strip
                variant="heading"
                label={heading}
                noPadding={true}
                size={headingSize}
                fontSize="20"
                borderVariant={
                  variant === "default" || variant === "main"
                    ? "primary"
                    : variant
                }
              />
            }
          </div>
        )}

        {iconToggle && (
          <div className={iconToggleClass}>
            {React.isValidElement(iconToggle)
              ? React.cloneElement(iconToggle, {
                  variant:
                    variant === "default" || variant === "main"
                      ? "primary"
                      : variant,
                } as any)
              : iconToggle}
          </div>
        )}

        {content && <div className={contentClass}>{content}</div>}

        {buttonLabel && (
          <MainButton
            variant={
              variant === "default" || variant === "main" ? "primary" : variant
            }
            label={buttonLabel}
            width="full"
            disabled={buttonDisabled}
            tooltipLabelDisabled={tooltipLabelDisabled}
            onClick={onClick}
          />
        )}
      </div>
    </div>
  );
};
