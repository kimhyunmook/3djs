import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Tailwind 클래스를 조건부로 병합하고 충돌하는 유틸리티를 정리 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
