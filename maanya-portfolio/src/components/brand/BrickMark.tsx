import { useId } from 'react'
import { BRICK_TONES, brickShape, type BrickToneName } from './brickGeometry'

interface BrickMarkProps {
  tone?: BrickToneName
  /** studs across and studs back */
  studs?: [number, number]
  /** the cream </> printed on the front, as on the minifigure's badge */
  print?: boolean
  shadow?: boolean
  tilt?: number
  className?: string
}

/** The site's logo: a matte red 2x2 brick with the minifigure's </> printed on it. */
export function BrickMark({ tone = 'red', studs = [2, 2], print = false, shadow = true, tilt, className }: BrickMarkProps) {
  const t = BRICK_TONES[tone]
  const s = brickShape(studs[0], studs[1], tilt ?? -7)
  const grad = `stud-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const face = (points: string, color: string) => (
    <polygon points={points} fill={color} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
  )

  return (
    <svg className={className} viewBox={s.viewBox} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={grad} x1="0" x2="1">
          <stop offset="0.35" stopColor={t.studSide} />
          <stop offset="0.75" stopColor={t.studSideLo} />
        </linearGradient>
      </defs>
      {shadow && <ellipse className="brickmark__shadow" cx={s.shadow.cx} cy={s.shadow.cy} rx={s.shadow.rx} ry={s.shadow.ry} />}
      <g transform={`rotate(${s.tilt} ${s.cx} ${s.cy})`}>
        {face(s.side, t.side)}
        {face(s.front, t.front)}
        {face(s.top, t.top)}
        <path d={`M${s.edge[0].join(',')} L${s.edge[1].join(',')}`} stroke={t.edge} strokeWidth={1.2} strokeLinecap="round" />
        {s.studs.map((stud, i) => (
          <g key={i}>
            <path d={stud.side} fill={`url(#${grad})`} />
            <ellipse
              cx={stud.top.cx}
              cy={stud.top.cy}
              rx={s.ellipse.rx}
              ry={s.ellipse.ry}
              transform={`rotate(${s.ellipse.rot} ${stud.top.cx} ${stud.top.cy})`}
              fill={t.studTop}
            />
          </g>
        ))}
        {print && (
          <path d={s.print} fill="none" stroke={t.print} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>
    </svg>
  )
}
