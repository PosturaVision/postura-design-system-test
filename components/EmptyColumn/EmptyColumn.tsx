import React from "react";
import styles from "./EmptyColumn.module.css";

type EmptyColumnProps = {
  header?: boolean;
  className?: string;
  style?: React.CSSProperties;
  flex?: number; // Allow custom flex value
  width?: string; // Allow custom width
  text?: string; // Optional text for header
};

export function EmptyColumn(props: EmptyColumnProps) {
  const {
    header = false,
    className,
    style,
    flex = 0.8,
    width = "6.25vw",
    text = "",
  } = props;

  const customStyle = {
    flex: flex,
    ...style,
  };

  return (
    <div className={styles.emptyColumn} style={customStyle}>
      {header ? (
        <p className={styles.headerText}>{text}</p>
      ) : (
        <div className={styles.contentContainer} style={{ width }}>
          {/* Empty content */}
        </div>
      )}
    </div>
  );
}
