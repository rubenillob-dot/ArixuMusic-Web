import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  dotColor?: string;
  tone?: 'default' | 'accent' | 'ready';
}

export function Badge({
  className,
  dotColor,
  tone = 'default',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider',
        tone === 'default' && 'border-white/[0.08] bg-[#141419] text-[#A1A1B3]',
        tone === 'accent' && 'border-[#C084FC]/30 bg-[#C084FC]/10 text-[#E4C7FF]',
        tone === 'ready' && 'border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#82F3FF]',
        className
      )}
      {...props}
    >
      {dotColor ? (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}
