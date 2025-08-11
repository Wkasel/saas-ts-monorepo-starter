import * as React from 'react';

import { cn } from '@ui/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | 'default'
    | 'bordered'
    | 'elevated'
    | 'flat'
    | 'interactive'
    | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  border?: 'none' | 'default' | 'thick' | 'accent' | 'primary' | 'secondary';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  isHoverable?: boolean;
  isSelected?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      padding = 'md',
      radius = 'md',
      border = 'default',
      shadow = 'none',
      isHoverable = false,
      isSelected = false,
      ...props
    },
    ref,
  ) => {
    const variantClasses = {
      default: 'bg-card text-card-foreground',
      bordered: 'bg-card text-card-foreground border',
      elevated: 'bg-card text-card-foreground shadow-lg',
      flat: 'bg-muted/50 text-card-foreground',
      interactive:
        'bg-card text-card-foreground hover:bg-muted/50 cursor-pointer transition-colors',
      gradient:
        'bg-gradient-to-br from-primary/10 to-secondary/10 text-card-foreground',
    };

    const paddingClasses = {
      none: 'p-0',
      sm: 'p-3',
      md: 'p-6',
      lg: 'p-8',
      xl: 'p-10',
    };

    const radiusClasses = {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    };

    const borderClasses = {
      none: 'border-0',
      default: 'border border-border',
      thick: 'border-2 border-border',
      accent: 'border border-accent',
      primary: 'border border-primary',
      secondary: 'border border-secondary',
    };

    const shadowClasses = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
    };

    return (
      <div
        ref={ref}
        className={cn(
          variantClasses[variant],
          paddingClasses[padding],
          radiusClasses[radius],
          variant === 'bordered' && borderClasses[border],
          shadowClasses[shadow],
          isHoverable &&
            'transition-all duration-200 hover:shadow-md hover:-translate-y-1',
          isSelected && 'ring-2 ring-primary ring-offset-2',
          className,
        )}
        {...props}
      />
    );
  },
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    padding?: 'none' | 'sm' | 'md' | 'lg';
  }
>(({ className, padding = 'md', ...props }, ref) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'px-3 pt-3 pb-0',
    md: 'px-6 pt-6 pb-0',
    lg: 'px-8 pt-8 pb-0',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col space-y-1.5',
        paddingClasses[padding],
        className,
      )}
      {...props}
    />
  );
});
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement> & {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    size?: 'sm' | 'md' | 'lg' | 'xl';
  }
>(({ className, as = 'h3', size = 'md', ...props }, ref) => {
  const Component = as;

  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  return (
    <Component
      ref={ref}
      className={cn(
        'font-semibold leading-none tracking-tight',
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
});
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement> & {
    size?: 'xs' | 'sm' | 'md';
    truncate?: boolean | number;
  }
>(({ className, size = 'sm', truncate, ...props }, ref) => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
  };

  let truncateClass = '';
  if (truncate === true) {
    truncateClass = 'truncate';
  } else if (truncate === 2) {
    truncateClass = 'truncate-2-lines';
  } else if (truncate === 3) {
    truncateClass = 'truncate-3-lines';
  }

  return (
    <p
      ref={ref}
      className={cn(
        'text-muted-foreground',
        sizeClasses[size],
        truncateClass,
        className,
      )}
      {...props}
    />
  );
});
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    padding?: 'none' | 'sm' | 'md' | 'lg';
    removeHeaderPadding?: boolean;
  }
>(
  (
    { className, padding = 'md', removeHeaderPadding = true, ...props },
    ref,
  ) => {
    const paddingClasses = {
      none: 'p-0',
      sm: 'px-3 py-3',
      md: 'px-6 py-4',
      lg: 'px-8 py-6',
    };

    return (
      <div
        ref={ref}
        className={cn(
          paddingClasses[padding],
          removeHeaderPadding && 'pt-0',
          className,
        )}
        {...props}
      />
    );
  },
);
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    padding?: 'none' | 'sm' | 'md' | 'lg';
    align?: 'left' | 'center' | 'right' | 'between' | 'around' | 'evenly';
  }
>(({ className, padding = 'md', align = 'left', ...props }, ref) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'px-3 pb-3 pt-0',
    md: 'px-6 pb-6 pt-0',
    lg: 'px-8 pb-8 pt-0',
  };

  const alignClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'flex items-center mt-4',
        paddingClasses[padding],
        alignClasses[align],
        className,
      )}
      {...props}
    />
  );
});
CardFooter.displayName = 'CardFooter';

const CardImage = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    src: string;
    alt?: string;
    aspectRatio?: 'auto' | 'square' | 'video' | 'portrait' | 'wide';
    position?: 'top' | 'bottom';
    overlay?: boolean;
    overlayGradient?: boolean;
    radius?: 'inherit' | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  }
>(
  (
    {
      className,
      src,
      alt = '',
      aspectRatio = 'auto',
      position = 'top',
      overlay = false,
      overlayGradient = false,
      radius = 'inherit',
      ...props
    },
    ref,
  ) => {
    const aspectRatioClasses = {
      auto: '',
      square: 'aspect-square',
      video: 'aspect-video',
      portrait: 'aspect-[3/4]',
      wide: 'aspect-[16/9]',
    };

    const radiusClasses = {
      inherit: '',
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    };

    const positionClass =
      position === 'top' ? 'rounded-b-none' : 'rounded-t-none';

    return (
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden',
          aspectRatioClasses[aspectRatio],
          radius !== 'inherit' ? radiusClasses[radius] : positionClass,
          className,
        )}
        {...props}
      >
        <img
          src={src || '/placeholder.svg'}
          alt={alt}
          className="object-cover w-full h-full"
        />
        {overlay && <div className="absolute inset-0 bg-black/40" />}
        {overlayGradient && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        )}
      </div>
    );
  },
);
CardImage.displayName = 'CardImage';

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  CardImage,
};
