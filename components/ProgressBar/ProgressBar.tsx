import React from "react";
import styles from "./ProgressBar.module.css";
import clsx from "clsx";

interface ProgressBarProps {
  progress: number; // 0-100
  height?: string;
  size?: "default" | "pill";
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  height,
  size = "default",
}) => {
  const progressFillClass = clsx(
    styles.progressFill,
    progress >= 100 && styles["progressFill--hundred"]
  );

  const containerClass = clsx(
    styles.progressContainer,
    size === "pill" && styles["progressContainer--pill"]
  );

  const containerStyle =
    size === "pill"
      ? { width: "7.03125vw", height: "1.40625vw" }
      : { height: height || "1vw" };

  return (
    <div className={containerClass} style={containerStyle}>
      <div
        className={progressFillClass}
        style={{
          flexBasis: `${Math.min(progress, 100)}%`,
          flexGrow: 0,
          flexShrink: 0,
        }}
      />
      {/* il resto della barra rimane grigio per effetto dello sfondo */}
    </div>
  );
};
