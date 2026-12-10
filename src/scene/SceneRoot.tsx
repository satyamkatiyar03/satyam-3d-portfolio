import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import { Suspense, useEffect, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import type { Group } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { motion } from '../hooks/useMotion'
import {
  C,
  CHAPTER_X,
  CardRing,
  CoreOrb,
  Helix,
  PhotoFrame,
  Portal,
  ProcessPath,
  StackSphere,
} from './chapters'

const SPACING = 12
const CHAPTERS = [CoreOrb, PhotoFrame, CardRing, StackSphere, ProcessPath, Helix, Portal]

/** Image-based lighting from a generated room, so metals reflect without downloading an HDR. */
function SceneEnvironment() {
  const scene = useThree((s) => s.scene)
  const gl = useThree((s) => s.gl)

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const rt = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = rt.texture
    pmrem.dispose()
    return () => {
      scene.environment = null
      rt.dispose()
    }
  }, [scene, gl])

  return null
}

/** Camera flies along the -Z axis as the page scrolls through chapters. */
function Director() {
  const smooth = useRef(0)

  useFrame((state, dt) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, motion.chapter, 4, dt)
    const z = -smooth.current * SPACING
    const cam = state.camera
    const t = state.clock.elapsedTime

    cam.position.x = THREE.MathUtils.damp(cam.position.x, motion.px * 0.7, 3, dt)
    cam.position.y = THREE.MathUtils.damp(
      cam.position.y,
      0.35 + motion.py * -0.3 + Math.sin(t * 0.5) * 0.04,
      3,
      dt,
    )
    cam.position.z = z + 8
    cam.lookAt(motion.px * -0.2, motion.py * -0.15, z)
  })

  return null
}

/** Only the chapter you're on (and its immediate neighbours mid-transition) is rendered. */
function ChapterGroup({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<Group>(null)

  useFrame(() => {
    if (ref.current) ref.current.visible = Math.abs(motion.chapter - index) < 0.95
  })

  return (
    <group ref={ref} position={[CHAPTER_X[index], 0, -index * SPACING]}>
      {children}
    </group>
  )
}

function World() {
  return (
    <>
      {CHAPTERS.map((Chapter, i) => (
        <ChapterGroup key={i} index={i}>
          <Chapter />
        </ChapterGroup>
      ))}
    </>
  )
}

export default function SceneRoot({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  const isLight = theme === 'light'
  const bg = isLight ? '#edf2f7' : '#05080c'

  return (
    <div className="scene-root" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.35, 8], fov: 45, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <color attach="background" args={[bg]} />
        <fog attach="fog" args={[bg, 5, 18]} />

        <SceneEnvironment />
        <ambientLight intensity={isLight ? 0.95 : 0.3} />
        <directionalLight position={[4, 6, 4]} intensity={isLight ? 1.8 : 1.2} color={isLight ? '#ffffff' : '#e6fffb'} />
        <pointLight position={[-3, -1, 3]} intensity={isLight ? 16 : 30} color={C.lime} distance={20} />
        <pointLight position={[3, 2, 2]} intensity={isLight ? 16 : 30} color={C.cyan} distance={20} />

        {!isLight && (
          <Stars radius={80} depth={60} count={mobile ? 900 : 2500} factor={3} saturation={0} fade speed={0.5} />
        )}

        <Director />
        <Suspense fallback={null}>
          <World />
        </Suspense>

        {!mobile && (
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={isLight ? 0.35 : 0.9}
              luminanceThreshold={isLight ? 0.5 : 0.18}
              luminanceSmoothing={0.3}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.25} darkness={isLight ? 0.15 : 0.75} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  )
}
