import { Panel } from '../components/Panel'
import { Link } from '../components/Link'

export function NotFound() {
  return (
    <Panel id="missing" label="Missing piece">
      <div className="notfound">
        <p className="lede">This page isn’t part of the set. The link may be old or mistyped.</p>
        <Link to="/" className="brick-btn">
          Back to the builder profile
        </Link>
      </div>
    </Panel>
  )
}
