import React from 'react';
import styles from './ExampleButton.module.css';
import clsx from 'clsx'; // npm install clsx

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

type ExampleButtonProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  onClick?: () => void;
};

export const ExampleButton: React.FC<ExampleButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
}) => {
  const className = clsx(
    styles.button,
    styles[variant],
    styles[size],
    { [styles.disabled]: disabled }
  );

  return (
    <button className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
};
