import { useState } from 'react'
import { ProjectGrid } from './ProjectGrid'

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
}: {
  label: string
  active: boolean
  onClick: () => void
  paddingLeft: number
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ paddingLeft }}
      className={`flex cursor-pointer items-center gap-2 pr-20 text-left text-[54px] leading-15 uppercase tracking-wider transition-colors ${
        active ? 'text-rdr-cream' : 'text-rdr-dark hover:text-rdr-cream/75'
      }`}
    >
      {label}
    </button>
  )
}

export default function GameMenu() {
  const [activeTab, setActiveTab] = useState<Tab>('PROJECTS')

  return (
    <div className="relative flex h-screen w-screen overflow-hidden bg-rdr-dark">
      {/* Background image — right 80% only, sits below sidebar (z-0 vs sidebar z-10) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-[80%] bg-cover bg-center"
        style={{ backgroundImage: 'url(/rdr2_bg_upscaled.jpg)' }}
      />

      {/* Angled left sidebar */}
      <aside
        className="relative z-10 flex w-[28%] min-w-65 flex-col gap-1 bg-rdr-red/90 py-12 pl-10"
        style={{
          clipPath: 'polygon(0 0, 75% 0, 100% 100%, 0 100%)',
          backgroundImage:
            'linear-gradient(135deg, rgba(2,0,2,0.3) 0%, rgba(2,0,2,0) 50%, rgba(255,42,26,0.25) 100%)',
        }}
      >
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
        <div className="relative z-10 mb-8 pr-20 text-[36px] uppercase tracking-widest text-rdr-cream/70">
          Vijit Kohli
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center">
          <NavItem
            label="PROJECTS"
            active={activeTab === 'PROJECTS'}
            paddingLeft={0}
            onClick={() => setActiveTab('PROJECTS')}
          />

          <NavItem
            label="CERTIFICATIONS"
            active={activeTab === 'CERTIFICATIONS'}
            paddingLeft={5}
            onClick={() => setActiveTab('CERTIFICATIONS')}
          />
          <NavItem
            label="BLOGS"
            active={activeTab === 'BLOGS'}
            paddingLeft={10}
            onClick={() => setActiveTab('BLOGS')}
          />
          <NavItem
            label="ABOUT"
            active={activeTab === 'ABOUT'}
            paddingLeft={15}
            onClick={() => setActiveTab('ABOUT')}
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

      {/* Rough painted seam where sidebar meets background */}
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

      {/* Content window */}
      <main className="relative z-10 flex-1">
        {activeTab === 'PROJECTS' ? (
          <ProjectGrid />
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-[72px] uppercase tracking-wide text-rdr-dim">
              [CONTENT WINDOW: {activeTab}]
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
