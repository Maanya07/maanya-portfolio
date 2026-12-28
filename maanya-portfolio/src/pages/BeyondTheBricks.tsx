import { Panel } from '../components/Panel'
import { Brick } from '../components/bricks/Brick'
import { readyInterests } from '../interests'
import './BeyondTheBricks.css'

/** Beyond the Bricks: personal interests, one interactive section each (see src/interests/). */
export function BeyondTheBricks() {
  return (
    <Panel id="beyond-the-bricks" label="Beyond the Bricks">
      <p className="lede">Some of the things I love when I’m away from my keyboard.</p>

      {readyInterests.map(({ id, title, intro, brick, Section }) => (
        <section key={id} id={id} className="interest" aria-labelledby={`${id}-title`}>
          <header className="interest__head">
            <h3 id={`${id}-title`} className="interest__title">
              <svg className="interest__brick" viewBox="0 -6 40 30" aria-hidden="true">
                <Brick x={0} y={0} w={2} h={3} c={brick} />
              </svg>
              {title}
            </h3>
            {intro && <p className="interest__intro">{intro}</p>}
          </header>
          <Section />
        </section>
      ))}
    </Panel>
  )
}
