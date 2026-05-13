import React from 'react';
import clsx from 'clsx';
import styles from './Box.module.css';

type Direction = 'row' | 'column';
type Justify = 'start' | 'center' | 'end' | 'between' | 'around';
type Align = 'start' | 'center' | 'end';
type Wrap = 'nowrap' | 'wrap';
type Gap = 'sm' | 'md' | 'lg';

type BoxOwnProps = {
  direction?: Direction;
  justify?: Justify;
  align?: Align;
  wrap?: Wrap;
  gap?: Gap;
  className?: string;
  children: React.ReactNode;
};

// TypeScript ti suggerirà le prop native corrette a seconda del tag scelto (href se as="a", type se as="button", ecc.).
type BoxProps<E extends keyof JSX.IntrinsicElements = 'div'> = BoxOwnProps & {
  as?: E;
} & React.ComponentPropsWithoutRef<E>; // <Box as="a" type="submit">Errore</Box> ( TS ti avverte: `type` non è valido per <a>)

export const Box = <E extends keyof JSX.IntrinsicElements = 'div'>({
  children,
  direction = 'row',
  justify = 'start',
  align = 'start',
  wrap = 'nowrap',
  gap,
  className,
  as, // permette di passare un altro tag (div, section, main, etc.)
  ...rest
}: BoxProps<E>) => {
  const Component = (as || 'div') as React.ElementType;

  const boxClass = clsx(
    styles.box,
    styles[direction],
    styles[`justify-${justify}`],
    styles[`align-${align}`],
    styles[wrap],
    gap && styles[`gap-${gap}`],
    className
  );

  return (
    <Component className={boxClass} {...(rest as React.ComponentPropsWithoutRef<E>)}>
      {children}
    </Component>
  );
};
