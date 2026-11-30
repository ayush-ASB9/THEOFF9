'use client';

import { useState, type FormEvent, type ChangeEvent } from 'react';
import Link from 'next/link';

export interface FormFieldConfig {
  name: keyof ApplyFormData;
  label: string;
  type: 'text' | 'email' | 'number' | 'tel' | 'url' | 'textarea' | 'toggle';
  required: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
  options?: { value: string; label: string }[];
  fullWidth?: boolean;
}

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
  xHandle?: string;
  whyFounder?: string;
  figuredOut?: string;
  commitment?: string;
}

interface RoleFormProps {
  role: string;
  roleTitle: string;
  roleDescription: string;
  fields: FormFieldConfig[];
}

export function RoleForm({ role, roleTitle, roleDescription, fields }: RoleFormProps) {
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
    fields.forEach((field) => {
      if (field.required && !formData[field.name]?.toString().trim()) {
        newErrors[field.name as keyof FormErrors] = 'Required';
      }
      if (field.name === 'email' && formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email';
      }
      if (field.name === 'age' && formData.age) {
        const age = parseInt(formData.age, 10);
        if (isNaN(age) || (field.min !== undefined && age < field.min) || (field.max !== undefined && age > field.max)) {
          newErrors.age = field.min !== undefined ? `Must be ${field.min}+` : 'Invalid age';
        }
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
        <Link href="/apply" className="apply-back-link" aria-label="Back to all roles">
          ← ALL ROLES
        </Link>
        <div className="apply-form-tag">[ {roleTitle} ]</div>
        <h1 className="apply-form-title">{roleDescription}</h1>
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
          {fields.map((field) => (
            <div
              key={field.name}
              className={`form-field ${field.fullWidth ? 'full-width' : ''}`}
            >
              <label htmlFor={field.name} className="form-label">
                {field.label}
                {field.required && <span className="required-mark"> *</span>}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  className="form-textarea"
                  value={formData[field.name] as string}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  rows={4}
                  aria-invalid={!!errors[field.name as keyof FormErrors]}
                  aria-describedby={errors[field.name as keyof FormErrors] ? `${field.name}-error` : undefined}
                  disabled={isSubmitting}
                  required={field.required}
                />
              ) : field.type === 'toggle' ? (
                <div className="toggle-group" role="radiogroup" aria-labelledby={`${field.name}-label`}>
                  {field.options?.map((opt) => (
                    <label key={opt.value} className="toggle-option">
                      <input
                        type="radio"
                        id={`${field.name}-${opt.value}`}
                        name={field.name}
                        value={opt.value}
                        checked={formData[field.name] === opt.value}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        required={field.required}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              ) : field.type === 'number' ? (
                <input
                  type="number"
                  id={field.name}
                  name={field.name}
                  className="form-input"
                  value={formData[field.name] as string}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  min={field.min}
                  max={field.max}
                  aria-invalid={!!errors[field.name as keyof FormErrors]}
                  aria-describedby={errors[field.name as keyof FormErrors] ? `${field.name}-error` : undefined}
                  disabled={isSubmitting}
                  required={field.required}
                />
              ) : (
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  className="form-input"
                  value={formData[field.name] as string}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  aria-invalid={!!errors[field.name as keyof FormErrors]}
                  aria-describedby={errors[field.name as keyof FormErrors] ? `${field.name}-error` : undefined}
                  disabled={isSubmitting}
                  required={field.required}
                />
              )}
              {errors[field.name as keyof FormErrors] && (
                <span id={`${field.name}-error`} className="form-error">
                  {errors[field.name as keyof FormErrors]}
                </span>
              )}
            </div>
          ))}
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
            <p>We read every single application ourselves. If it looks like a fit, we'll reach out.</p>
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