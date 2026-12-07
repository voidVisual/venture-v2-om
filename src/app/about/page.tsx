import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthoritiesSection } from '@/components/AuthoritiesSection';
import { ConsultationCta } from '@/components/ConsultationCta';
import { ABOUT_PILLARS, ENGINEER_PROFILE } from '@/data/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Venture Civil and Consultancy Services, our Chartered Engineer (Member of IEI) & PMC/PCMC Registered Engineer credentials, and how we work across Pune.',
};

export default function AboutPage() {
  return (
    <>
      <header className="about-page-hero">
        <div className="w">
          <span className="eyebrow">About Venture</span>
          <h1>Structural engineering grounded in clear evidence.</h1>
          <p>
            We help owners, housing societies, developers, and industrial teams understand the
            condition of their structures and make sound decisions about what comes next.
          </p>
        </div>
      </header>

      <main>
        <section className="sc about-intro-section">
          <div className="w about-intro-grid">
            <div className="about-intro-copy">
              <span className="eyebrow">Who We Are</span>
              <h2>A structural engineering and consultancy practice based in Pune.</h2>
              <p>
                Venture Civil and Consultancy Services works across the full building lifecycle:
                auditing existing buildings, running non-destructive material tests, designing RCC,
                PEB, architectural and electrical layouts, and guiding repairs or strengthening.
              </p>
              <p>
                Our reports bring site observations, test readings, and clear BOQ cost estimates
                together in simple language so clients know exactly what needs repair and what does
                not.
              </p>
            </div>

            <aside className="about-intro-card">
              <span className="eyebrow">What We Do</span>
              <h2>From investigation to action.</h2>
              <ul>
                <li>Structural audits &amp; Form B stability certification</li>
                <li>On-site NDT testing for RCC and steel structures</li>
                <li>Structural, architectural &amp; electrical design</li>
                <li>Repair, retrofitting, as-built drawings &amp; BOQ costing</li>
              </ul>
              <Link className="t-link" href="/services">
                Explore all 8 services <span aria-hidden="true">→</span>
              </Link>
            </aside>
          </div>
        </section>

        {/* Principal Engineer Profile & Registrations */}
        <section className="sc alt">
          <div className="w">
            <div className="engineer-profile-card">
              <div>
                <span className="eyebrow">Engineer Profile &amp; Registrations</span>
                <h2>{ENGINEER_PROFILE.title}</h2>
                <p>{ENGINEER_PROFILE.summary}</p>
                <div className="engineer-badges">
                  {ENGINEER_PROFILE.credentials.map((cred) => (
                    <span className="engineer-badge" key={cred}>
                      ✓ {cred}
                    </span>
                  ))}
                </div>
              </div>
              <div className="about-intro-card" style={{ boxShadow: 'none' }}>
                <span className="eyebrow">Practice Coverage</span>
                <h2>Pune &amp; Maharashtra</h2>
                <ul>
                  <li>Chartered Engineer (Member of IEI)</li>
                  <li>PMC &amp; PCMC Registered Structural Engineer</li>
                  <li>Maharashtra PWD Govt. Approved</li>
                  <li>Residential, Commercial, Healthcare, Institutional &amp; Industrial</li>
                </ul>
                <Link className="b sm" href="/contact">
                  Book an Inspection
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="sc">
          <div className="w">
            <div className="sc-header">
              <span className="eyebrow">Our Approach</span>
              <h2>Engineering advice you can act on.</h2>
              <p className="lead">
                We focus on dependable findings, clear communication, and recommendations that work
                in the field.
              </p>
            </div>
            <div className="about-pillar-grid">
              {ABOUT_PILLARS.map((pillar) => (
                <article className="about-pillar" key={pillar.num}>
                  <span>{pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <AuthoritiesSection alt />

        <ConsultationCta
          eyebrow="Talk with our team"
          title="Have a structure or project to discuss?"
          description="Tell us what you are working on and we will help you find the right next step."
        />
      </main>
    </>
  );
}
