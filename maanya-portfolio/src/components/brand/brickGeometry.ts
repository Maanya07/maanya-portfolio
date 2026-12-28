/**
 * Geometry for the illustrated logo brick: a 2x2 with a printed </>, drawn in a
 * gentle three-quarter view:
 * the front face looks at you, the top and right side recede up and to the right.
 *
 * Pure numbers, no React, so the favicon can be generated from the same shapes.
 */

export interface BrickTone {
  top: string
  front: string
  side: string
  studTop: string
  studSide: string
  studSideLo: string
  edge: string
  print: string
}

/** Matte faces: the front is the base color, the top catches light, the side falls into shade. */
export const BRICK_TONES = {
  red: {
    top: '#CA5A53',
    front: '#BA4540',
    side: '#94352F',
    studTop: '#D4685F',
    studSide: '#BD4842',
    studSideLo: '#97362F',
    edge: '#DC7D74',
    print: '#FBF3E3',
  },
} satisfies Record<string, BrickTone>

export type BrickToneName = keyof typeof BRICK_TONES

type Pt = [number, number]

const U = 15 // one stud pitch
const H = 1.2 * U // brick height (a real brick is 1.2 pitches tall)
const STUD_R = 0.3 * U
const STUD_H = 0.2 * U
// depth axis: one unit of depth moves right and up
const DX = 0.55
const DY = 0.4
// the depth axis squashes a stud's circle into this ellipse
const ELL_RX = 1.159 * STUD_R
const ELL_RY = 0.345 * STUD_R
const ELL_ROT = -10.5
// where a stud's side meets its outline (vertical tangents of that ellipse)
const EDGE_X = 1.1413 * STUD_R
const EDGE_Y = 0.1928 * STUD_R

const f = (n: number) => Math.round(n * 100) / 100
const pts = (list: Pt[]) => list.map(([x, y]) => `${f(x)},${f(y)}`).join(' ')

export interface BrickShape {
  viewBox: string
  width: number
  height: number
  /** the whole brick turns by this much around (cx, cy) */
  tilt: number
  cx: number
  cy: number
  top: string
  front: string
  side: string
  /** lit edge along the front of the top face */
  edge: [Pt, Pt]
  studs: { side: string; top: { cx: number; cy: number } }[]
  ellipse: { rx: number; ry: number; rot: number }
  shadow: { cx: number; cy: number; rx: number; ry: number }
  /** the printed </>, centred on the front face */
  print: string
}

