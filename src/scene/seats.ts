import type { Seat, SeatStatus } from './types'

const ROW_COUNT = 4
const SEATS_PER_ROW = 8
const PRE_RESERVED_IDS = new Set(['A2', 'A7', 'B4', 'C6', 'D3', 'D8'])

const NEXT_STATUS_BY_STATUS: Record<SeatStatus, SeatStatus | null> = {
  available: 'selected',
  selected: 'available',
  reserved: null,
}

export function getRowLabel(rowIndex: number): string {
  return String.fromCharCode('A'.charCodeAt(0) + rowIndex)
}

export function createSeats(): readonly Seat[] {
  return Array.from({ length: ROW_COUNT }, (_, rowIndex) =>
    Array.from({ length: SEATS_PER_ROW }, (_, seatIndex) => {
      const row = rowIndex + 1
      const number = seatIndex + 1
      const id = `${getRowLabel(rowIndex)}${number}`
      const status: SeatStatus = PRE_RESERVED_IDS.has(id) ? 'reserved' : 'available'

      return {
        id,
        row,
        number,
        status,
      }
    }),
  ).flat()
}

export function isSeatSelectable(seat: Seat): boolean {
  return NEXT_STATUS_BY_STATUS[seat.status] !== null
}

export function toggleSeatSelection(seat: Seat): Seat {
  const nextStatus = NEXT_STATUS_BY_STATUS[seat.status]

  return nextStatus === null ? seat : { ...seat, status: nextStatus }
}

export function reserveSelectedSeats(seats: readonly Seat[]): readonly Seat[] {
  return seats.map((seat) =>
    seat.status === 'selected' ? { ...seat, status: 'reserved' } : seat,
  )
}
