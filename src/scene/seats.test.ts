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
  it('creates four rows of eight seats', () => {
    const seats = createSeats()
    const expectedIds = ['A', 'B', 'C', 'D'].flatMap((rowLabel) =>
      Array.from({ length: 8 }, (_, index) => `${rowLabel}${index + 1}`),
    )

    expect(seats).toHaveLength(32)
    expect(seats.map((seat) => seat.id)).toEqual(expectedIds)
  })

  it('assigns each seat to its row and number', () => {
    const thirdRow = createSeats().filter((seat) => seat.row === 3)

    expect(thirdRow.map((seat) => seat.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('pre-reserves the configured seats only', () => {
    const reservedIds = createSeats()
      .filter((seat) => seat.status === 'reserved')
      .map((seat) => seat.id)

    expect(reservedIds).toEqual(['A2', 'A7', 'B4', 'C6', 'D3', 'D8'])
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
