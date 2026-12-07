import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactFormClient } from '@/components/ContactFormClient';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Venture Civil and Consultancy Services in Pune (+91 70387 55343 / +91 98346 88004) for structural audits, NDT testing, design, repair, and stability certification.',
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    'Hello Venture Civil Services, I would like to discuss a structural engineering inquiry.'
  )}`;
  const googleMapsLink =
    'https://www.google.com/maps/search/?api=1&query=Matoshri+Complex+Sinhagad+Road+Nanded+Phata+Pune+411041';

  return (
    <>
      <header className="projects-page-hero contact-page-hero">
        <div className="w">
          <span className="eyebrow">Contact Venture • Pune</span>
          <h1>Let&rsquo;s discuss your project.</h1>
          <p>
            Reach our Pune structural engineering office by phone, WhatsApp, email, or the form
            below.
          </p>
          <div className="bt-big-cluster" style={{ marginTop: '24px' }}>
            <a className="b" href={SITE.phonePrimaryHref}>
              Call {SITE.phonePrimaryDisplay}
            </a>
            <a
              className="b wa-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {SITE.phoneSecondaryDisplay}
            </a>
          </div>
        </div>
      </header>

      <main className="sc" id="contact">
        <div className="w">
          <div className="contact-wrap">
            <div className="contact-layout">
              <div className="contact-info">
                <span className="eyebrow">Direct Engineering Consultation</span>
                <h2>Need a building inspected, audited or designed?</h2>
                <p>
                  Tell us about your structure and our Chartered &amp; PMC/PCMC registered
                  engineers will review your requirements and provide a clear quotation.
                </p>

                <div className="contact-direct">
                  <div className="cd-item">
                    <div className="cd-icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <b>PHONE &amp; WHATSAPP</b>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <a href={SITE.phonePrimaryHref}>{SITE.phonePrimaryDisplay} (Primary Call)</a>
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                          {SITE.phoneSecondaryDisplay} (WhatsApp &amp; Call)
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="cd-item">
                    <div className="cd-icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div>
                      <b>OFFICIAL INQUIRIES</b>
                      <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                    </div>
                  </div>

                  <div className="cd-item">
                    <div className="cd-icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div>
                      <b>LOCATION — PUNE OFFICE</b>
                      <span>{SITE.addressFull}</span>
                    </div>
                  </div>

                  <div className="cd-item">
                    <div className="cd-icon" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div>
                      <b>WORKING HOURS</b>
                      <span>{SITE.hours}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Suspense fallback={<div className="quote-form">Loading consultation form...</div>}>
                <ContactFormClient />
              </Suspense>
            </div>

            {/* Embedded Pune Office Map */}
            <div className="contact-map-wrap">
              <div className="contact-map-head">
                <strong>Office Location: Sinhagad Road, Nanded Phata, Pune</strong>
                <a href={googleMapsLink} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps →
                </a>
              </div>
              <iframe
                title="Venture Civil and Consultancy Services Pune Location Map"
                className="contact-map-frame"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Nanded+Phata+Sinhagad+Road+Pune+411041&t=&z=14&ie=UTF8&iwloc=&output=embed"
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
