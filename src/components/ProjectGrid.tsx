import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { PROJECTS, type ProjectData } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { CardView } from './CardView'

export function ProjectGrid() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(
    null,
  )
  const isModalOpen = selectedProject !== null

  // Scroll-lock + Escape-to-close while modal open.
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

  return (
    <div
      className={`flex h-full w-full ${isModalOpen ? 'overflow-hidden' : 'overflow-y-auto'}`}
    >
      {/* 2 cols, each row ~half the viewport -> exactly 4 fill screen, scroll for more */}
      <div className="m-auto grid w-full max-w-[81%] grid-cols-2 auto-rows-[calc(40.5vh-1.5rem)] gap-4 p-6 mobile:max-w-full mobile:grid-cols-1 mobile:auto-rows-auto mobile:p-4">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={setSelectedProject}
          />
        ))}
      </div>

      {isModalOpen &&
        createPortal(
          <CardView
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />,
          document.body,
        )}
    </div>
  )
}
