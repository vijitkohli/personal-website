import type { ReactNode } from 'react'
import { Sheet } from './Sheet'

const CONTACT = [
  { label: 'Email', href: 'mailto:vijitkohli70@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/vijitkohli' },
  { label: 'GitHub', href: 'https://github.com/vijitkohli' },
]

const serif = { fontFamily: 'var(--font-serif)' }
const rule = { borderColor: 'var(--color-ink-warm)' }

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t pt-3" style={rule}>
      <h2 className="text-[clamp(1.35rem,2.2cqi,1.75rem)] leading-none tracking-[0.03em] uppercase">{title}</h2>
      <div className="mt-2 space-y-1.5 text-[15px] leading-snug font-normal" style={serif}>
        {children}
      </div>
    </section>
  )
}

export function About() {
  return (
    <Sheet>
      <article
        className="relative z-10 grid flex-1 grid-cols-1 gap-y-8 px-8 py-6 @[42rem]:pl-[calc(var(--tear-inset)+0.25rem)] @[42rem]:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] @[42rem]:pt-10 @[42rem]:pr-10 @[42rem]:pb-10"
        style={{ color: 'var(--color-ink-warm)' }}
      >
        <div className="flex min-w-0 flex-col @[42rem]:pr-8">
          <h1 className="text-[clamp(2.6rem,6cqi,5.25rem)] leading-[0.86] tracking-[0.03em] text-balance uppercase">
            Vijit Kohli
          </h1>
          <div className="mt-3 mb-4 flex w-full max-w-[14rem] flex-col gap-[3px]" aria-hidden="true">
            <div className="h-[3px] bg-rdr-red" />
            <div className="h-px" style={{ backgroundColor: 'var(--color-ink-warm)' }} />
          </div>
          <p className="max-w-[34ch] text-[clamp(1.25rem,2.4cqi,1.75rem)] leading-[1.25] font-normal italic" style={serif}>
            Final-year Software Engineering (Hons) student at UNSW who builds full-stack products people can
            trust.
          </p>

          <div className="mt-6 max-w-[62ch] space-y-[0.8em] text-[clamp(15px,calc(0.6rem+0.55cqi),18px)] leading-[1.55] font-normal" style={serif}>
            <p>
              I work security-first and test-driven. Right now I'm a software engineering intern at Headstart
              Mentoring, where I built the React prototypes behind the site's redesigned landing page, replaced
              account-level authorization with server-side, token-verified identity checks, and hardened the
              Stripe payment flows with 32 stub-based tests.
            </p>
            <p>
              At UNSW I've built a hybrid end-to-end encrypted chat platform, a REST API that scores 195+
              countries on quality of life, and an accessibility-first events app, where I was Scrum Master for
              a team of four. Focus Forge, the lead story on the front page, is what I'm building now.
            </p>
            <p>
              Before engineering, I spent two and a half years in customer-facing work at Kantar and Domino's.
              It taught me to listen first and stay calm at 100 orders an hour.
            </p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6 @[42rem]:border-l @[42rem]:pl-8" style={rule}>
          <Column title="Education">
            <p>University of New South Wales</p>
            <p>B.E. Software Engineering (Hons), 2023 to 2027</p>
            <p className="italic">UNSW International Student Award</p>
          </Column>
          <Column title="Toolkit">
            <p>TypeScript, JavaScript, Python, HTML and CSS</p>
            <p>React, Node.js, Flask, Tailwind, Git, Figma, Vercel</p>
          </Column>
          <Column title="Outside class">
            <p>Leadership Foundations Program, UNSW</p>
            <p>Volunteer, Thread Together at Arc UNSW</p>
          </Column>

          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 border-t pt-3 text-[15px] font-normal" style={{ ...rule, ...serif }}>
            {CONTACT.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="underline decoration-rdr-red decoration-2 underline-offset-4 transition-colors hover:text-rdr-cream focus-visible:text-rdr-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-ink-warm)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </article>
    </Sheet>
  )
}
