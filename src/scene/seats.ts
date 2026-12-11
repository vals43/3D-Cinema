import type { Seat, SeatStatus } from './types'

const SEATS_PER_ROW = 8
const PRE_RESERVED_NUMBERS = new Set([2, 7])
const FIRST_ROW_LABEL = 'A'

const NEXT_STATUS_BY_STATUS: Record<SeatStatus, SeatStatus | null> = {
  available: 'selected',
  selected: 'available',
  reserved: null,
}

export function createSeats(): readonly Seat[] {
  return Array.from({ length: SEATS_PER_ROW }, (_, index) => {
    const number = index + 1

    return {
      id: `${FIRST_ROW_LABEL}${number}`,
      row: 1,
      number,
      status: PRE_RESERVED_NUMBERS.has(number) ? 'reserved' : 'available',
    }
  })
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
