import { clsx, type ClassValue } from "clsx";
import { KeyboardEvent } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const handleKeyDown = (
  e: KeyboardEvent,
  fn: (e: KeyboardEvent) => void
) => {
  if (e.key == "Enter" || e.key === " ") {
    e.preventDefault()
    fn(e);
  }
};
