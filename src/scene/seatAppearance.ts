import type { SeatStatus } from '../scene/types'

export const SEAT_COLORS: Record<SeatStatus, string> = {
  available: '#4f5b6b',
  selected: '#2f9e44',
  reserved: '#c92a2a',
}

export const SEAT_STATUS_LABELS: Record<SeatStatus, string> = {
  available: 'Disponible',
  selected: 'Sélectionné',
  reserved: 'Réservé',
}

export const SEAT_LEGEND_ORDER: readonly SeatStatus[] = ['available', 'selected', 'reserved']
