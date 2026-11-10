import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Edges, Environment, Lightformer, Line, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const SLAB = { width: 2.8, depth: 1.9, height: 0.1 }
const FULL_GAP = 1.15
const START_GAP = 0.16

const colors = {
  slab: '#141b3d',
  panel: '#263170',
  panelLight: '#33408f',
  interface: '#ec6a9c',
  api: '#f4b53f',
  data: '#7b8cff',
}

// Where the request/response lines run between layers, in slab-local x/z.
const connectors = [
  { x: -0.9, z: -0.45, direction: -1, offset: 0 },
  { x: 0.95, z: -0.5, direction: 1, offset: 0.35 },
  { x: -0.7, z: 0.6, direction: 1, offset: 0.6 },
  { x: 0.8, z: 0.55, direction: -1, offset: 0.15 },
]

const layerLabels = [
  { text: 'Interface', color: colors.interface },
  { text: 'API', color: colors.api },
  { text: 'Database', color: colors.data },
]

const projected = new THREE.Vector3()

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3)
}

function Slab({ edgeColor, anchorRef, children }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[SLAB.width, SLAB.height, SLAB.depth]} />
        <meshPhysicalMaterial
          color={colors.slab}
          roughness={0.35}
          metalness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.25}
          transparent
          opacity={0.92}
        />
        <Edges color={edgeColor} />
      </mesh>
      <group position={[0, SLAB.height / 2, 0]}>{children}</group>
      <group ref={anchorRef} position={[-SLAB.width / 2, -0.04, SLAB.depth / 2]} />
    </group>
  )
}

// `pulse` makes a block's glow breathe: { speed, phase, min, max }.
function Block({ size, position, color, glow = 0, pulse }) {
  const materialRef = useRef(null)

  useFrame(({ clock }) => {
    if (!pulse || !materialRef.current) {
      return
    }

    const wave = 0.5 + 0.5 * Math.sin(clock.getElapsedTime() * pulse.speed + pulse.phase)
    materialRef.current.emissiveIntensity = pulse.min + (pulse.max - pulse.min) * wave
  })

  return (
    <mesh position={[position[0], size[1] / 2 + 0.005, position[1]]}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        ref={materialRef}
        color={color}
        emissive={color}
        emissiveIntensity={glow}
        roughness={0.5}
        metalness={0.1}
      />
    </mesh>
  )
}

function InterfaceLayer() {
  return (
    <>
      <Block size={[2.4, 0.02, 0.18]} position={[0, -0.76]} color={colors.panel} />
      {[colors.interface, colors.api, '#8d93b3'].map((color, index) => (
        <mesh key={color} position={[-1.08 + index * 0.11, 0.03, -0.76]}>
          <cylinderGeometry args={[0.035, 0.035, 0.02, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
        </mesh>
      ))}
      <Block size={[0.5, 0.02, 1.25]} position={[-0.95, 0.08]} color={colors.panel} />
      <Block size={[1.75, 0.03, 0.42]} position={[0.32, -0.37]} color={colors.panelLight} />
      {[-0.26, 0.32, 0.9].map((x, index) => (
        <Block
          key={x}
          size={[0.5, 0.04, 0.46]}
          position={[x, 0.24]}
          color={colors.panelLight}
          pulse={{ speed: 2.2, phase: index * 1.3, min: 0, max: 0.75 }}
        />
      ))}
      <Block
        size={[0.56, 0.05, 0.14]}
        position={[0.03, 0.68]}
        color={colors.interface}
        pulse={{ speed: 3, phase: 0, min: 0.5, max: 1.6 }}
      />
    </>
  )
}

// The API chip spins slowly with its pins while its glow pulses.
function Chip() {
  const groupRef = useRef(null)
  const materialRef = useRef(null)

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.55
    }

    if (materialRef.current) {
      materialRef.current.emissiveIntensity = 0.5 + 0.35 * Math.sin(time * 2.4)
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.62, 0.16, 0.62]} />
        <meshStandardMaterial
          ref={materialRef}
          color="#2a2410"
          emissive={colors.api}
          emissiveIntensity={0.35}
          roughness={0.3}
          metalness={0.7}
        />
        <Edges color={colors.api} />
      </mesh>
      {[-0.2, 0, 0.2].flatMap((offset) => [
        <Block key={`n${offset}`} size={[0.05, 0.02, 0.1]} position={[offset, -0.38]} color={colors.api} glow={0.5} />,
        <Block key={`s${offset}`} size={[0.05, 0.02, 0.1]} position={[offset, 0.38]} color={colors.api} glow={0.5} />,
      ])}
    </group>
  )
}

