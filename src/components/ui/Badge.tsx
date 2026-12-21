import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'default' | 'ice' | 'ready';
}

export function Badge({ className, tone = 'default', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em]',
        tone === 'default' && 'border-white/20 bg-[#3B2172]/65 text-[#E6DBFF]',
        tone === 'ice' && 'border-[#E2CEFF]/40 bg-[#663EC2]/60 text-[#F3EBFF]',
        tone === 'ready' && 'border-white/35 bg-white/15 text-white',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
