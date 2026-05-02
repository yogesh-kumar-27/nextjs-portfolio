import { ACHIEVEMENTS_MAIN, ACHIEVEMENTS_EXTRA } from '@/data/portfolio';

export default function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="reveal mb-10 sm:mb-16">
          <p className="font-mono text-sm tracking-widest mb-2" style={{ color: 'var(--blue)' }}>
            // 05. ACHIEVEMENTS
          </p>
          <h2 className="font-mono font-bold text-2xl sm:text-3xl text-white">Impact &amp; Milestones</h2>
          <div className="mt-3 w-16 h-0.5" style={{ background: 'linear-gradient(90deg,var(--blue),var(--cyan))' }} />
        </div>

        {/* Main 4 cards */}
        <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
          {ACHIEVEMENTS_MAIN.map((item, i) => (
            <div
              key={item.title}
              className="reveal card p-4 sm:p-6 text-center glow-box-hover"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl mx-auto mb-3 sm:mb-4 flex items-center justify-center"
                style={{ background: item.iconBg, border: `1px solid ${item.iconBorder}` }}
              >
                <i className={`${item.icon} text-base sm:text-xl ${item.iconColor}`} />
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-bold grad-text mb-1">{item.value}</div>
              <h4 className="font-mono text-white text-xs sm:text-sm font-semibold mb-1 sm:mb-2">{item.title}</h4>
              <p className="text-[0.65rem] sm:text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Extra 3 cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 mt-3 sm:mt-5">
          {ACHIEVEMENTS_EXTRA.map((item, i) => (
            <div
              key={item.title}
              className="reveal card p-4 sm:p-5 flex gap-3 sm:gap-4 items-center"
              style={{ transitionDelay: `${(i + 1) * 0.1}s` }}
            >
              <div
                className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                style={{ background: item.iconBg, border: `1px solid ${item.iconBorder}` }}
              >
                <i className={`${item.icon} ${item.iconColor}`} />
              </div>
              <div className="min-w-0">
                <h4 className="font-mono text-white text-xs sm:text-sm font-semibold">{item.title}</h4>
                <p className="text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
