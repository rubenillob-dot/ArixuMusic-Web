import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { MOTION_EASE } from '@/lib/utils';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {message ? (
          <motion.div
            key={message}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="pointer-events-auto flex max-w-md items-center gap-2.5 rounded-full border border-[#C084FC]/30 bg-[#141419]/95 px-4 py-2.5 text-sm text-[#FAFAFA] shadow-2xl backdrop-blur-xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C084FC]" strokeWidth={1.5} />
            <span className="leading-snug">{message}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
