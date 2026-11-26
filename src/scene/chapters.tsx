import {
  Edges,
  Float,
  Html,
  Line,
  MeshDistortMaterial,
  RoundedBox,
  Sparkles,
  useTexture,
} from '@react-three/drei'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Group, Mesh, Points } from 'three'
import { motion } from '../hooks/useMotion'
import { processSteps, stack, timeline, workKinds } from '../data/content'

// Palette. Values above 1 are HDR-bright so the bloom pass makes them glow.
export const C = {
  cyan: '#3ee0d0',
  lime: '#e8ff6b',
}
const glow = (hex: string, k: number) => new THREE.Color(hex).multiplyScalar(k)

// Horizontal offset of each chapter's 3D object (matches the DOM layout).
export const CHAPTER_X = [2.5, 2.2, 0, 0, 0, 2.2, 0]

type Vec3 = [number, number, number]

function fibonacci(n: number, r: number): Vec3[] {
  const out: Vec3[] = []
  const phi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const rad = Math.sqrt(1 - y * y)
    const th = phi * i
    out.push([Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r])
  }
  return out
}

/* 01 — Hero: distorted metallic core with orbit rings */
export function CoreOrb() {
  const core = useRef<Mesh>(null)
  const shell = useRef<Group>(null)

  useFrame((_, dt) => {
    if (core.current) {
      core.current.rotation.y += dt * 0.25
      core.current.rotation.x += dt * 0.08
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.12
      shell.current.rotation.z = motion.px * 0.25
    }
  })

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.9}>
      <mesh ref={core} scale={1.1}>
        <icosahedronGeometry args={[1, 6]} />
        <MeshDistortMaterial
          color={C.cyan}
          emissive="#063b36"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.6}
          distort={0.22}
          speed={2}
        />
      </mesh>
      <group ref={shell}>
        <mesh scale={1.6}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color={glow(C.lime, 1.2)} wireframe transparent opacity={0.16} toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.0, 0.008, 12, 220]} />
          <meshBasicMaterial color={glow(C.cyan, 2.5)} transparent opacity={0.7} toneMapped={false} />
        </mesh>
        <mesh rotation={[0.4, Math.PI / 3, 0.8]}>
          <torusGeometry args={[2.3, 0.006, 12, 220]} />
          <meshBasicMaterial color={glow(C.lime, 2)} transparent opacity={0.45} toneMapped={false} />
        </mesh>
      </group>
      <Sparkles count={70} scale={[6, 4, 4]} size={3} speed={0.35} color={C.lime} />
    </Float>
  )
}

/* 02 — About: floating photo card in a glowing frame */
export function PhotoFrame() {
  const tex = useTexture('/satyam.jpg')
  const group = useRef<Group>(null)

  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace
  }, [tex])

  useFrame(() => {
    const g = group.current
    if (!g) return
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, motion.px * 0.45 - 0.2, 0.06)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, motion.py * -0.25, 0.06)
  })

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.7}>
        <RoundedBox args={[2.6, 3.3, 0.14]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color="#0a131a" metalness={0.6} roughness={0.3} />
          <Edges color={C.cyan} />
        </RoundedBox>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[2.36, 3.06]} />
          <meshStandardMaterial map={tex} roughness={0.5} metalness={0} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
          <torusGeometry args={[1.6, 0.012, 12, 180]} />
          <meshBasicMaterial color={glow(C.cyan, 2)} transparent opacity={0.5} toneMapped={false} />
        </mesh>
      </Float>
      <Sparkles count={40} scale={[5, 4, 3]} size={2.5} speed={0.3} color={C.cyan} />
    </group>
  )
}

/* 03 — Work: four glass cards orbiting a light ring */
export function CardRing() {
  const ring = useRef<Group>(null)
  const n = workKinds.length

  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.y += dt * 0.15
  })

  return (
    <group ref={ring}>
      {workKinds.map((w, i) => {
        const a = (i / n) * Math.PI * 2
        return (
          <group
            key={w.id}
            position={[Math.sin(a) * 3.2, Math.sin(i * 1.3) * 0.3, Math.cos(a) * 3.2]}
            rotation={[0, a, 0]}
          >
            <RoundedBox args={[1.7, 2.2, 0.06]} radius={0.12} smoothness={4}>
              <meshStandardMaterial color="#0c1821" metalness={0.5} roughness={0.25} transparent opacity={0.88} />
              <Edges color={i % 2 ? C.lime : C.cyan} />
            </RoundedBox>
          </group>
        )
      })}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.2, 0.01, 12, 200]} />
        <meshBasicMaterial color={glow(C.cyan, 1.8)} toneMapped={false} />
      </mesh>
    </group>
  )
}

