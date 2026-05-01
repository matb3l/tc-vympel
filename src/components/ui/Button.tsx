import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-40 cursor-pointer',
        {
          'bg-accent text-fg hover:bg-accent-hover active:scale-[0.98]':
            variant === 'primary',
          'border border-border text-fg-muted hover:border-fg-dim hover:text-fg':
            variant === 'secondary',
          'text-fg-muted hover:text-fg': variant === 'ghost',
        },
        {
          'h-9 px-4 text-sm': size === 'sm',
          'h-11 px-6 text-sm tracking-wide': size === 'md',
          'h-13 px-8 text-base tracking-wide': size === 'lg',
        },
        className,
      )}
      {...(props as object)}
    >
      {children}
    </Comp>
  );
}