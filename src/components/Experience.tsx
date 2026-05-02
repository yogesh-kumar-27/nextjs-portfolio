// Server Component

export default function Experience() {
  const responsibilities = [
    'Architected and delivered IMS — a multi-module enterprise system for client and case management',
    'Built AutoMail — a zero-touch email automation system, eliminating 100% of manual email workflows',
    'Developed TM & Patent automation tool with Playwright for bulk legal data extraction',
    'Optimized SQL Server performance — indexing strategies and SP refactoring for high-volume queries',
    'Delivered RESTful Web APIs consumed by Mobile IMS (Blazor WASM) with JWT security',
  ];

  const techTags = ['ASP.NET Core','C#','SQL Server','Playwright','Blazor','React','Web API'];

  return (
    <section id="experience" className="py-16 sm:py-28" style={{ background: 'rgba(11,22,40,0.5)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="reveal mb-10 sm:mb-16">
          <p className="font-mono text-sm tracking-widest mb-2" style={{ color: 'var(--blue)' }}>
            // 04. EXPERIENCE
          </p>
          <h2 className="font-mono font-bold text-2xl sm:text-3xl text-white">Career Timeline</h2>
          <div className="mt-3 w-16 h-0.5" style={{ background: 'linear-gradient(90deg,var(--blue),var(--cyan))' }} />
        </div>

        <div className="max-w-3xl">
          <div className="reveal relative pl-8 sm:pl-12">
            {/* Vertical Line */}
            <div className="absolute left-2.5 sm:left-4 top-0 bottom-0 w-px timeline-line" />

            {/* Active Dot */}
            <div
              className="absolute left-1 sm:left-2.5 top-6 w-3 h-3 rounded-full animate-glow-pulse"
              style={{
                background: 'var(--blue)',
                boxShadow: '0 0 10px var(--blue), 0 0 20px rgba(0,198,255,0.4)',
              }}
            />

            {/* Card */}
            <div className="card p-4 sm:p-7 mb-8">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-start justify-between gap-3 sm:gap-4 mb-4">
                <div>
                  <h3 className="font-mono font-bold text-white text-base sm:text-lg">Senior Software Developer</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <i className="fa-solid fa-building-columns text-xs" style={{ color: 'var(--blue)' }} />
                    <p className="font-mono text-xs sm:text-sm" style={{ color: 'var(--blue)' }}>S. S. Rana &amp; Co.</p>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <i className="fa-solid fa-location-dot text-xs" style={{ color: 'var(--muted)' }} />
                    <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>New Delhi, India</p>
                  </div>
                </div>
                <div>
                  <span
                    className="inline-flex items-center gap-2 tag"
                    style={{ color: 'var(--cyan)', borderColor: 'rgba(15,255,193,0.3)' }}
                  >
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--cyan)' }} />
                    2022 – Present
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5" style={{ color: 'var(--muted)' }}>
                Core developer for enterprise-grade legal and IP management systems. Lead full-stack
                implementation of client-facing applications and internal automation tools that streamline
                operations at a premier intellectual property law firm.
              </p>

              <div className="space-y-2">
                {responsibilities.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs sm:text-sm" style={{ color: 'var(--muted)' }}>
                    <i
                      className="fa-solid fa-angle-right mt-0.5 text-xs flex-shrink-0"
                      style={{ color: 'var(--blue)' }}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div
                className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-5 pt-4 sm:pt-5"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                {techTags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>

            {/* Future Dot */}
            <div
              className="absolute left-1 sm:left-2.5 bottom-0 w-3 h-3 rounded-full"
              style={{ background: 'var(--navy)', border: '2px solid var(--muted)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
