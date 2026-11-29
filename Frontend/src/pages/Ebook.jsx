import React, { useEffect, useRef, useState } from 'react'
import { BookOpen, Check, Clock, Download, ExternalLink, FileText, Sparkles } from 'lucide-react'
import Page from '../components/Page'
import { EbookCover } from '../components/EbookShowcase'
import { Container, Counter, Eyebrow, Lines, Marquee, PillLink, Reveal, Serif, Words } from '../components/ui'
import { introDelay } from '../lib/motion'
import { ebook, ebookChapters, ebookFaqs, ebookReasons, ebookStats } from '../data/ebook'

/* ------------------------------------------------------------------
   Chapter-by-chapter interactive breakdown (native <details>)
------------------------------------------------------------------- */

function ChapterBreakdown() {
  const accordionRef = useRef(null)
  const [allExpanded, setAllExpanded] = useState(false)

  useEffect(() => {
    const el = accordionRef.current
    if (!el) return undefined
    const sync = () => {
      const items = el.querySelectorAll(':scope > details')
      setAllExpanded(items.length > 0 && Array.prototype.every.call(items, (d) => d.open))
    }
    sync()
    el.addEventListener('toggle', sync, { capture: true })
    return () => el.removeEventListener('toggle', sync, { capture: true })
  }, [])

  const toggleAll = () => {
    const el = accordionRef.current
    if (!el) return
    const next = !allExpanded
    el.querySelectorAll(':scope > details').forEach((d) => {
      d.open = next
    })
    setAllExpanded(next)
  }

  return (
    <section id="chapters" className="scroll-mt-24 border-t border-paper/10 py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="01">What’s inside</Eyebrow>
            <Lines className="mt-6 font-display text-[clamp(2.75rem,6.5vw,7rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]">
              <span>Five chapters of</span>
              <span>
                studio <Serif className="normal-case text-ember">craft.</Serif>
              </span>
            </Lines>
          </div>
          <Words
            className="max-w-md text-[15px] leading-relaxed text-paper/55 lg:col-span-4 lg:justify-self-end lg:text-right"
            text="Preview every chapter and framework inside the PDF — or download the complete guide straight to your device."
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Sticky left download card */}
          <div className="lg:col-span-4">
            <div className="rounded-[1.75rem] border border-paper/10 bg-ink-2 p-7 md:p-8 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ember">
                <Sparkles size={11} /> Free Download
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium uppercase leading-tight tracking-[-0.03em] md:text-3xl">
                {ebook.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/60">{ebook.subtitle}</p>

              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10">
                <div className="bg-ink p-4">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">Format</p>
                  <p className="mt-1 font-display text-sm font-medium">{ebook.format}</p>
                </div>
                <div className="bg-ink p-4">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">Access</p>
                  <p className="mt-1 font-display text-sm font-medium text-ember">100% Free</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={ebook.pdfUrl}
                  download={ebook.fileName}
                  data-cursor="Download"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-ember px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-paper"
                >
                  Download PDF
                  <Download size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href={ebook.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-[12px] font-medium text-paper/75 transition-colors hover:border-ember hover:text-ember"
                >
                  Open in browser <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Right chapters native <details> accordion */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">
                {ebookChapters.length} Chapters · {ebook.pages} Pages
              </p>
              <button
                type="button"
                onClick={toggleAll}
                aria-expanded={allExpanded}
                className="rounded-full border border-paper/15 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-paper/70 transition-colors hover:border-ember hover:text-ember"
              >
                {allExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            </div>

            <div ref={accordionRef} className="ark-accordion border-b border-paper/10">
              {ebookChapters.map((ch, idx) => {
                const Icon = ch.icon
                return (
                  <details key={ch.n} open={idx === 0} className="group border-t border-paper/10">
                    <summary className="ark-summary flex items-center justify-between gap-4 py-6 md:py-7">
                      <span className="flex items-center gap-4 md:gap-5">
                        <span className="ark-chevron" aria-hidden="true" />
                        <span className="text-[11px] tracking-[0.2em] text-ember">CH.{ch.n}</span>
                        <span className="font-display text-lg font-medium uppercase tracking-[-0.025em] transition-colors group-hover:text-ember md:text-2xl">
                          {ch.title}
                        </span>
                      </span>
                      <span className="hidden shrink-0 items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-paper/45 sm:inline-flex">
                        <Icon size={13} className="text-ember" /> {ch.page}
                      </span>
                    </summary>

                    <div className="pb-8 pl-9 md:pl-12">
                      <p className="max-w-2xl text-[15px] leading-relaxed text-paper/70">{ch.summary}</p>
                      <ul className="mt-5 space-y-2.5 border-l border-paper/10 pl-5">
                        {ch.takeaways.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-paper/65">
                            <Check size={14} className="mt-1 shrink-0 text-ember" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                )
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------
   Ebook FAQ (native <details>)
------------------------------------------------------------------- */

function EbookFaq() {
  return (
    <section className="border-t border-paper/10 py-24 md:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="03">Questions</Eyebrow>
            <Lines className="mt-6 font-display text-[clamp(2.75rem,6vw,6.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]">
              <span>Good to</span>
              <span>
                <Serif className="normal-case text-ember">know.</Serif>
              </span>
            </Lines>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/55">
              Want our studio to put these frameworks to work directly on your next campaign or website?
            </p>
            <div className="mt-8">
              <PillLink to="/contact" variant="outline">
                Work with ARK
              </PillLink>
            </div>
          </div>

          <div className="ark-accordion border-b border-paper/10 lg:col-span-7">
            {ebookFaqs.map((item, i) => (
              <details key={item.q} open={i === 0} className="group border-t border-paper/10">
                <summary className="ark-summary flex items-center gap-4 py-6 md:py-7">
                  <span className="ark-chevron" aria-hidden="true" />
                  <span className="text-[11px] tracking-[0.2em] text-ember">0{i + 1}</span>
                  <span className="font-display text-lg tracking-[-0.02em] transition-colors group-hover:text-ember md:text-2xl">
                    {item.q}
                  </span>
                </summary>
                <div className="pb-7 pl-12 pr-4">
                  <p className="max-w-2xl text-[15px] leading-relaxed text-paper/60">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------
   Page
------------------------------------------------------------------- */

export default function Ebook() {
  const delay = introDelay()

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <Page title="Free Ebook" label="Ebook">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
        <div className="orb pointer-events-none absolute -right-[15%] top-[5%] h-[58vmax] w-[58vmax] rounded-full bg-[radial-gradient(circle_at_40%_40%,rgb(255_91_31/0.28),transparent_62%)] blur-3xl" />

        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Eyebrow index="E">{ebook.badge}</Eyebrow>
              <Lines
                as="h1"
                trigger="load"
                delay={delay}
                className="mt-8 font-display text-[clamp(3.6rem,11vw,11.5rem)] font-medium uppercase leading-[0.84] tracking-[-0.07em]"
              >
                <span>The free</span>
                <span>
                  <Serif className="normal-case text-ember">playbook.</Serif>
                </span>
              </Lines>

              <Words
                trigger="load"
                delay={delay + 0.3}
                className="mt-10 max-w-xl text-[clamp(1rem,1.35vw,1.2rem)] leading-relaxed text-paper/65"
                text={ebook.tagline}
              />

              {/* Specs strip */}
              <div className="mt-8 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em] text-paper/65">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ember/40 bg-ember/10 px-3.5 py-1.5 text-ember">
                  <Sparkles size={12} /> 100% Free
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3.5 py-1.5">
                  <FileText size={12} className="text-ember" /> {ebook.pages} Pages · PDF
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3.5 py-1.5">
                  <BookOpen size={12} className="text-ember" /> {ebook.chaptersCount} Chapters
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3.5 py-1.5">
                  <Clock size={12} className="text-ember" /> {ebook.readTime}
                </span>
              </div>

              {/* Direct download actions */}
              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href={ebook.pdfUrl}
                  download={ebook.fileName}
                  data-cursor="Download"
                  className="group inline-flex items-center gap-3.5 rounded-full bg-ember py-2.5 pl-6 pr-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-500 hover:bg-paper"
                >
                  Download Free Ebook (PDF)
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:translate-y-0.5">
                    <Download size={15} />
                  </span>
                </a>

                <a
                  href={ebook.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-[13px] font-medium text-paper transition-colors hover:border-ember hover:text-ember"
                >
                  Read PDF online <ExternalLink size={14} />
                </a>
              </div>
              <p className="mt-4 text-xs text-paper/45">
                Instant direct download · No email required · Share freely with your team.
              </p>
            </div>

            {/* 3D Interactive Book Cover */}
            <Reveal delay={0.2} className="lg:col-span-5">
              <EbookCover className="max-w-[360px]" />
            </Reveal>
          </div>
        </Container>
      </section>

      <Marquee
        items={['Free studio ebook', 'Direct PDF download', 'Zero signup gate', 'AI commercials', 'Retention editing', 'Motion systems']}
        className="border-y border-paper/10 bg-ember py-5 font-display text-[clamp(1.6rem,3.5vw,3rem)] font-medium uppercase tracking-[-0.03em] text-ink"
        separator={<span className="mx-[0.5em]">✺</span>}
        duration={32}
      />

      {/* Key Highlights */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ebook.highlights.map((item, i) => (
              <Reveal key={item} delay={i * 0.06} className="h-full">
                <div
                  onPointerMove={onMove}
                  className="spotlight flex h-full flex-col justify-between gap-8 rounded-3xl border border-paper/10 bg-ink-2 p-7 transition-colors hover:border-paper/25"
                >
                  <span className="text-[11px] tracking-[0.2em] text-ember">0{i + 1}</span>
                  <p className="font-display text-lg leading-snug tracking-[-0.02em] text-paper/90">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Chapter Breakdown */}
      <ChapterBreakdown />

      {/* Paper section: Why it's free */}
      <section className="relative z-10 rounded-t-[2rem] bg-paper py-24 text-ink md:rounded-t-[3rem] md:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow index="02" tone="light">
                Open craft
              </Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <Words
                className="font-display text-[clamp(1.85rem,3.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.04em]"
                text="Good creative frameworks shouldn’t sit behind a checkout page. Download our playbook free, use it on your own projects, and build work worth watching."
              />
            </div>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {ebookReasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col justify-between gap-12 bg-paper p-7 md:p-8">
                  <span className="text-[11px] tracking-[0.2em] text-ink/40">{r.n}</span>
                  <div>
                    <h3 className="font-display text-2xl font-medium uppercase tracking-[-0.03em]">
                      {r.title}
                      <span className="text-ember">.</span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/65">{r.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
            {ebookStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col bg-paper p-6 md:p-8">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    className="block font-display text-[clamp(2.75rem,5.5vw,5.25rem)] font-medium leading-none tracking-[-0.06em] tabular-nums"
                  />
                  <p className="mt-3 max-w-[14rem] text-sm leading-relaxed text-ink/60">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Dark section: Final Free Download Banner + FAQ */}
      <div className="relative z-10 -mt-8 rounded-t-[2rem] bg-ink md:-mt-12 md:rounded-t-[3rem]">
        <section className="pt-24 md:pt-32">
          <Container>
            <Reveal>
              <div
                onPointerMove={onMove}
                className="spotlight relative overflow-hidden rounded-[2rem] border border-ember/40 bg-gradient-to-r from-ember/[0.12] via-ink-2 to-ink-2 p-8 md:p-12"
              >
                <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.22),transparent_65%)]" />
                <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                  <div className="max-w-2xl">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-ember">Ready to read?</p>
                    <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.75rem)] font-medium uppercase leading-[0.95] tracking-[-0.045em]">
                      Grab your free copy of <Serif className="normal-case text-ember">{ebook.title}.</Serif>
                    </h2>
                    <p className="mt-3 text-[15px] text-paper/60">
                      Direct A4 PDF download ({ebook.pages} pages) — keep it beside your timeline, prompt sheet or design canvas.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={ebook.pdfUrl}
                      download={ebook.fileName}
                      data-cursor="Download"
                      className="group inline-flex items-center gap-3.5 rounded-full bg-ember py-3 pl-7 pr-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-500 hover:bg-paper"
                    >
                      Download Free PDF
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:translate-y-0.5">
                        <Download size={16} />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        <EbookFaq />
      </div>
    </Page>
  )
}
