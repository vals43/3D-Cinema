import { useLayoutEffect } from 'react'
import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { Room, ROOM_BACK_Z, ROOM_WIDTH, SCREEN_CENTER_Y, SCREEN_Z } from './Room'
import { Seat } from './Seat'
import { SeatedCamera } from './SeatedCamera'
import type { Seat as SeatModel } from './types'

const SEAT_SPACING = 1
const ROW_SPACING = 1.6
const FIRST_ROW_Z = 0.6
const STEP_HEIGHT = 0.4
const PLATFORM_FRONT_OVERHANG = 0.75
const PLATFORM_COLOR = '#2d3340'
const PLATFORM_EDGE_COLOR = '#3c4352'
const PLATFORM_EDGE_HEIGHT = 0.06
const SEATED_EYE_HEIGHT = 1.15

export const OVERVIEW_CAMERA_POSITION: [number, number, number] = [0, 4.4, -5.8]
export const OVERVIEW_TARGET: [number, number, number] = [0, 0.4, 3]

type CinemaRoomProps = {
  seats: readonly SeatModel[]
  seatedSeatId: string | null
  onToggleSeat: (seatId: string) => void
}

function getRowZ(row: number): number {
  return FIRST_ROW_Z + (row - 1) * ROW_SPACING
}

function getRowElevation(row: number): number {
  return (row - 1) * STEP_HEIGHT
}

export function CinemaRoom({ seats, seatedSeatId, onToggleSeat }: CinemaRoomProps) {
  const { camera } = useThree()
  const rowNumbers = [...new Set(seats.map((seat) => seat.row))].sort((first, second) => first - second)
  const seatNumbers = seats.map((seat) => seat.number)
  const seatsPerRow = seatNumbers.length === 0 ? 0 : Math.max(...seatNumbers)
  const firstSeatX = -((seatsPerRow - 1) * SEAT_SPACING) / 2
  const seatedSeat = seats.find((seat) => seat.id === seatedSeatId) ?? null
  const isSeated = seatedSeat !== null

  function getSeatPosition(seat: SeatModel): [number, number, number] {
    return [
      firstSeatX + (seat.number - 1) * SEAT_SPACING,
      getRowElevation(seat.row),
      getRowZ(seat.row),
    ]
  }

  function buildSeatedView(seat: SeatModel) {
    const [x, baseY, z] = getSeatPosition(seat)
    const eyeY = baseY + SEATED_EYE_HEIGHT

    return {
      eyePosition: [x, eyeY, z] as [number, number, number],
      screenPitch: Math.atan2(SCREEN_CENTER_Y - eyeY, z - SCREEN_Z),
    }
  }

  const seatedView = seatedSeat === null ? null : buildSeatedView(seatedSeat)

  useLayoutEffect(() => {
    if (isSeated) {
      return
    }

    camera.position.set(...OVERVIEW_CAMERA_POSITION)
    camera.lookAt(...OVERVIEW_TARGET)
  }, [camera, isSeated])

  return (
    <>
      <Room />

      {rowNumbers.map((row, index) => {
        const height = getRowElevation(row)

        if (height === 0) {
          return null
        }

        const frontZ = getRowZ(row) - PLATFORM_FRONT_OVERHANG
        const nextRow = rowNumbers[index + 1]
        const backZ = nextRow === undefined ? ROOM_BACK_Z : getRowZ(nextRow) - PLATFORM_FRONT_OVERHANG

        return (
          <group key={row}>
            <mesh
              position={[0, height / 2, (frontZ + backZ) / 2]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[ROOM_WIDTH - 2, height, backZ - frontZ]} />
              <meshStandardMaterial color={PLATFORM_COLOR} roughness={0.9} />
            </mesh>
            <mesh position={[0, height - PLATFORM_EDGE_HEIGHT / 2, frontZ + 0.05]}>
              <boxGeometry args={[ROOM_WIDTH - 2, PLATFORM_EDGE_HEIGHT, 0.1]} />
              <meshStandardMaterial
                color={PLATFORM_EDGE_COLOR}
                emissive="#c8964a"
                emissiveIntensity={0.25}
                roughness={0.7}
              />
            </mesh>
          </group>
        )
      })}

      {seatedView !== null && seatedSeat !== null && (
        <SeatedCamera
          key={seatedSeat.id}
          eyePosition={seatedView.eyePosition}
          screenPitch={seatedView.screenPitch}
        />
      )}

      {seats.map((seat) => (
        <Seat
          key={seat.id}
          seat={seat}
          position={getSeatPosition(seat)}
          interactive={!isSeated}
          onToggle={onToggleSeat}
        />
      ))}

      <OrbitControls
        enabled={!isSeated}
        target={OVERVIEW_TARGET}
        minDistance={5}
        maxDistance={12}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
    </>
  )
}
