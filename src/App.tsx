import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { BookingOverlay } from './components/BookingOverlay'
import { CinemaRoom } from './scene/CinemaRoom'
import { createSeats, reserveSelectedSeats, toggleSeatSelection } from './scene/seats'
import type { Seat } from './scene/types'

export default function App() {
  const [seats, setSeats] = useState<readonly Seat[]>(createSeats)
  const selectedCount = seats.filter((seat) => seat.status === 'selected').length

  function handleToggleSeat(seatId: string) {
    setSeats((currentSeats) =>
      currentSeats.map((seat) => (seat.id === seatId ? toggleSeatSelection(seat) : seat)),
    )
  }

  function handleReserveSeats() {
    setSeats(reserveSelectedSeats)
  }

  return (
    <main className="app">
      <Canvas shadows camera={{ position: [0, 4.4, -5.8], fov: 45 }} dpr={[1, 2]}>
        <CinemaRoom seats={seats} onToggleSeat={handleToggleSeat} />
      </Canvas>

      <header className="app__header">
        <p className="app__eyebrow">Cinéma 3D</p>
        <h1 className="app__title">Salle 1</h1>
        <p className="app__hint">Cliquez sur un siège pour le sélectionner ou le désélectionner</p>
      </header>

      <BookingOverlay selectedCount={selectedCount} onReserve={handleReserveSeats} />
    </main>
  )
}
