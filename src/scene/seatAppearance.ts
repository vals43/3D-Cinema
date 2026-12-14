import type { SeatStatus } from '../scene/types'

export const SEAT_COLORS: Record<SeatStatus, string> = {
  available: '#4f5c6e',
  selected: '#d9a94f',
  reserved: '#b23a42',
}

export const SEAT_STATUS_LABELS: Record<SeatStatus, string> = {
  available: 'Disponible',
  selected: 'Sélectionné',
  reserved: 'Réservé',
}

export const SEAT_LEGEND_ORDER: readonly SeatStatus[] = ['available', 'selected', 'reserved']
