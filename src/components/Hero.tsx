'use client';
import { useTypingEffect } from '@/hooks/useTypingEffect';

export default function Hero() {
  const typedText = useTypingEffect();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center grid-bg overflow-hidden"
    >
      {/* Scan line */}
      <div className="scan-line" />

      {/* Background glows */}
      <div
        className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, var(--blue) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-40 sm:w-64 h-40 sm:h-64 rounded-full"
        style={{ opacity: 0.08, background: 'radial-gradient(circle, var(--cyan) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 w-full pt-24 sm:pt-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: Text */}
          <div className="animate-fade-up space-y-6 sm:space-y-8" style={{ animationDelay: '0.2s' }}>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 border rounded-full px-3 sm:px-4 py-1.5 sm:py-2"
              style={{ background: 'rgba(0,198,255,0.06)', borderColor: 'var(--border)' }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--cyan)' }} />
              <span className="font-mono text-[0.6rem] sm:text-xs tracking-widest" style={{ color: 'var(--muted)' }}>
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            {/* Main Heading */}
            <div>
              <p className="font-mono text-xs sm:text-sm tracking-widest mb-2 sm:mb-3" style={{ color: 'var(--blue)' }}>
                Hello, I&apos;m
              </p>
              <h1
                className="font-mono font-extrabold leading-tight"
                style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
              >
                <span className="text-white">Yogesh</span>
                <br />
                <span className="grad-text glow-blue">Kumar</span>
              </h1>
              <div className="mt-3 sm:mt-4 font-mono font-bold text-lg sm:text-xl text-white">
                <span className="cursor">{typedText}</span>
              </div>
            </div>

            {/* Sub */}
            <p className="leading-relaxed max-w-lg text-sm sm:text-base" style={{ color: 'var(--muted)' }}>
              Building{' '}
              <span style={{ color: 'var(--blue)' }}>scalable enterprise applications</span> &amp;
              intelligent automation systems. 4+ years of transforming complex business problems
              into elegant, high-performance solutions.
            </p>

            {/* Stats Row */}
            <div className="flex gap-4 sm:gap-8">
              <div>
                <p className="font-mono text-xl sm:text-2xl font-bold grad-text">4+</p>
                <p className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>Years Exp.</p>
              </div>
              <div className="pl-4 sm:pl-8" style={{ borderLeft: '1px solid var(--border)' }}>
                <p className="font-mono text-xl sm:text-2xl font-bold grad-text">10+</p>
                <p className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>Projects</p>
              </div>
              <div className="pl-4 sm:pl-8" style={{ borderLeft: '1px solid var(--border)' }}>
                <p className="font-mono text-xl sm:text-2xl font-bold grad-text">100%</p>
                <p className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>Automation</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <a href="#projects" className="btn-primary">
                View Projects <i className="fa-solid fa-arrow-right ml-2" />
              </a>
              <a href="/Yogesh_Kumar_Resume.pdf" download="Yogesh_Kumar_Resume.pdf" className="btn-outline">
                <i className="fa-solid fa-download mr-2" />Download Resume
              </a>
              <a href="#contact" className="btn-outline">
                <i className="fa-solid fa-paper-plane mr-2" />Contact Me
              </a>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              {[
                { icon: 'fab fa-github' },
                { icon: 'fab fa-linkedin-in' },
                { icon: 'fab fa-twitter' },
              ].map(({ icon }, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded flex items-center justify-center transition-all"
                  style={{ border: '1px solid var(--border)', color: 'var(--muted)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--blue)';
                    e.currentTarget.style.borderColor = 'var(--blue)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--muted)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                >
                  <i className={`${icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Avatar Visual */}
          <div
            className="hidden lg:flex justify-center items-center relative animate-fade-in"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="relative w-80 h-80">
              {/* Orbit 1 */}
              <div className="orbit" style={{ '--dur': '10s', inset: 0 } as React.CSSProperties}>
                <div className="orbit-dot" style={{ background: 'var(--blue)' }} />
              </div>
              {/* Orbit 2 */}
              <div
                className="orbit"
                style={{ '--dur': '16s', inset: 24, borderColor: 'rgba(15,255,193,0.2)', animationDirection: 'reverse' } as React.CSSProperties}
              >
                <div className="orbit-dot" style={{ background: 'var(--cyan)' }} />
              </div>
              {/* Orbit 3 */}
              <div
                className="orbit"
                style={{ '--dur': '22s', inset: 48, borderColor: 'rgba(0,198,255,0.1)' } as React.CSSProperties}
              >
                <div className="orbit-dot" style={{ background: '#fff', width: 6, height: 6 }} />
              </div>

              {/* Center Avatar */}
              <div
                className="absolute inset-16 rounded-full glow-box flex items-center justify-center animate-float"
                style={{
                  background: 'linear-gradient(135deg,#0B1628,#0D1E38)',
                  border: '2px solid var(--border)',
                }}
              >
                <div className="text-center">
                  <div className="font-mono font-extrabold text-4xl grad-text">YK</div>
                  <div className="font-mono text-xs mt-1" style={{ color: 'var(--muted)' }}>.NET Dev</div>
                </div>
              </div>

              {/* Floating Tech Tags */}
              <div className="absolute -top-4 -right-4 tag">C# / .NET</div>
              <div className="absolute -bottom-4 -left-4 tag">SQL Server</div>
              <div className="absolute -right-10 tag" style={{ top: '50%' }}>Web API</div>
              <div className="absolute -left-10 tag" style={{ top: '50%' }}>Blazor</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>scroll</span>
        <i className="fa-solid fa-chevron-down text-xs" style={{ color: 'var(--blue)' }} />
      </div>
    </section>
  );
}
