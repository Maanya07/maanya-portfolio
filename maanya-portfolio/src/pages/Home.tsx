import { useRef, useState } from 'react'
import { projects as allProjects } from '../data/projects'
import { ProfileCard } from '../components/ProfileCard'
import { Experience } from '../components/Experience'
import { Inventory } from '../components/Inventory'
import { Panel } from '../components/Panel'
import { VendingMachine } from '../components/VendingMachine'
import { Kit } from '../components/Kit'

// Drafts stay in the data file but are hidden until they're ready.
const projects = allProjects.filter((p) => p.status === 'ready')
const firstReady = projects[0]

/** Home: builder profile, experience station, Kit-O-Matic, parts inventory. */
export function Home() {
  const [selectedId, setSelectedId] = useState(firstReady.id)
  const [pressed, setPressed] = useState(false)
  const kitRef = useRef<HTMLDivElement>(null)
  const project = projects.find((p) => p.id === selectedId) ?? firstReady

  function select(id: string) {
    setSelectedId(id)
    setPressed(true)
    // On narrow screens the kit sits below the machine, so bring it into view after the drop.
    if (window.matchMedia('(max-width: 900px)').matches) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.setTimeout(
        () => kitRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }),
        reduce ? 0 : 650,
      )
    }
  }

  return (
    <>
      <ProfileCard />
      <Experience />

      <Panel id="projects" label="Projects" meta={<span>Press a slot to dispense a kit</span>}>
        <div className="projects">
          <VendingMachine projects={projects} selectedId={selectedId} onSelect={select} />
          <div ref={kitRef} className="projects__kit">
            <Kit key={project.id} project={project} animate={pressed} />
          </div>
        </div>
      </Panel>

      <Inventory />
    </>
  )
}
