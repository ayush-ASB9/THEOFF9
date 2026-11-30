'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'

export type RoleKey = 'founders-office' | 'gtm-fellowship' | 'founding-engineer'

type RoleConfig = {
  role: string
  eyebrow: string
  title: string
  description: string
  perks?: string[]
  classLabel: string
  ageMinimum: number
  xLabel: string
  xType: 'text' | 'url'
  questions: [{ label: string; placeholder: string }, { label: string; placeholder: string }]
  commitmentLabel: string
}

export const roleConfigs: Record<RoleKey, RoleConfig> = {
  'founders-office': {
    role: "Founder's Office Intern",
    eyebrow: '[ ROLE 01 · STEALTH · 3-MONTH INTERNSHIP · REMOTE ]',
    title: "Founder's Office Intern",
    description: 'We\'ve built 2 products in stealth. Looking for 1 hungry student who wants to become a founder someday—a 3-month mini-founder role spanning hiring, managing people, GTM, content, and launch ops. Doesn\'t matter if you\'re in school or college, and zero experience is needed—just speed and ownership.',
    perks: [
      'Learn hands-on how to use existing AI tools & build basic automations',
      'Official THEOFF9 Internship Certificate + personal recommendation',
      'Permanent core role after 3 months if you prove yourself',
    ],
    classLabel: 'CURRENT CLASS OR COLLEGE YEAR',
    ageMinimum: 13,
    xLabel: 'X (TWITTER) HANDLE',
    xType: 'text',
    questions: [
      { label: 'WHY DO YOU WANT TO BECOME A FOUNDER SOMEDAY?', placeholder: 'Keep it real. No corporate buzzwords.' },
      { label: 'TELL US ONE TIME YOU FIGURED SOMETHING OUT FAST WITHOUT ANYONE TELLING YOU HOW.', placeholder: 'Doesn’t need to be a startup—anything you built, organized, or hacked together.' },
    ],
    commitmentLabel: 'CAN YOU COMMIT 1–2 HOURS DAILY FOR THE NEXT 3 MONTHS?',
  },
  'gtm-fellowship': {
    role: 'GTM Fellow',
    eyebrow: '[ ROLE 02 · STEALTH · 4-WEEK COHORT · 6 SPOTS · REMOTE ]',
    title: 'THEOFF9 GTM Fellowship',
    description: 'We\'re selecting 6 high-energy school or college students to launch our first stealth product from 0 to 1. Zero prior experience needed—just consistency, sharp communication, and hunger to learn real startup distribution.',
    perks: [
      'Official THEOFF9 GTM Fellowship Certificate + LinkedIn recommendation',
      'Hands-on experience running X, LinkedIn, and community growth',
      'Top 2 fellows get promoted to permanent core roles',
    ],
    classLabel: 'CURRENT CLASS OR COLLEGE YEAR',
    ageMinimum: 13,
    xLabel: 'X (TWITTER) HANDLE',
    xType: 'text',
    questions: [
      { label: 'WHY DO YOU WANT TO JOIN THE GTM FELLOWSHIP?', placeholder: 'Tell us what you want to learn and build.' },
      { label: 'HOW WOULD YOU GET 10 STUDENTS TO TRY A NEW PRODUCT THIS WEEK?', placeholder: 'Share a concrete plan, not a perfect answer.' },
    ],
    commitmentLabel: 'CAN YOU COMMIT 1 HOUR DAILY FOR THE NEXT 4 WEEKS?',
  },
  'founding-engineer': {
    role: 'Founding Engineer',
    eyebrow: '[ ROLE 03 · STEALTH · EQUITY + REV SHARE · 18+ · REMOTE ]',
    title: 'Founding Engineer',
    description: 'We\'ve built 2 products in stealth. Looking for 1 sharp 18+ student builder to own production stability, LLM/API optimization, and cloud infra while taking our products from beta to paying users (non-co-founder core role).',
    classLabel: 'CURRENT COLLEGE & YEAR',
    ageMinimum: 18,
    xLabel: 'GITHUB PROFILE URL',
    xType: 'url',
    questions: [
      { label: 'LINKS TO 1–2 PROJECTS YOU’VE SHIPPED', placeholder: 'Share links and a sentence about what you built.' },
      { label: 'TELL US ABOUT THE HARDEST TECHNICAL BUG OR INFRA PROBLEM YOU FIXED FAST.', placeholder: 'What was broken, and how did you track it down?' },
    ],
    commitmentLabel: 'CAN YOU COMMIT 1–2 HOURS DAILY FOR THE NEXT 3 MONTHS?',
  },
}

