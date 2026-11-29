import { BookOpen, Cpu, Film, Globe, Layers, Sparkles } from 'lucide-react'

/* ==================================================================
   ARK FREE EBOOK CONFIGURATION
   ------------------------------------------------------------------
   To swap in a new PDF later, place the file in `Frontend/public/`
   and update `pdfUrl` + `fileName` below. Zero pricing, 100% free.
   ================================================================== */

export const ebook = {
  badge: 'Free Studio Ebook · Edition 01',
  title: 'Make The Scroll Stop',
  subtitle: 'The ARK Playbook for AI Commercials, High-Retention Editing, Motion Systems & Creative Web',
  tagline:
    'Everything we’ve learned shipping scroll-stopping AI ads, kinetic motion systems and interactive web experiences — distilled into one free, directly downloadable studio PDF.',
  pdfUrl: '/ARK-Creation-Studio-Playbook.pdf',
  fileName: 'ARK-Creation-Studio-Playbook.pdf',
  pages: 7,
  chaptersCount: 5,
  readTime: '15 min read',
  format: 'PDF · High-Res A4',
  access: '100% Free · Direct Download',
  highlights: [
    '3-second contrarian hook frameworks & retention-curve structure',
    'Step-by-step AI commercial & UGC production pipeline (character bibles, lip-sync, 3D B-roll)',
    'Visual reset pacing, expo motion curves & 3-track studio sound architecture',
    'Editorial web grid discipline, 60fps scroll choreography & lean async delivery',
  ],
}

export const ebookChapters = [
  {
    n: '01',
    icon: Sparkles,
    page: 'P. 03',
    title: '3-Second Hook Architecture',
    summary: 'Why feeds punish slow openings — and the four hook structures we use to stop thumbs before sentence one finishes.',
    takeaways: [
      'The Contrarian Opener: challenging a reflex belief to trigger instant curiosity',
      'Visual + Verbal Split: pairing unexpected motion with crisp spoken claims',
      'The 3-Beat Open Loop: holding viewers through mid-roll to close narrative tension',
      'Silent-First Legibility: designing opening frames that hook viewers on mute',
    ],
  },
  {
    n: '02',
    icon: Cpu,
    page: 'P. 04',
    title: 'Directing AI Commercials & UGC',
    summary: 'How to direct AI like a real film set — locking character consistency, realistic vocal cadence and 3D visual explainers.',
    takeaways: [
      'Building a repeatable Character Bible before generating video clips',
      'Writing natural, imperfect spoken scripts that never feel robotic',
      'Mixing talking-head confessionals with 3D anatomy & product macro B-roll',
      'Layering real room tone & subtle foley so AI audio feels grounded in reality',
    ],
  },
  {
    n: '03',
    icon: Film,
    page: 'P. 05',
    title: 'High-Retention Editing & Motion',
    summary: 'Intentional rhythm shifts, tactile sound design and clean editorial captions that hold attention without visual chaos.',
    takeaways: [
      'The 2–4 Second Visual Reset rule for effortless viewer retention',
      'Expo speed-graph easing over robotic linear keyframes',
      '3-Track Audio Architecture: dialogue clarity, ducked music & tactile SFX',
      'The Mute & Audio-Only double pass test before every final export',
    ],
  },
  {
    n: '04',
    icon: Globe,
    page: 'P. 06',
    title: 'Creative Web & Interactive Craft',
    summary: 'The principles behind studio-grade websites: shared grid alignment, typographic tension, and accessible compositor motion.',
    takeaways: [
      'One Grid, Zero Drift: aligning header, media and footer edges cleanly',
      'Typographic Tension: pairing assertive display sans with expressive italic serif',
      'Compositor-only transforms, clip-path reveals & reduced-motion support',
      'Leading with instant visual proof and fast-loading optimized media',
    ],
  },
  {
    n: '05',
    icon: Layers,
    page: 'P. 07',
    title: 'The Lean Studio Operating System',
    summary: 'How a small, remote-first studio ships big-agency output fast — without status meetings or bloated handoffs.',
    takeaways: [
      'Async briefing that locks goals, tone and deadlines in one clear pass',
      'Early direction checks on hooks and styleframes before full production',
      'Timestamped feedback rounds that eliminate messy revision loops',
      'Multi-ratio master delivery (9:16, 4:5, 16:9) ready to launch the same day',
    ],
  },
]

export const ebookReasons = [
  {
    n: '01',
    title: 'Completely free',
    copy: 'No paywall, no credit card, no hidden upsell tab. Click once and the full PDF downloads straight to your device.',
  },
  {
    n: '02',
    title: 'Zero signup gate',
    copy: 'We don’t lock helpful creative frameworks behind email capture forms or drip funnels. Open it, read it, share it.',
  },
  {
    n: '03',
    title: 'Battle-tested craft',
    copy: 'Every framework inside comes straight from real paid-social ads, AI narratives, motion systems and live client websites.',
  },
  {
    n: '04',
    title: 'Built for speed',
    copy: 'Designed as a concise 15-minute visual playbook you can reference right next to your timeline, prompt window or Figma file.',
  },
]

export const ebookStats = [
  { value: 5, suffix: '', label: 'Focused studio chapters' },
  { value: 7, suffix: '', label: 'Typeset editorial pages' },
  { value: 15, suffix: 'm', label: 'Actionable read time' },
  { value: 100, suffix: '%', label: 'Free — direct PDF download' },
]

export const ebookFaqs = [
  {
    q: 'Is this ebook really 100% free to download?',
    a: 'Yes. There is no pricing, no checkout, and no email signup required. Hit the download button anywhere on this page and the PDF saves directly to your device.',
  },
  {
    q: 'Who did you write this ebook for?',
    a: 'Founders, performance marketers, video editors, motion designers and creative developers who want practical frameworks for making work people actually stop scrolling to watch.',
  },
  {
    q: 'Can I share the PDF with my team or creative partners?',
    a: 'Absolutely. Feel free to send the PDF to your editors, creative strategists or brand team — it’s built to be shared and referenced in real campaigns.',
  },
  {
    q: 'Will you release more free editions or guides?',
    a: 'Yes. This is Edition 01 of the ARK Playbook. As AI video tools, editing styles and web standards evolve, we’ll publish updated editions right here.',
  },
]

export { BookOpen }
