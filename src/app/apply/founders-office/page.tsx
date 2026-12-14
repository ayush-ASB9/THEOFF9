'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import styles from '../apply.module.css';

interface FoundersOfficeFormData {
  role: string;
  name: string;
  age: string;
  gradeOrYear: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  xHandle: string;
  whyFounder: string;
  figuredOut: string;
  commitment: string;
  website: string;
}

interface FormErrors {
  name?: string;
  age?: string;
  gradeOrYear?: string;
  email?: string;
  whatsapp?: string;
  linkedin?: string;
  whyFounder?: string;
  figuredOut?: string;
  commitment?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function FoundersOfficePage() {
  const [formData, setFormData] = useState<FoundersOfficeFormData>({
    role: "Founder's Office Intern",
    name: '',
    age: '',
    gradeOrYear: '',
    email: '',
    whatsapp: '',
    linkedin: '',
    xHandle: '',
    whyFounder: '',
    figuredOut: '',
    commitment: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'required';
    if (!formData.age.trim()) newErrors.age = 'required';
    else if (isNaN(Number(formData.age)) || Number(formData.age) < 13) newErrors.age = 'must be 13 or older';
    if (!formData.gradeOrYear.trim()) newErrors.gradeOrYear = 'required';
    if (!formData.email.trim()) newErrors.email = 'required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'enter a valid email';
    if (!formData.whatsapp.trim()) newErrors.whatsapp = 'required';
    if (!formData.linkedin.trim()) newErrors.linkedin = 'required';
    else if (!/linkedin\.com\//i.test(formData.linkedin)) newErrors.linkedin = 'enter your linkedin profile url';
    if (!formData.whyFounder.trim()) newErrors.whyFounder = 'required';
    if (!formData.figuredOut.trim()) newErrors.figuredOut = 'required';
    if (!formData.commitment.trim()) newErrors.commitment = 'required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitStatus('submitting');
    setErrorMessage('');
    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        details?: Partial<Record<keyof FormErrors, string>>;
      } | null;
      if (result?.ok) {
        setSubmitStatus('success');
        setFormData({
          role: "Founder's Office Intern",
          name: '',
          age: '',
          gradeOrYear: '',
          email: '',
          whatsapp: '',
          linkedin: '',
          xHandle: '',
          whyFounder: '',
          figuredOut: '',
          commitment: '',
          website: '',
        });
      } else {
        if (result?.details) {
          setErrors(prev => ({ ...prev, ...result.details }));
        }
        setErrorMessage(result?.error ?? 'something went wrong. please try again.');
        setSubmitStatus('error');
      }
    } catch {
      setErrorMessage('something went wrong. please try again.');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      <header className="apply-page-header">
        <Link href="/apply" className="apply-back-link" aria-label="Back to all roles">
          ← ALL ROLES
        </Link>
        <span className="apply-tag">[ 01 · 3-MONTH INTERNSHIP · 1 SEAT · GLOBAL REMOTE ]</span>
        <h1 className="apply-page-title">Founder's Office Intern</h1>

        <section className="apply-page-section" aria-labelledby="the-reality">
          <h2 id="the-reality" className="apply-page-section-title">THE REALITY</h2>
          <p className="apply-page-section-body">
            most internships waste your time making decks nobody reads. this is the opposite. we've already built two products in stealth, and for the next 3 months you'll sit right beside me doing everything it takes to get them live—hiring a small team, managing people, running content, talking to early users, and fixing whatever breaks along the way.
          </p>
        </section>

        <section className="apply-page-section" aria-labelledby="who-fits">
          <h2 id="who-fits" className="apply-page-section-title">WHO FITS</h2>
          <p className="apply-page-section-body">
            you're in school or college somewhere on earth. you have zero startup experience on paper, and that's completely fine. you're just the person who figures things out in 10 minutes on your own instead of waiting for a tutorial, and you genuinely want to build your own company someday.
          </p>
        </section>

        <section className="apply-page-section" aria-labelledby="what-you-walk-away-with">
          <h2 id="what-you-walk-away-with" className="apply-page-section-title">WHAT YOU WALK AWAY WITH</h2>
          <div className="apply-grid">
            <div className="apply-grid-item">
              <span className="apply-grid-number">01</span>
              <span className="apply-grid-label">skill</span>
              <p className="apply-grid-text">you'll learn how to chain existing AI tools and build simple automations to do the work of five people.</p>
            </div>
            <div className="apply-grid-item">
              <span className="apply-grid-number">02</span>
              <span className="apply-grid-label">proof</span>
              <p className="apply-grid-text">official THEOFF9 internship certificate + a personal recommendation from me if you actually deliver.</p>
            </div>
            <div className="apply-grid-item">
              <span className="apply-grid-number">03</span>
              <span className="apply-grid-label">upside</span>
              <p className="apply-grid-text">prove yourself in these 3 months and this turns into a permanent core seat.</p>
            </div>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="apply-form" noValidate>
          <input
            type="text"
            name="website"
            className="honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name" className="form-label">01 / FULL NAME</label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.name && <span id="name-error" className="form-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="age" className="form-label">02 / AGE</label>
              <input
                id="age"
                name="age"
                type="number"
                className="form-input"
                value={formData.age}
                onChange={handleChange}
                required
                min={1}
                aria-invalid={!!errors.age}
                aria-describedby={errors.age ? 'age-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.age && <span id="age-error" className="form-error">{errors.age}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="gradeOrYear" className="form-label">03 / CURRENT CLASS OR COLLEGE YEAR</label>
              <input
                id="gradeOrYear"
                name="gradeOrYear"
                type="text"
                className="form-input"
                value={formData.gradeOrYear}
                onChange={handleChange}
                required
                placeholder="e.g., 12th Grade, B.Tech 2nd Year"
                aria-invalid={!!errors.gradeOrYear}
                aria-describedby={errors.gradeOrYear ? 'gradeOrYear-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.gradeOrYear && <span id="gradeOrYear-error" className="form-error">{errors.gradeOrYear}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="email" className="form-label">04 / EMAIL ADDRESS</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.email && <span id="email-error" className="form-error">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="whatsapp" className="form-label">05 / WHATSAPP NUMBER</label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                className="form-input"
                value={formData.whatsapp}
                onChange={handleChange}
                required
                placeholder="+1 555 019 2834 (with country code)"
                aria-invalid={!!errors.whatsapp}
                aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.whatsapp && <span id="whatsapp-error" className="form-error">{errors.whatsapp}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="linkedin" className="form-label">06 / LINKEDIN PROFILE URL</label>
              <input
                id="linkedin"
                name="linkedin"
                type="url"
                className="form-input"
                value={formData.linkedin}
                onChange={handleChange}
                required
                placeholder="https://linkedin.com/in/yourprofile"
                aria-invalid={!!errors.linkedin}
                aria-describedby={errors.linkedin ? 'linkedin-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.linkedin && <span id="linkedin-error" className="form-error">{errors.linkedin}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="xHandle" className="form-label">07 / X (TWITTER) HANDLE (OPTIONAL)</label>
              <input
                id="xHandle"
                name="xHandle"
                type="text"
                className="form-input"
                value={formData.xHandle}
                onChange={handleChange}
                placeholder="@yourhandle"
                aria-describedby="xHandle-hint"
                disabled={isSubmitting}
              />
              <span id="xHandle-hint" className="form-hint">optional — leave blank if you don't have one</span>
            </div>

            <div className="form-field full-width">
              <label htmlFor="whyFounder" className="form-label">08 / WHY DO YOU WANT TO BECOME A FOUNDER SOMEDAY?</label>
              <textarea
                id="whyFounder"
                name="whyFounder"
                className="form-textarea"
                value={formData.whyFounder}
                onChange={handleChange}
                rows={4}
                required
                placeholder="what draws you to building your own company? what do you want to create?"
                aria-invalid={!!errors.whyFounder}
                aria-describedby={errors.whyFounder ? 'whyFounder-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.whyFounder && <span id="whyFounder-error" className="form-error">{errors.whyFounder}</span>}
            </div>

            <div className="form-field full-width">
              <label htmlFor="figuredOut" className="form-label">09 / TELL US ONE TIME YOU FIGURED SOMETHING OUT FAST WITHOUT ANYONE TELLING YOU HOW.</label>
              <textarea
                id="figuredOut"
                name="figuredOut"
                className="form-textarea"
                value={formData.figuredOut}
                onChange={handleChange}
                rows={4}
                required
                placeholder="a problem you solved, a skill you picked up quickly, a project you shipped on your own"
                aria-invalid={!!errors.figuredOut}
                aria-describedby={errors.figuredOut ? 'figuredOut-error' : undefined}
                disabled={isSubmitting}
              />
              {errors.figuredOut && <span id="figuredOut-error" className="form-error">{errors.figuredOut}</span>}
            </div>

            <div className="form-field full-width">
              <label className="form-label">10 / CAN YOU COMMIT 1–2 HOURS DAILY FOR THE NEXT 3 MONTHS?</label>
              <div className="commitment-toggle" role="radiogroup" aria-labelledby="commitment-label">
                <label className={`commitment-option ${formData.commitment === 'yes' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="commitment"
                    value="yes"
                    checked={formData.commitment === 'yes'}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                  />
                  <span className="commitment-option-text">[ YES, 100% ]</span>
                </label>
                <label className={`commitment-option ${formData.commitment === 'no' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="commitment"
                    value="no"
                    checked={formData.commitment === 'no'}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  <span className="commitment-option-text">[ NO ]</span>
                </label>
              </div>
              {errors.commitment && <span id="commitment-error" className="form-error">{errors.commitment}</span>}
            </div>
          </div>

          <button
            type="submit"
            className="form-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'SUBMITTING…' : 'SUBMIT APPLICATION →'}
          </button>

          {submitStatus === 'success' && (
            <div className="form-success" role="status">
              <span className="status-badge">[ STATUS · RECEIVED ]</span>
              <h2>Got it.</h2>
              <p>We read every single application ourselves. If it looks like a fit, we'll reach out.</p>
            </div>
          )}
          {submitStatus === 'error' && (
            <p className="form-error form-error-summary" role="alert">
              {errorMessage || 'something went wrong. please try again.'}
            </p>
          )}
        </form>
      </header>
    </main>
  );
}