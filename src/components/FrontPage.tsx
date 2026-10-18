import type { ReactNode } from 'react'
import { PROJECTS, type ProjectData } from '../data/projects'
import { Sheet } from './Sheet'

function paragraphs(text: string, count: number) {
  return text
    .split('\n')
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, count)
}

function isLocalImage(src: string) {
  return src.startsWith('/')
}

function Folio({ project }: { project: ProjectData }) {
  return (
    <div
      className="mt-auto flex items-baseline justify-between gap-4 border-t pt-2 text-[13px] leading-none font-normal"
      style={{ borderColor: 'var(--color-ink-warm)', fontFamily: 'var(--font-serif)' }}
    >
      <span>{project.category}</span>
      <span>{project.year}</span>
    </div>
  )
}

function StoryButton({
  project,
  onOpen,
  className,
  children,
}: {
  project: ProjectData
  onOpen: (project: ProjectData, trigger: HTMLButtonElement) => void
  className?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className={`story group ${className ?? ''}`}
      onClick={(event) => onOpen(project, event.currentTarget)}
      aria-label={`Open ${project.title}, ${project.category}`}
    >
      {children}
    </button>
  )
}

function Lead({
  project,
  onOpen,
}: {
  project: ProjectData
  onOpen: (project: ProjectData, trigger: HTMLButtonElement) => void
}) {
  const photo = isLocalImage(project.image) ? project.image : null

  return (
    <StoryButton project={project} onOpen={onOpen} className="h-auto @[42rem]:h-full">
      <div className="flex h-full min-h-0 flex-col px-4 pt-4 pb-3 @[42rem]:px-5 @[42rem]:pt-5">
        <h1 className="text-[clamp(2.6rem,6cqi,5.25rem)] leading-[0.86] tracking-[0.03em] uppercase text-balance">
          {project.title}
        </h1>
        <div className="mt-3 mb-3 flex w-full max-w-[14rem] flex-col gap-[3px]" aria-hidden="true">
          <div className="h-[3px] bg-rdr-red" />
          <div className="h-px" style={{ backgroundColor: 'var(--color-ink-warm)' }} />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 @[42rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div
            className="pr-0 text-[15px] leading-[1.5] font-normal @[42rem]:column-run @[42rem]:min-h-0 @[42rem]:overflow-hidden @[42rem]:pr-6 @[42rem]:text-[clamp(15px,calc(0.6rem+0.55cqi),18px)]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {paragraphs(project.description, 4).map((text, i) => (
              <p key={i} className={`max-w-[62ch] ${i > 0 ? 'mt-[0.75em]' : ''} ${i > 1 ? 'hidden @[42rem]:block' : ''}`}>
                {text}
              </p>
            ))}
          </div>

          {photo ? (
            <div className="halftone relative mt-4 min-h-40 overflow-hidden border @[42rem]:mt-0 @[42rem]:min-h-0" style={{ borderColor: 'var(--color-ink-warm)' }}>
              <img src={photo} alt="" className="plate h-full w-full object-cover object-center" />
            </div>
          ) : (
            <div
              className="mt-4 flex border-t pt-4 @[42rem]:mt-0 @[42rem]:h-full @[42rem]:items-center @[42rem]:border-t-0 @[42rem]:border-l @[42rem]:pt-0 @[42rem]:pl-6"
              style={{ borderColor: 'var(--color-ink-warm)' }}
            >
              <p
                className="text-[clamp(1.7rem,3.6cqi,2.75rem)] leading-[1.12] font-normal italic"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {project.tagline}
              </p>
            </div>
          )}
        </div>

        <Folio project={project} />
      </div>
    </StoryButton>
  )
}

function Brief({
  project,
  onOpen,
}: {
  project: ProjectData
  onOpen: (project: ProjectData, trigger: HTMLButtonElement) => void
}) {
  return (
    <StoryButton project={project} onOpen={onOpen} className="h-auto @[42rem]:h-full">
      <div className="flex h-full min-h-0 flex-col px-4 py-3 @[42rem]:px-4 @[42rem]:py-4">
        <h2 className="text-[clamp(1.7rem,3.2cqi,2.25rem)] leading-none tracking-[0.03em] uppercase">
          {project.title}
        </h2>
        {project.tagline && (
          <p
            className="mt-2 line-clamp-2 text-[15px] leading-snug font-normal italic"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {project.tagline}
          </p>
        )}
        {isLocalImage(project.image) && (
          <div
            className="halftone relative mt-3 aspect-video w-full overflow-hidden border @[42rem]:aspect-auto @[42rem]:min-h-0 @[42rem]:flex-1"
            style={{ borderColor: 'var(--color-ink-warm)' }}
          >
            <img src={project.image} alt="" className="plate h-full w-full object-cover object-top" />
          </div>
        )}
        <Folio project={project} />
      </div>
    </StoryButton>
  )
}

