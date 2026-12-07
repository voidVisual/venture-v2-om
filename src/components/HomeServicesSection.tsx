'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { SERVICES, ServiceKey } from '@/data/site';
import { ServiceModal } from './ServiceModal';

function ServiceIcon({ serviceKey }: { serviceKey: ServiceKey }) {
  switch (serviceKey) {
    case 'audit':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 21h18M5 21V7l8-4v18M13 11l6-3v13" />
        </svg>
      );
    case 'ndt':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'design':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
  }
}

export function HomeServicesSection() {
  const [activeService, setActiveService] = useState<ServiceKey | null>(null);
  const featuredServices = SERVICES.filter((s) => s.featured);
  const supportingServices = SERVICES.filter((s) => !s.featured);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="sc alt" id="services">
      <div className="w">
        <div className="sc-header">
          <span className="eyebrow">Our Core Services</span>
          <h2>Top Services We Provide</h2>
          <p className="lead">
            Simple, practical engineering support—from checking existing buildings to designing,
            testing, and guiding repairs. Click any card to view full details.
          </p>
        </div>

        <div className="bn">
          {featuredServices.map((service) => (
            <button
              type="button"
              key={service.key}
              className="t"
              onClick={() => setActiveService(service.key)}
              onPointerMove={handlePointerMove}
            >
              <div>
                <div className="t-head">
                  <div className="t-icon">
                    <ServiceIcon serviceKey={service.key} />
                  </div>
                  <span className="t-code">{service.code}</span>
                </div>
                <h3>{service.title}</h3>
                <p className="t-desc-short">{service.shortDesc}</p>
                <ul className="t-points">
                  {service.points.slice(0, 4).map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <span className="t-link">
                Open full service details
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </button>
          ))}
        </div>

        <div className="services-support-strip">
          <span className="services-support-label">More Services Available:</span>
          <div className="services-support-pills">
            {supportingServices.map((service) => (
              <button
                type="button"
                key={service.key}
                className="support-pill"
                onClick={() => setActiveService(service.key)}
              >
                {service.title} <span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>

        <div className="services-more">
          <Link className="b" href="/services">
            View All 8 Services <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <ServiceModal serviceKey={activeService} onClose={() => setActiveService(null)} />
    </section>
  );
}
