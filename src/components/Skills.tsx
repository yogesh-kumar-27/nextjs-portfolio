'use client';
import { SKILL_CATEGORIES } from '@/data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-28 relative" style={{ background: 'rgba(11,22,40,0.5)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="reveal mb-10 sm:mb-16">
          <p className="font-mono text-sm tracking-widest mb-2" style={{ color: 'var(--blue)' }}>
            // 02. SKILLS
          </p>
          <h2 className="font-mono font-bold text-2xl sm:text-3xl text-white">Tech Stack</h2>
          <div className="mt-3 w-16 h-0.5" style={{ background: 'linear-gradient(90deg,var(--blue),var(--cyan))' }} />
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.title}
              className="reveal card p-4 sm:p-6 space-y-4 sm:space-y-5"
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
            >
              {/* Card Header */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: cat.iconBg, border: `1px solid ${cat.iconBorder}` }}
                >
                  <i className={`${cat.icon} ${cat.iconColor}`} />
                </div>
                <h3 className="font-mono font-bold text-white text-sm">{cat.title}</h3>
              </div>

              {/* Skill Bars */}
              {cat.type === 'bars' && cat.skills && (
                <div className="space-y-3 sm:space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="flex justify-between mb-1">
                        <span className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>
                          {skill.name}
                        </span>
                        <span className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--blue)' }}>
                          {skill.pct}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ background: 'var(--border)' }}>
                        <div
                          className="skill-bar-fill"
                          style={{ '--w': `${skill.pct}%` } as React.CSSProperties}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tag Cloud */}
              {cat.type === 'tags' && cat.tags && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
