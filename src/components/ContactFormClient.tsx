'use client';

import { useSearchParams } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { SERVICES, SITE } from '@/data/site';

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get('service') || '';
  const requestedSector = searchParams.get('sector') || '';

  const [serviceKey, setServiceKey] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [invalidField, setInvalidField] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const [submittedVia, setSubmittedVia] = useState<'whatsapp' | 'email' | null>(null);

  useEffect(() => {
    const matched = SERVICES.find((s) => s.key === requestedService);
    if (matched) {
      setServiceKey(matched.key);
      setNotes((prev) =>
        prev.trim() ? prev : `I would like to inquire about ${matched.title}. `
      );
    } else if (requestedSector) {
      setNotes((prev) =>
        prev.trim() ? prev : `I would like a structural consultation for a ${requestedSector} property. `
      );
    }
  }, [requestedService, requestedSector]);

  const buildInquiryText = () => {
    const selectedService = SERVICES.find((s) => s.key === serviceKey)?.title;
    const lines = [
      'Hello Venture Civil Services,',
      '',
      selectedService ? `Service: ${selectedService}` : null,
      requestedSector ? `Sector: ${requestedSector}` : null,
      location.trim() ? `Property / Location: ${location.trim()}` : null,
      `Message: ${notes.trim()}`,
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const validate = () => {
    setSubmittedVia(null);
    const fail = (field: string, message: string) => {
      setInvalidField(field);
      setError(message);
      formRef.current?.querySelector<HTMLElement>(`#${field}`)?.focus();
      return false;
    };
    if (!name.trim()) return fail('clientName', 'Please enter your name.');
    if (!/^\+?[\d\s().-]+$/.test(phone.trim()) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) {
      return fail('clientPhone', 'Please enter a valid phone number with 7 to 15 digits, including your country code if needed.');
    }
    if (!notes.trim()) return fail('projectNotes', 'Please tell us a little about your project.');
    setInvalidField('');
    setError('');
    return true;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildInquiryText();
    const whatsappURL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    setSubmittedVia('whatsapp');
  };

  const handleEmailFallback = () => {
    if (!validate()) return;

    const selectedService =
      SERVICES.find((s) => s.key === serviceKey)?.title || 'Engineering Consultation';
    const subject = `Inquiry: ${selectedService} - ${name.trim()}`;
    const body = buildInquiryText();
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSubmittedVia('email');
  };

  return (
    <div className="quote-form">
      <h3>Send us a message</h3>
      <p className="quote-form-sub">
        Your inquiry opens directly in WhatsApp ({SITE.phoneSecondaryDisplay}) or email with your
        details pre-filled.
      </p>

      <form ref={formRef} onSubmit={handleWhatsAppSubmit} noValidate onChange={() => setSubmittedVia(null)}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="clientName">Name *</label>
            <input
              type="text"
              id="clientName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              maxLength={100}
              aria-invalid={invalidField === 'clientName'}
              aria-describedby={invalidField === 'clientName' ? 'inquiry-error' : undefined}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="clientPhone">Phone Number *</label>
            <input
              type="tel"
              id="clientPhone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 70387 55343"
              autoComplete="tel"
              maxLength={30}
              aria-invalid={invalidField === 'clientPhone'}
              aria-describedby={invalidField === 'clientPhone' ? 'inquiry-error' : undefined}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="serviceType">Service Required</label>
            <select
              id="serviceType"
              value={serviceKey}
              onChange={(e) => setServiceKey(e.target.value)}
            >
              <option value="">General Inquiry / Not Sure</option>
              {SERVICES.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="clientLocation">Site / Location (Optional)</label>
            <input
              type="text"
              id="clientLocation"
              maxLength={200}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Sinhagad Road, Pune / PCMC"
            />
          </div>

          <div className="form-group fg-full">
            <label htmlFor="projectNotes">Message *</label>
            <textarea
              id="projectNotes"
              maxLength={2000}
              aria-invalid={invalidField === 'projectNotes'}
              aria-describedby={invalidField === 'projectNotes' ? 'inquiry-error' : undefined}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Building age, floors, approximate area, or how we can help..."
              required
            />
          </div>
        </div>

        {error && (
          <div className="form-error" id="inquiry-error" role="alert">
            {error}
          </div>
        )}

        {submittedVia && (
          <div className="form-success" role="status">
            {submittedVia === 'whatsapp'
              ? 'Continue in WhatsApp to review and send your inquiry. If it did not open, try email or call us.'
              : 'Continue in your email app to review and send your inquiry. If it did not open, call us.'}
          </div>
        )}

        <div className="form-actions-grid">
          <button type="submit" className="b wa-btn" style={{ width: '100%' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm0 18.234c-1.5 0-2.969-.406-4.266-1.172l-.313-.188-3.141.828.844-3.063-.203-.313c-.844-1.344-1.297-2.891-1.297-4.484 0-4.625 3.766-8.391 8.391-8.391 4.625 0 8.375 3.766 8.375 8.391s-3.75 8.391-8.391 8.391zm4.609-6.281c-.25-.125-1.484-.734-1.719-.813-.234-.094-.406-.125-.578.125s-.656.813-.813.984c-.141.172-.297.188-.547.063-.25-.125-1.063-.391-2.031-1.25-.75-.672-1.25-1.5-1.406-1.75-.141-.25-.016-.391.109-.516.109-.109.25-.297.375-.438.125-.141.172-.25.25-.422.078-.172.047-.313-.016-.438-.063-.125-.578-1.391-.781-1.906-.203-.5-.422-.438-.578-.438h-.5c-.172 0-.453.063-.688.313-.234.25-.906.891-.906 2.156s.938 2.5 1.063 2.672c.125.172 1.828 2.797 4.438 3.922.625.266 1.109.422 1.484.547.625.203 1.188.172 1.641.109.5-.078 1.484-.609 1.703-1.203.203-.594.203-1.094.141-1.203-.063-.109-.234-.172-.484-.297z" />
            </svg>
            Send via WhatsApp
          </button>
          <button type="button" className="b o home-cta-call" onClick={handleEmailFallback}>
            Send via Email
          </button>
        </div>

        <span className="form-submit-note">
          Need immediate assistance? Call {SITE.phonePrimaryDisplay} or email {SITE.email}.
        </span>
      </form>
    </div>
  );
}
