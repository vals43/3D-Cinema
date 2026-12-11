import { useEffect, useState } from 'react'
import { useCursor } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { SEAT_COLORS } from './seatAppearance'
import { isSeatSelectable } from './seats'
import type { Seat as SeatModel } from './types'

const CLICK_DRAG_TOLERANCE = 4

type SeatProps = {
  seat: SeatModel
  position: [number, number, number]
  interactive: boolean
  onToggle: (seatId: string) => void
}

export function Seat({ seat, position, interactive, onToggle }: SeatProps) {
  const [isHovered, setIsHovered] = useState(false)
  const isHighlighted = interactive && isHovered && isSeatSelectable(seat)

  useCursor(isHighlighted)

  useEffect(() => {
    if (!interactive) {
      setIsHovered(false)
    }
  }, [interactive])


  function handlePointerOver(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation()
    setIsHovered(true)
  }

  function handlePointerOut(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation()
    setIsHovered(false)
  }

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation()

    if (event.delta > CLICK_DRAG_TOLERANCE) {
      return
    }

    if (isSeatSelectable(seat)) {
      onToggle(seat.id)
    }
  }

  const materialProps = {
    color: SEAT_COLORS[seat.status],
    emissive: isHighlighted ? '#ffffff' : '#000000',
    emissiveIntensity: isHighlighted ? 0.25 : 0,
    roughness: 0.55,
    metalness: 0.1,
  }

  return (
    <group
      position={position}
      rotation={[0, Math.PI, 0]}
      onPointerOver={interactive ? handlePointerOver : undefined}
      onPointerOut={interactive ? handlePointerOut : undefined}
      onClick={interactive ? handleClick : undefined}
    >
      <mesh castShadow receiveShadow position={[0, 0.16, 0.02]}>
        <boxGeometry args={[0.68, 0.32, 0.5]} />
        <meshStandardMaterial {...materialProps} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.36, 0.06]}>
        <boxGeometry args={[0.72, 0.14, 0.58]} />
        <meshStandardMaterial {...materialProps} />
      </mesh>
      <mesh castShadow position={[0, 0.68, -0.24]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[0.72, 0.6, 0.14]} />
        <meshStandardMaterial {...materialProps} />
      </mesh>
      {[-0.4, 0.4].map((armrestX) => (
        <mesh key={armrestX} castShadow position={[armrestX, 0.46, 0.04]}>
          <boxGeometry args={[0.08, 0.1, 0.5]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
      ))}
    </group>
  )
}
