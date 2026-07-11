import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function pillarColor(pillar: string) {
  return { housing: '#2563EB', work: '#059669', consumer: '#DC2626' }[pillar] ?? '#0F1923'
}

export function pillarBg(pillar: string) {
  return { housing: '#DBEAFE', work: '#D1FAE5', consumer: '#FEE2E2' }[pillar] ?? '#F4F1EA'
}

export function pillarLabel(pillar: string) {
  return { housing: 'Housing Rights', work: 'Worker Rights', consumer: 'Consumer Rights' }[pillar] ?? pillar
}

export function costLabel(cost: string) {
  return { free: 'Free', subsidised: 'Subsidised', paid: 'Paid' }[cost] ?? cost
}

export function costBadge(cost: string) {
  return { free: 'badge-green', subsidised: 'badge-amber', paid: 'badge-gray' }[cost] ?? 'badge-gray'
}
