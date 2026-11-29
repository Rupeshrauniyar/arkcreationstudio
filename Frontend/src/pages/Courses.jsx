import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, BookOpen, Check, Clock, Download, Layers, PlayCircle, Sparkles } from 'lucide-react'
import Page from '../components/Page'
import EnrollDialog from '../components/EnrollDialog'
import { AllAccessBanner, BillingToggle, CourseCard } from '../components/CoursesShowcase'
import { Container, Counter, Eyebrow, Lines, Marquee, PillLink, Reveal, Serif, Words } from '../components/ui'
import { introDelay, scrollToTarget } from '../lib/motion'
import { ACADEMY_PROMO, academyPillars, academyStats, courseFaqs, courses, studioPass } from '../data/courses'

/* ------------------------------------------------------------------
   Interactive Curriculum Inspector with native <details> accordion
------------------------------------------------------------------- */

function CurriculumInspector({ activeId, onChangeTrack, onEnroll }) {
  const course = courses.find((c) => c.id === activeId) || courses[0]
  const accordionRef = useRef(null)
  const [allExpanded, setAllExpanded] = useState(false)

  // Reset expand-all indicator when switching courses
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
  }, [course.id])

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
    <section id="curriculum" className="scroll-mt-24 border-t border-paper/10 py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="02">Deep syllabus</Eyebrow>
            <Lines className="mt-6 font-display text-[clamp(2.75rem,6.5vw,7rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]">
              <span>Inside the</span>
              <span>
                <Serif className="normal-case text-ember">curriculum.</Serif>
              </span>
            </Lines>
          </div>
          <Words
            className="max-w-md text-[15px] leading-relaxed text-paper/55 lg:col-span-4 lg:justify-self-end lg:text-right"
            text="Switch between tracks to inspect every single module, lesson count, and raw studio file included."
          />
        </div>

        {/* Track selector tabs */}
        <div
          className="no-scrollbar mt-12 flex gap-2 overflow-x-auto border-b border-paper/10 pb-6"
          role="tablist"
          aria-label="Course curriculum selector"
        >
          {courses.map((c) => {
            const active = c.id === course.id
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeTrack(c.id)}
                className={`relative shrink-0 rounded-full border px-5 py-3 text-[13px] font-medium transition-colors duration-300 ${
                  active ? 'border-ember bg-ember text-ink' : 'border-paper/15 bg-ink-2 text-paper/70 hover:border-paper/45 hover:text-paper'
                }`}
              >
                <span className={`mr-2 text-[11px] tracking-[0.16em] ${active ? 'text-ink/70' : 'text-ember'}`}>{c.n}</span>
                {c.shortTitle}
              </button>
            )
          })}
        </div>

        {/* Inspector layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid gap-12 lg:grid-cols-12"
          >
            {/* Left sticky summary */}
            <div className="lg:col-span-5">
              <div className="rounded-[1.75rem] border border-paper/10 bg-ink-2 p-7 md:p-9 lg:sticky lg:top-28">
                <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ember">
                  {course.badge}
                </span>
                <h3 className="mt-6 font-display text-[clamp(1.8rem,3vw,2.75rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em]">
                  {course.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-paper/60">{course.description}</p>

                <div className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10">
                  <div className="bg-ink p-4">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">Duration</p>
                    <p className="mt-1.5 font-display text-base font-medium">{course.duration}</p>
                  </div>
                  <div className="bg-ink p-4">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">Lessons</p>
                    <p className="mt-1.5 font-display text-base font-medium">{course.lessons} HD</p>
                  </div>
                  <div className="bg-ink p-4">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">Runtime</p>
                    <p className="mt-1.5 font-display text-base font-medium">{course.hours}</p>
                  </div>
                </div>

                {/* Downloadable studio assets */}
                <div className="mt-8 border-t border-paper/10 pt-6">
                  <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ember">
                    <Download size={13} /> Included studio files
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {course.assetsIncluded.map((asset) => (
                      <li key={asset} className="flex items-start gap-2.5 text-sm text-paper/70">
                        <Check size={14} className="mt-1 shrink-0 text-ember" />
                        <span>{asset}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools mastered */}
                <div className="mt-7 border-t border-paper/10 pt-6">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-paper/40">Tools you’ll master</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {course.tools.map((t) => (
                      <span key={t} className="rounded-full border border-paper/15 bg-ink px-3 py-1 text-xs text-paper/75">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-paper/10 pt-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">Lifetime seat</p>
                    <p className="font-display text-3xl font-medium tabular-nums tracking-[-0.03em]">
                      ₹{course.price}{' '}
                      <span className="text-sm font-normal text-paper/35 line-through">₹{course.originalPrice}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnroll(course)}
                    className="group inline-flex items-center gap-3 rounded-full bg-ember py-2.5 pl-6 pr-2.5 text-[12px] font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-paper"
                  >
                    Enroll now
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={14} />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right syllabus native <details> accordion */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">
                  {course.modules.length} Modules · {course.lessons} Lessons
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
                {course.modules.map((mod, idx) => (
                  <details
                    key={mod.n}
                    open={idx === 0}
                    className="group border-t border-paper/10"
                  >
                    <summary className="ark-summary flex items-center justify-between gap-4 py-6 md:py-7">
                      <span className="flex items-center gap-4 md:gap-5">
                        <span className="ark-chevron" aria-hidden="true" />
                        <span className="text-[11px] tracking-[0.2em] text-ember">M{mod.n}</span>
                        <span className="font-display text-lg font-medium uppercase tracking-[-0.025em] transition-colors group-hover:text-ember md:text-2xl">
                          {mod.title}
                        </span>
                      </span>
                      <span className="hidden shrink-0 items-center gap-1.5 text-xs text-paper/45 sm:inline-flex">
                        <Clock size={12} className="text-ember" /> {mod.duration}
                      </span>
                    </summary>

                    <div className="pb-7 pl-9 md:pl-12">
                      <ul className="space-y-3 border-l border-paper/10 pl-5">
                        {mod.lessons.map((lesson, lIdx) => (
                          <li key={lesson} className="flex items-start gap-3 text-[14px] leading-relaxed text-paper/70">
                            <PlayCircle size={16} className="mt-0.5 shrink-0 text-ember/80" />
                            <span>
                              <span className="mr-2 text-[11px] tabular-nums text-paper/35">
                                {mod.n}.{lIdx + 1}
                              </span>
                              {lesson}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------
   Course FAQ using native <details>
------------------------------------------------------------------- */

function CourseFaq() {
  return (
    <section className="border-t border-paper/10 py-24 md:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="05">Questions</Eyebrow>
            <Lines className="mt-6 font-display text-[clamp(2.75rem,6vw,6.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]">
              <span>Academy</span>
              <span>
                <Serif className="normal-case text-ember">FAQ.</Serif>
              </span>
            </Lines>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/55">
              Need team licenses or a custom workshop for your creative department? Reach out directly.
            </p>
            <div className="mt-8">
              <PillLink to="/contact" variant="outline">
                Team & enterprise inquiries
              </PillLink>
            </div>
          </div>

          <div className="ark-accordion border-b border-paper/10 lg:col-span-7">
            {courseFaqs.map((item, i) => (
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

export default function Courses() {
  const delay = introDelay()
  const { hash } = useLocation()
  const [billing, setBilling] = useState('once')
  const [activeTrack, setActiveTrack] = useState(courses[0].id)
  const [enrolling, setEnrolling] = useState(null)

  useEffect(() => {
    if (!hash) return undefined
    const targetId = hash.replace('#', '')
    const match = courses.find((c) => c.id === targetId)
    if (match) {
      setActiveTrack(match.id)
      const t = setTimeout(() => scrollToTarget('#curriculum', -90), delay * 1000 + 250)
      return () => clearTimeout(t)
    }
    return undefined
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  const inspectTrack = (id) => {
    setActiveTrack(id)
    scrollToTarget('#curriculum', -90)
  }

  const flagship = courses[0]

  return (
    <Page title="Courses" label="Academy">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
        <div className="orb pointer-events-none absolute -right-[15%] top-[5%] h-[58vmax] w-[58vmax] rounded-full bg-[radial-gradient(circle_at_40%_40%,rgb(255_91_31/0.3),transparent_62%)] blur-3xl" />

        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow index="A">ARK Academy · Advanced Tracks</Eyebrow>
              <Lines
                as="h1"
                trigger="load"
                delay={delay}
                className="mt-8 font-display text-[clamp(3.6rem,11.5vw,12rem)] font-medium uppercase leading-[0.84] tracking-[-0.07em]"
              >
                <span>Master</span>
                <span>
                  the <Serif className="normal-case text-ember">craft.</Serif>
                </span>
              </Lines>

              <Words
                trigger="load"
                delay={delay + 0.3}
                className="mt-10 max-w-xl text-[clamp(1rem,1.35vw,1.2rem)] leading-relaxed text-paper/60"
                text="Advanced, project-based courses built straight from our commercial studio pipelines. Real timelines, real prompts, real code — zero beginner fluff."
              />

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToTarget('#tracks', -80)}
                  className="group inline-flex items-center gap-3 rounded-full bg-ember py-2.5 pl-6 pr-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper"
                >
                  Browse courses
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper">
                    <ArrowDownRight size={16} className="transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setEnrolling(studioPass)}
                  className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-[13px] font-medium text-paper transition-colors hover:border-ember hover:text-ember"
                >
                  <Layers size={15} className="text-ember" /> All-Access Pass (₹{studioPass.price})
                </button>
              </div>
            </div>

            {/* Hero featured spotlight card */}
            <Reveal delay={0.2} className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-ember/40 bg-ink-2/90 p-7 backdrop-blur-xl md:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.25),transparent_65%)]" />
                <div className="relative flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                  <span className="flex items-center gap-2 text-ember">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ember" /> {flagship.cohort}
                  </span>
                  <span className="text-paper/45">Track 01</span>
                </div>

                <h2 className="relative mt-6 font-display text-3xl font-medium uppercase leading-[0.95] tracking-[-0.04em] md:text-4xl">
                  {flagship.title}
                </h2>
                <p className="relative mt-3 text-sm leading-relaxed text-paper/60">{flagship.tagline}</p>

                <div className="relative mt-6 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em] text-paper/65">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3 py-1.5">
                    <Clock size={12} className="text-ember" /> {flagship.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3 py-1.5">
                    <BookOpen size={12} className="text-ember" /> {flagship.lessons} HD lessons
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-3 py-1.5">
                    <Sparkles size={12} className="text-ember" /> Code {ACADEMY_PROMO.code}
                  </span>
                </div>

                <div className="relative mt-7 flex items-end justify-between gap-4 border-t border-paper/10 pt-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">Early cohort seat</p>
                    <p className="mt-1 font-display text-4xl font-medium tabular-nums tracking-[-0.04em]">
                      ₹{flagship.price}
                      <span className="ml-2 text-sm font-normal text-paper/35 line-through">₹{flagship.originalPrice}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    data-cursor="Enroll"
                    onClick={() => setEnrolling(flagship)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-paper px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-ember"
                  >
                    Reserve seat
                    <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Marquee
        items={['Advanced curriculums', 'Raw studio files', 'AI commercial mastery', 'Motion systems', 'Creative 3D web', 'Lifetime access']}
        className="border-y border-paper/10 bg-ember py-5 font-display text-[clamp(1.6rem,3.5vw,3rem)] font-medium uppercase tracking-[-0.03em] text-ink"
        separator={<span className="mx-[0.5em]">✺</span>}
        duration={32}
      />

      {/* Catalog */}
      <section id="tracks" className="scroll-mt-24 py-24 md:py-36">
        <Container>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow index="01">Choose your track</Eyebrow>
              <Lines className="mt-6 font-display text-[clamp(2.5rem,6vw,6.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]">
                <span>Three advanced</span>
                <span>
                  <Serif className="normal-case text-ember">disciplines.</Serif>
                </span>
              </Lines>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <BillingToggle billing={billing} onChange={setBilling} />
              <p className="text-xs text-paper/45">
                Use studio code <span className="text-ember">{ACADEMY_PROMO.code}</span> inside checkout for {ACADEMY_PROMO.discountPercent}% off
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {courses.map((course, i) => (
              <CourseCard
                key={course.id}
                course={course}
                billing={billing}
                onEnroll={setEnrolling}
                onInspect={inspectTrack}
                index={i}
              />
            ))}
          </div>

          <AllAccessBanner billing={billing} onEnroll={setEnrolling} />
        </Container>
      </section>

      {/* Curriculum Inspector */}
      <CurriculumInspector activeId={activeTrack} onChangeTrack={setActiveTrack} onEnroll={setEnrolling} />

      {/* High-contrast Paper section: How ARK teaches */}
      <section className="relative z-10 rounded-t-[2rem] bg-paper py-24 text-ink md:rounded-t-[3rem] md:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow index="03" tone="light">
                Built by practitioners
              </Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <Words
                className="font-display text-[clamp(1.85rem,3.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.04em]"
                text="Most courses teach outdated theory. ARK Academy teaches the exact commercial workflows shipping real client revenue today."
              />
            </div>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {academyPillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col justify-between gap-12 bg-paper p-7 md:p-8">
                  <span className="text-[11px] tracking-[0.2em] text-ink/40">{p.n}</span>
                  <div>
                    <h3 className="font-display text-2xl font-medium uppercase tracking-[-0.03em]">
                      {p.title}
                      <span className="text-ember">.</span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Stats row */}
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
            {academyStats.map((s, i) => (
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

      {/* Dark transition back to FAQ */}
      <div className="relative z-10 -mt-8 rounded-t-[2rem] bg-ink md:-mt-12 md:rounded-t-[3rem]">
        <CourseFaq />
      </div>

      <EnrollDialog course={enrolling} billing={billing} onClose={() => setEnrolling(null)} />
    </Page>
  )
}
