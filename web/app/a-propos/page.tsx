import { PhotoProfil } from '@/components/PhotoProfil';

export const metadata = {
  title: 'À propos | Cheikh Digital Builder',
  description:
    'Digital Builder spécialisé en architecture logicielle et automatisation intelligente. Présentation du parcours et des expériences.',
};

const experiences = [
  {
    period: '2026 – Présent',
    role: 'Digital Builder & Fondateur',
    company: 'Projet Indépendant',
    location: 'Dakar',
    description:
      "Conception d'écosystèmes digitaux sur mesure. Intégration de LLM et d'agents IA dans les flux de travail. Développement d'interfaces et de systèmes scalables pour la productivité métier.",
  },
  {
    period: '2025 – Présent',
    role: 'Responsable IT',
    company: 'Logistiques Services Transport',
    location: 'Dakar',
    description:
      "Pilotage de la transformation numérique. Conception de l'ERP interne et des outils logistiques propriétaires. Automatisation de la gestion des stocks et déploiement de solutions de traitement de données pour le support technique.",
  },
  {
    period: '2024',
    role: 'Digital Builder & Fondateur',
    company: 'Projet Indépendant',
    location: 'Dakar',
    description:
      "Élaboration d'écosystèmes digitaux sur mesure pour clients tiers. Intégration de LLM dans les flux existants et développement d'interfaces connectées à des bases de données temps réel.",
  },
  {
    period: '2024',
    role: 'Développeur Polyvalent (3 mois)',
    company: 'Espace Immobilier',
    location: 'Dakar',
    description:
      "Application de gestion immobilière. Mise en place de tests automatisés et de pipelines CI/CD. Réduction des temps de chargement d'environ 40 % par optimisation du code.",
  },
  {
    period: '2024',
    role: 'Développeur Web Junior (Stage 3 mois)',
    company: 'Xarala',
    location: 'Dakar',
    description:
      "Développement de sites WordPress et d'applications Django/React. Livraison de projets pour startups locales et conformité technique des livrables.",
  },
];

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-[1fr_auto] gap-10 md:gap-14 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-2">
                À propos de <span className="text-[var(--brand-cyan)]">Cheikh</span>
              </h1>
              <p className="text-lg sm:text-xl text-[var(--text-secondary)] mb-6">
                Digital Builder | Spécialiste en automatisation IA & architecture logicielle
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--text-primary)]">
                  Architecture logicielle
                </span>
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--text-primary)]">
                  Automatisation IA
                </span>
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--text-primary)]">
                  Systèmes scalables
                </span>
              </div>
            </div>
            <aside className="flex justify-center md:justify-end">
              <PhotoProfil />
            </aside>
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed max-w-3xl">
            Digital Builder spécialisé en architecture logicielle et automatisation intelligente. Je conçois des
            systèmes web scalables intégrant des agents IA pour optimiser la productivité métier. Expertise technique
            confirmée par deux ans de réalisations concrètes en environnement agile.
          </p>
        </div>
      </section>

      {/* Ma mission — forme : carte centrée, icône, titre, paragraphe. Texte et couleurs inchangés (charte). */}
      <section className="py-12 sm:py-16 bg-[var(--bg-secondary)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex justify-center">
          <div className="w-full max-w-2xl rounded-2xl sm:rounded-3xl glass border border-[var(--card-border)] shadow-xl p-8 sm:p-12 flex flex-col items-center text-center">
            <div
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-6 bg-[var(--brand-blue)]/15"
              aria-hidden
            >
              <svg
                className="w-8 h-8 sm:w-9 sm:h-9 text-[var(--brand-cyan)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-6">Ma mission</h2>
            <p className="text-[var(--text-secondary)] text-lg sm:text-xl leading-relaxed max-w-xl">
              Accompagner les entreprises et les équipes dans leur transformation numérique en déployant des solutions
              robustes, automatisées et centrées sur l&apos;humain. Mettre l&apos;IA au service de la productivité et de
              la prise de décision pour des résultats mesurables et durables.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-8">
            Expériences professionnelles
          </h2>
          <div className="max-h-[28rem] overflow-y-auto overflow-x-hidden pr-2 scroll-experiences">
            <ul className="space-y-6 pb-4">
              {experiences.map((exp, i) => (
                <li key={i} className="glass rounded-xl p-5 sm:p-6 border border-[var(--card-border)]">
                  <div className="flex flex-wrap items-baseline gap-2 mb-2">
                    <span className="text-sm font-semibold text-[var(--brand-cyan)]">{exp.period}</span>
                    <span className="text-[var(--text-secondary)]">·</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {exp.role}, {exp.company}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-2">{exp.location}</p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{exp.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
