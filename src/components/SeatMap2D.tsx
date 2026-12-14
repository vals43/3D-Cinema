import type { Seat } from '../scene/types'
import { getRowLabel } from '../scene/seats'
import { SEAT_COLORS, SEAT_STATUS_LABELS } from '../scene/seatAppearance'

type SeatMap2DProps = {
  seats: readonly Seat[]
  onToggleSeat: (seatId: string) => void
}

type SeatRow = {
  readonly label: string
  readonly seats: readonly Seat[]
}

function groupSeatsByRow(seats: readonly Seat[]): readonly SeatRow[] {
  const seatsByRow = new Map<number, Seat[]>()

  for (const seat of seats) {
    const rowSeats = seatsByRow.get(seat.row) ?? []
    rowSeats.push(seat)
    seatsByRow.set(seat.row, rowSeats)
  }

  return [...seatsByRow.entries()]
    .sort(([firstRow], [secondRow]) => firstRow - secondRow)
    .map(([row, rowSeats]) => ({
      label: getRowLabel(row - 1),
      seats: [...rowSeats].sort((first, second) => first.number - second.number),
    }))
}

export function SeatMap2D({ seats, onToggleSeat }: SeatMap2DProps) {
  const rows = groupSeatsByRow(seats)

  return (
    <section className="seat-map" aria-label="Plan des sièges">
      <div className="seat-map__content">
        <div className="seat-map__screen-area">
          <p className="seat-map__screen-label">Écran</p>
          <div className="seat-map__screen" aria-hidden="true" />
        </div>

        <div className="seat-map__rows">
          {rows.map((row) => (
            <div className="seat-map__row" key={row.label}>
              <span className="seat-map__row-label" aria-hidden="true">
                {row.label}
              </span>
              <div className="seat-map__seats">
                {row.seats.map((seat) => (
                  <button
                    key={seat.id}
                    type="button"
                    className="seat-map__seat"
                    style={{ backgroundColor: SEAT_COLORS[seat.status] }}
                    aria-label={`Siège ${seat.id} — ${SEAT_STATUS_LABELS[seat.status]}`}
                    aria-pressed={seat.status === 'selected'}
                    disabled={seat.status === 'reserved'}
                    onClick={() => onToggleSeat(seat.id)}
                  >
                    {seat.number}
                  </button>
                ))}
              </div>
              <span className="seat-map__row-label" aria-hidden="true">
                {row.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
