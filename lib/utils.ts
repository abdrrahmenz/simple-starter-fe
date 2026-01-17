import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function resolveUrl(url: string | URL): string {
  return typeof url === "string" ? url : url.toString()
}

export function isSameUrl(url1: string | URL, url2: string | URL): boolean {
  return resolveUrl(url1) === resolveUrl(url2)
}

