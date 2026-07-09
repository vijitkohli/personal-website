import type { ProjectData } from '../data/projects'

export function ProjectCard({
  project,
  onClick,
}: {
  project: ProjectData
  onClick: (project: ProjectData) => void
}) {
  return (
    <div
      onClick={() => onClick(project)}
      className="group relative cursor-pointer mobile:min-h-[62vh]"
    >
      {/* Paper background with rough torn SVG filter */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id={`rough-${project.id}`} x="-3%" y="-3%" width="106%" height="106%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Torn paper layer — filtered, bg only */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundColor: 'var(--color-paper)',
          filter: `url(#rough-${project.id})`,
          boxShadow: 'inset 0 0 30px rgba(184,164,124,0.5)',
        }}
      />

      {/* Grain overlay */}
      <div className="paper-grain absolute inset-0 z-0" />

      {/* Content — crisp, above filtered paper */}
      <div className="relative z-10 flex h-full flex-col p-5">

        {/* Kicker row */}
        <div className="mb-2 flex items-baseline border-b-2 border-ink-warm pb-1" style={{ borderColor: 'var(--color-ink-warm)' }}>
          <span
            className="text-[15px] uppercase tracking-[0.12em]"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-rdr-red)' }}
          >
            {project.category}
          </span>
        </div>

        {/* Headline */}
        <h3
          className="mb-3 text-[32px] uppercase leading-none tracking-wide"
          style={{ color: 'var(--color-ink-warm)' }}
        >
          {project.title}
        </h3>

        {/* Ink-printed photo block */}
        <div className="halftone relative mb-3 flex-1 overflow-hidden" style={{ border: '3px solid var(--color-ink-warm)' }}>
          {/* Photo — greyscale by default, hint of colour on hover */}
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-contain object-top transition-all duration-200 ease-in-out"
            style={{
              filter: 'grayscale(1) sepia(0.4) contrast(1.15) brightness(0.92) saturate(0.2)',
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLImageElement).style.filter =
                'grayscale(0) sepia(0) contrast(1.05) brightness(1) saturate(1.1)'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLImageElement).style.filter =
                'grayscale(1) sepia(0.4) contrast(1.15) brightness(0.92) saturate(0.2)'
            }}
          />
          {/* Mat border tint */}
          <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 20px rgba(28,22,16,0.4)' }} />
        </div>

        {/* Caption strip */}
        <div
          className="border-t pt-2 text-center text-[10px] uppercase tracking-[0.2em] italic"
          style={{ borderColor: 'var(--color-ink-soft)', color: 'var(--color-ink-soft)', fontFamily: 'var(--font-serif)' }}
        >
          {project.tagline ?? project.category}
        </div>
      </div>
    </div>
  )
}
