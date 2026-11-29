import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Check, Clock, Layers, Sparkles } from 'lucide-react'
import { ACADEMY_PROMO, courses, studioPass } from '../data/courses'
import { Container, Eyebrow, Lines, PillLink, Reveal, Serif } from './ui'
import EnrollDialog from './EnrollDialog'

export function BillingToggle({ billing, onChange }) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-paper/15 bg-ink-2 p-1"
      role="group"
      aria-label="Payment plan"
    >
      {[
        { id: 'once', label: 'One-time' },
        { id: 'split', label: '3× Monthly' },
      ].map((opt) => {
        const active = billing === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={`relative rounded-full px-4 py-2 text-[12px] font-medium transition-colors duration-300 ${
              active ? 'text-ink' : 'text-paper/60 hover:text-paper'
            }`}
          >
            {active ? (
              <motion.span
                layoutId="billing-pill"
                className="absolute inset-0 rounded-full bg-ember"
                transition={{ type: 'spring', bounce: 0.18, duration: 0.55 }}
              />
            ) : null}
            <span className="relative">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function CourseCard({ course, billing, onEnroll, onInspect, index = 0 }) {
  const Icon = course.icon

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const displayPrice = billing === 'split' ? course.splitPrice : course.price
  const savings = course.originalPrice - course.price

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article
        onPointerMove={onMove}
        className={`spotlight group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 transition-colors duration-500 md:p-8 ${
          course.featured
            ? 'border-ember/55 bg-gradient-to-b from-ember/[0.1] via-ink-2 to-ink-2'
            : 'border-paper/10 bg-ink-2 hover:border-paper/25'
        }`}
      >
        <div>
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-paper/45">
              <span className="text-ember">{course.n}</span>
              <span>{course.level}</span>
            </span>
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                course.featured ? 'bg-ember text-ink' : 'border border-paper/15 text-paper/65'
              }`}
            >
              {course.badge}
            </span>
          </div>

          {/* Icon + Title */}
          <div className="mt-8 flex items-start justify-between gap-4">
            <span
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl border transition-colors duration-500 ${
                course.featured
                  ? 'border-ember/40 bg-ember text-ink'
                  : 'border-paper/15 bg-ink text-ember group-hover:border-ember/50 group-hover:bg-ember group-hover:text-ink'
              }`}
            >
              <Icon size={20} strokeWidth={1.6} />
            </span>
            <div className="flex flex-wrap justify-end gap-2 text-[11px] uppercase tracking-[0.16em] text-paper/50">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/10 px-2.5 py-1">
                <Clock size={11} className="text-ember" /> {course.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/10 px-2.5 py-1">
                <BookOpen size={11} className="text-ember" /> {course.lessons} lessons
              </span>
            </div>
          </div>

          <h3 className="mt-7 font-display text-[clamp(1.65rem,2.3vw,2.2rem)] font-medium uppercase leading-[0.98] tracking-[-0.04em]">
            {course.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-paper/60">{course.tagline}</p>

          {/* Tools stack */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {course.tools.slice(0, 5).map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-paper/10 bg-ink/60 px-3 py-1 text-[11px] text-paper/70"
              >
                {tool}
              </span>
            ))}
            {course.tools.length > 5 ? (
              <span className="rounded-full border border-paper/10 px-2.5 py-1 text-[11px] text-paper/45">
                +{course.tools.length - 5}
              </span>
            ) : null}
          </div>

          {/* Outcomes */}
          <ul className="mt-7 space-y-2.5 border-t border-paper/10 pt-6">
            {course.outcomes.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-paper/70">
                <Check size={14} className="mt-1 shrink-0 text-ember" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing + Actions */}
        <div className="mt-8 border-t border-paper/10 pt-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-paper/40">
                {billing === 'split' ? '3 monthly payments' : `Lifetime access · Save ₹${savings}`}
              </p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-medium tabular-nums tracking-[-0.04em]">
                  ₹{displayPrice}
                </span>
                {billing === 'split' ? (
                  <span className="text-sm text-paper/50">/mo</span>
                ) : (
                  <span className="text-sm text-paper/35 line-through">₹{course.originalPrice}</span>
                )}
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-ember">{course.hours}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-cursor="Enroll"
              onClick={() => onEnroll(course)}
              className={`group/btn flex flex-1 items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.15em] transition-colors duration-400 ${
                course.featured
                  ? 'bg-ember text-ink hover:bg-paper'
                  : 'bg-paper text-ink hover:bg-ember'
              }`}
            >
              Enroll now
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/btn:rotate-45" />
            </button>

            {onInspect ? (
              <button
                type="button"
                onClick={() => onInspect(course.id)}
                className="rounded-full border border-paper/20 px-4 py-3 text-[12px] font-medium text-paper/75 transition-colors hover:border-ember hover:text-ember"
              >
                Syllabus
              </button>
            ) : (
              <Link
                to={`/courses#${course.id}`}
                className="rounded-full border border-paper/20 px-4 py-3 text-[12px] font-medium text-paper/75 transition-colors hover:border-ember hover:text-ember"
              >
                Syllabus
              </Link>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function AllAccessBanner({ billing, onEnroll }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const price = billing === 'split' ? studioPass.splitPrice : studioPass.price

  return (
    <Reveal className="mt-6">
      <div
        onPointerMove={onMove}
        className="spotlight relative overflow-hidden rounded-[1.75rem] border border-ember/40 bg-gradient-to-r from-ember/[0.12] via-ink-2 to-ink-2 p-7 md:p-10"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.22),transparent_65%)]" />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-ember px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                <Layers size={12} /> {studioPass.badge}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-paper/50">
                Use code <span className="text-ember">{ACADEMY_PROMO.code}</span> for extra {ACADEMY_PROMO.discountPercent}% off
              </span>
            </div>
            <h3 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,3.1rem)] font-medium uppercase leading-[0.95] tracking-[-0.045em]">
              {studioPass.title}
            </h3>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-paper/65">{studioPass.tagline}</p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {studioPass.perks.slice(0, 4).map((perk) => (
                <div key={perk} className="flex items-start gap-2.5 text-sm text-paper/75">
                  <Check size={14} className="mt-1 shrink-0 text-ember" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 border-t border-paper/10 pt-6 lg:col-span-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-right">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">
                {studioPass.lessons} lessons · {studioPass.hours} · Lifetime
              </p>
              <div className="mt-2 flex items-baseline gap-3 lg:justify-end">
                <span className="font-display text-[clamp(2.75rem,4.5vw,4.5rem)] font-medium leading-none tabular-nums tracking-[-0.05em]">
                  ₹{price}
                </span>
                {billing === 'split' ? (
                  <span className="text-base text-paper/55">/mo × 3</span>
                ) : (
                  <span className="text-lg text-paper/35 line-through">₹{studioPass.originalPrice}</span>
                )}
              </div>
            </div>
            <button
              type="button"
              data-cursor="Unlock"
              onClick={() => onEnroll(studioPass)}
              className="group inline-flex items-center gap-4 rounded-full bg-ember py-2.5 pl-7 pr-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-500 hover:bg-paper"
            >
              Unlock All-Access
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/**
 * Rich Courses section embedded on the Home page.
 */
export default function CoursesShowcase() {
  const [billing, setBilling] = useState('once')
  const [selectedCourse, setSelectedCourse] = useState(null)

  return (
    <section className="relative border-t border-paper/10 py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="005">ARK Academy</Eyebrow>
            <Lines className="mt-6 font-display text-[clamp(2.75rem,6.5vw,7rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]">
              <span>Advanced</span>
              <span>
                studio <Serif className="normal-case text-ember">courses.</Serif>
              </span>
            </Lines>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-[15px] leading-relaxed text-paper/55">
              We open the exact systems behind our studio output — advanced curriculums in AI commercial direction, retention motion design and interactive 3D web engineering.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <BillingToggle billing={billing} onChange={setBilling} />
              <PillLink to="/courses" variant="outline">
                Full academy
              </PillLink>
            </div>
          </div>
        </div>

        {/* Promo strip */}
        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-paper/10 bg-ink-2/70 px-5 py-3.5 text-xs text-paper/65">
          <span className="flex items-center gap-2.5">
            <Sparkles size={14} className="text-ember" />
            <span>
              <strong className="font-medium text-paper">Early cohort enrollment open</strong> — all raw project files, prompts & lifetime updates included.
            </span>
          </span>
          <span className="uppercase tracking-[0.18em] text-ember">Code: {ACADEMY_PROMO.code} ({ACADEMY_PROMO.discountPercent}% off)</span>
        </Reveal>

        {/* 3 Flagship course cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {courses.map((course, i) => (
            <CourseCard
              key={course.id}
              course={course}
              billing={billing}
              onEnroll={setSelectedCourse}
              index={i}
            />
          ))}
        </div>

        {/* All-access bundle */}
        <AllAccessBanner billing={billing} onEnroll={setSelectedCourse} />
      </Container>

      <EnrollDialog course={selectedCourse} billing={billing} onClose={() => setSelectedCourse(null)} />
    </section>
  )
}
