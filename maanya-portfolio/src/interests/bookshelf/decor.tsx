import { Brick } from '../../components/bricks/Brick'
import { PALETTE as C, SEAM } from '../../components/bricks/palette'

/** Small brick builds that sit on and around the bookcase. Decorative only. */

export function ReadingLamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 -6 80 96" aria-hidden="true">
      {/* warm glow under the shade */}
      <path d="M34 34 L8 90 H76 L54 34 Z" fill={C.yellow.light} opacity={0.22} />
      {/* arm */}
      <path d="M18 80 L18 40 Q18 24 34 22" fill="none" stroke={C.darkGray.base} strokeWidth={4} strokeLinecap="round" />
      <circle cx={18} cy={40} r={3} fill={C.darkGray.light} stroke={SEAM} strokeWidth={0.8} />
      {/* shade */}
      <path d="M30 34 L36 14 H52 L60 34 Z" fill={C.yellow.base} stroke={SEAM} strokeWidth={1} strokeLinejoin="round" />
      <path d="M37 17 H50" stroke={C.yellow.light} strokeWidth={2} strokeLinecap="round" />
      <rect x={42} y={34} width={6} height={4} rx={2} fill={C.white.light} stroke={SEAM} strokeWidth={0.6} />
      {/* base */}
      <Brick x={0.2} y={10} w={1.6} h={1} c="darkGray" />
    </svg>
  )
}

export function BrickPlant({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 -6 60 96" aria-hidden="true">
      {/* leaves: round green plates on stems */}
      <path d="M30 60 V26 M30 48 Q20 40 14 30 M30 42 Q40 34 46 22" fill="none" stroke={C.green.dark} strokeWidth={2.4} strokeLinecap="round" />
      {[
        [30, 20, 9],
        [12, 26, 8],
        [48, 18, 8],
        [20, 42, 7],
        [42, 38, 7],
      ].map(([cx, cy, r]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r} fill={C.green.base} stroke={SEAM} strokeWidth={0.9} />
          <circle cx={cx - r / 3} cy={cy - r / 3} r={r / 3.2} fill={C.green.light} />
        </g>
      ))}
      {/* pot */}
      <Brick x={0.5} y={7.5} w={2} h={3} c="red" />
      <rect x={10} y={60} width={40} height={4} fill={C.red.dark} opacity={0.5} />
    </svg>
  )
}

/** A brick-built bookend: a column of 1x1 bricks on a two-stud foot that slides under the last book. */
export function Bookend({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 -6 40 110" aria-hidden="true">
      <Brick x={0} y={12} w={2} h={1} c="blue" />
      {[0, 3, 6, 9].map((y) => (
        <Brick key={y} x={1} y={y} w={1} h={3} c={y === 0 ? 'yellow' : 'blue'} studs={y === 0} />
      ))}
    </svg>
  )
}
