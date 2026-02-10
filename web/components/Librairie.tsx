'use client';

import { useEffect, useState } from 'react';
import { supabase, type ExpertLibraryItem } from '@/lib/supabase';

export function Librairie() {
  const [items, setItems] = useState<ExpertLibraryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      setError('Supabase non configuré');
      return;
    }
    async function fetchItems() {
      try {
        const { data, error: e } = await supabase
          .from('expert_library')
          .select('*')
          .order('sort_order', { ascending: true });
        if (e) throw e;
        setItems((data as ExpertLibraryItem[]) ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur chargement');
      } finally {
        setLoading(false);
      }
    }
    fetchItems();
  }, []);

  return (
    <section id="librairie" className="py-20 sm:py-24 scroll-mt-20 bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--text-primary)] mb-4">
          La Librairie de l&apos;Expert
        </h2>
        <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
          Outils et prompts pour accélérer votre travail.
        </p>
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass rounded-xl p-6 h-32 animate-pulse" />
            ))}
          </div>
        )}
        {error && (
          <p className="text-center text-amber-600 dark:text-amber-400 py-8">
            Impossible de charger la librairie. Vérifiez la configuration Supabase.
          </p>
        )}
        {!loading && !error && items.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article key={item.id} className="glass rounded-xl p-6">
                <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-[var(--brand-blue)]/20 text-[var(--brand-cyan)] mb-3">
                  {item.type === 'prompt' ? 'Prompt' : 'Outil'}
                </span>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{item.title}</h3>
                {item.description && (
                  <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-2">{item.description}</p>
                )}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--brand-cyan)] hover:underline"
                  >
                    Voir la ressource →
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
        {!loading && !error && items.length === 0 && (
          <p className="text-center text-[var(--text-secondary)] py-8">Aucun outil ou prompt pour le moment.</p>
        )}
      </div>
    </section>
  );
}
