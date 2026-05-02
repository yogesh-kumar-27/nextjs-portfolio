// Server Component — no interactivity needed

export default function About() {
  const strengths = [
    {
      icon: 'fa-solid fa-brain',
      iconBg: 'rgba(0,198,255,0.1)',
      iconBorder: 'rgba(0,198,255,0.25)',
      iconColor: '#00C6FF',
      title: 'Problem Solving',
      desc: 'Analytical approach to breaking down complex enterprise problems into clean, maintainable architectural solutions.',
    },
    {
      icon: 'fa-solid fa-gauge-high',
      iconBg: 'rgba(15,255,193,0.08)',
      iconBorder: 'rgba(15,255,193,0.2)',
      iconColor: '#0FFFC1',
      title: 'Performance Optimization',
      desc: 'Deep expertise in SQL Server tuning — indexing strategies, stored procedures, and query optimization for high-volume systems.',
    },
    {
      icon: 'fa-solid fa-robot',
      iconBg: 'rgba(0,198,255,0.1)',
      iconBorder: 'rgba(0,198,255,0.25)',
      iconColor: '#00C6FF',
      title: 'Intelligent Automation',
      desc: 'Built production-grade automation systems using Playwright — OTP flows, CAPTCHA handling, bulk processing and data extraction pipelines.',
    },
    {
      icon: 'fa-solid fa-layer-group',
      iconBg: 'rgba(15,255,193,0.08)',
      iconBorder: 'rgba(15,255,193,0.2)',
      iconColor: '#0FFFC1',
      title: 'Full-Stack Architecture',
      desc: 'From database schema to React/Blazor frontend — end-to-end ownership of enterprise-grade systems.',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="reveal mb-10 sm:mb-16">
          <p className="font-mono text-sm tracking-widest mb-2" style={{ color: 'var(--blue)' }}>
            // 01. ABOUT
          </p>
          <h2 className="font-mono font-bold text-2xl sm:text-3xl text-white">About Me</h2>
          <div
            className="mt-3 w-16 h-0.5"
            style={{ background: 'linear-gradient(90deg,var(--blue),var(--cyan))' }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left: Bio */}
          <div className="reveal space-y-5 sm:space-y-6">
            <div className="card p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(0,198,255,0.1)', border: '1px solid rgba(0,198,255,0.2)' }}
                >
                  <i className="fa-solid fa-terminal" style={{ color: 'var(--blue)' }} />
                </div>
                <h3 className="font-mono font-bold text-white text-sm sm:text-base">Professional Summary</h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                Senior Software Developer at{' '}
                <span style={{ color: 'var(--blue)' }}>S. S. Rana &amp; Co.</span>, New Delhi, with{' '}
                <strong className="text-white">4+ years of hands-on enterprise development</strong>{' '}
                experience. I specialize in designing and delivering robust backend systems, RESTful APIs,
                and intelligent automation tools.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                My core expertise lies in the{' '}
                <span style={{ color: 'var(--cyan)' }}>.NET ecosystem</span> — ASP.NET Core, Web API,
                Entity Framework — complemented by strong SQL Server optimization skills and modern
                frontend capabilities including React.js, Next.js, and Blazor WebAssembly.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                I&apos;ve architected ERP-grade systems, built end-to-end email automation pipelines, and
                developed browser automation tools using Playwright — consistently driving{' '}
                <span style={{ color: 'var(--cyan)' }}>100% reduction in manual workflows</span>.
              </p>
            </div>

            {/* Quick Info */}
            <div className="card p-4 sm:p-6 grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: '// Location',       icon: 'fa-solid fa-location-dot',   value: 'New Delhi, India', color: 'var(--blue)', textColor: 'text-white' },
                { label: '// Experience',     icon: 'fa-solid fa-briefcase',       value: '4+ Years',         color: 'var(--blue)', textColor: 'text-white' },
                { label: '// Availability',   icon: 'fa-solid fa-circle',          value: 'Open to Work',     color: 'var(--cyan)', textColor: '', pulse: true },
                { label: '// Specialization', icon: 'fa-solid fa-code',            value: '.NET Ecosystem',   color: 'var(--blue)', textColor: 'text-white' },
              ].map(({ label, icon, value, color, textColor, pulse }) => (
                <div key={label}>
                  <p className="font-mono text-[0.65rem] sm:text-xs mb-1" style={{ color: 'var(--muted)' }}>{label}</p>
                  <p className={`text-xs sm:text-sm ${textColor}`} style={textColor ? {} : { color: 'var(--cyan)' }}>
                    <i className={`${icon} text-xs mr-1.5 sm:mr-2 ${pulse ? 'animate-pulse' : ''}`} style={{ color }} />
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Strengths */}
          <div className="reveal space-y-4">
            <h3 className="font-mono text-white font-bold mb-4 sm:mb-6">Core Strengths</h3>
            {strengths.map(({ icon, iconBg, iconBorder, iconColor, title, desc }) => (
              <div key={title} className="card p-4 sm:p-5 flex gap-3 sm:gap-4 items-start glow-box-hover">
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex-shrink-0 flex items-center justify-center"
                  style={{ background: iconBg, border: `1px solid ${iconBorder}` }}
                >
                  <i className={`${icon} text-base sm:text-lg`} style={{ color: iconColor }} />
                </div>
                <div>
                  <h4 className="font-mono text-white font-semibold mb-1 text-sm sm:text-base">{title}</h4>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
