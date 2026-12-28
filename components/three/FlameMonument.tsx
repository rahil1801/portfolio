'use client'

import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { bladeA, bladeB } from '@/lib/blades'
import { createBeamMaterial, createBladeMaterial } from './materials'
import { createBladeGeometry } from './blade-geometry'

/** Direction of the seam, from the logo: up and to the right. */
const SEAM_ANGLE = -0.5

/**
 * The Nibras mark as an object. `open` (0..1) parts the blades,
 * `power` drives how much light comes out of the seam.
 */
export function FlameMonument({
  open,
  power,
  reflection = false,
}: {
  open: { current: number }
  power: { current: number }
  reflection?: boolean
}) {
  const a = useRef<THREE.Mesh>(null)
  const b = useRef<THREE.Mesh>(null)

  const parts = useMemo(() => {
    const uniforms = { uPower: { value: 1 }, uTime: { value: 0 } }
    const detail = reflection ? { along: 48, around: 20 } : {}
    return {
      uniforms,
      geoA: createBladeGeometry(bladeA, { ...detail, seamSide: 'right', lean: -0.12 }),
      geoB: createBladeGeometry(bladeB, { ...detail, seamSide: 'left', lean: 0.1, depth: 0.3 }),
      blade: createBladeMaterial(uniforms),
      halo: createBeamMaterial('halo'),
      shaft: createBeamMaterial('shaft'),
      plane: new THREE.PlaneGeometry(1, 1),
      shaftPlane: new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0),
    }
  }, [reflection])

  useEffect(() => () => Object.values(parts).forEach((p) => 'dispose' in p && p.dispose()), [parts])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const breath = 1 + Math.sin(t * 0.9) * 0.07
    parts.uniforms.uTime.value = t
    parts.uniforms.uPower.value = power.current * breath
    parts.halo.uniforms.uPower.value = 0.85 * power.current * breath
    parts.shaft.uniforms.uPower.value = 0.62 * power.current * breath
    parts.shaft.uniforms.uTime.value = t

    const o = open.current
    a.current?.position.set(-0.55 * o, 0.18 * o, 0)
    b.current?.position.set(0.6 * o, -0.2 * o, 0.04)
    if (a.current) a.current.rotation.y = -0.45 * o
    if (b.current) b.current.rotation.y = 0.5 * o
  })

  return (
    <group>
      <mesh ref={a} geometry={parts.geoA} material={parts.blade} />
      <mesh ref={b} geometry={parts.geoB} material={parts.blade} />
      {!reflection && (
        <>
          <mesh geometry={parts.plane} material={parts.halo} position={[0.05, -0.35, -0.35]} rotation-z={SEAM_ANGLE} scale={[4.6, 5.4, 1]} />
          <mesh geometry={parts.shaftPlane} material={parts.shaft} position={[-0.32, -1.1, -0.25]} rotation-z={SEAM_ANGLE} scale={[4.4, 7.5, 1]} />
        </>
      )}
    </group>
  )
}
