import * as THREE from 'three'
import { MARK_HEIGHT, MARK_WIDTH, type Blade, type Cubic } from '@/lib/blades'

/** Logo units to world units. The mark comes out about 3 units tall. */
const SCALE = 1 / 310

function edgeCurve(segments: Cubic[]) {
  const path = new THREE.CurvePath<THREE.Vector2>()
  for (const [a, b, c, d] of segments) {
    const v = [a, b, c, d].map(([x, y]) => new THREE.Vector2((x - MARK_WIDTH / 2) * SCALE, (MARK_HEIGHT / 2 - y) * SCALE))
    path.add(new THREE.CubicBezierCurve(v[0], v[1], v[2], v[3]))
  }
  return path
}

/**
 * Lofts a blade between its two edges with a lens-shaped cross section, which
 * keeps the logo silhouette exact from the front and gives smooth highlights
 * from every other angle.
 *
 * Attributes: `aFlame` runs 0..1 across the mark (logo gradient), `aSeam` is 1
 * on the edge facing the other blade.
 */
export function createBladeGeometry(
  blade: Blade,
  { along = 96, around = 40, depth = 0.34, lean = 0, seamSide = 'right' as 'left' | 'right' } = {},
) {
  const left = edgeCurve(blade.left)
  const right = edgeCurve(blade.right)
  const L = left.getSpacedPoints(along)
  const R = right.getSpacedPoints(along)
  const widest = Math.max(...L.map((l, i) => l.distanceTo(R[i])))

  const positions: number[] = []
  const flame: number[] = []
  const seam: number[] = []
  const index: number[] = []
  const min = (80 - MARK_WIDTH / 2) * SCALE
  const span = (693 - 80) * SCALE

  for (let i = 0; i <= along; i++) {
    const t = i / along
    const cx = (L[i].x + R[i].x) / 2
    const cy = (L[i].y + R[i].y) / 2
    const hx = (R[i].x - L[i].x) / 2
    const hy = (R[i].y - L[i].y) / 2
    const thickness = depth * Math.pow((Math.hypot(hx, hy) * 2) / widest, 0.85)
    const bend = lean * (t - 0.5) * (t - 0.5) * 4

    for (let j = 0; j <= around; j++) {
      const a = (j / around) * Math.PI * 2
      const c = Math.cos(a)
      const s = Math.sin(a)
      const x = cx + hx * c
      positions.push(x, cy + hy * c, Math.sign(s) * Math.pow(Math.abs(s), 1.15) * thickness + bend)
      flame.push((x - min) / span)
      seam.push(seamSide === 'right' ? (c + 1) / 2 : (1 - c) / 2)
      if (i < along && j < around) {
        const k = i * (around + 1) + j
        index.push(k, k + 1, k + around + 1, k + 1, k + around + 2, k + around + 1)
      }
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aFlame', new THREE.Float32BufferAttribute(flame, 1))
  geometry.setAttribute('aSeam', new THREE.Float32BufferAttribute(seam, 1))
  geometry.setIndex(index)
  geometry.computeVertexNormals()

  // Weld the normals where the ring closes so no line shows.
  const n = geometry.attributes.normal
  for (let i = 0; i <= along; i++) {
    const a = i * (around + 1)
    const b = a + around
    const v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize()
    n.setXYZ(a, v.x, v.y, v.z)
    n.setXYZ(b, v.x, v.y, v.z)
  }
  return geometry
}
