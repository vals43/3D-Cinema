const ROOM_HEIGHT = 5
const ROOM_DEPTH = 15
const ROOM_CENTER_Z = 0.5
const FRONT_WALL_Z = -7
const BACK_WALL_Z = 8
const WALL_INSET = 0.06

const FLOOR_COLOR = '#14161c'
const WALK_WAY_COLOR = '#241419'
const CEILING_COLOR = '#0c0e12'
const FRONT_WALL_COLOR = '#241a20'
const BACK_WALL_COLOR = '#3a2830'
const SIDE_WALL_COLOR = '#33242b'
const PANEL_COLOR = '#54313b'
const BASEBOARD_COLOR = '#171216'
const STAGE_COLOR = '#241a1f'
const CURTAIN_COLOR = '#5c1515'
const SCONCE_COLOR = '#ffb066'
const DOWNLIGHT_COLOR = '#ffd7a8'
const EXIT_SIGN_COLOR = '#39d353'
const EXIT_DOOR_COLOR = '#171a21'
const DOOR_FRAME_COLOR = '#6b5236'

const SIDE_PANEL_Z_POSITIONS = [-4.6, -0.4, 3.8]
const BACK_PANEL_X_POSITIONS = [-5.6, -2.8, 0, 2.8]
const SCONCE_Z_POSITIONS = [-6.1, -2.5, 1.7, 5.9]
const DOWNLIGHT_X_POSITIONS = [-3.6, 3.6]
const DOWNLIGHT_Z_POSITIONS = [-4.4, -1, 2.4, 5.8]
const CURTAIN_X_POSITIONS = [-4.7, 4.7]
const EXIT_DOOR_X_POSITIONS = [-6.3, 6.3]

export const ROOM_WIDTH = 16
export const ROOM_BACK_Z = 7.9
export const SCREEN_Z = -6.85
export const SCREEN_CENTER_Y = 2.5

type ExitDoorProps = {
  x: number
}

function ExitDoor({ x }: ExitDoorProps) {
  return (
    <group>
      <mesh position={[x, 1.45, BACK_WALL_Z - WALL_INSET]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.9, 2.9]} />
        <meshStandardMaterial color={EXIT_DOOR_COLOR} roughness={0.9} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={`door-frame-${side}`}
          position={[x + side, 1.5, BACK_WALL_Z - WALL_INSET - 0.02]}
        >
          <boxGeometry args={[0.1, 3, 0.06]} />
          <meshStandardMaterial color={DOOR_FRAME_COLOR} roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[x, 2.95, BACK_WALL_Z - WALL_INSET - 0.02]}>
        <boxGeometry args={[2.1, 0.1, 0.06]} />
        <meshStandardMaterial color={DOOR_FRAME_COLOR} roughness={0.6} />
      </mesh>

      <mesh position={[x, 3.35, BACK_WALL_Z - WALL_INSET - 0.02]}>
        <boxGeometry args={[1.04, 0.44, 0.05]} />
        <meshStandardMaterial color={EXIT_DOOR_COLOR} roughness={0.8} />
      </mesh>
      <mesh position={[x, 3.35, BACK_WALL_Z - WALL_INSET - 0.05]}>
        <boxGeometry args={[0.9, 0.32, 0.05]} />
        <meshStandardMaterial
          color="#0d2814"
          emissive={EXIT_SIGN_COLOR}
          emissiveIntensity={1.6}
          roughness={0.5}
        />
      </mesh>
    </group>
  )
}

