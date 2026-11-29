import { Cpu, Film, Globe, Layers } from 'lucide-react'

/* ==================================================================
   ARK ACADEMY — ADVANCED COURSES
   ------------------------------------------------------------------
   Edit prices, cohorts, modules or add new courses here. Every UI
   surface (Home showcase, /courses page, syllabus inspector, and
   the enrollment dialog) reads directly from this list.
   ================================================================== */

export const ACADEMY_PROMO = {
  code: 'ARK20',
  discountPercent: 20,
  label: '20% early-cohort studio credit',
}

export const courses = [
  {
    id: 'ai-commercial-mastery',
    n: '01',
    icon: Cpu,
    badge: 'Flagship · Most Popular',
    featured: true,
    level: 'Advanced',
    title: 'AI Commercial & UGC Direction',
    shortTitle: 'AI Commercial Mastery',
    tagline: 'Direct photorealistic AI ads, animated stories and viral hooks that outperform traditional shoots.',
    description:
      'Learn the exact studio pipeline we use to produce high-converting AI UGC, Pixar-style narrative ads and 3D anatomical explainers in days instead of months — from hook psychology to final sound mix.',
    price: 299,
    originalPrice: 449,
    splitPrice: 109,
    duration: '8 Weeks',
    lessons: 42,
    hours: '24h+ HD',
    cohort: 'Next cohort · Enrolling now',
    accent: 'from-[#ff5b1f] via-[#ff8a3d] to-[#ffd06b]',
    tools: ['Kling AI', 'Veo 3', 'Runway', 'Midjourney', 'ElevenLabs', 'Premiere Pro', 'After Effects'],
    outcomes: [
      'Lock consistent AI characters & voices across multi-scene brand films',
      'Engineer 3-second scroll-stopping hooks & retention-tested ad scripts',
      'Composite 3D medical/product visuals with natural lip-sync and grading',
      'Price, pitch and deliver commercial AI packages to global DTC clients',
    ],
    assetsIncluded: [
      '4 complete raw project breakdowns & timelines',
      '50+ battle-tested prompt blueprints & character sheets',
      'Commercial client proposal & pricing calculator',
      'Private Discord feedback & weekly teardown calls',
    ],
    modules: [
      {
        n: '01',
        title: 'Hook Architecture & Ad Psychology',
        duration: '4h 10m',
        lessons: [
          'Reverse-engineering high-ROAS paid social winners',
          'Contrarian hooks, pattern interrupts & open loops',
          'Structuring 30s performance ads vs 3-minute story UGC',
          'Writing natural spoken scripts that never sound AI-generated',
        ],
      },
      {
        n: '02',
        title: 'Consistent Characters & World Building',
        duration: '5h 30m',
        lessons: [
          'Building repeatable character reference bibles in Midjourney',
          'Controlling lighting, wardrobe & camera lens continuity',
          'Directing Pixar-style 3D animated storytelling sequences',
          'Fixing AI artifacts, hands & micro-expressions cleanly',
        ],
      },
      {
        n: '03',
        title: 'Motion, Lip-Sync & 3D Visual Explainers',
        duration: '5h 45m',
        lessons: [
          'Image-to-video camera choreography with Kling, Veo & Runway',
          'Realistic dialogue delivery, breathing & vocal pacing in ElevenLabs',
          'Generating 3D anatomical & product macro B-roll on demand',
          'Seamless lip-sync workflows and frame-accurate match cuts',
        ],
      },
      {
        n: '04',
        title: 'Studio Post-Production & Sound Design',
        duration: '4h 50m',
        lessons: [
          'Pacing edits around visual beats and retention drop-off curves',
          'Layered soundscapes, risers, foley & room-tone realism',
          'Dynamic word-by-word caption systems that boost mute watch-time',
          'Color cohesion: unifying mixed AI & live footage into one grade',
        ],
      },
      {
        n: '05',
        title: 'Client Acquisition & Scaling a Lean Studio',
        duration: '3h 45m',
        lessons: [
          'Building an irresistible case-study portfolio from scratch',
          'Packaging creative sprints & performance retainers ($3k–$10k+)',
          'Running async client reviews without endless revision loops',
          'Capstone: direct, cut and ship a full commercial campaign',
        ],
      },
    ],
  },
  {
    id: 'retention-editing-motion',
    n: '02',
    icon: Film,
    badge: 'Pro Post-Production',
    featured: false,
    level: 'Advanced',
    title: 'High-Retention Editing & Motion Systems',
    shortTitle: 'Editing & Motion Pro',
    tagline: 'Master kinetic typography, custom After Effects motion rigs and narrative pacing built for modern feeds.',
    description:
      'Go far beyond basic cuts and presets. Build bespoke motion design systems, razor-sharp commercial edits, tactile sound design and repeatable After Effects rigs that make every brand look unmistakable.',
    price: 249,
    originalPrice: 379,
    splitPrice: 92,
    duration: '6 Weeks',
    lessons: 36,
    hours: '19h+ HD',
    cohort: 'Self-paced + Monthly critiques',
    accent: 'from-[#ff8a3d] via-[#ffb454] to-[#ece8e1]',
    tools: ['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Illustrator', 'Cinema 4D Lite'],
    outcomes: [
      'Design fluid kinetic typography and modular brand motion systems',
      'Build expression-driven After Effects rigs that cut delivery time in half',
      'Master speed-graph curves, anticipation and camera-tracked 3D callouts',
      'Grade and mix commercial edits to agency broadcast standards',
    ],
    assetsIncluded: [
      'ARK Motion Rig & Expression Library (.aep + .ffx)',
      'Custom SFX & Transition Pack (180+ studio sounds)',
      'Commercial LUTs & DaVinci node trees',
      '3 full multi-track commercial edit project files',
    ],
    modules: [
      {
        n: '01',
        title: 'Retention Pacing & Visual Storytelling',
        duration: '3h 40m',
        lessons: [
          'How the eye tracks motion across vertical and widescreen frames',
          'J-cuts, L-cuts, rhythm shifts and micro-tension editing',
          'Turning raw talking-head footage into high-energy narratives',
          'Building visual contrast every 2–4 seconds without feeling chaotic',
        ],
      },
      {
        n: '02',
        title: 'Speed Graphs & Kinetic Typography',
        duration: '4h 50m',
        lessons: [
          'Mastering value & speed graphs for silky editorial easing',
          'Mask reveals, variable-font motion and typographic hierarchy',
          'Designing lower thirds, data callouts and title sequences',
          'Building responsive text boxes using clean AE expressions',
        ],
      },
      {
        n: '03',
        title: 'Product Motion, Compositing & 3D Camera',
        duration: '4h 30m',
        lessons: [
          '3D camera tracking and anchoring motion graphics in real scenes',
          'Clean rotoscoping, screen replacements and lighting integration',
          'Animating sleek UI mockups and product hero reveals',
          'Depth of field, motion blur and realistic lens textures',
        ],
      },
      {
        n: '04',
        title: 'Tactile Sound Design & Color Finishing',
        duration: '3h 20m',
        lessons: [
          'Building multi-layer SFX beds that give motion physical weight',
          'Dialogue clarity, EQ sculpting and ducking music cleanly',
          'DaVinci Resolve round-trip workflow for rich filmic color',
          'Export settings that stay razor-sharp on Instagram, YouTube & Ads',
        ],
      },
      {
        n: '05',
        title: 'Modular Systems & Real Client Delivery',
        duration: '2h 40m',
        lessons: [
          'Packaging MOGRT templates & brand motion toolkits for clients',
          'Fast revision workflows with timestamped review links',
          'Capstone: design and ship a complete launch-film motion package',
        ],
      },
    ],
  },
  {
    id: 'creative-web-3d',
    n: '03',
    icon: Globe,
    badge: 'Awwwards-Grade Dev',
    featured: false,
    level: 'Advanced',
    title: 'Creative Frontend & Interactive 3D Web',
    shortTitle: 'Creative Web + 3D',
    tagline: 'Architect interactive, motion-rich React websites with GSAP, Three.js, smooth scroll and editorial craft.',
    description:
      'Bridge the gap between Figma art direction and high-FPS production code. Learn how to engineer fluid page transitions, scroll-choreographed storytelling, interactive WebGL scenes and accessible modern UI.',
    price: 349,
    originalPrice: 499,
    splitPrice: 129,
    duration: '10 Weeks',
    lessons: 50,
    hours: '30h+ HD',
    cohort: 'Next cohort · Enrolling now',
    accent: 'from-[#ff3d00] via-[#ff5b1f] to-[#ff9a4d]',
    tools: ['React 19', 'Tailwind CSS', 'GSAP ScrollTrigger', 'Three.js / R3F', 'Framer Motion', 'Lenis', 'GLSL'],
    outcomes: [
      'Architect editorial typography grids & luxury dark/light design systems',
      'Choreograph smooth Lenis scrolling synced with GSAP ScrollTrigger',
      'Build interactive 3D particle fields, globes and custom GLSL shaders',
      'Ship 60fps transitions with reduced-motion accessibility & crisp Core Web Vitals',
    ],
    assetsIncluded: [
      'Complete production starter kit (React + Vite + GSAP + R3F)',
      '12 reusable Awwwards-grade animation primitives',
      'Custom cursor, curtain transition & kinetic text components',
      'Figma-to-code handoff checklist & performance audit workbook',
    ],
    modules: [
      {
        n: '01',
        title: 'Editorial Design Systems in Code',
        duration: '5h 15m',
        lessons: [
          'Fluid clamp() typography, display/serif pairing & grid discipline',
          'Color tokens, surface elevation, film grain & subtle lighting',
          'Structuring scalable multi-page React Router architectures',
          'Native HTML APIs: <dialog>, <details>, popovers & focus flow',
        ],
      },
      {
        n: '02',
        title: 'GSAP Choreography & Lenis Smooth Scroll',
        duration: '6h 30m',
        lessons: [
          'Syncing Lenis with GSAP ticker and ScrollTrigger without jank',
          'Masked line reveals, scrubbed text illumination & parallax media',
          'Sticky stacking cards, pinned sections & velocity-aware marquees',
          'Cleaning up contexts & honoring prefers-reduced-motion gracefully',
        ],
      },
      {
        n: '03',
        title: 'Micro-Interactions & Page Transitions',
        duration: '5h 20m',
        lessons: [
          'Orchestrating curtain wipes and shared-layout transitions',
          'Magnetic controls, roll-text hover states & spotlight surfaces',
          'Building a context-aware custom cursor for fine pointers only',
          'Video-first portfolio grids with instant hover previews',
        ],
      },
      {
        n: '04',
        title: 'Interactive WebGL with React Three Fiber',
        duration: '7h 10m',
        lessons: [
          'Setting up high-DPI R3F scenes with error boundaries & lazy loading',
          'Fibonacci spheres, interactive particle fields & pointer parallax',
          'Intro to custom GLSL vertex/fragment shaders for liquid distortion',
          'Optimizing WebGL draw calls, frameloops & mobile fallbacks',
        ],
      },
      {
        n: '05',
        title: 'Performance, Polish & Launching Like a Studio',
        duration: '5h 45m',
        lessons: [
          'Code-splitting Three.js, Video.js & motion bundles cleanly',
          'Media optimization with Cloudinary transforms & responsive posters',
          'Visual QA across desktop/mobile viewports & lighthouse tuning',
          'Capstone: design, animate and deploy a flagship studio site',
        ],
      },
    ],
  },
]

