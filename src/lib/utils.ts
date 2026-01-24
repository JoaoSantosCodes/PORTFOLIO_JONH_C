import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes.
 * Combines clsx and tailwind-merge to handle conditional classes and resolve conflicts.
 * 
 * @param inputs - Class names or conditional class objects
 * @returns Merged class string
 * 
 * @example
 * ```tsx
 * cn('foo', 'bar') // 'foo bar'
 * cn('p-4', 'p-2') // 'p-2' (p-2 overrides p-4)
 * cn('foo', isActive && 'active') // 'foo active' or 'foo'
 * ```
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
