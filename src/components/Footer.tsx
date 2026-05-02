export default function Footer() {
  return (
    <footer className="py-6 sm:py-8" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-3 sm:gap-4 text-center">
        <p className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>
          <span className="grad-text font-bold">Yogesh Kumar</span>
          {' '}· Senior .NET Developer · New Delhi
        </p>
        <p className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>
          Built with{' '}
          <span style={{ color: 'var(--blue)' }}>Next.js + Tailwind</span>
          {' '}·{' '}
          <span style={{ color: 'var(--cyan)' }}>2024</span>
        </p>
        <div className="flex gap-5">
          {[
            { icon: 'fab fa-github' },
            { icon: 'fab fa-linkedin-in' },
            { icon: 'fab fa-twitter' },
          ].map(({ icon }, i) => (
            <a
              key={i}
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-lg transition-colors"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--blue)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
            >
              <i className={`${icon} text-base`} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
