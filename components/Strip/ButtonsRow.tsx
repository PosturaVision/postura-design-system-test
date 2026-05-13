import React from "react";
import clsx from "clsx";
import styles from "./Strip.module.css";

interface ButtonsRowProps {
  buttons: [React.ReactNode, React.ReactNode];
  buttonWidth?: string | number; // e.g. "9vw" or 120
  className?: string;
  style?: React.CSSProperties;
}

export const ButtonsRow: React.FC<ButtonsRowProps> = ({
  buttons,
  buttonWidth = "9vw",
  className,
  style,
}) => {
  return (
    <div
      className={clsx(
        styles.strip,
        styles["size-l"],
        styles.noPadding,
        className
      )}
      style={style}
    >
      <div style={{ marginLeft: "auto", display: "flex", gap: "0.625vw" }}>
        {buttons.map((btn, i) => {
          if (React.isValidElement(btn)) {
            return React.cloneElement(btn as React.ReactElement<any>, {
              style: { ...(btn.props.style || {}), width: buttonWidth },
              key: i,
            });
          }
          return btn;
        })}
      </div>
    </div>
  );
};

export default ButtonsRow;