export function Room() {
  return (
    <>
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
      <pointLight
        position={[-7.1, 3.1, 1.5]}
        color="#ffb37a"
        intensity={12}
        distance={11}
        decay={2}
      />
      <pointLight
        position={[7.1, 3.1, 1.5]}
        color="#ffb37a"
        intensity={12}
        distance={11}
        decay={2}
      />

      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, ROOM_CENTER_Z]}>
        <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
        <meshStandardMaterial color={FLOOR_COLOR} roughness={0.95} />
      </mesh>

      <mesh
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.012, -4.1]}
      >
        <planeGeometry args={[ROOM_WIDTH - 0.2, 3.2]} />
        <meshStandardMaterial color={WALK_WAY_COLOR} roughness={1} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM_HEIGHT, ROOM_CENTER_Z]}>
        <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
        <meshStandardMaterial color={CEILING_COLOR} roughness={1} />
      </mesh>

      <mesh receiveShadow position={[0, ROOM_HEIGHT / 2, FRONT_WALL_Z]}>
        <planeGeometry args={[ROOM_WIDTH, ROOM_HEIGHT]} />
        <meshStandardMaterial color={FRONT_WALL_COLOR} roughness={0.95} />
      </mesh>

      <mesh
        receiveShadow
        position={[0, ROOM_HEIGHT / 2, BACK_WALL_Z]}
        rotation={[0, Math.PI, 0]}
      >
        <planeGeometry args={[ROOM_WIDTH, ROOM_HEIGHT]} />
        <meshStandardMaterial color={BACK_WALL_COLOR} roughness={0.95} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          receiveShadow
          position={[(side * ROOM_WIDTH) / 2, ROOM_HEIGHT / 2, ROOM_CENTER_Z]}
          rotation={[0, -side * (Math.PI / 2), 0]}
        >
          <planeGeometry args={[ROOM_DEPTH, ROOM_HEIGHT]} />
          <meshStandardMaterial color={SIDE_WALL_COLOR} roughness={0.95} />
        </mesh>
      ))}

      {[-1, 1].map((side) => (
        <mesh
          key={`baseboard-${side}`}
          position={[side * (ROOM_WIDTH / 2 - 0.03), 0.15, ROOM_CENTER_Z]}
          receiveShadow
        >
          <boxGeometry args={[0.06, 0.3, ROOM_DEPTH]} />
          <meshStandardMaterial color={BASEBOARD_COLOR} roughness={0.7} />
        </mesh>
      ))}

      {[-1, 1].map((side) => (
        <group key={side}>
          {SIDE_PANEL_Z_POSITIONS.map((panelZ) => (
            <mesh
              key={panelZ}
              position={[side * (ROOM_WIDTH / 2 - WALL_INSET), 2, panelZ]}
              rotation={[0, -side * (Math.PI / 2), 0]}
            >
              <planeGeometry args={[2.4, 3.2]} />
              <meshStandardMaterial color={PANEL_COLOR} roughness={0.9} />
            </mesh>
          ))}
          {SCONCE_Z_POSITIONS.map((sconceZ) => (
            <group key={sconceZ}>
              <mesh
                position={[side * (ROOM_WIDTH / 2 - WALL_INSET - 0.02), 3.1, sconceZ]}
              >
                <boxGeometry args={[0.04, 0.3, 0.54]} />
                <meshStandardMaterial color="#1a1518" roughness={0.6} />
              </mesh>
              <mesh
                position={[side * (ROOM_WIDTH / 2 - WALL_INSET - 0.06), 3.1, sconceZ]}
              >
                <boxGeometry args={[0.05, 0.16, 0.4]} />
                <meshStandardMaterial
                  color={SCONCE_COLOR}
                  emissive={SCONCE_COLOR}
                  emissiveIntensity={1.1}
                  roughness={0.5}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {BACK_PANEL_X_POSITIONS.map((panelX) => (
        <mesh
          key={panelX}
          position={[panelX, 1.9, BACK_WALL_Z - WALL_INSET]}
          rotation={[0, Math.PI, 0]}
        >
          <planeGeometry args={[1.8, 3.2]} />
          <meshStandardMaterial color={PANEL_COLOR} roughness={0.9} />
        </mesh>
      ))}

      {EXIT_DOOR_X_POSITIONS.map((doorX) => (
        <ExitDoor key={doorX} x={doorX} />
      ))}

      {DOWNLIGHT_X_POSITIONS.flatMap((downlightX) =>
        DOWNLIGHT_Z_POSITIONS.map((downlightZ) => (
          <mesh
            key={`${downlightX}-${downlightZ}`}
            position={[downlightX, ROOM_HEIGHT - 0.02, downlightZ]}
          >
            <cylinderGeometry args={[0.16, 0.16, 0.04, 16]} />
            <meshStandardMaterial
              color="#4a4034"
              emissive={DOWNLIGHT_COLOR}
              emissiveIntensity={1.4}
              roughness={0.5}
            />
          </mesh>
        )),
      )}

      <mesh position={[0, 0.12, -6.25]} castShadow receiveShadow>
        <boxGeometry args={[10, 0.24, 1.1]} />
        <meshStandardMaterial color={STAGE_COLOR} roughness={0.8} />
      </mesh>

      <mesh position={[0, SCREEN_CENTER_Y, SCREEN_Z - 0.08]}>
        <boxGeometry args={[8.6, 4.8, 0.06]} />
        <meshStandardMaterial color="#0a0b0e" roughness={0.8} />
      </mesh>
      <mesh position={[0, SCREEN_CENTER_Y, SCREEN_Z]}>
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
          <meshStandardMaterial color={CURTAIN_COLOR} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 4.72, -6.74]}>
        <boxGeometry args={[9.9, 0.45, 0.3]} />
        <meshStandardMaterial color={CURTAIN_COLOR} roughness={0.9} />
      </mesh>
    </>
  )
}
