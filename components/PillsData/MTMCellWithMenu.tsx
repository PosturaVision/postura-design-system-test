import React, { useState } from "react";
import { MTMCell } from "./MTMCell";
import { VAMenu, VAScore } from "../VAMenu/VAMenu";

type MTMCellWithMenuProps = {
  initialScore?: VAScore;
  border: boolean;
  className?: string;
  style?: React.CSSProperties;
  onScoreChange?: (score: VAScore) => void;
};

/**
 * MTMCellWithMenu component that combines MTMCell with VAMenu functionality
 * When clicked, opens a VAMenu dropdown to select a new score
 * The MTMCell updates its state based on the selection
 *
 * @param initialScore - Initial score value
 * @param border - Whether to show border
 * @param className - Optional CSS class
 * @param style - Optional inline styles
 * @param onScoreChange - Callback when score changes
 */
export const MTMCellWithMenu: React.FC<MTMCellWithMenuProps> = ({
  initialScore = "veryLow",
  border,
  className,
  style,
  onScoreChange,
}) => {
  const [currentScore, setCurrentScore] = useState<VAScore>(initialScore);
  const [showMenu, setShowMenu] = useState(false);

  const handleScoreChange = (newScore: VAScore) => {
    setCurrentScore(newScore);
    setShowMenu(false);
    onScoreChange?.(newScore);
  };

  const handleMTMCellClick = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <MTMCell
        score={currentScore}
        border={border}
        onClick={handleMTMCellClick}
        clickable={true}
        className={className}
        style={style}
      />

      {showMenu && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            zIndex: 1000,
            marginTop: "0.5rem",
          }}
        >
          <VAMenu
            selectedScore={currentScore}
            onScoreChange={handleScoreChange}
          />
        </div>
      )}
    </div>
  );
};
