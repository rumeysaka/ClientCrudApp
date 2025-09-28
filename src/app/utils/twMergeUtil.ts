import { twMerge } from 'tailwind-merge'

export function mergeClasses(...classes: string[]): string {
  return twMerge(...classes);
}