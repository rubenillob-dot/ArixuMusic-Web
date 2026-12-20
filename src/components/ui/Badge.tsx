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
        tone === 'default' && 'border-white/[0.12] bg-[#071124]/70 text-[#94A3B8]',
        tone === 'ice' && 'border-[#93C5FD]/30 bg-[#10254A]/60 text-[#DBEAFE]',
        tone === 'ready' && 'border-white/30 bg-white/10 text-white',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
