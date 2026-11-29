import React, { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Check, Lock, Sparkles, Tag, X } from 'lucide-react'
import { ACADEMY_PROMO } from '../data/courses'
import { EMAIL } from '../data/site'

const LEVELS = ['Intermediate', 'Advanced', 'Agency / Studio Lead', 'Founder / Creator']

/**
 * Native <dialog> modal for course enrollment.
 * Follows modern web dialog guidelines:
 * - Opened via showModal() (browser handles top layer, inert page, focus trap, Esc, focus return)
 * - No redundant role="dialog" / aria-modal / overflow:hidden body lock
 * - closedby="any" + pointerdown/pointerup bounds fallback when unsupported
 * - overscroll-behavior: contain on dialog:modal & dialog::backdrop (in index.css)
 */
export default function EnrollDialog({ course, billing = 'once', onClose }) {
  if (!course) return null
  return <EnrollDialogInner course={course} billing={billing} onClose={onClose} />
}

function EnrollDialogInner({ course, billing, onClose }) {
  const dialogRef = useRef(null)
  const nameRef = useRef(null)
  const titleId = useId()

  const [plan, setPlan] = useState(billing)
  const [promoInput, setPromoInput] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', level: 'Advanced', goal: '' })
  const [submitted, setSubmitted] = useState(false)
  const [refCode, setRefCode] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (!dialog.open) {
      window.__lenis?.stop()
      dialog.showModal()
      nameRef.current?.focus()
    }

    const handleClose = () => {
      dialog.returnValue = ''
      window.__lenis?.start()
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    // Progressive light-dismiss fallback when closedby is not natively supported
    let cleanupFallback
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      let pressedOutside = false
      const onDown = (e) => {
        pressedOutside = outside(e)
      }
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close()
      }
      dialog.addEventListener('pointerdown', onDown)
      dialog.addEventListener('pointerup', onUp)
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown)
        dialog.removeEventListener('pointerup', onUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      cleanupFallback?.()
      if (dialog.open) dialog.close()
      window.__lenis?.start()
    }
  }, [onClose])

  const basePrice = plan === 'split' ? course.splitPrice : course.price
  const discount = promoApplied ? Math.round(basePrice * (ACADEMY_PROMO.discountPercent / 100)) : 0
  const finalPrice = Math.max(0, basePrice - discount)

  const applyPromo = () => {
    const clean = promoInput.trim().toUpperCase()
    if (clean === ACADEMY_PROMO.code) {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoApplied(false)
      setPromoError(`Try code ${ACADEMY_PROMO.code} for ${ACADEMY_PROMO.discountPercent}% off`)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const code = `ARK-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    setRefCode(code)
    const planText = plan === 'split' ? `3 monthly payments of ₹${finalPrice}/mo` : `One-time payment of ₹${finalPrice}`
    const body = [
      `Hi ARK Academy,`,
      ``,
      `I'd like to reserve a seat in: ${course.title}`,
      `Reference: ${code}`,
      `Plan: ${planText}${promoApplied ? ` (Promo ${ACADEMY_PROMO.code} applied)` : ''}`,
      ``,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Experience Level: ${form.level}`,
      form.goal ? `Goal: ${form.goal}` : null,
      ``,
      `Please send over the payment & onboarding link.`,
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Course Enrollment — ${course.title} (${code})`)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      data-lenis-prevent
      className="ark-dialog m-auto w-[min(94vw,46rem)] max-h-[90svh] overflow-y-auto rounded-[1.75rem] border border-paper/15 bg-ink-2 p-0 text-paper shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(255_91_31/0.25),transparent_65%)]" />

        {/* Header */}
        <div className="relative flex items-start justify-between gap-6 border-b border-paper/10 p-6 md:p-8">
          <div>
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ember">
              <Sparkles size={12} /> ARK Academy Enrollment
            </p>
            <h1 id={titleId} className="mt-2 font-display text-2xl font-medium uppercase leading-tight tracking-[-0.03em] md:text-3xl">
              {course.title}
            </h1>
            <p className="mt-1.5 text-sm text-paper/55">
              {course.duration} · {course.lessons} HD lessons · {course.hours}
            </p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close enrollment dialog"
              className="group grid h-11 w-11 shrink-0 place-items-center rounded-full border border-paper/20 text-paper transition-colors hover:border-ember hover:bg-ember hover:text-ink"
            >
              <X size={18} className="transition-transform duration-500 group-hover:rotate-90" />
            </button>
          </form>
        </div>

        <div className="relative p-6 md:p-8">
          {submitted ? (
            <div className="py-6" role="status">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-ember text-ink">
                <Check size={24} />
              </span>
              <h2 className="mt-6 font-display text-3xl font-medium uppercase tracking-[-0.04em]">
                Seat reserved <span className="text-ember">({refCode})</span>
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-paper/65">
                Your email app should have opened with your enrollment summary for <span className="text-paper">{course.title}</span>. Send the email and we’ll reply with your instant onboarding & checkout link — or write directly to{' '}
                <a href={`mailto:${EMAIL}`} className="link-line text-ember">
                  {EMAIL}
                </a>
                .
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <form method="dialog">
                  <button
                    type="submit"
                    className="rounded-full bg-paper px-6 py-3 text-[13px] font-medium text-ink transition-colors hover:bg-ember"
                  >
                    Back to courses
                  </button>
                </form>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-paper/20 px-6 py-3 text-[13px] text-paper/75 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  Edit details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Billing option selector */}
              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-paper/45">Choose payment plan</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPlan('once')}
                    aria-pressed={plan === 'once'}
                    className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                      plan === 'once' ? 'border-ember bg-ember/[0.1]' : 'border-paper/15 bg-ink/50 hover:border-paper/35'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-paper/70">One-time payment</span>
                      <span className="rounded-full bg-ember/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ember">
                        Best value
                      </span>
                    </div>
                    <p className="mt-2 font-display text-3xl font-medium tabular-nums tracking-[-0.03em]">
                      ₹{promoApplied ? Math.round(course.price * (1 - ACADEMY_PROMO.discountPercent / 100)) : course.price}
                      <span className="ml-2 text-sm font-normal text-paper/40 line-through">₹{course.originalPrice}</span>
                    </p>
                    <p className="mt-1 text-xs text-paper/50">Instant lifetime access · No recurring bills</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPlan('split')}
                    aria-pressed={plan === 'split'}
                    className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                      plan === 'split' ? 'border-ember bg-ember/[0.1]' : 'border-paper/15 bg-ink/50 hover:border-paper/35'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-paper/70">3× Monthly split</span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-paper/45">Flexible</span>
                    </div>
                    <p className="mt-2 font-display text-3xl font-medium tabular-nums tracking-[-0.03em]">
                      ₹{promoApplied ? Math.round(course.splitPrice * (1 - ACADEMY_PROMO.discountPercent / 100)) : course.splitPrice}
                      <span className="ml-1 text-sm font-normal text-paper/50">/mo × 3</span>
                    </p>
                    <p className="mt-1 text-xs text-paper/50">Full access unlocked on day one</p>
                  </button>
                </div>
              </div>

              {/* Promo code */}
              <div className="rounded-2xl border border-paper/10 bg-ink/50 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag size={14} className="text-ember" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={`Studio code (try ${ACADEMY_PROMO.code})`}
                    aria-label="Promo code"
                    className="min-w-0 flex-1 bg-transparent text-sm text-paper outline-none placeholder:text-paper/35"
                  />
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="rounded-full border border-paper/20 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:border-ember hover:bg-ember hover:text-ink"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied ? (
                  <p className="mt-2 text-xs text-ember">
                    ✓ {ACADEMY_PROMO.code} applied — you save ₹{discount} ({ACADEMY_PROMO.label})
                  </p>
                ) : promoError ? (
                  <p className="mt-2 text-xs text-paper/55">{promoError}</p>
                ) : null}
              </div>

              {/* Student details */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enroll-name" className="block text-[11px] uppercase tracking-[0.18em] text-paper/45">
                    Full name
                  </label>
                  <input
                    ref={nameRef}
                    id="enroll-name"
                    required
                    autoFocus
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Alex Rivera"
                    className="field mt-2 w-full py-2.5 text-[15px]"
                  />
                </div>
                <div>
                  <label htmlFor="enroll-email" className="block text-[11px] uppercase tracking-[0.18em] text-paper/45">
                    Email address
                  </label>
                  <input
                    id="enroll-email"
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="alex@studio.com"
                    className="field mt-2 w-full py-2.5 text-[15px]"
                  />
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-[11px] uppercase tracking-[0.18em] text-paper/45">Current level</p>
                <div className="flex flex-wrap gap-2">
                  {LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, level: lvl }))}
                      aria-pressed={form.level === lvl}
                      className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                        form.level === lvl ? 'border-ember bg-ember text-ink font-medium' : 'border-paper/15 text-paper/65 hover:border-paper/45'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="enroll-goal" className="block text-[11px] uppercase tracking-[0.18em] text-paper/45">
                  What do you want to master? <span className="text-paper/30">(optional)</span>
                </label>
                <input
                  id="enroll-goal"
                  value={form.goal}
                  onChange={(e) => setForm((f) => ({ ...f, goal: e.target.value }))}
                  placeholder="e.g. Scaling AI UGC retainers, landing Awwwards clients…"
                  className="field mt-2 w-full py-2.5 text-[15px]"
                />
              </div>

              {/* Footer bar */}
              <div className="flex flex-col justify-between gap-4 border-t border-paper/10 pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-paper/45">Total due today</p>
                  <p className="font-display text-3xl font-medium tabular-nums tracking-[-0.03em]">
                    ₹{finalPrice}
                    {plan === 'split' ? <span className="ml-1 text-sm font-normal text-paper/50">/mo</span> : <span className="ml-2 text-xs font-normal uppercase tracking-[0.16em] text-ember">INR · Lifetime</span>}
                  </p>
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-ember py-3.5 pl-6 pr-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-paper"
                >
                  Reserve seat
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              </div>
              <p className="flex items-center gap-2 text-xs text-paper/40">
                <Lock size={12} /> 14-day satisfaction guarantee · Lifetime updates included
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}
