import React from "react";
import styles from "./PillPercentage.module.css";

type PillPercentageProps = {
  percentage: number;
  className?: string;
  style?: React.CSSProperties;
};

const PillPercentage: React.FC<PillPercentageProps> = ({
  percentage,
  className,
  style,
}) => {
  // Clamp the percentage to a maximum of 100
  const displayPercentage = Math.min(percentage, 100);

  return (
    <div className={styles.pillPercentage}>
      <div className={styles.greenPill}>
        <div
          className={styles.lightGreenPill}
          style={{ width: `${displayPercentage}%` }}
        ></div>
      </div>
      <div className={styles.percentage}>{displayPercentage}</div>
      <div className={styles.percentageSign}>%</div>
    </div>
  );
};

export default PillPercentage;
