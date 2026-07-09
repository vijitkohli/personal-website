export interface ProjectData {
  id: string
  title: string
  year: string
  category: string // card subtitle
  image: string // card bg + modal photo (unless modalImage set)
  modalImage?: string // modal photo override; falls back to image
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
      "Most productivity apps assume you know why you're not doing the thing. FocusForge starts from a different premise: procrastination is emotional avoidance, and the fix is making the first step small enough that there's nothing left to dread.\n\nIt's a desktop app built around an AI coach that turns any task — vague, overwhelming, or just annoying — into an ordered checklist with micro-steps and prerequisites. \n\n You describe what you need to do, the AI asks clarifying questions, then hands you a plan. From there you can work through a focused list, drag cards on a Kanban board, or drop into a distraction-free Focus Mode that shows you exactly one thing.\n\nThe architecture pairs Electron and React for the shell with a Python/LiteLLM engine under the hood, so you can run it entirely locally with Ollama or swap in any cloud model from a dropdown. The interesting part is how it handles memory: every task has a per-project context ledger — a running markdown log of constraints, document excerpts, and plan changes — plus a global user profile you fill in once. Both get injected into every AI call, so the coach actually knows your working style and project history rather than starting from scratch each conversation.\n\nOther bits worth noting: a streak tracker with a 12-week heatmap, a burndown chart per task, PDF attachment with relevance filtering via ChromaDB, and nudges that fire when you've gone quiet for too long.",
    tech: ['Electron', 'React', 'TypeScript', 'Python', 'LiteLLM', 'ChromaDB'],
    liveUrl: '#',
    sourceUrl: 'https://github.com/vijitkohli/uni-agent',
  },
  {
    id: 'presto-frontend',
    title: 'Presto',
    year: '2026',
    category: 'Full Stack Web App',
    image: '/presto_landing_page.png',
    modalImage: '/presto_slide_deck.png',
    tagline: 'Retro styled slides app',
    description:
      "Presto is a retro styled slide-deck editor built from scratch in React — think a lean, no-frills version of slides.com. You register, land on a dashboard of presentation cards (rectangles with thumbnail, name, description, slide count), click into one, and get a live editor: type a title and body directly on the slide canvas, drop in text/image/video/code blocks, page through slides with arrow keys, and everything autosaves a second after you stop typing. There's also a distraction-free preview mode that opens in a new tab and mimics an actual presentation.\n\nThe stack is React 19 + TypeScript + Vite, styled with Tailwind v4, tested with Vitest and Cypress. It's a pure client-side SPA — no server-side rendering, no framework routing conventions, just react-router-dom doing client routes for /dashboard, /presentation/:id/:slideId, and /presentation/:id/preview/:slideNum. The slide/element position in the URL is deliberate: refresh mid-edit and you land back on the exact slide you were viewing, which is a small detail but it's the kind of thing that's easy to skip and annoying when missing.\n\nThe backend was intentionally built \"extremely light\" by design (frontend only uni assignment) — it's just a single JSON blob store behind a REST interface. That constraint shapes a lot of api.ts: every mutation reads the whole presentation list, patches it, and PUTs the whole thing back. No granular endpoints, no diffing. It works, but it means every save is a full round-trip of the entire presentation object, which is a real scalability ceiling if this were more than an assignment. There's also a two-tier fetch (apiFetch tries localhost:5005 first, falls back to a deployed Vercel backend) so local dev and the live demo both work without config changes — though per my own BONUS.md notes, the deployed backend's storage doesn't actually persist reliably, so the live demo is more proof-of-deployment than full-functionality.\n\nCode blocks get automatic language detection and syntax highlighting via highlight.js (C, Python, JS), which was a nice one to get right — no language picker, it just figures it out from the content. Slide transitions (fade/slide) are done in @keyframe CSS, wrapped by a SlideTransition component, and respect prefers-reduced-motion. Accessibility wasn't bolted on afterward — A11Y.md documents a real pass: semantic landmarks, aria-live save-status announcements, focus-visible rings, labelled forms with aria-invalid/aria-describedby.\n\nWhat's completely implemented: auth, dashboard CRUD, slide creation/deletion/reordering-by-click, all four element types with create/edit modals, background picker (solid/gradient/image, per-slide or default), a slide control panel with live mini-previews, zoom controls, and autosave. What's explicitly not done — and I tracked this honestly in progress.csv rather than fudging it — is direct manipulation: dragging elements by their corners to move or resize them (spec sections 2.3.5/2.3.6). Elements today are positioned and sized only through the create/edit modal's numeric percentage fields; there's no drag-handle UI in SlideView.tsx. Drag-to-reorder in the slide panel and revision history are also unbuilt. Those were the optional/pair-only stretch features, and I made the call to prioritize breadth and accessibility over that particular polish.",
    tech: ['React', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'Vitest', 'Cypress'],
    liveUrl: 'https://presto-frontend-flame.vercel.app/dashboard',
    sourceUrl: 'https://github.com/vijitkohli/presto-frontend',
  },
  {
    id: 'e2ee-chat',
    title: 'E2EE Chat Platform',
    year: '2024',
    category: 'CLI / Cryptography',
    image: '/E2EE_main.png',
    tagline: 'Hybrid encryption, no black box',
    description:
      "This is a from-scratch implementation of end-to-end encryption over raw TCP sockets — no HTTPS, no libsodium wrapper, no messaging SDK doing the crypto for you. You run server.py, then two instances of client.py in separate terminals, pick usernames, and type messages back and forth. What makes it worth a look isn't the UI — there isn't one, it's a terminal prompt — it's that every step of the encryption pipeline is visible. When a message arrives, the receiving client prints the RSA-encrypted AES key, the GCM nonce and tag, and the ciphertext in hex before decrypting, so you can actually watch the hybrid encryption scheme work instead of trusting a black box.\n\nThe crypto is a standard hybrid scheme, implemented directly with the cryptography library in crypto_utils.py: each client generates a 2048-bit RSA keypair on first run (client.py's load_keys), and for every message a fresh AES-256 key is generated, used to encrypt the plaintext under AES-GCM, then wrapped with the recipient's RSA public key using OAEP padding. GCM's built-in tag buys authentication for free, so tampering with ciphertext in transit gets caught at decrypt time rather than silently corrupting the message.\n\nThe server (server.py) is deliberately dumb — a threaded socket relay that stores username -> socket and username -> public key bytes in memory, hands out public keys on request, and forwards encrypted blobs between clients without ever touching a private key or plaintext. It even logs the raw ciphertext bytes and hex it forwards, partly as a teaching aid to prove the server really can't read anything. The wire protocol is hand-rolled: 4-byte big-endian length prefixes ahead of every field, with GETKEY/SENDMSG request strings and KEY/MSG response headers to distinguish message types over the same socket.\n\nThere's a second, simpler code path in the repo — generate_keys.py, sender.py, and receiver.py — which is an offline, file-based version of the same idea: encrypt a message to .bin files, decrypt them back, no networking at all. It looks like the prototype that came before the socket-based client/server, kept around as a minimal standalone demo of the crypto core.\n\nA few things are still yet to be implemented. key_storage.py duplicates the key-loading logic that already lives in client.py, but nothing actually imports it — dead code, or a planned refactor that didn't happen. log.py is an empty file, so there's no persistent logging beyond the print statements scattered through server.py and client.py. And the README is upfront about the real limitations: no forward secrecy (compromise the RSA key and every past message is exposed), no signature-based authentication of public keys (so a malicious server could MITM the key exchange), and no offline delivery — both users have to be connected at the same time. It's a solid, honest demonstration of hybrid encryption fundamentals, not a hardened messaging app, and the README doesn't pretend otherwise.",
    tech: ['Python', 'sockets', 'RSA', 'AES-GCM', 'cryptography'],
    sourceUrl: '#',
  },
  {
    id: 'climate-intelligence',
    title: 'Artemis IQ',
    year: '2024',
    category: 'Full Stack Web App',
    image: '/artemis_landing.png',
    modalImage: '/artemis_result.png',
    tagline: 'Find your perfect country, live',
    description:
      "This is a \"find your perfect country\" tool — you set your ideal temperature, humidity, UV tolerance, wind tolerance, and rain preference in a sidebar, and it ranks 180+ countries by how well they match, live, as you drag the sliders. Under the hood it's a proper scored dataset: real Open-Meteo climate history per capital city, blended with UN HDI, homicide rate, internet penetration, sanitation, and suicide rate to produce a composite \"liveability\" score, with an optional cost-of-living (HFCE) weighting you can toggle on.\n\nThe stack is a React 18 + Vite frontend on Vercel and an Express/Node backend on Render, with AWS S3 as the data store. The interesting decision is where scoring happens: processing.js computes the baseline scores once, server-side, when a country is seeded — but scoring.js duplicates that same formula client-side so the ranking can be recomputed instantly in the browser every time you move a slider, without a round trip to the API. It's essentially the same math living in two places on purpose: one canonical pass for storage, one live pass for interactivity.\n\nData flow: meteoScraper.js pulls daily climate variables from Open-Meteo, seed.js runs each country through processLocation() (outlier removal via IQR, then a weighted blend of comfort/UV/daylight/precipitation/wind into a climate score, and HDI/safety/internet/sanitation/mental-health into a QoL score), and writes the result to S3 — or to a local processed/ folder if no bucket is configured, which is a nice touch for running the whole thing without AWS credentials. db.js reads back through public S3 HTTPS URLs, so the deployed backend never needs live AWS credentials at runtime, only when reseeding. The server also auto-seeds on boot if it detects an empty dataset, so a fresh clone just works with npm start.\n\nOn the frontend, App.jsx is a fairly standard React Router setup — Home, Ranking, Compare, Dashboard, and a per-country Score page, all sharing a sidebar of preferences via a small PrefsContext. The Ranking table flags countries whose QoL score is built from fewer than 3 of the 5 underlying indicators, which is a small but honest detail — Monaco-style micro-states don't get a falsely confident score.\n\nWhere it's not finished: the \"Atlas AI\" chat panel looks like an LLM assistant but is entirely canned — a keyword-matching rules table with a handful of hardcoded country recommendations and a fake typing delay. There's no actual model behind it. The default QoL and affordability weightings in processing.js are also flagged in the code itself as unjustified (TODO: justify default weighting scores) — they're reasonable guesses, not derived from anything. Everything else — scraping, processing, scoring, ranking, comparison, seasonal breakdowns — is real and working, backed by a 169-test Jest suite and a GitHub Actions pipeline that blocks merges on lint/typecheck/test failure.",
    tech: ['React', 'Vite', 'Express', 'Node.js', 'AWS S3', 'Jest'],
    liveUrl: '#',
    sourceUrl: '#',
  },
]
