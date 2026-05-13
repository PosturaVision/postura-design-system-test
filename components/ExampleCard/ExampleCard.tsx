import React from 'react';
import styles from './ExampleCard.module.css';
import clsx from 'clsx';

type Layout = 'stack' | 'inline';

type ExampleCardProps = {
  layout?: Layout;
  children: React.ReactNode;
};

export const ExampleCard: React.FC<ExampleCardProps>  = ({ layout = 'stack', children }: ExampleCardProps) => {
  const className = clsx(styles.card, {
    [styles.inline]: layout === 'inline',
  });

  return <div className={className}>{children}</div>;
};
