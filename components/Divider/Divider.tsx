import React from "react";

const LINE_HEIGHT = "0.15625vw";
const VERTICAL_PADDING = "0.625vw";

export const Divider: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  style,
  ...props
}) => {
  return (
    <div
      role="separator"
      aria-hidden
      style={{
        width: "100%",
        paddingTop: VERTICAL_PADDING,
        paddingBottom: VERTICAL_PADDING,
        boxSizing: "border-box",
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          height: LINE_HEIGHT,
          width: "100%",
          backgroundColor: "#EBE8FF"
        }}
      />
    </div>
  );
};