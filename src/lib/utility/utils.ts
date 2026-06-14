import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import type { ErrorMessage, ModalShow } from '$lib/custom-types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, 'child'> : T
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, 'children'> : T
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null }

export function buildMapByKey<T, K extends keyof T>(items: T[], key: K): Map<T[K], T> {
  return new Map(items.map(item => [item[key], item]))
}

export function sum(numbers: number[]) {
  let total = 0
  for (const n of numbers) total += n
  return total
}

export function objectFromEntries<T extends string, V>(entries: [T, V][]) {
  return Object.fromEntries(entries) as Record<T, V>
}

type Entries<T> = { [K in keyof T]: [K, T[K]] }[keyof T][]

export function objectEntries<T extends object>(object: T): Entries<T> {
  return Object.entries(object) as Entries<T>
}

export function createOptionsFromLookup<T extends Record<string, string>>(lookup: T) {
  return Object.entries(lookup).map(([value, name]) => ({
    value: value as keyof T,
    name,
  }))
}

export function showAndLogErrorMessage(
  openContext: ModalShow,
  messageContext: ErrorMessage,
  message: string,
  details?: string,
) {
  openContext.show = true
  messageContext.message = message
  if (details) messageContext.details = details
  console.error(message)
  return
}

export function capitalizeFirstLetter(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function getDurationFromMilliseconds(ms: number, delimiter = '') {
  const totalSeconds = Math.floor(ms / 1000)

  if (totalSeconds < 60) return `${totalSeconds}s`

  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  if (minutes < 60) return `${minutes}m${delimiter}${seconds.toString().padStart(2, '0')}s`

  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  if (hours < 24) return `${hours}h${delimiter}${remainingMinutes.toString().padStart(2, '0')}m`

  const days = Math.floor(hours / 24)
  return `${days} days`
}
