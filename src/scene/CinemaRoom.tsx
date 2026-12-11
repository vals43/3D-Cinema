import { OrbitControls } from '@react-three/drei'
import { BackSide } from 'three'
import { Seat } from './Seat'
import type { Seat as SeatModel } from './types'

const SEAT_SPACING = 1
const SEAT_ROW_Z = 2.5
const ROOM_WIDTH = 16
const ROOM_HEIGHT = 5
const ROOM_DEPTH = 15
const ROOM_CENTER_Z = 0.5
const ROOM_COLOR = '#171a21'
const SCREEN_Z = -6.85
const CURTAIN_X_POSITIONS = [-4.7, 4.7]

type CinemaRoomProps = {
  seats: readonly SeatModel[]
  onToggleSeat: (seatId: string) => void
}

export function CinemaRoom({ seats, onToggleSeat }: CinemaRoomProps) {
  const firstSeatX = -((seats.length - 1) * SEAT_SPACING) / 2

  return (
    <>
      <color attach="background" args={['#07080b']} />
      <fog attach="fog" args={['#07080b', 10, 26]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 9, 6]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-camera-far={30}
      />
      <pointLight
        position={[0, 2.6, -5]}
        color="#9db8ff"
        intensity={45}
        distance={16}
        decay={2}
      />

      <mesh position={[0, ROOM_HEIGHT / 2, ROOM_CENTER_Z]} receiveShadow>
        <boxGeometry args={[ROOM_WIDTH, ROOM_HEIGHT, ROOM_DEPTH]} />
        <meshStandardMaterial color={ROOM_COLOR} side={BackSide} roughness={0.95} />
      </mesh>

      <mesh position={[0, 2.5, SCREEN_Z]}>
        <boxGeometry args={[8, 4.2, 0.12]} />
        <meshStandardMaterial
          color="#dfe9ff"
          emissive="#aebfff"
          emissiveIntensity={0.9}
          roughness={0.4}
        />
      </mesh>

      {CURTAIN_X_POSITIONS.map((curtainX) => (
        <mesh key={curtainX} position={[curtainX, 2.4, -6.75]} castShadow>
          <boxGeometry args={[0.9, 4.8, 0.3]} />
          <meshStandardMaterial color="#5c1515" roughness={0.9} />
        </mesh>
      ))}

      {seats.map((seat) => (
        <Seat
          key={seat.id}
          seat={seat}
          position={[firstSeatX + (seat.number - 1) * SEAT_SPACING, 0, SEAT_ROW_Z]}
          onToggle={onToggleSeat}
        />
      ))}

      <OrbitControls
        target={[0, 0.9, 2.5]}
        minDistance={5}
        maxDistance={10}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </>
  )
}
