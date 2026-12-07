"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICES, ServiceKey } from "@/data/site";
import { ServiceModal } from "./ServiceModal";

export function ServiceCatalogClient() {
  const [activeService, setActiveService] = useState<ServiceKey | null>(null);

  return (
    <>
      {/* Balanced 2x4 grid for all 8 services */}
      <div className="service-catalog-grid">
        {SERVICES.map((service) => (
          <article
            className="service-detail-card"
            id={`service-${service.key}`}
            key={service.key}
          >
            <div>
              <div className="t-head" style={{ marginBottom: "8px" }}>
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  {service.number}
                </span>
                <span className="t-code">{service.code}</span>
              </div>

              <h2>{service.title}</h2>
              <p className="t-desc-short">{service.shortDesc}</p>

              <ul className="t-points">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="service-standard">
                <strong>{service.standardTitle}:</strong> {service.standardText}
              </div>
            </div>

            <div className="service-card-actions">
              <button
                type="button"
                className="service-inline-btn"
                onClick={() => setActiveService(service.key)}
              >
                View service details <span aria-hidden="true">→</span>
              </button>
              <Link
                className="b sm o"
                href={`/contact?service=${encodeURIComponent(service.key)}`}
              >
                Get a Quote
              </Link>
            </div>
          </article>
        ))}
      </div>

      <ServiceModal
        serviceKey={activeService}
        onClose={() => setActiveService(null)}
      />
    </>
  );
}
