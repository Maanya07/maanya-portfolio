import type { ReactNode } from 'react'
import { BrickScene, type BrickSpec } from './Brick'
import { PALETTE as C, P, SEAM, U } from './palette'

/**
 * Every illustration on the site, built from Brick parts.
 * Project scenes are 12 studs x 18 plates; page scenes (research desk) set their own size.
 */
export type SceneKey =
  | 'assistant'
  | 'voice'
  | 'register'
  | 'hoop'
  | 'sideTable'
  | 'satellite'
  | 'researchDesk'

interface SceneDef {
  cols: number
  rows: number
  bricks: BrickSpec[]
  backdrop?: ReactNode
  decor?: ReactNode
}

const u = (n: number) => n * U
const p = (n: number) => n * P

const sky = (cols: number, rows: number, color = '#E4ECF7') => (
  <rect x={0} y={-6} width={u(cols)} height={p(rows) + 6} fill={color} />
)

const SCENES: Record<SceneKey, SceneDef> = {
  /* Jag AI: desk computer showing an email + summary, desk calendar */
  assistant: {
    cols: 12,
    rows: 18,
    backdrop: sky(12, 18),
    bricks: [
      { x: 0, y: 17, w: 12, h: 1, c: 'lightGray' },
      { x: 1, y: 13, w: 1, h: 4, c: 'brown' },
      { x: 10, y: 13, w: 1, h: 4, c: 'brown' },
      { x: 7, y: 13, w: 3, h: 3, c: 'tan' },
      { x: 0.5, y: 12, w: 11, h: 1, c: 'brown' },
      { x: 1, y: 11, w: 3, h: 1, c: 'darkGray', studs: false },
      { x: 4.5, y: 10, w: 2, h: 2, c: 'darkGray' },
      { x: 2.5, y: 3, w: 6, h: 7, c: 'black' },
      { x: 9, y: 8, w: 2, h: 4, c: 'white' },
      { x: 9, y: 7, w: 2, h: 1, c: 'red', studs: false },
    ],
    decor: (
      <g>
        <rect x={u(2.5) + 5} y={p(3) + 5} width={u(6) - 10} height={p(7) - 11} rx={2} fill="#CFE0F2" />
        <path d={`M${u(2.5) + 8} ${p(3) + 5} l14 0 l-10 ${p(7) - 11} l-4 0 z`} fill={C.white.light} opacity={0.35} />
        <rect x={68} y={34} width={30} height={20} rx={1.5} fill={C.white.light} stroke={C.blue.base} strokeWidth={1.6} />
        <polyline points="68,34 83,46 98,34" fill="none" stroke={C.blue.base} strokeWidth={1.6} />
        <rect x={106} y={35} width={50} height={3.5} rx={1.5} fill={C.blue.dark} />
        <rect x={106} y={42} width={40} height={3.5} rx={1.5} fill={C.blue.base} opacity={0.7} />
        <rect x={106} y={49} width={46} height={3.5} rx={1.5} fill={C.blue.base} opacity={0.7} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={24 + i * 11} y={90} width={8} height={2.5} rx={1} fill={C.lightGray.base} />
        ))}
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c2) => (
            <rect
              key={`${r}-${c2}`}
              x={186 + c2 * 10}
              y={70 + r * 7}
              width={6}
              height={4}
              fill={r === 1 && c2 === 1 ? C.red.base : C.darkGray.light}
            />
          )),
        )}
      </g>
    ),
  },

  /* Jarvis: studio microphone on a stand, sound waves, a short spoken reply */
  voice: {
    cols: 12,
    rows: 18,
    backdrop: sky(12, 18),
    bricks: [
      { x: 0, y: 17, w: 12, h: 1, c: 'tan' },
      { x: 4, y: 16, w: 4, h: 1, c: 'black' },
      { x: 5.5, y: 10, w: 1, h: 6, c: 'lightGray', studs: false },
      { x: 4.5, y: 9, w: 3, h: 1, c: 'darkGray', studs: false },
      { x: 4.5, y: 3, w: 3, h: 6, c: 'black', studs: false, round: true },
    ],
    decor: (
      <g>
        {[30, 36, 42, 48, 54, 60].map((y) => (
          <rect key={y} x={98} y={y} width={44} height={2.2} rx={1.1} fill={C.black.light} />
        ))}
        <rect x={96} y={44} width={48} height={4} fill={C.lightGray.base} opacity={0.9} />
        <circle cx={106} cy={32} r={4} fill={C.white.light} opacity={0.18} />
        {[
          ['M78 32 Q68 48 78 64', C.red.base],
          ['M64 24 Q48 48 64 72', C.red.light],
          ['M162 32 Q172 48 162 64', C.blue.base],
          ['M176 24 Q192 48 176 72', C.blue.light],
        ].map(([d, stroke]) => (
          <path key={d} d={d} fill="none" stroke={stroke} strokeWidth={3} strokeLinecap="round" />
        ))}
        <rect x={168} y={-2} width={58} height={24} rx={6} fill={C.white.light} stroke={SEAM} strokeWidth={1} />
        <path d="M180 22 L176 30 L188 22 Z" fill={C.white.light} stroke={SEAM} strokeWidth={1} strokeLinejoin="round" />
        <rect x={180} y={21} width={9} height={2} fill={C.white.light} />
        {[184, 197, 210].map((cx) => (
          <circle key={cx} cx={cx} cy={10} r={2.6} fill={C.darkGray.base} />
        ))}
      </g>
    ),
  },

  /* Personal Finance Tracker: cash register printing a receipt, coin stack */
  register: {
    cols: 12,
    rows: 18,
    backdrop: sky(12, 18),
    bricks: [
      { x: 0, y: 17, w: 12, h: 1, c: 'lightGray' },
      { x: 0.5, y: 14, w: 11, h: 3, c: 'white' },
      { x: 2, y: 11, w: 7, h: 3, c: 'darkGray' },
      { x: 2, y: 8, w: 7, h: 3, c: 'blue' },
      { x: 2, y: 7, w: 4, h: 1, c: 'white', studs: false },
      { x: 7, y: 6, w: 1, h: 2, c: 'darkGray', studs: false },
      { x: 6, y: 3, w: 3, h: 3, c: 'black' },
      { x: 10, y: 13, w: 1, h: 1, c: 'yellow', round: true },
      { x: 10, y: 12, w: 1, h: 1, c: 'yellow', round: true },
      { x: 10, y: 11, w: 1, h: 1, c: 'yellow', round: true },
      { x: 10, y: 10, w: 1, h: 1, c: 'yellow', round: true },
    ],
    decor: (
      <g>
        <path d="M50 57 L50 28 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 L74 57 Z" fill={C.white.light} stroke={SEAM} strokeWidth={1} />
        {[33, 39, 45].map((y) => (
          <rect key={y} x={54} y={y} width={16} height={2} fill={C.lightGray.dark} />
        ))}
        <rect x={u(6) + 4} y={p(3) + 4} width={u(3) - 8} height={p(3) - 8} rx={1.5} fill="#BFE0B4" />
        <text x={u(7.5)} y={p(3) + 16} textAnchor="middle" fontSize={11} fontWeight={800} fill="#2F5A2C" fontFamily="Archivo, sans-serif">$</text>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={44 + i * 18} y={57.5} width={12} height={4} rx={1} fill={i === 3 ? C.red.base : C.blue.base} />
        ))}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={52 + i * 14} y={72} width={9} height={4} rx={1} fill={C.white.light} opacity={0.85} />
        ))}
        <rect x={u(5.5) - 12} y={p(12) + 6} width={24} height={4} rx={2} fill={C.lightGray.light} />
      </g>
    ),
  },

  /* NBA Stat Models: hoop with net, ball, rising stat bars */
  hoop: {
    cols: 12,
    rows: 18,
    backdrop: sky(12, 18),
    bricks: [
      { x: 0, y: 17, w: 12, h: 1, c: 'tan' },
      { x: 0.5, y: 13, w: 1, h: 4, c: 'blue' },
      { x: 1.5, y: 10, w: 1, h: 7, c: 'red' },
      { x: 2.5, y: 7, w: 1, h: 10, c: 'yellow' },
      { x: 8, y: 7, w: 1, h: 10, c: 'darkGray', studs: false },
      { x: 5, y: 1, w: 6, h: 6, c: 'white' },
    ],
    decor: (
      <g>
        <rect x={142} y={26} width={36} height={22} fill="none" stroke={C.red.base} strokeWidth={2.5} />
        <path d="M144 59 L148 76 M152 59 L154 76 M160 59 L160 76 M168 59 L166 76 M176 59 L172 76 M147 66 L173 66 M149 72 L171 72" stroke={C.white.light} strokeWidth={1.4} />
        <path d="M144 59 L148 76 L172 76 L176 59" fill="none" stroke={C.lightGray.dark} strokeWidth={0.8} />
        <rect x={140} y={56} width={40} height={4} rx={2} fill={C.orange.base} stroke={SEAM} strokeWidth={0.8} />
        <circle cx={112} cy={119} r={17} fill={C.orange.base} stroke={SEAM} strokeWidth={1} />
        <path d="M112 102 V136 M95 119 H129 M100 107 Q108 119 100 131 M124 107 Q116 119 124 131" fill="none" stroke="#6A3A1C" strokeWidth={1.3} />
        <circle cx={106} cy={112} r={4} fill={C.white.light} opacity={0.3} />
        <path d="M6 100 L26 76 L46 52" fill="none" stroke={C.darkGray.base} strokeWidth={1.4} strokeDasharray="3 3" />
      </g>
    ),
  },

  /* SideTable: poker table with cards, chips and a Mancala board; a side table with a monitor and coins */
  sideTable: {
    cols: 12,
    rows: 18,
    backdrop: sky(12, 18, '#FBF0CF'),
    bricks: [
      { x: 0, y: 17, w: 12, h: 1, c: 'tan' },
      // poker table
      { x: 1.5, y: 11, w: 1, h: 6, c: 'brown' },
      { x: 6.5, y: 11, w: 1, h: 6, c: 'brown' },
      { x: 0.5, y: 10, w: 8, h: 1, c: 'brown' },
      { x: 1, y: 9, w: 7, h: 1, c: 'green', studs: false },
      // Mancala board
      { x: 1.3, y: 7.5, w: 2.9, h: 1.5, c: 'tan', studs: false },
      // chip stacks
      ...[8.4, 7.8, 7.2, 6.6].map((y) => ({ x: 4.5, y, w: 0.9, h: 0.6, c: 'red' as const, studs: false, round: true })),
      ...[8.4, 7.8, 7.2].map((y) => ({ x: 5.5, y, w: 0.9, h: 0.6, c: 'blue' as const, studs: false, round: true })),
      // side table with a monitor
      { x: 8.6, y: 12, w: 0.6, h: 5, c: 'darkGray', studs: false },
      { x: 11.1, y: 12, w: 0.6, h: 5, c: 'darkGray', studs: false },
      { x: 8.3, y: 11, w: 3.5, h: 1, c: 'lightGray' },
      { x: 9, y: 10, w: 1.8, h: 1, c: 'darkGray', studs: false },
      { x: 9.6, y: 8.5, w: 0.6, h: 1.5, c: 'darkGray', studs: false },
      { x: 8.4, y: 3, w: 3, h: 5.5, c: 'black', studs: false },
      // coins earned
      ...[10.4, 9.8, 9.2, 8.6].map((y) => ({ x: 11.05, y, w: 0.8, h: 0.6, c: 'yellow' as const, studs: false, round: true })),
    ],
    decor: (
      <g>
        {/* pendant lamp over the table */}
        <line x1={90} y1={-6} x2={90} y2={12} stroke={C.darkGray.base} strokeWidth={1.5} />
        <path d="M76 24 L82 12 H98 L104 24 Z" fill={C.yellow.base} stroke={SEAM} strokeWidth={1} />
        <path d="M74 24 L56 70 H124 L106 24 Z" fill={C.yellow.light} opacity={0.2} />

        {/* Mancala: two stores and two rows of pits, a few seeds */}
        <ellipse cx={32.5} cy={66} rx={3.6} ry={4} fill={C.tan.dark} />
        <ellipse cx={77.5} cy={66} rx={3.6} ry={4} fill={C.tan.dark} />
        {[41, 50, 59, 68].map((cx) =>
          [63.2, 68.8].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={2.1} fill={C.tan.dark} />),
        )}
        {[
          [41, 63.2, C.red.base],
          [50, 68.8, C.blue.base],
          [59, 63.2, C.yellow.dark],
          [68, 68.8, C.red.base],
          [32.5, 65, C.blue.base],
          [77.5, 67, C.yellow.dark],
        ].map(([cx, cy, fill]) => (
          <circle key={`${cx}-${cy}`} cx={cx as number} cy={cy as number} r={1} fill={fill as string} />
        ))}

        {/* chip edge marks */}
        {[8.4, 7.8, 7.2, 6.6].map((y) => (
          <rect key={`r${y}`} x={u(4.95) - 2} y={p(y) + 1.6} width={4} height={1.4} fill={C.white.light} opacity={0.85} />
        ))}
        {[8.4, 7.8, 7.2].map((y) => (
          <rect key={`b${y}`} x={u(5.95) - 2} y={p(y) + 1.6} width={4} height={1.4} fill={C.white.light} opacity={0.85} />
        ))}

        {/* two playing cards propped on the felt */}
        <g transform="rotate(-8 140 72)">
          <rect x={133} y={51} width={14} height={20} rx={1.5} fill={C.white.light} stroke={SEAM} strokeWidth={1} />
          <path d="M140 64 L136.2 59.6 A2.1 2.1 0 0 1 140 57.4 A2.1 2.1 0 0 1 143.8 59.6 Z" fill={C.red.base} />
        </g>
        <g transform="rotate(7 152 72)">
          <rect x={145} y={51} width={14} height={20} rx={1.5} fill={C.white.light} stroke={SEAM} strokeWidth={1} />
          <path d="M152 56 L148.2 60.6 A2.1 2.1 0 0 0 152 62.6 A2.1 2.1 0 0 0 155.8 60.6 Z" fill={C.black.base} />
          <path d="M152 61 L150.4 65 H153.6 Z" fill={C.black.base} />
        </g>

        {/* the monitor shows a poker table mid-hand */}
        <rect x={172} y={28} width={52} height={36} rx={2} fill="#CFE0F2" />
        <rect x={172} y={28} width={52} height={5} rx={1} fill={C.blue.base} />
        <circle cx={218} cy={30.5} r={1.6} fill={C.yellow.base} />
        <ellipse cx={198} cy={49} rx={20} ry={10} fill={C.green.base} stroke={C.green.dark} strokeWidth={1.5} />
        {[189, 195.5, 202].map((x) => (
          <rect key={x} x={x - 2.5} y={45} width={5} height={7} rx={0.8} fill={C.white.light} stroke={SEAM} strokeWidth={0.5} />
        ))}
        <circle cx={209} cy={52} r={1.8} fill={C.red.base} />
        <path d={`M176 28 l12 0 l-9 36 l-4 0 z`} fill={C.white.light} opacity={0.25} />
      </g>
    ),
  },

  /* Solar Storm Classifier: satellite on a display stand, sun throwing flares */
  satellite: {
    cols: 12,
    rows: 18,
    backdrop: sky(12, 18, '#2B3A5C'),
    bricks: [
      { x: 0, y: 17, w: 12, h: 1, c: 'black' },
      { x: 4, y: 16, w: 4, h: 1, c: 'darkGray' },
      { x: 5.5, y: 12, w: 1, h: 4, c: 'lightGray', studs: false },
      { x: 5, y: 7, w: 2, h: 5, c: 'white' },
      { x: 1.5, y: 8, w: 3, h: 3, c: 'blue', studs: false },
      { x: 7.5, y: 8, w: 3, h: 3, c: 'blue', studs: false },
    ],
    decor: (
      <g>
        {[[200, 14], [222, 40], [186, 30], [232, 92], [208, 116], [20, 110], [44, 128]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.3} fill={C.white.light} opacity={0.8} />
        ))}
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2
          return (
            <line key={i} x1={32 + Math.cos(a) * 20} y1={22 + Math.sin(a) * 20} x2={32 + Math.cos(a) * 27} y2={22 + Math.sin(a) * 27} stroke={C.yellow.base} strokeWidth={2.4} strokeLinecap="round" />
          )
        })}
        <circle cx={32} cy={22} r={16} fill={C.orange.base} />
        <circle cx={30} cy={20} r={12} fill={C.yellow.base} />
        <path d="M54 14 Q96 2 112 34 M56 28 Q88 30 102 48" fill="none" stroke={C.orange.base} strokeWidth={1.8} strokeDasharray="4 4" strokeLinecap="round" />
        {[1.5, 7.5].map((x) => (
          <g key={x}>
            <line x1={u(x) + 20} y1={p(8) + 2} x2={u(x) + 20} y2={p(11) - 2} stroke={C.blue.dark} strokeWidth={1} />
            <line x1={u(x) + 40} y1={p(8) + 2} x2={u(x) + 40} y2={p(11) - 2} stroke={C.blue.dark} strokeWidth={1} />
            <line x1={u(x) + 2} y1={p(9.5)} x2={u(x) + 58} y2={p(9.5)} stroke={C.blue.dark} strokeWidth={1} />
          </g>
        ))}
        <rect x={90} y={p(9.5) - 2} width={10} height={4} fill={C.lightGray.base} />
        <rect x={140} y={p(9.5) - 2} width={10} height={4} fill={C.lightGray.base} />
        <path d="M108 50 Q100 32 118 26 Q122 42 108 50 Z" fill={C.lightGray.light} stroke={SEAM} strokeWidth={1} />
        <line x1={112} y1={40} x2={104} y2={30} stroke={C.lightGray.dark} strokeWidth={1.2} />
        <circle cx={128} cy={70} r={3} fill={C.red.base} />
      </g>
    ),
  },

  /* Research page: a desk with a monitor charting price against NAV, notebooks, a magnifying glass */
  researchDesk: {
    cols: 14,
    rows: 13,
    backdrop: sky(14, 13),
    bricks: [
      { x: 0, y: 12, w: 14, h: 1, c: 'lightGray' },
      { x: 1, y: 8, w: 1, h: 4, c: 'brown' },
      { x: 9.5, y: 8, w: 3, h: 4, c: 'tan' },
      { x: 0.5, y: 7, w: 13, h: 1, c: 'brown' },
      { x: 2.9, y: 6, w: 2.2, h: 1, c: 'darkGray', studs: false },
      { x: 3.6, y: 5, w: 0.8, h: 1, c: 'darkGray', studs: false },
      { x: 1, y: 0.5, w: 6, h: 4.5, c: 'black', studs: false },
      // a manila folder and a notebook, stacked
      { x: 7.6, y: 6.4, w: 3, h: 0.6, c: 'tan', studs: false },
      { x: 7.9, y: 5.8, w: 2.4, h: 0.6, c: 'blue', studs: false },
      // pencil cup
      { x: 12, y: 5.5, w: 1, h: 1.5, c: 'red', studs: false },
    ],
    decor: (
      <g>
        {/* screen: market price dips under NAV, then the two lines meet again */}
        <rect x={24} y={8} width={112} height={28} rx={2} fill="#CFE0F2" />
        <path d="M30 13 V32 H130" fill="none" stroke={C.darkGray.light} strokeWidth={1} />
        <path d="M32 19 C48 18 60 17 74 18 C90 19 104 20 128 21 L128 21 C106 23 96 30 84 30 C70 30 62 21 32 19 Z" fill={C.red.light} opacity={0.22} />
        <path d="M32 19 C48 18 60 17 74 18 C90 19 104 20 128 21" fill="none" stroke={C.blue.base} strokeWidth={2} strokeLinecap="round" />
        <path d="M32 19 C62 21 70 30 84 30 C96 30 106 23 128 21" fill="none" stroke={C.red.base} strokeWidth={2} strokeLinecap="round" strokeDasharray="0" />
        <circle cx={84} cy={30} r={2} fill={C.red.base} />
        <path d="M28 8 l12 0 l-8 28 l-4 0 z" fill={C.white.light} opacity={0.25} />

        {/* notebook spine and pages edge */}
        <rect x={u(7.9) + 3} y={p(5.8) + 1.4} width={u(2.4) - 6} height={1.4} fill={C.white.light} opacity={0.8} />

        {/* magnifying glass resting against the stack */}
        <line x1={238} y1={55} x2={225} y2={44} stroke={C.darkBrown.base} strokeWidth={4} strokeLinecap="round" />
        <circle cx={219} cy={38} r={8} fill="#CFE0F2" fillOpacity={0.75} stroke={C.darkGray.base} strokeWidth={3} />
        <path d="M214 35 A6 6 0 0 1 219 32" fill="none" stroke={C.white.light} strokeWidth={1.4} strokeLinecap="round" />

        {/* pencils */}
        <line x1={246} y1={44} x2={244} y2={34} stroke={C.yellow.base} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={252} y1={44} x2={255} y2={36} stroke={C.blue.base} strokeWidth={2.6} strokeLinecap="round" />

        {/* drawer fronts */}
        <line x1={u(9.5) + 3} y1={p(10)} x2={u(12.5) - 3} y2={p(10)} stroke={C.tan.dark} strokeWidth={1.2} />
        <rect x={u(11) - 6} y={p(9) - 1} width={12} height={3} rx={1.5} fill={C.darkGray.base} />
        <rect x={u(11) - 6} y={p(11) - 1} width={12} height={3} rx={1.5} fill={C.darkGray.base} />
      </g>
    ),
  },
}

interface SceneArtProps {
  scene: SceneKey
  label: string
  className?: string
}

export function SceneArt({ scene, label, className }: SceneArtProps) {
  const s = SCENES[scene]
  return (
    <BrickScene cols={s.cols} rows={s.rows} bricks={s.bricks} label={label} backdrop={s.backdrop} className={className}>
      {s.decor}
    </BrickScene>
  )
}
