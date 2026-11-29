import React from 'react'
import { BookOpen, Check, Download, ExternalLink, FileText, Sparkles } from 'lucide-react'
import { ebook, ebookChapters } from '../data/ebook'
import { Container, Eyebrow, Lines, PillLink, Reveal, Serif } from './ui'

/**
 * Interactive 3D editorial book cover mockup matching the actual PDF cover.
 */
export function EbookCover({ className = '' }) {
  return (
    <div className={`group/book relative mx-auto w-full max-w-[340px] [perspective:1400px] ${className}`}>
      {/* Ambient ember glow */}
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.28),transparent_65%)] blur-2xl transition-opacity duration-700 group-hover/book:opacity-100" />

      {/* 3D Book Body */}
      <a
        href={ebook.pdfUrl}
        download={ebook.fileName}
        data-cursor="PDF"
        aria-label={`Download ${ebook.title} free PDF`}
        className="relative block aspect-[210/297] w-full overflow-hidden rounded-[1.25rem] border border-paper/20 bg-ink shadow-[0_35px_90px_rgba(0,0,0,0.75)] transition-transform duration-700 ease-expo [transform-style:preserve-3d] md:[transform:rotateY(-10deg)_rotateX(3deg)] md:group-hover/book:[transform:rotateY(-2deg)_rotateX(0deg)_translateY(-6px)]"
      >
        {/* Subtle left spine crease */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 bg-gradient-to-r from-black/65 via-white/[0.08] to-transparent" />
        {/* Faint grid pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-paper)_1px,transparent_1px),linear-gradient(90deg,var(--color-paper)_1px,transparent_1px)] [background-size:28px_28px]" />
        {/* Warm diagonal glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.4),transparent_65%)]" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.22),transparent_65%)]" />

        <div className="relative z-10 flex h-full flex-col justify-between p-6 pl-8 sm:p-7 sm:pl-9">
          {/* Cover top bar */}
          <div className="flex items-center justify-between border-b border-paper/15 pb-3.5 text-[9px] uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2 font-display font-semibold text-paper">
              <img src="/logo.png" alt="" className="h-4 w-4 object-contain" />
              ARK STUDIO
            </span>
            <span className="text-ember">FREE PDF</span>
          </div>

          {/* Cover center title */}
          <div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-paper/45">
              <span className="text-ember">(01)</span> Open Playbook
            </p>
            <p className="mt-3 font-display text-[2.45rem] font-medium uppercase leading-[0.86] tracking-[-0.06em] text-paper sm:text-[2.8rem]">
              Make
              <br />
              the <Serif className="normal-case text-ember">scroll</Serif>
              <br />
              stop<span className="text-ember">.</span>
            </p>
            <p className="mt-4 max-w-[22ch] text-[11px] leading-relaxed text-paper/60">
              AI commercials, high-retention editing, motion systems & creative web.
            </p>
          </div>

          {/* Cover footer */}
          <div className="flex items-center justify-between border-t border-paper/15 pt-3.5 text-[9px] uppercase tracking-[0.18em] text-paper/50">
            <span>{ebook.chaptersCount} Chapters · {ebook.pages} Pages</span>
            <span className="inline-flex items-center gap-1 text-ember">
              Download <Download size={10} />
            </span>
          </div>
        </div>
      </a>
    </div>
  )
}

/**
 * Free Ebook showcase embedded on the Home page.
 */
export default function EbookShowcase() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <section className="relative border-t border-paper/10 py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="005">Free Studio Ebook</Eyebrow>
            <Lines className="mt-6 font-display text-[clamp(2.75rem,6.5vw,7rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]">
              <span>Read the</span>
              <span>
                ARK <Serif className="normal-case text-ember">playbook.</Serif>
              </span>
            </Lines>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <PillLink to="/ebook" variant="outline">
              Explore the ebook
            </PillLink>
          </div>
        </div>

        {/* Main editorial showcase card */}
        <Reveal className="mt-14">
          <div
            onPointerMove={onMove}
            className="spotlight relative overflow-hidden rounded-[2rem] border border-paper/10 bg-ink-2 p-7 md:p-12"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.16),transparent_65%)]" />

            <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Book visual */}
              <div className="lg:col-span-5">
                <EbookCover />
              </div>

              {/* Explanation & direct free download */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-ember px-3.5 py-1 font-semibold text-ink">
                    <Sparkles size={12} /> 100% Free PDF
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3 py-1 text-paper/65">
                    <FileText size={12} className="text-ember" /> {ebook.pages} Pages · {ebook.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3 py-1 text-paper/65">
                    <BookOpen size={12} className="text-ember" /> No signup needed
                  </span>
                </div>

                <h3 className="mt-7 font-display text-[clamp(1.9rem,3.4vw,3.25rem)] font-medium uppercase leading-[0.95] tracking-[-0.045em]">
                  {ebook.title}
                </h3>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-paper/65">
                  {ebook.tagline}
                </p>

                {/* Chapter preview list */}
                <div className="mt-8 border-t border-paper/10 pt-6">
                  <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-ember">Inside the 5 chapters</p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {ebookChapters.map((ch) => (
                      <li key={ch.n} className="flex items-start gap-2.5 text-sm text-paper/75">
                        <Check size={14} className="mt-1 shrink-0 text-ember" />
                        <span>
                          <span className="mr-1.5 text-[11px] tracking-[0.15em] text-paper/40">{ch.n}</span>
                          {ch.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct free download CTAs */}
                <div className="mt-9 flex flex-wrap items-center gap-3.5 border-t border-paper/10 pt-7">
                  <a
                    href={ebook.pdfUrl}
                    download={ebook.fileName}
                    data-cursor="Download"
                    className="group inline-flex items-center gap-3.5 rounded-full bg-ember py-2.5 pl-6 pr-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-500 hover:bg-paper"
                  >
                    Download Free PDF
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:translate-y-0.5">
                      <Download size={15} />
                    </span>
                  </a>

                  <a
                    href={ebook.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-[13px] font-medium text-paper/80 transition-colors hover:border-ember hover:text-ember"
                  >
                    Read in browser <ExternalLink size={14} />
                  </a>

                  <PillLink to="/ebook" variant="outline" className="py-1.5">
                    Chapter breakdown
                  </PillLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
