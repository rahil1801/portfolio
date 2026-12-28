'use client'

import { useFrame } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { bladeB } from '@/lib/blades'
import { createBladeGeometry } from './blade-geometry'

/** [x, y, z, size, spin] around the monument. Placed by hand to frame it. */
const PLACES = [
  [-1.55, 1.35, -0.7, 0.13, 0.5], [-1.9, 0.75, 0.3, 0.06, -0.8], [-1.35, 1.8, 0.1, 0.05, 0.9],
  [1.75, 1.0, -0.6, 0.11, -0.4], [1.95, 0.35, 0.5, 0.05, 0.7], [1.5, 1.75, -0.2, 0.07, 0.6],
  [2.35, 1.45, -1.4, 0.16, 0.3], [-2.3, 0.1, -1.2, 0.1, -0.5], [1.7, -0.75, 0.8, 0.045, 1],
  [-1.6, -0.6, 0.9, 0.055, -0.7], [0.6, 2.05, -0.8, 0.06, 0.8], [2.7, 0.6, 0.2, 0.04, -1],
  [-0.7, 2.1, 0.3, 0.035, 1.1], [2.15, -0.2, -0.9, 0.085, 0.4],
]

/** Small dark splinters of the mark, drifting. One draw call. */
export function Shards({ still, spread }: { still: boolean; spread: { current: number } }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const { geometry, material } = useMemo(
    () => ({
      geometry: createBladeGeometry(bladeB, { along: 14, around: 8, depth: 0.42 }).center(),
      material: new THREE.MeshStandardMaterial({ color: '#6b2a18', roughness: 0.3, metalness: 0.75, envMapIntensity: 2.4, emissive: '#5a1204', emissiveIntensity: 0.55 }),
    }),
    [],
  )

  const place = (t: number) => {
    const mesh = ref.current
    if (!mesh) return
    PLACES.forEach(([x, y, z, size, spin], i) => {
      const k = 1 + spread.current * 0.9
      dummy.position.set(x * k, y + Math.sin(t * 0.5 + i * 1.7) * 0.07, z * k)
      dummy.rotation.set(i + t * spin * 0.18, i * 2 + t * spin * 0.24, i * 0.7)
      dummy.scale.setScalar(size)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  }

  useLayoutEffect(() => place(0))
  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material],
  )
  useFrame(({ clock }) => {
    if (!still) place(clock.elapsedTime)
  })

  return <instancedMesh ref={ref} args={[geometry, material, PLACES.length]} frustumCulled={false} />
}
