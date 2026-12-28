/**
 * The Nibras mark, two flame blades with a seam of light between them.
 * One definition feeds both the SVG logo and the 3D monument.
 *
 * Coordinates are those of the original logo artwork (777 x 1039, y down).
 * Each edge runs from the blade's bottom tip to its top tip.
 */
export type Point = [number, number]
export type Cubic = [Point, Point, Point, Point]

export type Blade = { left: Cubic[]; right: Cubic[] }

export const MARK_WIDTH = 777
export const MARK_HEIGHT = 1039

export const bladeA: Blade = {
  left: [
    [[209, 922], [125, 868], [80, 772], [80, 676]],
    [[80, 676], [80, 470], [387, 262], [387, 60]],
  ],
  right: [
    [[209, 922], [209, 720], [516, 515], [516, 308]],
    [[516, 308], [516, 212], [470, 116], [387, 60]],
  ],
}

export const bladeB: Blade = {
  left: [[[320, 974], [318, 790], [575, 610], [622, 418]]],
  right: [
    [[320, 974], [342, 979], [364, 981], [387, 981]],
    [[387, 981], [556, 981], [693, 846], [693, 678]],
    [[693, 678], [693, 608], [665, 512], [622, 418]],
  ],
}

/** SVG path data: up the left edge, back down the right edge. */
export function bladePath({ left, right }: Blade) {
  const p = ([x, y]: Point) => `${x} ${y}`
  const up = left.map(([, a, b, c]) => `C${p(a)} ${p(b)} ${p(c)}`).join('')
  const down = [...right]
    .reverse()
    .map(([start, a, b]) => `C${p(b)} ${p(a)} ${p(start)}`)
    .join('')
  return `M${p(left[0][0])}${up}${down}Z`
}

export const PATH_A = bladePath(bladeA)
export const PATH_B = bladePath(bladeB)
