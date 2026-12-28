'use client'

import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { FlameMonument } from './FlameMonument'
import { FloatingObject } from './FloatingObject'
import { ParticleField } from './ParticleField'
import { Shards } from './Shards'
import { createFloorMaterial, createSkyMaterial } from './materials'

const FLOOR = -1.62
const smooth = THREE.MathUtils.smoothstep
const lerp = THREE.MathUtils.lerp

type SceneProps = {
  /** Hero scroll progress, 0..1. A getter, so scrolling never re-renders React. */
  progress: () => number
  /** Phones and weak devices: fewer particles, no shards, no scroll flight. */
  lite: boolean
  /** Reduced motion: one still frame. */
  still: boolean
}

function Stage({ progress, lite, still }: SceneProps) {
  const { camera, size } = useThree()
  const wide = size.width >= 1024

  // Desktop: right of the copy. Tablet and phone: centred in the upper part.
  const home = useMemo<[number, number, number]>(
    () => (wide ? [Math.min(1.75, (size.width / size.height) * 1.02), 0, 0] : [0, 0, 0]),
    [wide, size.width, size.height],
  )

  // Phones and tablets: fit the flame between the nav and the copy, which is
  // about 470px tall, by moving the frame instead of the camera. The camera
  // keeps its height above the floor, so the horizon stays soft.
  const flamePx = Math.min(460, Math.max(230, size.height - 545))
  const distance = wide ? 7.4 : (4.76 * size.height) / flamePx
  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera) || wide) return
    const { width: w, height: h } = size
    camera.setViewOffset(w, h, 0, h / 2 - (76 + flamePx / 2), w, h)
    return () => camera.clearViewOffset()
  }, [camera, size, wide, flamePx])

  const open = useRef(0)
  const power = useRef(1)
  const smoothed = useRef(0)
  const look = useMemo(() => new THREE.Vector3(), [])
  const probe = useMemo(() => new THREE.Vector3(), [])
  const sky = useMemo(() => createSkyMaterial(), [])
  const floor = useMemo(() => createFloorMaterial(), [])
  useEffect(
    () => () => {
      sky.dispose()
      floor.dispose()
    },
    [sky, floor],
  )

  useFrame(({ pointer, clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    smoothed.current = lite || still ? 0 : THREE.MathUtils.damp(smoothed.current, progress(), 7, dt)
    const p = smoothed.current

    // The flight: approach, part the blades, pass through, let the light die down.
    const fly = smooth(p, 0.08, 0.86)
    const fade = smooth(p, 0.7, 0.96)
    open.current = smooth(p, 0.22, 0.8)
    power.current = lerp(1, 2.1, smooth(p, 0.15, 0.7)) * (1 - fade)

    const height = -0.05
    const sway = still ? 0 : 0.22
    camera.position.set(
      lerp(pointer.x * sway, home[0] + 0.05, fly),
      lerp(height + pointer.y * sway * 0.4, -0.2, fly),
      lerp(distance, 0.35, fly * fly),
    )
    look.set(lerp(0, home[0] + 0.05, fly), lerp(height + 0.02, -0.2, fly), -4)
    camera.lookAt(look)
    camera.updateMatrixWorld()

    probe.set(0, FLOOR, -40).project(camera)
    sky.uniforms.uHorizon.value = probe.y * 0.5 + 0.5
    probe.set(home[0], 0, 0).project(camera)
    sky.uniforms.uCenter.value.set(probe.x * 0.5 + 0.5, probe.y * 0.5 + 0.5)
    sky.uniforms.uAspect.value = size.width / size.height
    sky.uniforms.uPower.value = Math.max(power.current, 0.001)
    sky.uniforms.uTime.value = clock.elapsedTime
    sky.uniforms.uFade.value = fade
    floor.uniforms.uPower.value = power.current
    floor.uniforms.uFade.value = fade
    floor.uniforms.uOrigin.value.set(home[0], 0)
  })

  return (
    <>
      <mesh material={sky} frustumCulled={false} renderOrder={-10}>
        <planeGeometry args={[2, 2]} />
      </mesh>

      <group position={home}>
        <FloatingObject still={still} turn={lite ? 0.12 : 0.38}>
          <FlameMonument open={open} power={power} />
        </FloatingObject>
        {/* A mirrored twin under the floor is far cheaper than a real reflection pass. */}
        <group position={[0, FLOOR * 2, 0]} scale={[1, -1, 1]}>
          <FloatingObject still={still} turn={lite ? 0.12 : 0.38}>
            <FlameMonument open={open} power={power} reflection />
          </FloatingObject>
        </group>
        {!lite && <Shards still={still} spread={open} />}
      </group>

      <mesh material={floor} rotation-x={-Math.PI / 2} position={[0, FLOOR, -14]} renderOrder={1}>
        <planeGeometry args={[70, 52]} />
      </mesh>

      {!still && <ParticleField count={lite ? 70 : 240} origin={[home[0], FLOOR, 0]} />}

      {/* Studio lighting baked once into a small cube map: no HDR download. */}
      <Environment resolution={lite ? 64 : 128} frames={1}>
        <color attach="background" args={['#050406']} />
        <Lightformer form="rect" intensity={5} color="#ffd9b0" position={[-4, 3.5, 3]} scale={[1.2, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3.2} color="#a66cc0" position={[5, 1.5, -2]} scale={[2, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.4} color="#ff6a3a" position={[0, -4, 1]} scale={[8, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[1.5, 5, 2]} scale={[3, 0.5, 1]} target={[0, 0, 0]} />
      </Environment>
    </>
  )
}

/** Compiles shaders off the main thread, so starting the scene does not stall the page. */
function Precompile({ onDone }: { onDone: () => void }) {
  const { gl, scene, camera, invalidate } = useThree()
  useEffect(() => {
    let live = true
    const done = () => {
      if (!live) return
      onDone()
      invalidate()
    }
    gl.compileAsync(scene, camera).then(done, done)
    return () => {
      live = false
    }
  }, [gl, scene, camera, invalidate, onDone])
  return null
}

export default function HeroScene({ onReady, active, ...props }: SceneProps & { active: boolean; onReady: () => void }) {
  const [dpr, setDpr] = useState(props.lite ? 1.25 : 1.6)
  const [compiled, setCompiled] = useState(false)
  const onCompiled = useCallback(() => {
    setCompiled(true)
    requestAnimationFrame(() => requestAnimationFrame(onReady))
  }, [onReady])

  return (
    <Canvas
      dpr={[1, dpr]}
      // Rendering stops completely while the hero is off screen or the tab is hidden.
      frameloop={!compiled ? 'never' : props.still ? 'demand' : active ? 'always' : 'never'}
      camera={{ fov: 35, near: 0.05, far: 80, position: [0, 0, 7.4] }}
      gl={{ antialias: true, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping
        gl.toneMappingExposure = 1.05
        // Reading shader logs forces a synchronous compile.
        gl.debug.checkShaderErrors = process.env.NODE_ENV !== 'production'
      }}
      eventSource={typeof document === 'undefined' ? undefined : document.body}
      eventPrefix="client"
      aria-hidden
      style={{ pointerEvents: 'none' }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} flipflops={2} onFallback={() => setDpr(1)} />
      <Stage {...props} />
      <Precompile onDone={onCompiled} />
    </Canvas>
  )
}
