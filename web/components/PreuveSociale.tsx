'use client';

const stats = [
  { value: '50+', label: 'Clients accompagnés' },
  { value: '100+', label: 'Automatisations déployées' },
  { value: '98%', label: 'Satisfaction' },
];

const testimonials = [
  {
    quote: 'Gain de temps considérable sur la rédaction et le suivi clients. Recommandé.',
    author: 'Marie L.',
    role: 'Consultante',
  },
  {
    quote: 'Des workflows sur mesure qui ont transformé notre façon de travailler.',
    author: 'Thomas D.',
    role: 'Fondateur startup',
  },
];

export function PreuveSociale() {
  return (
    <section id="preuve" className="py-20 sm:py-24 scroll-mt-20 bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--text-primary)] mb-4">
          Preuve Sociale
        </h2>
        <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
          Ils nous font confiance pour automatiser et construire.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[var(--brand-cyan)] mb-1">{stat.value}</div>
              <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-8 mb-12 opacity-80">
          {['LinkedIn', 'Notion', 'Zapier', 'ChatGPT', 'Make'].map((name) => (
            <span key={name} className="text-sm font-medium text-[var(--text-secondary)]">
              {name}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <blockquote key={t.author} className="glass rounded-xl p-6">
              <p className="text-[var(--text-primary)] mb-4">&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <cite className="not-italic font-semibold text-[var(--text-primary)]">{t.author}</cite>
                <span className="text-[var(--text-secondary)] text-sm"> — {t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
