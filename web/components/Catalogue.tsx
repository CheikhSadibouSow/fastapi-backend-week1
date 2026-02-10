'use client';

import { useEffect, useState } from 'react';
import { supabase, type Product } from '@/lib/supabase';

export function Catalogue() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      setError('Supabase non configuré');
      return;
    }
    async function fetchProducts() {
      try {
        const { data, error: e } = await supabase
          .from('products')
          .select('*')
          .order('sort_order', { ascending: true });
        if (e) throw e;
        setProducts((data as Product[]) ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur chargement');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <section id="catalogue" className="py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--text-primary)] mb-4">
          Catalogue Digital
        </h2>
        <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
          Produits digitaux pour booster votre productivité.
        </p>
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass rounded-xl overflow-hidden h-64 animate-pulse" />
            ))}
          </div>
        )}
        {error && (
          <p className="text-center text-amber-600 dark:text-amber-400 py-8">
            Impossible de charger le catalogue. Vérifiez la configuration Supabase.
          </p>
        )}
        {!loading && !error && products.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <article key={product.id} className="glass rounded-xl overflow-hidden group">
                {product.image_url ? (
                  <div className="relative aspect-video bg-[var(--bg-secondary)] overflow-hidden">
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-[var(--brand-blue)]/30 to-transparent flex items-center justify-center">
                    <span className="text-4xl opacity-50" aria-hidden>📦</span>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{product.title}</h3>
                  {product.description && (
                    <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-2">{product.description}</p>
                  )}
                  <div className="flex items-center justify-between">
                    {product.price != null && (
                      <span className="text-lg font-semibold text-[var(--brand-cyan)]">
                        {product.price.toFixed(2)} €
                      </span>
                    )}
                    {product.link && (
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 rounded-lg bg-[var(--brand-blue)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
                      >
                        Voir l&apos;offre
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        {!loading && !error && products.length === 0 && (
          <p className="text-center text-[var(--text-secondary)] py-8">Aucun produit pour le moment.</p>
        )}
      </div>
    </section>
  );
}
