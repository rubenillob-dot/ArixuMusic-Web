import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isValidUrl(url: string | undefined | null): boolean {
  return typeof url === 'string' && /^(https?:\/\/|\.?\/).+/i.test(url.trim());
}

export function getDynamicGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 13) return 'Buenos días';
  if (hour >= 13 && hour < 21) return 'Buenas tardes';
  return 'Buenas noches';
}

export const MOTION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
