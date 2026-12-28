'use client'

import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import * as THREE from 'three'

type Props = {
  children: ReactNode
  still?: boolean
  /** How far, in radians, the object turns toward the pointer. */
  turn?: number
  bob?: number
}

/** Idle bob plus a damped turn toward the pointer. */
export function FloatingObject({ children, still = false, turn = 0.35, bob = 0.045 }: Props) {
  const ref = useRef<THREE.Group>(null)

  useFrame(({ clock, pointer }, delta) => {
    const g = ref.current
    if (!g || still) return
    const t = clock.elapsedTime
    const dt = Math.min(delta, 0.05)
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * turn + Math.sin(t * 0.32) * 0.16, 2.6, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * turn * 0.35, 2.6, dt)
    g.position.y = Math.sin(t * 0.7) * bob
  })

  return <group ref={ref}>{children}</group>
}
