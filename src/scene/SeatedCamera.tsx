import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Euler, MathUtils, Quaternion, Vector3 } from 'three'

const MAX_HEAD_YAW = Math.PI / 3
const MAX_HEAD_PITCH = Math.PI / 3
const HEAD_TURN_SPEED = 0.004
const TRANSITION_DAMPING = 12

type SeatedCameraProps = {
  eyePosition: [number, number, number]
  screenPitch: number
}

type DragState = {
  pointerId: number
  lastClientX: number
  lastClientY: number
}

export function SeatedCamera({ eyePosition, screenPitch }: SeatedCameraProps) {
  const { camera, gl } = useThree()
  const yaw = useRef(0)
  const pitch = useRef(0)
  const drag = useRef<DragState | null>(null)
  const targetPosition = useMemo(() => new Vector3(...eyePosition), [eyePosition])
  const targetQuaternion = useMemo(() => new Quaternion(), [])
  const targetEuler = useMemo(() => new Euler(0, 0, 0, 'YXZ'), [])

  useEffect(() => {
    const element = gl.domElement

    function handlePointerDown(event: PointerEvent) {
      drag.current = {
        pointerId: event.pointerId,
        lastClientX: event.clientX,
        lastClientY: event.clientY,
      }
      element.setPointerCapture(event.pointerId)
    }

    function handlePointerMove(event: PointerEvent) {
      const currentDrag = drag.current

      if (currentDrag === null || currentDrag.pointerId !== event.pointerId) {
        return
      }

      const deltaX = event.clientX - currentDrag.lastClientX
      const deltaY = event.clientY - currentDrag.lastClientY
      currentDrag.lastClientX = event.clientX
      currentDrag.lastClientY = event.clientY
      yaw.current = MathUtils.clamp(
        yaw.current + deltaX * HEAD_TURN_SPEED,
        -MAX_HEAD_YAW,
        MAX_HEAD_YAW,
      )
      pitch.current = MathUtils.clamp(
        pitch.current - deltaY * HEAD_TURN_SPEED,
        -MAX_HEAD_PITCH,
        MAX_HEAD_PITCH,
      )
    }

    function handlePointerUp(event: PointerEvent) {
      if (drag.current?.pointerId === event.pointerId) {
        drag.current = null
      }
    }

    element.addEventListener('pointerdown', handlePointerDown)
    element.addEventListener('pointermove', handlePointerMove)
    element.addEventListener('pointerup', handlePointerUp)
    element.addEventListener('pointercancel', handlePointerUp)

    return () => {
      element.removeEventListener('pointerdown', handlePointerDown)
      element.removeEventListener('pointermove', handlePointerMove)
      element.removeEventListener('pointerup', handlePointerUp)
      element.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [gl])

  useFrame((_, delta) => {
    const damping = 1 - Math.exp(-TRANSITION_DAMPING * delta)

    targetEuler.set(screenPitch + pitch.current, yaw.current, 0)
    targetQuaternion.setFromEuler(targetEuler)
    camera.position.lerp(targetPosition, damping)
    camera.quaternion.slerp(targetQuaternion, damping)
  })

  return null
}
