import Link from "next/link";
import { SITE } from "@/data/site";
export function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/">
              <span className="brand-word">venture.</span>
              <span className="brand-sub">{SITE.subtitle}</span>
            </Link>
            <p>
              Considered engineering.
              <br />
              Lasting confidence.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/about">The practice</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h4>Start a conversation</h4>
            <a href={SITE.phonePrimaryHref}>{SITE.phonePrimaryDisplay}</a>
            <a
              href={`https://wa.me/${SITE.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {SITE.phoneSecondaryDisplay}
            </a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div>
            <h4>Find us</h4>
            <p>{SITE.addressFull}</p>
            <p>{SITE.hours}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {SITE.name}
          </span>
          <span>Pune, Maharashtra</span>
        </div>
      </div>
    </footer>
  );
}
