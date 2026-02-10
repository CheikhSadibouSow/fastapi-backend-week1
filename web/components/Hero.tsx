'use client';

import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--brand-blue)]/10 via-transparent to-transparent dark:from-[var(--brand-blue)]/20 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,212,255,0.12),transparent)] pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)] mb-6 animate-[fadeIn_0.5s_ease-out]">
          L&apos;IA au service de votre productivité
        </h1>
        <p className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 animate-[fadeIn_0.6s_ease-out]">
          Automatisation intelligente et solutions digitales sur mesure pour les professionnels. Gagnez du temps, scalez vos processus.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fadeIn_0.7s_ease-out]">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[var(--brand-blue)] text-white font-medium hover:opacity-90 transition-opacity shadow-glow"
          >
            Prendre RDV
          </Link>
          <Link
            href="#catalogue"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg glass border border-[var(--card-border)] text-[var(--text-primary)] font-medium hover:border-[var(--brand-cyan)] transition-colors"
          >
            Boutique
          </Link>
        </div>
      </div>
    </section>
  );
}
