import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectsGalleryClient } from '@/components/ProjectsGalleryClient';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Structural Engineering Projects',
  description:
    'Explore structural audit, NDT, drawing, and repair work examples completed by Venture Civil and Consultancy Services.',
};

export default function ProjectsPage() {
  const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    'Hello Venture Civil Services, I would like to discuss a structural engineering project.'
  )}`;

  return (
    <>
      <header className="projects-page-hero projects-hero-image">
        <div className="w">
          <span className="eyebrow">Selected Work</span>
          <h1>Our Projects</h1>
          <p>
            Audit, NDT, drawing, and repair work examples delivered across Pune and Maharashtra.
          </p>
        </div>
      </header>

      <main className="sc project-gallery-section" id="projects">
        <div className="w">
          <ProjectsGalleryClient />

          <div className="projects-contact">
            <div>
              <h2>Have a project in mind?</h2>
              <p>
                Talk with our team about your building, site, or structural engineering needs.
              </p>
            </div>
            <div className="bt-big-cluster">
              <Link className="b" href="/contact">
                Get a Quote
              </Link>
              <a
                className="b wa-btn"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
              <a className="b o home-cta-call" href={SITE.phonePrimaryHref}>
                Call {SITE.phonePrimaryDisplay}
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
