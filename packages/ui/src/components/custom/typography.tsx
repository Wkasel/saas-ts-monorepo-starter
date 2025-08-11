import { type VariantProps, cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@ui/lib/utils';

const typographyVariants = cva('', {
  variants: {
    variant: {
      h1: 'text-4xl font-bold leading-tight tracking-tighter md:text-5xl',
      h2: 'text-3xl font-bold leading-tight tracking-tighter md:text-4xl',
      h3: 'text-2xl font-bold leading-tight md:text-3xl',
      h4: 'text-xl font-semibold leading-snug md:text-2xl',
      h5: 'text-lg font-semibold leading-snug md:text-xl',
      h6: 'text-base font-semibold leading-normal md:text-lg',
      p: 'text-base leading-relaxed',
      lead: 'text-xl leading-relaxed',
      large: 'text-lg leading-relaxed',
      small: 'text-sm leading-normal',
      muted: 'text-sm text-muted-foreground leading-normal',
      caption: 'text-xs leading-normal',
      overline: 'text-xs font-medium uppercase tracking-widest',
      display:
        'text-5xl font-bold leading-[1.1] tracking-tighter md:text-6xl lg:text-7xl',
      quote:
        'text-xl italic leading-relaxed md:text-2xl border-l-4 border-primary pl-4 py-1',
    },
    weight: {
      thin: 'font-thin',
      extralight: 'font-extralight',
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
      black: 'font-black',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    },
    transform: {
      uppercase: 'uppercase',
      lowercase: 'lowercase',
      capitalize: 'capitalize',
      normal: 'normal-case',
    },
    wrap: {
      normal: '',
      balance: 'text-balance',
      pretty: 'text-pretty',
      truncate: 'truncate',
      'truncate-2': 'truncate-2-lines',
      'truncate-3': 'truncate-3-lines',
    },
    color: {
      default: 'text-foreground',
      primary: 'text-primary',
      secondary: 'text-secondary',
      accent: 'text-accent',
      muted: 'text-muted-foreground',
      white: 'text-white',
    },
  },
  defaultVariants: {
    variant: 'p',
    align: 'left',
    color: 'default',
  },
});

export interface TypographyProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType;
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  (
    { className, variant, weight, align, transform, wrap, color, as, ...props },
    ref,
  ) => {
    const Component = as || getDefaultElement(variant || 'p');

    return (
      <Component
        className={cn(
          typographyVariants({
            variant,
            weight,
            align,
            transform,
            wrap,
            color,
            className,
          }),
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Typography.displayName = 'Typography';

function getDefaultElement(variant: string): React.ElementType {
  switch (variant) {
    case 'h1':
      return 'h1';
    case 'h2':
      return 'h2';
    case 'h3':
      return 'h3';
    case 'h4':
      return 'h4';
    case 'h5':
      return 'h5';
    case 'h6':
      return 'h6';
    case 'display':
      return 'h1';
    case 'quote':
      return 'blockquote';
    default:
      return 'p';
  }
}

export { Typography, typographyVariants };
