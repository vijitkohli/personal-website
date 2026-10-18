import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { type ProjectData } from '../data/projects'
import { FrontPage } from './FrontPage'
import { CardView } from './CardView'

export function ProjectGrid() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null)
  const isModalOpen = selectedProject !== null
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const wasOpen = useRef(false)

  const openProject = (project: ProjectData, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setSelectedProject(project)
  }

  useEffect(() => {
    if (!isModalOpen) return
    const prevBody = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevBody
      window.removeEventListener('keydown', onKey)
    }
  }, [isModalOpen])

  useEffect(() => {
    if (wasOpen.current && !isModalOpen) triggerRef.current?.focus()
    wasOpen.current = isModalOpen
  }, [isModalOpen])

  return (
    <div className="h-full" inert={isModalOpen || undefined}>
      <FrontPage onOpen={openProject} />
      {selectedProject &&
        createPortal(
          <CardView project={selectedProject} onClose={() => setSelectedProject(null)} />,
          document.body,
        )}
    </div>
  )
}
