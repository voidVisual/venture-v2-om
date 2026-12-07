import Link from 'next/link';
import {
  AUDIT_AGE_TABLE,
  CLIENT_DELIVERABLES,
  CLIENT_DOCUMENTS_READY,
  PROCESS_STEPS,
  SITE,
  WARNING_SIGNS,
} from '@/data/site';

export function AuditGuideSection() {
  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    'Hello Venture Civil Services, I would like to book a structural audit / inspection.'
  )}`;

  return (
    <section className="sc alt" id="audit-guide">
      <div className="w">
        <div className="sc-header">
          <span className="eyebrow">Building Owner Guide</span>
          <h2>Everything You Need to Know Before Booking an Audit</h2>
          <p className="lead">
            Simple, clear guidance on when an audit is required, warning signs to watch for, our
            5-step process, and what you receive.
          </p>
        </div>

        {/* 1. Who needs an audit + What you get / Documents ready */}
        <div className="guide-grid-2">
          <div className="guide-card">
            <span className="eyebrow">Who Needs an Audit</span>
            <h3>Building Age vs. Audit Frequency</h3>
            <p>
              Periodic structural audits keep occupants safe and fulfill PMC &amp; PCMC municipal
              guidelines.
            </p>
            <table className="audit-table">
              <thead>
                <tr>
                  <th>Building Age</th>
                  <th>How Often Needed</th>
                  <th>Requirement</th>
                </tr>
              </thead>
              <tbody>
                {AUDIT_AGE_TABLE.map((row) => (
                  <tr key={row.age}>
                    <td>
                      <strong>{row.age}</strong>
                    </td>
                    <td>{row.frequency}</td>
                    <td>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="guide-card">
              <span className="eyebrow">What You Receive</span>
              <h3>What the Client Gets</h3>
              <ul className="checklist-ul">
                {CLIENT_DELIVERABLES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="guide-card">
              <span className="eyebrow">Checklist</span>
              <h3>Documents to Keep Ready</h3>
              <ul className="checklist-ul">
                {CLIENT_DOCUMENTS_READY.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Warning Signs */}
        <div className="warning-block">
          <span className="eyebrow">Warning Signs</span>
          <h3>When should you call us?</h3>
          <p className="lead">
            If you notice any of these signs in your building, get a structural inspection before
            the damage spreads.
          </p>
          <div className="warning-grid">
            {WARNING_SIGNS.map((sign) => (
              <article className="warning-card" key={sign.title}>
                <h4>{sign.title}</h4>
                <p>{sign.detail}</p>
              </article>
            ))}
          </div>
        </div>

        {/* 3. Our Process in 5 Steps */}
        <div className="process-block">
          <span className="eyebrow">How We Work</span>
          <h3>Our Process in 5 Simple Steps</h3>
          <div className="process-grid">
            {PROCESS_STEPS.map((item) => (
              <div className="process-step" key={item.step}>
                <span className="process-step-num">{item.step}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Time Needed + Sample Report Download + Big Action Buttons */}
        <div className="sample-banner">
          <div>
            <span className="eyebrow">Turnaround &amp; Sample Dossier</span>
            <h3>Clear Timelines &amp; Sample Audit Report</h3>
            <p>
              Want to see how our report, NDT readings, and Form B look? Download our redacted
              sample structural audit report (client names hidden).
            </p>
            <div className="time-strip">
              <span>
                <strong>Site work:</strong> 1 to 2 days
              </span>
              <span>
                <strong>Final report &amp; Form B:</strong> 5 to 7 working days
              </span>
            </div>
          </div>

          <div className="sample-banner-actions">
            <a
              className="b"
              href={SITE.sampleReportUrl}
              download="Venture-Sample-Structural-Audit-Report.pdf"
            >
              Download Sample Report (PDF)
            </a>
            <a
              className="b wa-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
            <a className="b r" href={SITE.phonePrimaryHref}>
              Call {SITE.phonePrimaryDisplay}
            </a>
            <Link className="b o home-cta-call" href="/contact">
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
