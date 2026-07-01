export interface ProjectData {
  id: string
  title: string
  year: string
  category: string // card subtitle
  image: string // card bg + modal screenshot
  tagline?: string // modal headline; falls back to description
  description: string // modal body text
  tech: string[] // modal tags
  status?: string // default "Active Operation"
  priority?: string // default "High Stakes"
  liveUrl?: string // "Launch Project"
  sourceUrl?: string // "View Source"
  screenshots?: string[] // extra gallery imgs, optional
}

// Stubs — fill individually later.
export const PROJECTS: ProjectData[] = [
  {
    id: 'focusforge',
    title: 'Focus Forge',
    year: '2026',
    category: 'Electron Desktop App',
    image: 'https://picsum.photos/seed/focusforge/1200/800',
    tagline: 'Turning avoidance into momentum',
    description:
      "An anti-procrastination desktop app built on the thesis that procrastination is an avoidance problem, not a discipline problem: a conversational AI coach breaks tasks into small, low-friction steps via a three-phase engine (clarify, execute, mutate) rather than a one-shot form. The hardest technical problem was state drift between the AI's plan and the user's actual progress, solved with a per-project markdown context ledger that every state-changing action self-describes into, so the AI never regenerates already-completed work.",
    tech: ['Electron', 'React', 'TypeScript', 'Python', 'LiteLLM', 'ChromaDB'],
    liveUrl: '#',
    sourceUrl: 'https://github.com/vijitkohli/uni-agent',
  },
  {
    id: 'presto-frontend',
    title: 'Presto',
    year: '2026',
    category: 'Full Stack Web App',
    image: 'https://picsum.photos/seed/presto-frontend/1200/800',
    tagline: 'Slides.com clone, frontend-only',
    description:
      "React/TypeScript frontend for a slides.com-style presentation builder, built against a separately-provided RESTful backend per a UNSW course assignment. Implements auth flows, dashboard/slide editing, and a custom error-popup system (alert() banned) instead of relying on browser-native dialogs, with Vite, Tailwind v4, and Vitest for tooling and testing.",
    tech: ['React', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'Vitest'],
  },
  {
    id: 'project-three',
    title: 'Project Three',
    year: '2024',
    category: 'Systems / Tooling',
    image: 'https://picsum.photos/seed/project-three/1200/800',
    description: 'Placeholder briefing for project three.',
    tech: ['Rust', 'WASM'],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    id: 'project-four',
    title: 'Project Four',
    year: '2024',
    category: 'Mobile',
    image: 'https://picsum.photos/seed/project-four/1200/800',
    description: 'Placeholder briefing for project four.',
    tech: ['React Native', 'Expo'],
    liveUrl: '#',
    sourceUrl: '#',
  },
]