function ApiLayer() {
  const nodes = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => {
        const angle = (index / 6) * Math.PI * 2 + Math.PI / 6
        return [Math.cos(angle) * 0.95, Math.sin(angle) * 0.62]
      }),
    [],
  )

  return (
    <>
      {nodes.map(([x, z], index) => (
        <group key={`${x}-${z}`}>
          <Line
            points={[
              [0, 0.04, 0],
              [x, 0.04, 0],
              [x, 0.04, z],
            ]}
            color={colors.api}
            lineWidth={1.4}
            transparent
            opacity={0.65}
          />
          <Block
            size={[0.24, 0.07, 0.24]}
            position={[x, z]}
            color={colors.panelLight}
            pulse={{ speed: 2.4, phase: index * 1.05, min: 0.1, max: 1 }}
          />
        </group>
      ))}
      <Chip />
    </>
  )
}

// One disc of the database cylinder; the glow ripples up through the stack like a write.
function Disc({ level }) {
  const materialRef = useRef(null)

  useFrame(({ clock }) => {
    if (materialRef.current) {
      const wave = 0.5 + 0.5 * Math.sin(clock.getElapsedTime() * 2 - level * 0.9)
      materialRef.current.emissiveIntensity = 0.15 + 0.85 * wave
    }
  })

  return (
    <mesh position={[0, 0.09 + level * 0.17, 0]}>
      <cylinderGeometry args={[0.36, 0.36, 0.13, 40]} />
      <meshStandardMaterial
        ref={materialRef}
        color={colors.panelLight}
        emissive={colors.data}
        emissiveIntensity={0.18}
        roughness={0.35}
        metalness={0.4}
      />
      <Edges color={colors.data} threshold={20} />
    </mesh>
  )
}

function DataLayer() {
  return (
    <>
      {[0, 1, 2].map((level) => (
        <Disc key={level} level={level} />
      ))}
      {[-1, 1].map((side) =>
        [0, 1, 2, 3].map((row) => (
          <Block
            key={`${side}-${row}`}
            size={[0.62, 0.025, 0.13]}
            position={[side * 0.92, -0.45 + row * 0.3]}
            color={row === 0 ? colors.data : colors.panel}
            pulse={{ speed: 2.6, phase: row * 0.9 + (side > 0 ? 1.5 : 0), min: 0, max: 0.8 }}
          />
        )),
      )}
    </>
  )
}

// Thin rods between layers with packets running along them: requests go down, responses come up.
function Traffic({ gapRef }) {
  const rodRefs = useRef([])
  const packetRefs = useRef([])

  useFrame(({ clock }) => {
    const gap = gapRef.current
    const time = clock.getElapsedTime()
    const span = gap - SLAB.height

    connectors.forEach((connector, index) => {
      ;[1, -1].forEach((level, levelIndex) => {
        const key = index * 2 + levelIndex
        const centerY = (level * gap) / 2
        const rod = rodRefs.current[key]
        const packet = packetRefs.current[key]

        if (rod) {
          rod.position.y = centerY
          rod.scale.y = Math.max(span, 0.001)
        }

        if (packet) {
          const progress = (time * 0.75 + connector.offset + levelIndex * 0.5) % 1
          const travel = connector.direction > 0 ? progress : 1 - progress
          packet.position.y = centerY - span / 2 + travel * span
          packet.visible = span > 0.2
        }
      })
    })
  })

  return connectors.flatMap((connector, index) =>
    [0, 1].map((levelIndex) => {
      const key = index * 2 + levelIndex
      const packetColor = connector.direction > 0 ? colors.interface : colors.api

      return (
        <group key={key} position={[connector.x, 0, connector.z]}>
          <mesh
            ref={(node) => {
              rodRefs.current[key] = node
            }}
          >
            <cylinderGeometry args={[0.008, 0.008, 1, 8]} />
            <meshBasicMaterial color="#8d93b3" transparent opacity={0.35} />
          </mesh>
          <mesh
            ref={(node) => {
              packetRefs.current[key] = node
            }}
          >
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color={packetColor} toneMapped={false} />
          </mesh>
        </group>
      )
    }),
  )
}

