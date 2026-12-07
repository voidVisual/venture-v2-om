'use client';

import { useState } from 'react';
import { PROJECT_FILTERS, PROJECTS, ProjectCategory } from '@/data/site';
import { ProjectCard } from './ProjectCard';

export function ProjectsGalleryClient() {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <div className="filter-row">
        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((f) => (
            <button
              type="button"
              key={f.key}
              className={`f-btn ${filter === f.key ? 'active' : ''}`.trim()}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="filter-count" role="status" aria-live="polite" aria-atomic="true">
          Showing {visibleProjects.length} of {PROJECTS.length} projects
        </span>
      </div>

      <div className="project-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} showHighlights />
        ))}
      </div>
    </>
  );
}
