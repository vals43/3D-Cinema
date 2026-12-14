import { SEAT_COLORS, SEAT_LEGEND_ORDER, SEAT_STATUS_LABELS } from '../scene/seatAppearance'

type BookingOverlayProps = {
  selectedSeatIds: readonly string[]
  onReserve: () => void
}

function formatSelectionCount(selectedCount: number): string {
  if (selectedCount === 0) {
    return 'Aucun siège sélectionné'
  }

  const plural = selectedCount > 1 ? 's' : ''
  return `${selectedCount} siège${plural} sélectionné${plural}`
}

export function BookingOverlay({ selectedSeatIds, onReserve }: BookingOverlayProps) {
  const selectedCount = selectedSeatIds.length

  return (
    <footer className="booking">
      <ul className="booking__legend">
        {SEAT_LEGEND_ORDER.map((status) => (
          <li key={status} className="booking__legend-item">
            <span
              className="booking__swatch"
              style={{ backgroundColor: SEAT_COLORS[status] }}
              aria-hidden="true"
            />
            {SEAT_STATUS_LABELS[status]}
          </li>
        ))}
      </ul>

      <div className="booking__selection">
        <p className="booking__count" aria-live="polite">
          {formatSelectionCount(selectedCount)}
        </p>
        <p className="booking__seats">{selectedSeatIds.join(', ')}</p>
      </div>

      <button
        className="booking__button"
        type="button"
        onClick={onReserve}
        disabled={selectedCount === 0}
      >
        Réserver
      </button>
    </footer>
  )
}
