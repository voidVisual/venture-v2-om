import Image from "next/image";
import { ProjectItem } from "@/data/site";
const photos = {
  highrise: "project-residential-audit.webp",
  peb: "project-industrial-shed.webp",
  jacketing: "practice-architecture.jpg",
  itpark: "architecture-hero.jpg",
  heritage: "practice-architecture.jpg",
  warehouse: "concrete-detail.jpg",
};
const photoDescriptions: Partial<Record<ProjectItem['svgType'], string>> = {
  highrise: 'Illustrative image of an existing residential apartment tower with concrete balconies and columns',
  peb: 'Illustrative image of a manufacturing shed with exposed steel frames, crane girders, and roof trusses',
};
export function ProjectCard({
  project,
  showHighlights = false,
}: {
  project: ProjectItem;
  showHighlights?: boolean;
}) {
  return (
    <article className="p-card">
      <div className="p-thumb">
        <Image
          src={`/images/${photos[project.svgType]}`}
          alt={photoDescriptions[project.svgType] ?? `Illustrative architectural photograph for ${project.badge.toLowerCase()}`}
          style={project.svgType === 'highrise' ? { objectPosition: 'center 18%' } : undefined}
          fill
          sizes="(max-width: 700px) 90vw, 45vw"
        />
        <span className="p-badge">{project.badge}</span>
        <span className="image-disclaimer">Illustrative image</span>
      </div>
      <div className="p-body">
        <div className="p-location">{project.location}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {showHighlights && (
          <ul className="p-highlights">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <div className="p-meta">
          {project.meta.map((m) => (
            <span key={m.label}>
              <b>{m.label}:</b> {m.value}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
