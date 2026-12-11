import type { SeatStatus } from './types'

export const SEAT_COLORS: Record<SeatStatus, string> = {
  available: '#4f5b6b',
  selected: '#2f9e44',
  reserved: '#c92a2a',
}
