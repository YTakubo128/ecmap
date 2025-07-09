import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

type TypographyPProps = HTMLAttributes<HTMLParagraphElement>;
export function TypographySpan({
  className,
  children,
  ...props
}: TypographyPProps) {
  return (
    <span className={className} {...props}>
      {children}
    </span>
  );
}

export function TypographyP({
  className,
  children,
  ...props
}: TypographyPProps) {
  return (
    <p className={cn('leading-7 [&:not(:first-child)]', className)} {...props}>
      {children}
    </p>
  );
}

type TypographyH1Props = HTMLAttributes<HTMLHeadingElement>;

export function TypographyH1({
  className,
  children,
  ...props
}: TypographyH1Props) {
  return (
    <h1
      className={cn(
        'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
}