export const studioPass = {
  id: 'studio-all-access',
  n: 'ALL',
  icon: Layers,
  badge: 'Best Value · Save $348',
  title: 'ARK All-Access Studio Pass',
  shortTitle: 'All-Access Pass',
  tagline: 'Every advanced course, every raw studio file, live monthly critiques and all future course drops — in one pass.',
  price: 549,
  originalPrice: 897,
  splitPrice: 199,
  duration: 'Lifetime Access',
  lessons: 128,
  hours: '73h+ HD',
  perks: [
    'Full access to all 3 advanced tracks (128+ HD lessons)',
    'Every raw project file, motion rig, prompt library & code repo',
    'Monthly live portfolio & campaign teardown calls with ARK',
    'Direct private community access & feedback channel',
    'All future advanced modules & studio toolkits included free',
  ],
}

export const academyPillars = [
  {
    n: '01',
    title: 'Zero filler theory',
    copy: 'Every single lesson is built around real commercial deliverables — actual client timelines, hooks, rigs and production repos.',
  },
  {
    n: '02',
    title: 'Raw studio source files',
    copy: 'Open our exact Premiere timelines, After Effects expressions, AI prompt sheets and React + GSAP components to see how every frame works.',
  },
  {
    n: '03',
    title: 'Direct studio critiques',
    copy: 'Submit your edits, AI films or interactive builds for timestamped, actionable feedback from practitioners shipping work weekly.',
  },
  {
    n: '04',
    title: 'Lifetime updates',
    copy: 'Creative tech moves fast. When new AI models, motion workflows or web APIs drop, we update the modules — and you get them free.',
  },
]

