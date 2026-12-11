import { useLayoutEffect } from 'react'
import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { BackSide } from 'three'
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
const ROOM_WIDTH = 16
const ROOM_HEIGHT = 5
const ROOM_DEPTH = 15
const ROOM_CENTER_Z = 0.5
const ROOM_BACK_Z = 7.9
const ROOM_COLOR = '#171a21'
const SCREEN_Z = -6.85
const SCREEN_CENTER_Y = 2.5
const SEATED_EYE_HEIGHT = 1.15
const CURTAIN_X_POSITIONS = [-4.7, 4.7]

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
      <color attach="background" args={['#07080b']} />
      <fog attach="fog" args={['#07080b', 10, 26]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[4, 8, -3]}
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