function Picture({
  project,
  onOpen,
}: {
  project: ProjectData
  onOpen: (project: ProjectData, trigger: HTMLButtonElement) => void
}) {
  return (
    <StoryButton project={project} onOpen={onOpen} className="h-auto @[42rem]:h-full">
      <div className="flex w-full flex-col @[42rem]:h-full">
        {isLocalImage(project.image) && (
          <div className="halftone relative aspect-[16/10] w-full overflow-hidden @[42rem]:aspect-auto @[42rem]:min-h-0 @[42rem]:flex-1">
            <img src={project.image} alt="" className="plate h-full w-full object-cover object-[left_top]" />
          </div>
        )}
        <div className="px-4 py-3">
          <h2 className="text-[clamp(1.35rem,2.4cqi,1.9rem)] leading-[0.95] tracking-[0.03em] text-balance uppercase">
            {project.title}
          </h2>
          <div
            className="mt-2 flex items-baseline justify-between gap-3 text-[13px] font-normal"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </div>
    </StoryButton>
  )
}

function Listings({
  project,
  onOpen,
}: {
  project: ProjectData
  onOpen: (project: ProjectData, trigger: HTMLButtonElement) => void
}) {
  return (
    <StoryButton project={project} onOpen={onOpen} className="h-auto @[42rem]:h-full">
      <div className="flex h-full min-h-0 flex-col">
        {isLocalImage(project.image) && (
          <div className="halftone relative h-32 w-full shrink-0 overflow-hidden border-b @[42rem]:h-[42%]" style={{ borderColor: 'var(--color-ink-warm)' }}>
            <img
              src={project.image}
              alt=""
              className="plate h-full w-full object-cover object-[center_36%]"
            />
          </div>
        )}
        <div className="flex min-h-0 flex-1 flex-col px-4 py-3 @[42rem]:py-3">
          <h2 className="text-[clamp(1.35rem,2.2cqi,1.75rem)] leading-none tracking-[0.03em] uppercase">
            {project.title}
          </h2>
          <div
            className="mt-2 mb-2 h-px w-full"
            style={{ backgroundColor: 'var(--color-ink-warm)' }}
            aria-hidden="true"
          />
          {project.tagline && (
            <p
              className="text-[15px] leading-snug font-normal italic"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {project.tagline}
            </p>
          )}

          <div
            className="mt-auto flex items-baseline justify-between gap-3 border-t pt-2 text-[13px] font-normal"
            style={{ borderColor: 'var(--color-ink-warm)', fontFamily: 'var(--font-serif)' }}
          >
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </div>
    </StoryButton>
  )
}

export function FrontPage({
  onOpen,
}: {
  onOpen: (project: ProjectData, trigger: HTMLButtonElement) => void
}) {
  const byId = Object.fromEntries(PROJECTS.map((project) => [project.id, project]))
  const lead = byId.focusforge
  const brief = byId['presto-frontend']
  const picture = byId['e2ee-chat']
  const listings = byId['climate-intelligence']

  if (!lead || !brief || !picture || !listings) return null

  return (
    <Sheet>
      <div className="relative z-10 grid min-h-full flex-1 grid-cols-1 pl-[calc(var(--tear-inset)-1rem)] @[42rem]:min-h-0 @[42rem]:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] @[42rem]:grid-rows-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <div className="min-w-0 border-b @[42rem]:mt-6 @[42rem]:mb-3 @[42rem]:ml-4 @[42rem]:min-h-0 @[42rem]:border-r" style={{ borderColor: 'var(--color-ink-warm)' }}>
          <Lead project={lead} onOpen={onOpen} />
        </div>
        <div className="min-w-0 border-b @[42rem]:mt-6 @[42rem]:mb-3 @[42rem]:mr-8 @[42rem]:min-h-0" style={{ borderColor: 'var(--color-ink-warm)' }}>
          <Brief project={brief} onOpen={onOpen} />
        </div>
        <div className="min-w-0 border-b @[42rem]:mb-7 @[42rem]:ml-4 @[42rem]:min-h-0 @[42rem]:border-r @[42rem]:border-b-0" style={{ borderColor: 'var(--color-ink-warm)' }}>
          <Picture project={picture} onOpen={onOpen} />
        </div>
        <div className="min-w-0 @[42rem]:mb-7 @[42rem]:mr-8 @[42rem]:min-h-0">
          <Listings project={listings} onOpen={onOpen} />
        </div>
      </div>
    </Sheet>
  )
}
