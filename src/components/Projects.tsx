'use client';
import { useState } from 'react';
import { PROJECTS } from '@/data/portfolio';

type Filter = 'enterprise' | 'clones' | 'automation';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('clones');

  const filters: { label: string; value: Filter }[] = [
    { label: 'Clones / UI', value: 'clones' },
    { label: 'Enterprise', value: 'enterprise' },
    { label: 'Automation', value: 'automation' },
  ];

  const visible = PROJECTS.filter(
    (p) => p.cat === activeFilter
  );

  return (
    <section id="projects" className="py-16 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="reveal mb-8 sm:mb-10">
          <p className="font-mono text-sm tracking-widest mb-2" style={{ color: 'var(--blue)' }}>
            // 03. PROJECTS
          </p>
          <h2 className="font-mono font-bold text-2xl sm:text-3xl text-white">Featured Work</h2>
          <div className="mt-3 w-16 h-0.5" style={{ background: 'linear-gradient(90deg,var(--blue),var(--cyan))' }} />
        </div>

        {/* Filter Buttons */}
        <div className="reveal flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10">
          {filters.map(({ label, value }) => (
            <button
              key={value}
              className={`filter-btn px-3 sm:px-4 py-2 rounded-full ${activeFilter === value ? 'active' : ''}`}
              onClick={() => setActiveFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {visible.map((project, i) => (
            <div
              key={project.id}
              className="project-card card p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 glow-box-hover animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: project.iconBg, border: `1px solid ${project.iconBorder}` }}
                  >
                    <i className={`${project.icon} ${project.iconColor}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-mono font-bold text-white text-sm sm:text-base">{project.title}</h3>
                    <p className="font-mono text-[0.65rem] sm:text-xs truncate" style={{ color: 'var(--muted)' }}>{project.subtitle}</p>
                  </div>
                </div>
                <span className="tag flex-shrink-0" style={project.badgeStyle}>{project.badgeLabel}</span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                {project.description}
              </p>

              {/* Bullets */}
              {project.bulletType === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-sm">
                  {project.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2" style={{ color: 'var(--muted)' }}>
                      <i className={`fa-solid fa-check-circle text-xs ${project.bulletIconColor} flex-shrink-0`} />
                      <span className="text-xs sm:text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {project.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2 text-xs sm:text-sm">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: 'var(--cyan)' }}
                      />
                      <span style={{ color: 'var(--muted)' }}>{b}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tags */}
              <div
                className="flex flex-wrap gap-1.5 sm:gap-2 pt-2"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                {project.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-auto">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs py-2 px-3 sm:px-4 flex items-center gap-2">
                    <i className="fab fa-github" /> Code
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs py-2 px-3 sm:px-4 flex items-center gap-2">
                    <i className="fa-solid fa-arrow-up-right-from-square" /> Live Demo
                  </a>
                )}
                {!project.liveUrl && (
                  <button className="btn-primary text-xs py-2 px-3 sm:px-4 flex items-center gap-2 opacity-50 cursor-not-allowed">
                    <i className="fa-solid fa-lock" /> Private
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
