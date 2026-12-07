import Link from "next/link";
import { SITE } from "@/data/site";
export function ConsultationCta({
  eyebrow = "Start a conversation",
  title = "Let’s discuss your project.",
  description = "Talk with our structural engineers about an audit, design, testing, or repair project.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="consultation">
      <div className="w consultation-inner">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="consultation-actions">
          <Link className="b light" href="/contact">
            Discuss your project
          </Link>
          <a href={SITE.phonePrimaryHref}>{SITE.phonePrimaryDisplay}</a>
        </div>
      </div>
    </section>
  );
}
