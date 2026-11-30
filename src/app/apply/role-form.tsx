'use client';

import { useState, type FormEvent } from 'react';

export interface ApplyFormData {
  role: string;
  name: string;
  email: string;
  age: string;
  gradeOrYear: string;
  whatsapp: string;
  linkedin: string;
  xHandle: string;
  whyFounder: string;
  figuredOut: string;
  commitment: string;
  website: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  age?: string;
  gradeOrYear?: string;
  whatsapp?: string;
  linkedin?: string;
  whyFounder?: string;
  figuredOut?: string;
  commitment?: string;
}

interface RoleFormProps {
  role: string;
  roleTitle: string;
  roleDescription: string;
}

const commitmentOptions = [
  { value: 'full-time', label: 'Full-time (40+ hrs/week)' },
  { value: 'part-time', label: 'Part-time (20-30 hrs/week)' },
  { value: 'internship', label: 'Internship (3-6 months)' },
];

export function RoleForm({ role, roleTitle, roleDescription }: RoleFormProps) {
  const [formData, setFormData] = useState<ApplyFormData>({
    role,
    name: '',
    email: '',
    age: '',
    gradeOrYear: '',
    whatsapp: '',
    linkedin: '',
    xHandle: '',
    whyFounder: '',
    figuredOut: '',
    commitment: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Required';
    if (!formData.email.trim()) newErrors.email = 'Required';
    if (!formData.age.trim()) newErrors.age = 'Required';
    if (!formData.gradeOrYear.trim()) newErrors.gradeOrYear = 'Required';
    if (!formData.whatsapp.trim()) newErrors.whatsapp = 'Required';
    if (!formData.linkedin.trim()) newErrors.linkedin = 'Required';
    if (!formData.whyFounder.trim()) newErrors.whyFounder = 'Required';
    if (!formData.figuredOut.trim()) newErrors.figuredOut = 'Required';
    if (!formData.commitment.trim()) newErrors.commitment = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          role,
          name: '',
          email: '',
          age: '',
          gradeOrYear: '',
          whatsapp: '',
          linkedin: '',
          xHandle: '',
          whyFounder: '',
          figuredOut: '',
          commitment: '',
          website: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="apply-form-page">
      <header className="apply-form-header">
        <Link href="/apply" className="apply-back-link" aria-label="Back to careers">
          ← back
        </Link>
        <h1 className="apply-form-title">{roleTitle}</h1>
        <p className="apply-form-description">{roleDescription}</p>
      </header>

      <form onSubmit={handleSubmit} className="apply-form" noValidate>
        <input
          type="text"
          name="website"
          className="honeypot"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={formData.website}
          onChange={handleChange}
        />

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name" className="form-label">name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.name && <span id="name-error" className="form-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="email" className="form-label">email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.email && <span id="email-error" className="form-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="age" className="form-label">age</label>
            <input
              type="number"
              id="age"
              name="age"
              className="form-input"
              value={formData.age}
              onChange={handleChange}
              aria-invalid={!!errors.age}
              aria-describedby={errors.age ? 'age-error' : undefined}
              disabled={isSubmitting}
              min="16"
              max="60"
            />
            {errors.age && <span id="age-error" className="form-error">{errors.age}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="gradeOrYear" className="form-label">class / year</label>
            <input
              type="text"
              id="gradeOrYear"
              name="gradeOrYear"
              className="form-input"
              value={formData.gradeOrYear}
              onChange={handleChange}
              placeholder="e.g., 3rd year B.Tech, 2025 grad"
              aria-invalid={!!errors.gradeOrYear}
              aria-describedby={errors.gradeOrYear ? 'gradeOrYear-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.gradeOrYear && <span id="gradeOrYear-error" className="form-error">{errors.gradeOrYear}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="whatsapp" className="form-label">whatsapp</label>
            <input
              type="tel"
              id="whatsapp"
              name="whatsapp"
              className="form-input"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              aria-invalid={!!errors.whatsapp}
              aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.whatsapp && <span id="whatsapp-error" className="form-error">{errors.whatsapp}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="linkedin" className="form-label">linkedin</label>
            <input
              type="url"
              id="linkedin"
              name="linkedin"
              className="form-input"
              value={formData.linkedin}
              onChange={handleChange}
              placeholder="linkedin.com/in/yourname"
              aria-invalid={!!errors.linkedin}
              aria-describedby={errors.linkedin ? 'linkedin-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.linkedin && <span id="linkedin-error" className="form-error">{errors.linkedin}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="xHandle" className="form-label">x / github handle</label>
            <input
              type="text"
              id="xHandle"
              name="xHandle"
              className="form-input"
              value={formData.xHandle}
              onChange={handleChange}
              placeholder="@handle or github.com/username"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-field full-width">
            <label htmlFor="commitment" className="form-label">commitment</label>
            <select
              id="commitment"
              name="commitment"
              className="form-select"
              value={formData.commitment}
              onChange={handleChange}
              aria-invalid={!!errors.commitment}
              aria-describedby={errors.commitment ? 'commitment-error' : undefined}
              disabled={isSubmitting}
            >
              <option value="">select</option>
              {commitmentOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.commitment && <span id="commitment-error" className="form-error">{errors.commitment}</span>}
          </div>

          <div className="form-field full-width">
            <label htmlFor="whyFounder" className="form-label">why founder's office / why this role</label>
            <textarea
              id="whyFounder"
              name="whyFounder"
              className="form-textarea"
              value={formData.whyFounder}
              onChange={handleChange}
              rows={4}
              placeholder="what draws you to this role? what do you want to build?"
              aria-invalid={!!errors.whyFounder}
              aria-describedby={errors.whyFounder ? 'whyFounder-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.whyFounder && <span id="whyFounder-error" className="form-error">{errors.whyFounder}</span>}
          </div>

          <div className="form-field full-width">
            <label htmlFor="figuredOut" className="form-label">something you figured out fast</label>
            <textarea
              id="figuredOut"
              name="figuredOut"
              className="form-textarea"
              value={formData.figuredOut}
              onChange={handleChange}
              rows={4}
              placeholder="a problem you solved, a skill you picked up quickly, a project you shipped"
              aria-invalid={!!errors.figuredOut}
              aria-describedby={errors.figuredOut ? 'figuredOut-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.figuredOut && <span id="figuredOut-error" className="form-error">{errors.figuredOut}</span>}
          </div>
        </div>

        <button
          type="submit"
          className="form-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'submitting…' : 'submit application'}
        </button>

        {submitStatus === 'success' && (
          <div className="form-success" role="status">
            <span className="status-badge">[ STATUS · RECEIVED ]</span>
            <h2>Got it.</h2>
            <p>We read every single application ourselves. If it looks like a fit, we'll message you on WhatsApp.</p>
          </div>
        )}
        {submitStatus === 'error' && (
          <p className="form-error" role="alert">
            something went wrong. please try again.
          </p>
        )}
      </form>
    </main>
  );
}

import Link from 'next/link';