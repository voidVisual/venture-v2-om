import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCatalogClient } from "@/components/ServiceCatalogClient";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "All 8 Structural & Engineering Services",
  description:
    "Explore all 8 services from Venture Civil and Consultancy Services: Structural Audit, NDT Testing, Structural Design, Repair & Retrofitting, Architectural Design, Electrical Design, As-Built Drawings, and Estimation & Costing.",
};

export default function ServicesPage() {
  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    "Hello Venture Civil Services, I would like to discuss your engineering services.",
  )}`;

  return (
    <>
      <header className="services-page-hero">
        <div className="w">
          <span className="eyebrow">Our expertise</span>
          <h1>
            Considered solutions.
            <br />
            From the ground up.
          </h1>
          <p>
            Structural auditing, material testing, design, and rehabilitation.
            Explore how we can support your building at every stage of its life.
          </p>
          <div className="bt-big-cluster" style={{ marginTop: "24px" }}>
            <Link className="b" href="/contact" style={{ marginTop: 0 }}>
              Get a Quote
            </Link>
            <a
              className="b wa-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 0 }}
            >
              WhatsApp Us
            </a>
            <a
              className="b o"
              href={SITE.phonePrimaryHref}
              style={{ marginTop: 0 }}
            >
              Call {SITE.phonePrimaryDisplay}
            </a>
          </div>
        </div>
      </header>

      <main className="service-catalog" id="all-services">
        <div className="w">
          <ServiceCatalogClient />

          <section className="services-contact">
            <div>
              <h2>Need help choosing a service?</h2>
              <p>
                Talk directly with our Pune structural engineers or download our
                sample audit report.
              </p>
            </div>
            <div className="bt-big-cluster">
              <a
                className="b o home-cta-call"
                href={SITE.sampleReportUrl}
                download="Venture-Sample-Structural-Audit-Report.pdf"
              >
                Sample Report (PDF)
              </a>
              <Link className="b" href="/contact">
                Request a Consultation
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
