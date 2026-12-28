'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/** Embers rising from the floor. All motion happens on the GPU. */
export function ParticleField({ count, origin }: { count: number; origin: [number, number, number] }) {
  const dpr = useThree((s) => s.viewport.dpr)

  const { geometry, material } = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const position = new Float32Array(count * 3)
    const seed = new Float32Array(count * 2)
    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 0.7) * 4.6
      const a = Math.random() * Math.PI * 2
      position.set([Math.cos(a) * r, Math.random() * 5.2, Math.sin(a) * r * 0.75], i * 3)
      seed.set([Math.random(), Math.random()], i * 2)
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 2))

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uDpr: { value: 1 } },
      vertexShader: /* glsl */ `
        attribute vec2 aSeed;
        uniform float uTime, uDpr;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.y = mod(p.y + uTime * (.06 + aSeed.x * .16), 5.2);
          p.x += sin(uTime * (.2 + aSeed.y * .4) + aSeed.x * 40.) * .16;
          float life = smoothstep(0., .5, p.y) * smoothstep(5.2, 2.4, p.y);
          vAlpha = life * (.25 + .75 * aSeed.y) * (.7 + .3 * sin(uTime * 1.4 + aSeed.x * 60.));
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_PointSize = min((5. + aSeed.x * aSeed.x * 22.) * uDpr / -mv.z, 26. * uDpr);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - .5) * 2.;
          float a = pow(max(1. - d, 0.), 2.) * vAlpha;
          gl_FragColor = vec4(vec3(1., .56, .22) * a, a);
          #include <colorspace_fragment>
        }`,
    })
    return { geometry, material }
  }, [count])

  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material],
  )

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime
    material.uniforms.uDpr.value = dpr
  })

  return <points geometry={geometry} material={material} position={origin} frustumCulled={false} />
}
