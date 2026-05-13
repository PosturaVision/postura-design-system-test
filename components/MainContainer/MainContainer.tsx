import React from "react";
import { colors } from "@/config/style";
import styles from "./MainContainer.module.css";
export interface MainContainerProps {
  children: React.ReactNode;
  /** Larghezza del container (es. "100%", "400px") */
  width?: string;
  /** Titolo in header (stile PopupContent) */
  title?: string;
  /** Sottotitolo opzionale sotto il titolo */
  subtitle?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Contenitore con header simile a PopupContent: titolo (e optional subtitle), contenuto (children).
 */
export const MainContainer: React.FC<MainContainerProps> = ({
  children,
  width,
  
}) => {
  return (
    <div
      className={styles.mainContainer}
      style={{
        width: width,
      }}
    >
        {children}
    </div>
  );
};