const commonFields = [
  { name: 'name', label: 'FULL NAME', placeholder: 'Aarav Sharma', type: 'text' },
  { name: 'age', label: 'AGE', placeholder: '17', type: 'number' },
  { name: 'gradeOrYear', label: '', placeholder: 'e.g. Class 12, Gap Year, or 1st Year B.Tech', type: 'text' },
  { name: 'whatsapp', label: 'WHATSAPP NUMBER', placeholder: '+91 98765 43210', type: 'tel' },
  { name: 'linkedin', label: 'LINKEDIN PROFILE URL', placeholder: 'https://linkedin.com', type: 'url' },
] as const

export default function ApplyForm({ roleKey }: { roleKey: RoleKey }) {
  const role = roleConfigs[roleKey]
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError('')
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries())

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('Application could not be transmitted. Please try again.')
      setSubmitted(true)
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const fieldList = [
    ...commonFields.slice(0, 2),
    { ...commonFields[2], label: role.classLabel },
    ...commonFields.slice(3),
    { name: 'xHandle', label: role.xLabel, placeholder: role.xType === 'url' ? 'https://github.com/yourhandle' : '@yourhandle (if you use X)', type: role.xType },
  ]

  return (
    <main className="apply-shell">
      <div className="apply-column">
        <nav aria-label="Careers navigation">
          <Link className="apply-back" href="/apply">← ALL ROLES</Link>
        </nav>

        <header className="apply-header">
          <p className="apply-eyebrow">{role.eyebrow}</p>
          <h1>{role.title}</h1>
          <p className="apply-description">{role.description}</p>
          {role.perks && (
            <ul className="apply-perks">
              {role.perks.map((perk) => <li key={perk}>{perk}</li>)}
            </ul>
          )}
        </header>

        <div className="apply-divider" />

        {submitted ? (
          <section className="apply-confirmation" aria-live="polite">
            <p className="apply-eyebrow">[ STATUS · RECEIVED ]</p>
            <h2>Application logged.</h2>
            <p>If you move fast, we&apos;ll reach out on WhatsApp within 24 hours.</p>
            <Link className="apply-reset" href="/apply">← RETURN TO ALL ROLES</Link>
          </section>
        ) : (
          <form className="apply-form" onSubmit={handleSubmit}>
            <input type="hidden" name="role" value={role.role} />
            {fieldList.map((field, index) => (
              <div className="apply-field" key={field.name}>
                <label htmlFor={field.name} className="apply-label">
                  <span>{String(index + 1).padStart(2, '0')} / </span>{field.label}
                  {field.name === 'xHandle' && role.xType === 'text' && <span className="optional"> (OPTIONAL)</span>}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.name !== 'xHandle' || role.xType === 'url'}
                  min={field.name === 'age' ? role.ageMinimum : undefined}
                  max={field.name === 'age' ? 120 : undefined}
                  maxLength={field.type === 'number' ? undefined : 1500}
                  placeholder={field.placeholder}
                  autoComplete={field.name === 'name' ? 'name' : field.name === 'whatsapp' ? 'tel' : 'off'}
                />
              </div>
            ))}

            {role.questions.map((question, index) => (
              <div className="apply-field" key={question.label}>
                <label htmlFor={index === 0 ? 'whyFounder' : 'figuredOut'} className="apply-label">
                  <span>{String(index + 7).padStart(2, '0')} / </span>{question.label}
                </label>
                <textarea
                  id={index === 0 ? 'whyFounder' : 'figuredOut'}
                  name={index === 0 ? 'whyFounder' : 'figuredOut'}
                  rows={index === 0 ? 3 : 4}
                  required
                  maxLength={1500}
                  placeholder={question.placeholder}
                />
              </div>
            ))}

            <fieldset className="apply-field commitment-field">
              <legend className="apply-label"><span>09 / </span>{role.commitmentLabel}</legend>
              <div className="commitment-options">
                <label className="commitment-option">
                  <input type="radio" name="commitment" value="YES, 100%" required />
                  <span>YES, 100%</span>
                </label>
                <label className="commitment-option">
                  <input type="radio" name="commitment" value="NO" required />
                  <span>NO</span>
                </label>
              </div>
            </fieldset>

            <div className="honeypot" style={{ display: 'none' }} aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {error && <p className="apply-error" role="alert">{error}</p>}
            <button className="apply-submit" type="submit" disabled={submitting}>
              {submitting ? 'TRANSMITTING...' : 'SUBMIT APPLICATION →'}
            </button>
          </form>
        )}
      </div>
    </main>
  )
}
