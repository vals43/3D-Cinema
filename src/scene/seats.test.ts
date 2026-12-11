import { describe, expect, it } from 'vitest'
import {
  createSeats,
  isSeatSelectable,
  reserveSelectedSeats,
  toggleSeatSelection,
} from './seats'
import type { Seat } from './types'

function makeSeat(overrides: Partial<Seat> = {}): Seat {
  return {
    id: 'A1',
    row: 1,
    number: 1,
    status: 'available',
    ...overrides,
  }
}

describe('createSeats', () => {
  it('creates the eight seats of row A', () => {
    const seatIds = createSeats().map((seat) => seat.id)

    expect(seatIds).toEqual(['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'])
  })

  it('pre-reserves seats 2 and 7 only', () => {
    const reservedNumbers = createSeats()
      .filter((seat) => seat.status === 'reserved')
      .map((seat) => seat.number)

    expect(reservedNumbers).toEqual([2, 7])
  })
})

describe('isSeatSelectable', () => {
  it('rejects a reserved seat', () => {
    expect(isSeatSelectable(makeSeat({ status: 'reserved' }))).toBe(false)
  })

  it.each(['available', 'selected'] as const)('accepts a %s seat', (status) => {
    expect(isSeatSelectable(makeSeat({ status }))).toBe(true)
  })
})

describe('toggleSeatSelection', () => {
  it('selects an available seat without mutating it', () => {
    const availableSeat = makeSeat()
    const toggledSeat = toggleSeatSelection(availableSeat)

    expect(toggledSeat.status).toBe('selected')
    expect(availableSeat.status).toBe('available')
    expect(toggledSeat).not.toBe(availableSeat)
  })

  it('releases a selected seat', () => {
    expect(toggleSeatSelection(makeSeat({ status: 'selected' })).status).toBe('available')
  })

  it('keeps a reserved seat unchanged', () => {
    const reservedSeat = makeSeat({ status: 'reserved' })

    expect(toggleSeatSelection(reservedSeat)).toBe(reservedSeat)
  })
})

describe('reserveSelectedSeats', () => {
  it('reserves the selected seats and leaves the others untouched', () => {
    const seats = [
      makeSeat({ id: 'A1', status: 'selected' }),
      makeSeat({ id: 'A2', status: 'available' }),
      makeSeat({ id: 'A3', status: 'reserved' }),
    ]

    expect(reserveSelectedSeats(seats).map((seat) => seat.status)).toEqual([
      'reserved',
      'available',
      'reserved',
    ])
  })

  it('is idempotent', () => {
    const once = reserveSelectedSeats([makeSeat({ status: 'selected' })])
    const twice = reserveSelectedSeats(once)

    expect(twice).toEqual(once)
  })
})
