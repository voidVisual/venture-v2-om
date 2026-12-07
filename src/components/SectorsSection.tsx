'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SECTORS } from '@/data/site';

export function SectorsSection({ alt = false }: { alt?: boolean }) {
  const [openKey, setOpenKey] = useState<string | null>(SECTORS[0].key);

  return (
    <section className={`sc ${alt ? 'alt' : ''}`.trim()} id="sectors">
      <div className="w">
        <div className="sc-header">
          <span className="eyebrow">Industries &amp; Property Types</span>
          <h2>Sectors We Serve</h2>
          <p className="lead">
            From homes to hospitals, we help keep every type of building safe, strong and
            long-lasting. Click a sector to read more.
          </p>
        </div>

        <div className="sectors-list">
          {SECTORS.map((sector) => {
            const isOpen = openKey === sector.key;
            return (
              <div
                key={sector.key}
                className={`sector-item ${isOpen ? 'is-open' : ''}`.trim()}
              >
                <button
                  type="button"
                  className="sector-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey(isOpen ? null : sector.key)}
                >
                  <div className="sector-trigger-text">
                    <h3>{sector.title}</h3>
                    <span>{sector.subtitle}</span>
                  </div>
                  <span className="sector-toggle-icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="sector-body">
                    <p>{sector.description}</p>
                    <ul>
                      {sector.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="sector-benefit">
                      <strong>Benefit:</strong> {sector.benefit}
                    </p>
                    <Link
                      className="b sm"
                      href={`/contact?sector=${encodeURIComponent(sector.title)}`}
                    >
                      Request a Consultation
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="sectors-closing">
          Whatever the building, our approach is the same: inspect carefully, explain clearly, and
          recommend practical solutions.
        </p>
      </div>
    </section>
  );
}
