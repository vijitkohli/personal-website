import type { ReactNode } from 'react'
import { PROJECTS, type ProjectData } from '../data/projects'

function opening(text: string, count = 1) {
  return text
    .split('\n')
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, count)
    .join('\n\n')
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
          <p
            className="line-clamp-8 pr-0 text-[15px] leading-[1.45] font-normal whitespace-pre-line @[42rem]:pr-5 @[42rem]:text-[16px]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {opening(project.description, 2)}
          </p>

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
            <img src={project.image} alt="" className="plate h-full w-full object-cover object-center" />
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
      <div className="relative aspect-[16/10] w-full @[42rem]:aspect-auto @[42rem]:h-full">
        {isLocalImage(project.image) && (
          <div className="halftone absolute inset-0">
            <img src={project.image} alt="" className="plate h-full w-full object-cover object-top" />
          </div>
        )}
        <div
          className="absolute inset-x-0 bottom-0 border-t px-4 py-3"
          style={{ backgroundColor: 'var(--color-paper)', borderColor: 'var(--color-ink-warm)' }}
        >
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
          <p
            className="mt-2 line-clamp-3 text-[14px] leading-[1.4] font-normal @[42rem]:line-clamp-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {opening(project.description)}
          </p>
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
    <div className="flex h-full flex-col overflow-auto px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="issue @container relative flex min-h-full w-full flex-1 flex-col">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <filter id="rough-issue" x="-3%" y="-3%" width="106%" height="106%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: 'var(--color-paper)',
            filter: 'url(#rough-issue)',
            boxShadow: '8px 14px 32px rgba(0,0,0,0.5)',
          }}
        />
        <div className="paper-grain pointer-events-none absolute inset-0" />

        <div className="relative z-10 grid min-h-full flex-1 grid-cols-1 @[42rem]:min-h-0 @[42rem]:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] @[42rem]:grid-rows-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div className="min-w-0 border-b @[42rem]:min-h-0 @[42rem]:border-r" style={{ borderColor: 'var(--color-ink-warm)' }}>
            <Lead project={lead} onOpen={onOpen} />
          </div>
          <div className="min-w-0 border-b @[42rem]:min-h-0" style={{ borderColor: 'var(--color-ink-warm)' }}>
            <Brief project={brief} onOpen={onOpen} />
          </div>
          <div className="min-w-0 border-b @[42rem]:min-h-0 @[42rem]:border-r @[42rem]:border-b-0" style={{ borderColor: 'var(--color-ink-warm)' }}>
            <Picture project={picture} onOpen={onOpen} />
          </div>
          <div className="min-w-0 @[42rem]:min-h-0">
            <Listings project={listings} onOpen={onOpen} />
          </div>
        </div>
      </div>
    </div>
  )
}
