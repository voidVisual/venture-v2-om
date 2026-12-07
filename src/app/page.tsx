import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { ConsultationCta } from "@/components/ConsultationCta";
import { ProjectReel } from "@/components/ProjectReel";
import { SERVICES, SITE, SECTORS } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <section className="venture-hero" id="top" aria-labelledby="hero-title">
        <div className="w">
          <div className="venture-hero-topline">
            <span>Structural engineering & consultancy</span>
            <span>Pune, Maharashtra</span>
          </div>
          <div className="venture-hero-heading">
            <h1 id="hero-title">
              Built on insight.
              <span>Designed to endure.</span>
            </h1>
            <div className="venture-hero-intro">
              <p>Clarity for every structure. Confidence in every decision. Considered engineering for the buildings you depend on.</p>
              <div className="venture-hero-actions">
                <Link className="b" href="/contact">
                  Discuss your project
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </Link>
                <Link className="venture-hero-secondary" href="/projects">View our work <span aria-hidden="true">&#8599;</span></Link>
              </div>
            </div>
          </div>
          <div className="venture-hero-photograph">
            <Image
              src="/images/architecture-hero.jpg"
              alt="Monochrome concrete architecture with precise vertical lines and sculptural structural details"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 94vw"
            />
            <div className="venture-hero-photo-caption">
              <span>Precision in every detail.</span>
              <a href="#services" aria-label="Explore our engineering expertise">Explore our expertise <span aria-hidden="true">&#8595;</span></a>
            </div>
          </div>
          <div className="venture-hero-base">
            <span>Sound thinking. Solid foundations.</span>
            <nav aria-label="Core services">
              <Link href="/services#service-audit">Audit</Link>
              <Link href="/services#service-design">Design</Link>
              <Link href="/services#service-repair">Strengthen</Link>
            </nav>
          </div>
        </div>
      </section>
      <div className="w credentials-strip">
        <span>
          Chartered Engineer <small>Member of IEI</small>
        </span>
        <span>
          PMC & PCMC <small>Registered structural engineer</small>
        </span>
        <span>
          Maharashtra PWD <small>Government approved</small>
        </span>
      </div>
      <section className="sc" id="services">
        <div className="w expertise-layout">
          <div className="section-intro">
            <span className="eyebrow">Our expertise</span>
            <h2>
              Sound thinking.
              <br />
              Solid foundations.
            </h2>
            <p>
              From understanding an existing building to shaping a new one, we
              help you take the next step with clear, practical advice.
            </p>
            <Link className="text-link" href="/services">
              Explore our services
            </Link>
          </div>
          <div className="service-editorial-list">
            {SERVICES.slice(0, 4).map((service) => (
              <Link
                href={`/services#service-${service.key}`}
                className="service-row"
                key={service.key}
              >
                <h3>{service.shortTitle}</h3>
                <p>{service.shortDesc}</p>
                <span className="service-row-label">Explore service</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ProjectReel />
      <section className="sc" id="practice">
        <div className="w practice-grid">
          <div className="practice-photo">
            <Image
              src="/images/practice-architecture.jpg"
              alt="Refined concrete facade with recessed windows and carefully proportioned details"
              fill
              sizes="(max-width: 700px) 90vw, 45vw"
            />
          </div>
          <div className="practice-copy">
            <span className="eyebrow">The Venture approach</span>
            <h2>Good engineering starts with understanding.</h2>
            <p>
              Every building has a different story. We start by listening,
              investigate what matters, and turn our findings into
              recommendations you can act on.
            </p>
            <p>
              Based in Pune, our practice brings together structural auditing,
              material testing, design, and rehabilitation under one roof.
            </p>
            <Link className="text-link" href="/about">
              Meet the practice
            </Link>
            <div className="practice-sectors" id="sectors">
              <span className="eyebrow">Across the built environment</span>
              <div>
                {SECTORS.map((sector) => (
                  <Link
                    key={sector.key}
                    href={`/contact?sector=${encodeURIComponent(sector.title)}`}
                  >
                    {sector.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="report-section" id="audit-guide">
        <div className="w report-layout">
          <div>
            <span className="eyebrow">A clearer picture</span>
            <h2>
              Know your building.
              <br />
              Plan with confidence.
            </h2>
            <p>
              Explore our sample structural audit report to see how
              observations, test results, and repair recommendations come
              together.
            </p>
          </div>
          <a className="b o" href={SITE.sampleReportUrl} download>
            Download sample report
          </a>
        </div>
      </section>
      <FaqSection />
      <ConsultationCta
        title="Let’s build on solid ground."
        description="An existing building or a new ambition. Tell us what you have in mind."
      />
    </main>
  );
}
