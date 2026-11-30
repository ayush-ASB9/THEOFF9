'use client'

import { useState, type FormEvent } from 'react'

const fields = [
  { name: 'name', label: 'FULL NAME', placeholder: 'Aarav Sharma', required: true, type: 'text' },
  { name: 'age', label: 'AGE', placeholder: '17', required: true, type: 'number' },
  { name: 'gradeOrYear', label: 'CURRENT CLASS OR COLLEGE YEAR', placeholder: 'e.g. Class 12, Gap Year, or 1st Year B.Tech', required: true, type: 'text' },
  { name: 'whatsapp', label: 'WHATSAPP NUMBER', placeholder: '+91 98765 43210', required: true, type: 'tel' },
  { name: 'linkedin', label: 'LINKEDIN PROFILE URL', placeholder: 'https://linkedin.com', required: true, type: 'url' },
  { name: 'xHandle', label: 'X (TWITTER) HANDLE', placeholder: '@yourhandle (if you use X)', required: false, type: 'text' },
] as const

const questions = [
  { name: 'whyFounder', label: 'WHY DO YOU WANT TO BECOME A FOUNDER SOMEDAY?', rows: 3, placeholder: 'Keep it real. No corporate buzzwords.' },
  { name: 'figuredOut', label: 'TELL US ONE TIME YOU FIGURED SOMETHING OUT FAST WITHOUT ANYONE TELLING YOU HOW.', rows: 4, placeholder: 'Doesn’t need to be a startup—anything you built, organized, or hacked together.' },
] as const

export default function ApplyForm() {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError('')
    const formData = new FormData(event.currentTarget)
    const payload = Object.fromEntries(formData.entries())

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

  return (
    <main className="apply-shell">
      <div className="apply-column">
        <nav aria-label="Main navigation">
          <a className="apply-back" href="/">← THEOFF9</a>
        </nav>

        <header className="apply-header">
          <p className="apply-eyebrow">[ ROLE 01 · STEALTH · 3-MONTH INTERNSHIP · REMOTE ]</p>
          <h1>Founder&apos;s Office Intern</h1>
          <p className="apply-description">
            We&apos;ve built 2 products in stealth. Looking for 1 hungry student who wants to become a founder someday—a 3-month mini-founder role spanning hiring, managing people, GTM, content, and launch ops. Doesn&apos;t matter if you&apos;re in school or college, and zero experience is needed—just speed and ownership.
          </p>
          <ul className="apply-perks">
            <li>Learn hands-on how to use existing AI tools &amp; build basic automations</li>
            <li>Official THEOFF9 Internship Certificate + personal recommendation</li>
            <li>Permanent core role after 3 months if you prove yourself</li>
          </ul>
        </header>

        <div className="apply-divider" />

        {submitted ? (
          <section className="apply-confirmation" aria-live="polite">
            <p className="apply-eyebrow">[ STATUS · RECEIVED ]</p>
            <h2>Application logged.</h2>
            <p>If you move fast, we&apos;ll reach out on WhatsApp within 24 hours.</p>
            <a className="apply-reset" href="/">← RETURN TO THEOFF9</a>
          </section>
        ) : (
          <form className="apply-form" onSubmit={handleSubmit}>
            {fields.map((field, index) => (
              <div className="apply-field" key={field.name}>
                <label htmlFor={field.name} className="apply-label">
                  <span>{String(index + 1).padStart(2, '0')} / </span>{field.label}
                  {!field.required && <span className="optional"> (OPTIONAL)</span>}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  min={field.name === 'age' ? 13 : undefined}
                  max={field.name === 'age' ? 30 : undefined}
                  maxLength={field.type === 'number' ? undefined : 1500}
                  placeholder={field.placeholder}
                  autoComplete={field.name === 'name' ? 'name' : field.name === 'whatsapp' ? 'tel' : 'off'}
                />
              </div>
            ))}

            {questions.map((question, index) => (
              <div className="apply-field" key={question.name}>
                <label htmlFor={question.name} className="apply-label">
                  <span>{String(index + 7).padStart(2, '0')} / </span>{question.label}
                </label>
                <textarea
                  id={question.name}
                  name={question.name}
                  rows={question.rows}
                  required
                  maxLength={1500}
                  placeholder={question.placeholder}
                />
              </div>
            ))}

            <fieldset className="apply-field commitment-field">
              <legend className="apply-label"><span>09 / </span>CAN YOU COMMIT 1–2 HOURS DAILY FOR THE NEXT 3 MONTHS?</legend>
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
