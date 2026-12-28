import type { ReactNode } from 'react'

interface PanelProps {
  id?: string
  /** Text on the header tile. Leave it out for a frame without a header (the builder profile). */
  label?: string
  /** Render the label as the section's h2 (default) or as plain text */
  labelIsHeading?: boolean
  /** Without a heading label, the id of the element that names the section */
  labelledBy?: string
  meta?: ReactNode
  children: ReactNode
  className?: string
  /** Frame color: deep blue (default) or golden yellow */
  tone?: 'blue' | 'yellow'
}

/** Layered display frame: colored outer plate, slightly lighter inner plate, paper-white board. */
export function Panel({ id, label, labelIsHeading = true, labelledBy, meta, children, className = '', tone = 'blue' }: PanelProps) {
  const headingId = id ? `${id}-title` : undefined
  const Label = labelIsHeading ? 'h2' : 'p'
  return (
    <section
      id={id}
      className={`panel panel--${tone}${label ? '' : ' panel--bare'} ${className}`}
      aria-labelledby={label && labelIsHeading ? headingId : labelledBy}
    >
      <div className="panel__inner">
        {label && (
          <header className="panel__bar">
            <Label id={headingId} className="panel__tag">
              {label}
            </Label>
            {meta && <div className="panel__meta">{meta}</div>}
          </header>
        )}
        <div className="panel__board">{children}</div>
      </div>
    </section>
  )
}
