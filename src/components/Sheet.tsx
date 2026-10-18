import type { ReactNode } from 'react'

// The weathered newspaper every tab is printed on. The paper layer tears and
// frays into the scene; children sit above it and are never filtered.
export function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-auto px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="issue @container relative flex min-h-full w-full flex-1 flex-col">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            {/* Tear the sheet, then eat its edges away with grit so it frays into the scene. */}
            <filter id="rough-issue" x="-4%" y="-4%" width="108%" height="108%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="4" result="warp" />
              <feDisplacementMap in="SourceGraphic" in2="warp" scale="14" xChannelSelector="R" yChannelSelector="G" result="torn" />
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="5" seed="11" result="grit" />
              <feGaussianBlur in="torn" stdDeviation="36" result="fade" />
              <feComposite in="fade" in2="grit" operator="arithmetic" k2="2.3" k3="1" k4="-1.35" result="edge" />
              <feComponentTransfer in="edge" result="mask">
                <feFuncA type="table" tableValues="0 0.06 0.3 0.7 1" />
              </feComponentTransfer>
              <feComposite in="torn" in2="mask" operator="in" />
            </filter>
            {/* Same fray at print scale for the photo plates. */}
            <filter id="rough-plate" x="-2%" y="-2%" width="104%" height="104%">
              <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="3" seed="7" result="grit" />
              <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="fade" />
              <feComposite in="fade" in2="grit" operator="arithmetic" k2="2" k3="0.9" k4="-1.1" result="edge" />
              <feComponentTransfer in="edge" result="mask">
                <feFuncA type="table" tableValues="0 0.1 0.9 1" />
              </feComponentTransfer>
              <feComposite in="SourceGraphic" in2="mask" operator="in" />
            </filter>
          </defs>
        </svg>

        <div className="issue-paper pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="paper-grain absolute inset-0" style={{ backgroundColor: 'var(--color-paper)' }} />
        </div>

        {children}
      </div>
    </div>
  )
}
