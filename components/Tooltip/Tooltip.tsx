import React, { ReactElement, ReactNode } from "react";
import MuiTooltip, {
  TooltipProps,
  tooltipClasses,
} from "@mui/material/Tooltip";
import styles from "./Tooltip.module.css";
import clsx from "clsx";
import { styled } from "@mui/material/styles";
//TODO: qua si potrebbe pensare di aggiungere due taglie. Una per quando ad esempio siamo nella statusColumn e l'altra per quando siamo nelle iconAction 

type Distance = { x?: number; y?: number };

interface MTooltipProps {
  title: ReactNode; // ← manteniamo title (accetta ReactNode in MUI)
  children: ReactElement;
  delay?: number;
  position?: "top" | "right" | "bottom" | "left";
  distance?: Distance; // x = skidding, y = gap
  width?: string;
}

// TODO: ha senso mantenere entrambe le versioni dei componenti?
export const _Tooltip: React.FC<MTooltipProps> = ({
  title,
  children,
  delay = 700,
  position = "bottom",
  distance,
}) => {
  const boxClass = clsx(styles.default);

  return (
    <MuiTooltip
      placement={position}
      title={title}
      enterDelay={delay}
      enterNextDelay={delay}
      PopperProps={{
        style: {
          zIndex: 10000,
        },
        modifiers: [
          {
            name: "offset",
            options: {
              // [skidding, distance]
              offset: [distance?.x ?? 0, distance?.y ?? 0],
            },
          },
        ],
      }}
      classes={{
        tooltip: styles.tooltip,
        popper: boxClass,
      }}
    >
      {children}
    </MuiTooltip>
  );
};

// --- Variante styled (quasi identica alla tua, con sola tipizzazione della prop extra) ---
type StyledTooltipExtra = { distance?: Distance };

export const Tooltip = styled(
  ({ className, distance, ...props }: TooltipProps & StyledTooltipExtra) => (
    <MuiTooltip
      {...props}
      enterDelay={700}
      enterNextDelay={700}
      PopperProps={{
        ...(props.PopperProps ?? {}),
        style: {
          ...(props.PopperProps?.style ?? {}),
          zIndex: 10000,
        },
        modifiers: [
          ...((props.PopperProps?.modifiers as any[]) ?? []),
          {
            name: "offset",
            options: {
              // [skidding, distance]
              offset: [distance?.x ?? 0, distance?.y ?? -6],
            },
          },
        ],
      }}
      classes={{
        popper: className,
        tooltip: styles.tooltip,
        ...(props.classes ?? {}),
      }}
    />
  )
)(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    display: "flex",
    width: "13.06vw",
    maxWidth: "10.06vw",
    minHeight: "1.41vw",
    padding: "0.47vw",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.63vw",
    borderRadius: "0.3125vw",
    border: "none",
    background: "#212040",
    color: "#FFF",
    textAlign: "center",
    boxShadow: "0px 2px 8px 0px rgba(33, 32, 64, 0.18)",
    whiteSpace: "normal",
    wordBreak: "break-word",
    margin: 0,
    zIndex: 10000,
  },
  [`& .${tooltipClasses.popper}`]: {
    zIndex: 10000,
  },
}));
