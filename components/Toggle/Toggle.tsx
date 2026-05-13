import React, { useState } from 'react';

interface ToggleProps {
  checked?: boolean;
  onChange?: (state: boolean) => void;
}

const Toggle: React.FC<ToggleProps> = ({ checked = false, onChange }) => {
  const [isActive, setIsActive] = useState(checked);

  const handleToggle = () => {
    const newState = !isActive;
    setIsActive(newState);
    if (onChange) {
      onChange(newState);
    }
  };

  // --- Stili convertiti in VW (px / 25.6) ---
  
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    width: '2.1875vw',   // 56px
    height: '1.25vw',    // 32px
    // Alterniamo il padding per spostare il knob da sinistra a destra
    padding: isActive 
      ? '0.15625vw 0.15625vw 0.15625vw 1.09375vw' // 4px 4px 4px 28px (Attivo, knob a destra)
      : '0.15625vw 1.09375vw 0.15625vw 0.15625vw', // 4px 28px 4px 4px (Inattivo, knob a sinistra)
    alignItems: 'center',
    flexShrink: 0,
    borderRadius: '0.625vw', // 16px
    background: isActive ? 'var(--surface-button-brand-default, #6D69F2)' : '#ADACBF',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box'
  };

  const knobStyle: React.CSSProperties = {
    width: '0.9375vw',   // 24px
    height: '0.9375vw',  // 24px
    flexShrink: 0,
    borderRadius: '50%', // Lo rende perfettamente tondo
    background: '#FFFFFF',
    transition: 'all 0.3s ease',
    // Aggiungo una leggera ombra (opzionale) per farlo risaltare sul background
    boxShadow: '0 0.078vw 0.156vw rgba(0,0,0,0.2)' 
  };

  return (
    <div 
      style={containerStyle} 
      onClick={handleToggle}
      role="switch"
      aria-checked={isActive}
    >
      <div style={knobStyle} />
    </div>
  );
};

export default Toggle;