export const academyStats = [
  { value: 128, suffix: '+', label: 'Production-grade HD lessons' },
  { value: 73, suffix: 'h', label: 'Deep studio walkthroughs' },
  { value: 15, suffix: '+', label: 'Downloadable project files & rigs' },
  { value: 100, suffix: '%', label: 'Lifetime access & future updates' },
]

export const courseFaqs = [
  {
    q: 'Are these courses for beginners or experienced creatives?',
    a: 'These tracks are engineered for intermediate-to-advanced editors, motion designers, marketers and developers who want to operate at studio level. If you know the basics of your tools and want to jump straight to commercial quality, you will thrive.',
  },
  {
    q: 'How long do I keep access after enrolling?',
    a: 'Forever. Every enrollment includes lifetime access to all HD lessons, downloadable project files, templates, prompt libraries, and every future update added to that track.',
  },
  {
    q: 'Can I watch at my own pace from any time zone?',
    a: 'Yes. All core lessons are pre-recorded in crisp 4K/1080p so you can watch anytime from anywhere in the world. Live critique calls are recorded and archived for async viewing.',
  },
  {
    q: 'What happens after I submit my enrollment?',
    a: 'Once you submit your seat reservation, our studio team sends your instant onboarding link, invoice/payment options (card, bank transfer or split-pay) and private community invite within a few hours.',
  },
  {
    q: 'Can I upgrade from a single course to the All-Access Pass later?',
    a: 'Yes — 100% of what you paid for a single track can be credited toward upgrading to the All-Access Studio Pass at any time.',
  },
]