function Stack({ pointer, labelRefs }) {
  const rootRef = useRef(null)
  const topRef = useRef(null)
  const bottomRef = useRef(null)
  const anchorRefs = useRef([])
  const gapRef = useRef(START_GAP)
  const { camera, size, viewport } = useThree()
  const wide = size.width >= 768

  useFrame(({ clock }, delta) => {
    const root = rootRef.current

    if (!root || !topRef.current || !bottomRef.current) {
      return
    }

    const time = clock.getElapsedTime()
    const unfold = easeOutCubic(Math.min(Math.max((time - 0.4) / 1.6, 0), 1))
    // Once unfolded, the layers keep breathing apart and together.
    const breathe = Math.sin(time * 1.1) * 0.08 * unfold
    gapRef.current = START_GAP + (FULL_GAP - START_GAP) * unfold + breathe
    topRef.current.position.y = gapRef.current
    bottomRef.current.position.y = -gapRef.current

    const targetX = wide ? viewport.width * 0.25 : 0
    root.position.x = THREE.MathUtils.damp(root.position.x, targetX, 4, delta)

    const sway = Math.sin(time * 0.5) * 0.4
    root.position.y = Math.sin(time * 0.8) * 0.06
    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, -0.6 + sway + pointer.current.x * 0.3, 3, delta)
    root.rotation.x = THREE.MathUtils.damp(
      root.rotation.x,
      0.08 + Math.sin(time * 0.7) * 0.04 + pointer.current.y * 0.12,
      3,
      delta,
    )

    // Pin each DOM label to its layer's front-left corner on screen.
    root.updateMatrixWorld()
    anchorRefs.current.forEach((anchor, index) => {
      const label = labelRefs.current[index]

      if (!anchor || !label) {
        return
      }

      projected.setFromMatrixPosition(anchor.matrixWorld).project(camera)
      const x = ((projected.x + 1) / 2) * size.width
      const y = ((1 - projected.y) / 2) * size.height
      label.style.transform = `translate(${x}px, ${y}px) translate(calc(-100% - 0.6rem), -50%)`
      label.style.opacity = '1'
    })
  })

  const setAnchor = (index) => (node) => {
    anchorRefs.current[index] = node
  }

  return (
    <group ref={rootRef} position={[wide ? viewport.width * 0.25 : 0, 0, 0]} scale={wide ? 0.82 : 0.8}>
      <group ref={topRef}>
        <Slab edgeColor={colors.interface} anchorRef={setAnchor(0)}>
          <InterfaceLayer />
        </Slab>
      </group>
      <Slab edgeColor={colors.api} anchorRef={setAnchor(1)}>
        <ApiLayer />
      </Slab>
      <group ref={bottomRef}>
        <Slab edgeColor={colors.data} anchorRef={setAnchor(2)}>
          <DataLayer />
        </Slab>
      </group>
      <Traffic gapRef={gapRef} />
    </group>
  )
}

function StackScene({ active = true }) {
  const pointer = useRef({ x: 0, y: 0 })
  const labelRefs = useRef([])

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  return (
    <div className="stack-scene">
      <Canvas
        camera={{ position: [0, 2.1, 6.4], fov: 40 }}
        dpr={[1, 1.75]}
        frameloop={active ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ camera }) => camera.lookAt(0, -0.1, 0)}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-3, 1, 2]} intensity={10} color={colors.interface} />
        <pointLight position={[3, -1.5, 1]} intensity={8} color={colors.data} />

        <Stack pointer={pointer} labelRefs={labelRefs} />

        <Sparkles
          count={45}
          scale={[10, 5, 4]}
          position={[0, 0.5, -1]}
          size={2}
          speed={0.6}
          opacity={0.6}
          color={colors.data}
        />

        <Environment resolution={128}>
          <Lightformer intensity={2} color="#cfd6ff" position={[0, 4, 2]} scale={[6, 2, 1]} />
          <Lightformer intensity={1.2} color={colors.interface} position={[-4, 1, -2]} scale={[3, 3, 1]} />
          <Lightformer intensity={1} color={colors.api} position={[4, 0, -3]} scale={[3, 3, 1]} />
        </Environment>
      </Canvas>
      {layerLabels.map((label, index) => (
        <span
          className="scene-label"
          key={label.text}
          ref={(node) => {
            labelRefs.current[index] = node
          }}
          style={{ '--label-color': label.color }}
        >
          {label.text}
        </span>
      ))}
    </div>
  )
}

export default StackScene