/** A brick `wide` studs across and `deep` studs back, tilted by `tilt` degrees. */
export function brickShape(wide: number, deep: number, tilt = -7): BrickShape {
  const W = wide * U
  const D = deep * U
  const dzx = DX * D
  const dzy = DY * D

  // top-left corner of the front face, leaving room above for the back studs
  const ox = 0
  const oy = dzy + STUD_H + ELL_RY + 1

  const A: Pt = [ox, oy]
  const B: Pt = [ox + W, oy]
  const C: Pt = [ox + W, oy + H]
  const Dp: Pt = [ox, oy + H]
  const back = (p: Pt): Pt => [p[0] + dzx, p[1] - dzy]

  // back row first so the front row sits in front of it
  const studs: BrickShape['studs'] = []
  for (let k = deep - 1; k >= 0; k--) {
    for (let i = 0; i < wide; i++) {
      const x = (i + 0.5) * U
      const z = (k + 0.5) * U
      const cx = ox + x + DX * z
      const cy = oy - DY * z
      const L: Pt = [cx - EDGE_X, cy + EDGE_Y]
      const R: Pt = [cx + EDGE_X, cy - EDGE_Y]
      const side =
        `M${f(L[0])},${f(L[1])} ` +
        `A${f(ELL_RX)},${f(ELL_RY)} ${ELL_ROT} 0 0 ${f(R[0])},${f(R[1])} ` +
        `L${f(R[0])},${f(R[1] - STUD_H)} L${f(L[0])},${f(L[1] - STUD_H)} Z`
      studs.push({ side, top: { cx: f(cx), cy: f(cy - STUD_H) } })
    }
  }

  // the printed </>: three strokes, sized to the front face
  const pcx = ox + W / 2
  const pcy = oy + H / 2
  const s = Math.min(W, 30) / 30
  const ph = 3.6 * s
  const print =
    `M${f(pcx - 4.6 * s)},${f(pcy - ph)} L${f(pcx - 8.4 * s)},${f(pcy)} L${f(pcx - 4.6 * s)},${f(pcy + ph)} ` +
    `M${f(pcx + 1.6 * s)},${f(pcy - ph - 0.6 * s)} L${f(pcx - 1.6 * s)},${f(pcy + ph + 0.6 * s)} ` +
    `M${f(pcx + 4.6 * s)},${f(pcy - ph)} L${f(pcx + 8.4 * s)},${f(pcy)} L${f(pcx + 4.6 * s)},${f(pcy + ph)}`

  // bounds of the tilted brick, plus a soft shadow underneath
  const minY = oy - dzy - STUD_H - ELL_RY
  const maxX = ox + W + dzx
  const maxY = oy + H
  const cx = (ox + maxX) / 2
  const cy = (minY + maxY) / 2
  const rad = (tilt * Math.PI) / 180
  const corners: Pt[] = [
    [ox, minY],
    [maxX, minY],
    [maxX, maxY],
    [ox, maxY],
  ].map(([x, y]) => [
    cx + (x - cx) * Math.cos(rad) - (y - cy) * Math.sin(rad),
    cy + (x - cx) * Math.sin(rad) + (y - cy) * Math.cos(rad),
  ])
  const shadow = { cx: f(cx + 1.5), cy: f(maxY + 1.2), rx: f((maxX - ox) * 0.46), ry: f(2.6 + dzy * 0.12) }
  const pad = 2
  const x0 = Math.min(...corners.map((c) => c[0]), shadow.cx - shadow.rx) - pad
  const x1 = Math.max(...corners.map((c) => c[0]), shadow.cx + shadow.rx) + pad
  const y0 = Math.min(...corners.map((c) => c[1])) - pad
  const y1 = Math.max(...corners.map((c) => c[1]), shadow.cy + shadow.ry) + pad

  return {
    viewBox: `${f(x0)} ${f(y0)} ${f(x1 - x0)} ${f(y1 - y0)}`,
    width: f(x1 - x0),
    height: f(y1 - y0),
    tilt,
    cx: f(cx),
    cy: f(cy),
    top: pts([A, B, back(B), back(A)]),
    front: pts([A, B, C, Dp]),
    side: pts([B, back(B), back(C), C]),
    edge: [
      [ox + 1.4, oy - 0.7],
      [ox + W - 0.6, oy - 0.7],
    ],
    studs,
    ellipse: { rx: f(ELL_RX), ry: f(ELL_RY), rot: ELL_ROT },
    shadow,
    print,
  }
}

/** The same brick as a standalone SVG string (used to generate public/favicon.svg). */
export function brickSvgString(tone: BrickTone, shape: BrickShape, opts: { print?: boolean; shadow?: boolean; stroke?: number } = {}) {
  const sw = opts.stroke ?? 2
  const face = (p: string, c: string) => `<polygon points="${p}" fill="${c}" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`
  const studs = shape.studs
    .map(
      (s) =>
        `<path d="${s.side}" fill="url(#ss)"/>` +
        `<ellipse cx="${s.top.cx}" cy="${s.top.cy}" rx="${shape.ellipse.rx}" ry="${shape.ellipse.ry}" transform="rotate(${shape.ellipse.rot} ${s.top.cx} ${s.top.cy})" fill="${tone.studTop}"/>`,
    )
    .join('')
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${shape.viewBox}">` +
    `<defs><linearGradient id="ss" x1="0" x2="1"><stop offset="0.35" stop-color="${tone.studSide}"/><stop offset="0.75" stop-color="${tone.studSideLo}"/></linearGradient></defs>` +
    (opts.shadow ? `<ellipse cx="${shape.shadow.cx}" cy="${shape.shadow.cy}" rx="${shape.shadow.rx}" ry="${shape.shadow.ry}" fill="#1E2A3C" opacity=".16"/>` : '') +
    `<g transform="rotate(${shape.tilt} ${shape.cx} ${shape.cy})">` +
    face(shape.side, tone.side) +
    face(shape.front, tone.front) +
    face(shape.top, tone.top) +
    `<path d="M${shape.edge[0].join(',')} L${shape.edge[1].join(',')}" stroke="${tone.edge}" stroke-width="1.2" stroke-linecap="round"/>` +
    studs +
    (opts.print
      ? `<path d="${shape.print}" fill="none" stroke="${tone.print}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`
      : '') +
    `</g></svg>`
  )
}