/* 04 — Stack: wireframe sphere with orbiting tech chips */
export function StackSphere() {
  const g = useRef<Group>(null)
  const pts = useMemo(() => fibonacci(stack.length, 2.5), [])

  useFrame((state, dt) => {
    if (!g.current) return
    g.current.rotation.y += dt * 0.22
    g.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.25
  })

  return (
    <group ref={g}>
      <mesh>
        <icosahedronGeometry args={[1.9, 2]} />
        <meshBasicMaterial color={glow(C.cyan, 1.2)} wireframe transparent opacity={0.22} toneMapped={false} />
      </mesh>
      <mesh scale={1.05}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#0b2b2a" emissive={C.cyan} emissiveIntensity={0.35} metalness={0.85} roughness={0.2} />
      </mesh>
      {pts.map((p, i) => (
        <group key={stack[i].name} position={p}>
          <mesh>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color={glow(i % 2 ? C.lime : C.cyan, 2.5)} toneMapped={false} />
          </mesh>
          <Html center distanceFactor={9} zIndexRange={[20, 0]}>
            <span className="scene-chip">{stack[i].name}</span>
          </Html>
        </group>
      ))}
    </group>
  )
}

/* 05 — Process: a glowing path with a traveling signal */
const PATH: Vec3[] = [
  [-2.4, 1.5, 0.6],
  [-0.8, -1.3, -0.8],
  [0.8, 1.4, 0.8],
  [2.4, -1.2, -0.4],
]

export function ProcessPath() {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(PATH.map(([x, y, z]) => new THREE.Vector3(x, y, z))),
    [],
  )
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 240, 0.018, 8, false), [curve])
  const runner = useRef<Mesh>(null)

  useFrame((state) => {
    if (runner.current) {
      runner.current.position.copy(curve.getPointAt((state.clock.elapsedTime * 0.07) % 1))
    }
  })

  return (
    <group>
      <mesh geometry={tube}>
        <meshBasicMaterial color={glow(C.cyan, 1.4)} transparent opacity={0.7} toneMapped={false} />
      </mesh>
      <mesh ref={runner}>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshBasicMaterial color={glow(C.lime, 3)} toneMapped={false} />
      </mesh>
      {processSteps.map((s, i) => (
        <group key={s.id} position={PATH[i]}>
          <mesh>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color={C.lime} emissive={C.lime} emissiveIntensity={1.5} />
          </mesh>
          <Html center distanceFactor={8} position={[0, 0.42, 0]}>
            <span className="scene-chip">
              {s.id} · {s.title}
            </span>
          </Html>
        </group>
      ))}
    </group>
  )
}

/* 06 — Path: double helix with one node per job */
function helixAt(u: number, phase: number): Vec3 {
  const a = u * Math.PI * 3 + phase
  return [Math.cos(a) * 1.1, 2.2 - u * 4.4, Math.sin(a) * 1.1]
}

function helixStrand(phase: number): Vec3[] {
  const out: Vec3[] = []
  for (let i = 0; i <= 90; i++) out.push(helixAt(i / 90, phase))
  return out
}

export function Helix() {
  const g = useRef<Group>(null)
  const strandA = useMemo(() => helixStrand(0), [])
  const strandB = useMemo(() => helixStrand(Math.PI), [])
  const nodes = useMemo(
    () => timeline.map((t, k) => ({ pos: helixAt(k / (timeline.length - 1), 0), label: t.short })),
    [],
  )

  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.12
  })

  return (
    <group ref={g}>
      <Line points={strandA} color={C.cyan} lineWidth={1.2} transparent opacity={0.8} />
      <Line points={strandB} color={C.lime} lineWidth={1.2} transparent opacity={0.5} />
      {nodes.map((n, k) => (
        <group key={k} position={n.pos}>
          <mesh>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshStandardMaterial color={C.cyan} emissive={C.cyan} emissiveIntensity={2} toneMapped={false} />
          </mesh>
          <Html center distanceFactor={8} position={[0.7, 0, 0]}>
            <span className="scene-chip">{n.label}</span>
          </Html>
        </group>
      ))}
    </group>
  )
}

/* 07 — Contact: swirling portal with particles */
export function Portal() {
  const g = useRef<Group>(null)
  const pts = useRef<Points>(null)

  const particles = useMemo(() => {
    const N = 900
    const arr = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2
      const r = 1.9 + (Math.random() - 0.5) * 0.7
      arr[i * 3] = Math.cos(a) * r
      arr[i * 3 + 1] = Math.sin(a) * r
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.6
    }
    return arr
  }, [])

  useFrame((_, dt) => {
    if (g.current) g.current.rotation.z += dt * 0.12
    if (pts.current) pts.current.rotation.z -= dt * 0.05
  })

  return (
    <group ref={g}>
      <mesh>
        <torusGeometry args={[1.9, 0.02, 16, 220]} />
        <meshBasicMaterial color={glow(C.lime, 2.2)} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.3, 0, 0]}>
        <torusGeometry args={[1.45, 0.012, 16, 220]} />
        <meshBasicMaterial color={glow(C.cyan, 2)} toneMapped={false} />
      </mesh>
      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color={C.cyan} transparent opacity={0.8} sizeAttenuation />
      </points>
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <MeshDistortMaterial color={C.lime} emissive={C.lime} emissiveIntensity={0.6} distort={0.4} speed={2} roughness={0.2} metalness={0.4} />
      </mesh>
      <Sparkles count={60} scale={[5, 5, 3]} size={3} speed={0.3} color={C.cyan} />
    </group>
  )
}

export type ChapterProps = ThreeElements['group']
