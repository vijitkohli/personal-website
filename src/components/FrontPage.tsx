export function FrontPage() {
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

      </div>
    </div>
  )
}
