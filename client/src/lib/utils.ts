import { clsx, type ClassValue } from "clsx"
import { format, isThisYear, isToday } from "date-fns"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatTime = (dateStr: string) => format(new Date(dateStr), "HH:mm")

export const formatChatTime = (dateStr: string) => {
  const date = new Date(dateStr)

  if (isToday(date)) return format(date, "HH:mm")
  if (isThisYear(date)) return format(date, "dd/MM")

  return format(date, "dd/MM/yyyy")
}

export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)
