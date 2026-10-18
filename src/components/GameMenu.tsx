import { useEffect, useState } from 'react'
import { ProjectGrid } from './ProjectGrid'
import { useIsMobile } from '../hooks/useIsMobile'

type Tab = 'PROJECTS' | 'CERTIFICATIONS' | 'BLOGS' | 'ABOUT'

const EXTERNAL_LINKS = [
  { label: 'LINKEDIN', href: 'https://linkedin.com/in/vijitkohli' },
  { label: 'GITHUB', href: 'https://github.com/vijitkohli' },
]

function NavItem({
  label,
  active,
  onClick,
  paddingLeft,
  mobile,
}: {
  label: string
  active: boolean
  onClick: () => void
  paddingLeft: number
  mobile?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ paddingLeft }}
      className={`flex cursor-pointer items-center gap-2 pr-20 text-left uppercase tracking-wider transition-colors ${
        mobile ? 'text-[38px] leading-11' : 'text-[clamp(22px,calc(3.6vw-9px),54px)] leading-[1.11]'
      } ${active ? 'text-rdr-cream' : 'text-rdr-dark hover:text-rdr-cream/75'}`}
    >
      {label}
    </button>
  )
}

function SidebarTexture() {
  return (
    <>
      <div
        className="pointer-events-none absolute z-0 opacity-40"
        style={{
          inset: '-10%',
          backgroundImage: 'url(/menu_paint_stroke_bordered.png)',
          backgroundRepeat: 'repeat',
          backgroundSize: '100% 100%',
          transform: 'rotate(-10deg)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-50"
        style={{
          backgroundImage: 'url(/sidebar_holes.png)',
          backgroundRepeat: 'repeat',
          backgroundSize: '60% 10%',
        }}
      />
    </>
  )
}

export default function GameMenu() {
  const [activeTab, setActiveTab] = useState<Tab>('PROJECTS')
  const [menuOpen, setMenuOpen] = useState(false)
  const isMobile = useIsMobile()

  // Force-close the mobile overlay if the viewport crosses back to desktop
  // (e.g. rotating a foldable, or resizing a window) so it can't get stuck.
  useEffect(() => {
    if (!isMobile) setMenuOpen(false)
  }, [isMobile])

  // Scroll-lock while the mobile nav overlay is open.
  useEffect(() => {
    if (!menuOpen) return
    const prevBody = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevBody
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const selectTab = (tab: Tab) => {
    setActiveTab(tab)
    setMenuOpen(false)
  }

  return (
    <div
      className={`relative flex h-screen w-screen overflow-hidden bg-rdr-dark mobile:h-dvh ${
        isMobile ? 'flex-col' : 'flex-row'
      }`}
    >
      {/* Background image — right 80% on desktop, full-bleed + dimmed on mobile */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-[80%] bg-cover bg-center mobile:inset-0 mobile:w-full"
        style={{ backgroundImage: 'url(/rdr2_bg_upscaled.jpg)' }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 hidden mobile:block"
        style={{ backgroundColor: 'rgba(2,0,2,0.6)' }}
      />

      {!isMobile && (
        <>
          {/* Angled left sidebar (desktop only) */}
          <aside
            className="relative z-10 flex w-[28%] min-w-65 flex-col gap-1 bg-rdr-red/90 py-12 pl-10"
            style={{
              clipPath: 'polygon(0 0, 75% 0, 100% 100%, 0 100%)',
              backgroundImage:
                'linear-gradient(135deg, rgba(2,0,2,0.3) 0%, rgba(2,0,2,0) 50%, rgba(255,42,26,0.25) 100%)',
            }}
          >
            <SidebarTexture />
            <div className="relative z-10 mb-8 pr-20 text-[clamp(18px,calc(2.6vw-5px),36px)] uppercase tracking-widest text-rdr-cream/70">
              Vijit Kohli
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-center">
              <NavItem
                label="PROJECTS"
                active={activeTab === 'PROJECTS'}
                paddingLeft={0}
                onClick={() => selectTab('PROJECTS')}
              />

              <NavItem
                label="CERTIFICATIONS"
                active={activeTab === 'CERTIFICATIONS'}
                paddingLeft={5}
                onClick={() => selectTab('CERTIFICATIONS')}
              />
              <NavItem
                label="BLOGS"
                active={activeTab === 'BLOGS'}
                paddingLeft={10}
                onClick={() => selectTab('BLOGS')}
              />
              <NavItem
                label="ABOUT"
                active={activeTab === 'ABOUT'}
                paddingLeft={15}
                onClick={() => selectTab('ABOUT')}
              />

              {EXTERNAL_LINKS.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ paddingLeft: 20 + i * 5 }}
                  className="cursor-pointer pr-20 text-[54px] leading-15 uppercase tracking-wider text-rdr-dark hover:text-rdr-cream/75"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </aside>

          {/* Rough painted seam where sidebar meets background (desktop only) */}
          <div
            className="pointer-events-none absolute z-20 opacity-90"
            style={{
              left: '25.55%',
              top: '-30%',
              width: '20vw',
              height: '160%',
              transform: 'translateX(-50%) rotate(-6deg)',
              backgroundImage: 'url(/border-stroke-seam.png)',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              backgroundSize: '180px 100%',
            }}
          />
        </>
      )}

      {isMobile && (
        <>
          {/* Mobile top bar */}
          <div
            className="relative z-30 flex items-center justify-between border-b border-rdr-red/60 bg-rdr-dark/70 px-5"
            style={{
              paddingTop: 'calc(env(safe-area-inset-top) + 14px)',
              paddingBottom: '14px',
            }}
          >
            <span className="text-[20px] uppercase tracking-widest text-rdr-cream/70">
              Vijit Kohli
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex cursor-pointer flex-col gap-1.5 p-2"
            >
              <span className="block h-0.5 w-7 bg-rdr-cream" />
              <span className="block h-0.5 w-7 bg-rdr-cream" />
              <span className="block h-0.5 w-7 bg-rdr-cream" />
            </button>
          </div>

          {/* Mobile nav overlay */}
          {menuOpen && (
            <div
              className="animate-fade-in fixed inset-0 z-50 flex"
              style={{ backgroundColor: 'rgba(2,0,2,0.6)' }}
              onClick={() => setMenuOpen(false)}
            >
              {/* Angled red panel — narrow at top, full-width at bottom, same taper as desktop sidebar */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex h-full w-full flex-col gap-1 bg-rdr-red/95 pl-10"
                style={{
                  clipPath: 'polygon(0 0, 75% 0, 100% 100%, 0 100%)',
                  backgroundImage:
                    'linear-gradient(135deg, rgba(2,0,2,0.3) 0%, rgba(2,0,2,0) 50%, rgba(255,42,26,0.25) 100%)',
                  paddingTop: 'calc(env(safe-area-inset-top) + 72px)',
                  paddingBottom: 'calc(env(safe-area-inset-bottom) + 24px)',
                }}
              >
                <SidebarTexture />

                <div className="relative z-10 flex flex-1 flex-col justify-center">
                  <NavItem
                    mobile
                    label="PROJECTS"
                    active={activeTab === 'PROJECTS'}
                    paddingLeft={0}
                    onClick={() => selectTab('PROJECTS')}
                  />
                  <NavItem
                    mobile
                    label="CERTIFICATIONS"
                    active={activeTab === 'CERTIFICATIONS'}
                    paddingLeft={5}
                    onClick={() => selectTab('CERTIFICATIONS')}
                  />
                  <NavItem
                    mobile
                    label="BLOGS"
                    active={activeTab === 'BLOGS'}
                    paddingLeft={10}
                    onClick={() => selectTab('BLOGS')}
                  />
                  <NavItem
                    mobile
                    label="ABOUT"
                    active={activeTab === 'ABOUT'}
                    paddingLeft={15}
                    onClick={() => selectTab('ABOUT')}
                  />

                  {EXTERNAL_LINKS.map((link, i) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ paddingLeft: 20 + i * 5 }}
                      className="cursor-pointer pr-20 text-[38px] leading-11 uppercase tracking-wider text-rdr-dark hover:text-rdr-cream/75"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Header — sits above the panel's clip-path, always fully visible */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6"
                style={{ paddingTop: 'calc(env(safe-area-inset-top) + 20px)' }}
              >
                <span className="text-[22px] uppercase tracking-widest text-rdr-cream/70">
                  Vijit Kohli
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="cursor-pointer p-2 opacity-80"
                >
                  <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
                    <line x1="2" y1="2" x2="18" y2="18" stroke="var(--color-rdr-cream)" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="18" y1="2" x2="2" y2="18" stroke="var(--color-rdr-cream)" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Content window */}
      <main className="relative z-10 flex-1 overflow-hidden">
        {activeTab === 'PROJECTS' ? (
          <ProjectGrid />
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-[72px] uppercase tracking-wide text-rdr-dim mobile:text-[32px]">
              [CONTENT WINDOW: {activeTab}]
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
