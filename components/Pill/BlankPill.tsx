import React from "react";
import styles from "./BlankPill.module.css";

type BlankPillProps = {
  label?: string;
  className?: string;
  style?: React.CSSProperties;
};

export const BlankPill: React.FC<BlankPillProps> = ({
  label,
  className,
  style,
}) => {
  return (
    <div className={`${styles.blankPill} ${className || ""}`} style={style}>
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
};
