import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { BookingOverlay } from './components/BookingOverlay'
import { SeatMap2D } from './components/SeatMap2D'
import { ViewModeSwitch } from './components/ViewModeSwitch'
import type { ViewMode } from './components/ViewModeSwitch'
import { CinemaRoom, OVERVIEW_CAMERA_POSITION } from './scene/CinemaRoom'
import { createSeats, reserveSelectedSeats, toggleSeatSelection } from './scene/seats'
import type { Seat } from './scene/types'

export default function App() {
  const [seats, setSeats] = useState<readonly Seat[]>(createSeats)
  const [seatedSeatId, setSeatedSeatId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('3d')
  const selectedSeatIds = seats.filter((seat) => seat.status === 'selected').map((seat) => seat.id)
  const seatedSeat = seats.find((seat) => seat.id === seatedSeatId) ?? null

  useEffect(() => {
    if (seatedSeatId === null) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSeatedSeatId(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [seatedSeatId])

  function handleToggleSeat(seatId: string) {
    const clickedSeat = seats.find((seat) => seat.id === seatId)

    if (clickedSeat === undefined || clickedSeat.status === 'reserved') {
      return
    }

    setSeats((currentSeats) =>
      currentSeats.map((seat) => (seat.id === seatId ? toggleSeatSelection(seat) : seat)),
    )

    if (viewMode === '3d' && clickedSeat.status === 'available') {
      setSeatedSeatId(seatId)
    }
  }

  function handleReserveSeats() {
    setSeats(reserveSelectedSeats)
    setSeatedSeatId(null)
  }

  function handleLeaveSeat() {
    setSeatedSeatId(null)
  }

  function handleViewModeChange(nextViewMode: ViewMode) {
    setViewMode(nextViewMode)
    setSeatedSeatId(null)
  }

  return (
    <main className={seatedSeat === null ? 'app' : 'app app--seated'}>
      <Canvas shadows camera={{ position: OVERVIEW_CAMERA_POSITION, fov: 45 }} dpr={[1, 2]}>
        <CinemaRoom
          seats={seats}
          seatedSeatId={seatedSeatId}
          onToggleSeat={handleToggleSeat}
        />
      </Canvas>

      <header className="app__header">
        <h1 className="app__title">Salle 1</h1>
        {seatedSeat === null && (
          <p className="app__hint">
            {viewMode === '3d'
              ? 'Choisissez un siège pour vous asseoir'
              : 'Sélectionnez vos places sur le plan'}
          </p>
        )}
      </header>

      <ViewModeSwitch viewMode={viewMode} onChange={handleViewModeChange} />

      {seatedSeat !== null && (
        <aside className="seat-view">
          <h2 className="seat-view__title">Siège {seatedSeat.id}</h2>
          <p className="seat-view__hint">Glissez pour regarder autour de vous (±60°)</p>
          <button className="seat-view__leave" type="button" onClick={handleLeaveSeat}>
            Quitter le siège
          </button>
        </aside>
      )}

      {viewMode === '2d' && <SeatMap2D seats={seats} onToggleSeat={handleToggleSeat} />}

      <BookingOverlay selectedSeatIds={selectedSeatIds} onReserve={handleReserveSeats} />
    </main>
  )
}
