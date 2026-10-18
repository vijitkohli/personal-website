import { useEffect, useRef } from 'react'
import type { ProjectData } from '../data/projects'

function realHref(url?: string) {
  if (!url || url === '#') return undefined
  if (url.startsWith('https://') || url.startsWith('http://')) return url
  return undefined
}

export function CardView({
  project,
  onClose,
}: {
  project: ProjectData
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = `story-title-${project.id}`
  const live = realHref(project.liveUrl)
  const source = realHref(project.sourceUrl)

  useEffect(() => {
    const panel = panelRef.current
    closeRef.current?.focus()
    if (!panel) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    panel.addEventListener('keydown', onKey)
    return () => panel.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div
      onClick={onClose}
      className="animate-fade-in fixed inset-0 z-100 flex items-center justify-center p-8 mobile:p-3"
      style={{ backgroundColor: 'rgba(2,0,2,0.92)', backdropFilter: 'blur(6px)' }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full max-h-[88vh] w-full max-w-7xl flex-col overflow-hidden"
        style={{ backgroundColor: 'var(--color-paper)', boxShadow: '0 18px 48px rgba(0,0,0,0.55)' }}
      >
        {/* All content */}
        <div className="relative flex h-full flex-col overflow-hidden">

          {/* Masthead */}
          <div className="relative border-b-4 px-10 pt-5 pb-4" style={{ borderColor: 'var(--color-ink-warm)' }}>
            {/* Close button — absolute top-right */}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute top-3 right-4 flex h-11 w-11 cursor-pointer items-center justify-center opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ outlineColor: 'var(--color-ink-warm)' }}
              aria-label="Close"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <line x1="2" y1="2" x2="18" y2="18" stroke="var(--color-ink-warm)" strokeWidth="2.5" strokeLinecap="round"/>
                <line x1="18" y1="2" x2="2" y2="18" stroke="var(--color-ink-warm)" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Masthead title */}
            <h2
              id={titleId}
              className="text-center text-[52px] uppercase leading-none tracking-widest mobile:text-[34px]"
              style={{ color: 'var(--color-ink-warm)' }}
            >
              {project.title}
            </h2>

            {/* Deck line */}
            {project.tagline && (
              <p
                className="mt-2 text-center text-[16px] italic"
                style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink-soft)' }}
              >
                "{project.tagline}"
              </p>
            )}

          </div>

          {/* Body */}
          <div className="custom-scrollbar flex flex-1 overflow-hidden mobile:flex-col mobile:overflow-y-auto">

            {/* Left col — photo + dispatch box */}
            <div className="custom-scrollbar flex flex-[1.2] flex-col overflow-y-auto border-r-2 p-8 mobile:overflow-visible mobile:border-r-0 mobile:border-b-2 mobile:p-5" style={{ borderColor: 'var(--color-ink-warm)' }}>

              {/* Ink-printed photo */}
              <div className="relative mx-auto mb-6 w-fit max-w-full" style={{ border: '3px solid var(--color-ink-warm)' }}>
                <img
                  src={project.modalImage ?? project.image}
                  alt={project.title}
                  className="block max-h-[28vh] max-w-full"
                />
                <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 24px rgba(28,22,16,0.4)' }} />
              </div>

              {/* Extra screenshots */}
              {project.screenshots && project.screenshots.length > 0 && (
                <div className="mb-6 grid grid-cols-2 gap-2">
                  {project.screenshots.map((src, i) => (
                    <div key={i} className="relative" style={{ border: '2px solid var(--color-ink-warm)' }}>
                      <img
                        src={src}
                        alt={`${project.title} plate ${i + 1}`}
                        className="w-full object-cover"
                        style={{ filter: 'grayscale(1) sepia(0.35) contrast(1.1) brightness(0.92)', maxHeight: '12vh' }}
                      />
                      <p
                        className="py-0.5 text-center text-[9px] uppercase tracking-widest"
                        style={{ color: 'var(--color-ink-soft)', fontFamily: 'var(--font-serif)', backgroundColor: 'var(--color-paper-dark)' }}
                      >
                        Plate {i + 1}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {(live || source) && (
              <div className="mt-auto flex gap-3 pt-6">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-18 flex-1 items-center justify-center gap-3 border-2 px-4 text-center transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 mobile:min-h-14 mobile:gap-2 mobile:px-2"
                    style={{
                      borderColor: 'var(--color-rdr-red)',
                      backgroundColor: 'var(--color-rdr-red)',
                      color: 'var(--color-rdr-cream)',
                      outlineColor: 'var(--color-ink-warm)',
                    }}
                  >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="mobile:h-4 mobile:w-4">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
                    </svg>
                    <div className="flex flex-col">
                      <span className="text-[16px] uppercase tracking-widest mobile:text-[10px]" style={{ fontFamily: 'var(--font-serif)' }}>
                        Live Site
                      </span>
                    </div>
                  </a>
                )}
                {source && (
                  <a
                    href={source}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-18 flex-1 items-center justify-center gap-3 border-2 border-ink-warm px-4 text-center text-ink-warm transition-colors duration-200 hover:bg-ink-warm hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-warm mobile:min-h-14 mobile:gap-2 mobile:px-2"
                  >
                    <svg width="26" height="26" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="mobile:h-4 mobile:w-4">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/>
                    </svg>
                    <div className="flex flex-col">
                      <span className="text-[16px] uppercase tracking-widest mobile:text-[10px]" style={{ fontFamily: 'var(--font-serif)' }}>
                        Source Code
                      </span>
                    </div>
                  </a>
                )}
              </div>
              )}
            </div>

            {/* Right col — article + CTAs */}
            <div className="custom-scrollbar flex flex-1 flex-col overflow-y-auto p-8 mobile:overflow-visible mobile:p-5" style={{ backgroundColor: 'var(--color-paper)' }}>

              {/* Kicker */}
              <span
                className="mb-2 block text-[18px] uppercase tracking-[0.15em]"
                style={{ color: 'var(--color-ink-warm)', fontFamily: 'var(--font-serif)' }}
              >
                Technical Briefing
              </span>

              {/* Article body */}
              <div
                className="drop-cap text-[19px] leading-relaxed whitespace-pre-line mobile:text-[14px]"
                style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink-warm)', textAlign: 'left' }}
              >
                {project.description}
              </div>

              {/* Technologies */}
              <div className="mt-auto flex min-h-18 items-center justify-center border-2 px-5" style={{ borderColor: 'var(--color-ink-warm)' }}>
                <div className="flex flex-wrap content-center items-center justify-center gap-x-3 gap-y-1 text-center text-[14px] uppercase tracking-widest mobile:text-[11px]" style={{ color: 'var(--color-ink-warm)', fontFamily: 'var(--font-serif)' }}>
                  {project.tech.map((tag, i) => (
                    <span key={tag} className="flex items-center gap-x-3">
                      {i > 0 && <span style={{ color: 'var(--color-ink-soft)' }}>•</span>}
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
