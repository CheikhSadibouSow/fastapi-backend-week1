'use client';

import { useState, useEffect } from 'react';
import { supabase, type FaqItem } from '@/lib/supabase';

export function ContactFaq() {
  const [faqItems, setFaqItems] = useState<FaqItem[]>([]);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [loadingFaq, setLoadingFaq] = useState(true);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    if (!supabase) {
      setLoadingFaq(false);
      return;
    }
    async function fetchFaq() {
      try {
        const { data, error } = await supabase
          .from('faq')
          .select('*')
          .order('sort_order', { ascending: true });
        if (!error) setFaqItems((data as FaqItem[]) ?? []);
      } finally {
        setLoadingFaq(false);
      }
    }
    fetchFaq();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) {
      setFormStatus('error');
      return;
    }
    setFormStatus('sending');
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: form.name,
        email: form.email,
        subject: form.subject || null,
        message: form.message,
      });
      if (error) throw error;
      setFormStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setFormStatus('error');
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--text-primary)] mb-4">
          Contact & FAQ
        </h2>
        <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
          Une question ? Envoyez un message ou consultez la FAQ.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Formulaire de contact</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                  Nom *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg glass border border-[var(--card-border)] bg-transparent text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--brand-cyan)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-cyan)]"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg glass border border-[var(--card-border)] bg-transparent text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--brand-cyan)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-cyan)]"
                  placeholder="votre@email.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                  Sujet
                </label>
                <input
                  id="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg glass border border-[var(--card-border)] bg-transparent text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--brand-cyan)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-cyan)]"
                  placeholder="Sujet de votre message"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg glass border border-[var(--card-border)] bg-transparent text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--brand-cyan)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-cyan)] resize-none"
                  placeholder="Votre message"
                />
              </div>
              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[var(--brand-blue)] text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {formStatus === 'sending' ? 'Envoi…' : 'Envoyer'}
              </button>
              {formStatus === 'success' && (
                <p className="text-sm text-emerald-600 dark:text-emerald-400">Message envoyé avec succès.</p>
              )}
              {formStatus === 'error' && (
                <p className="text-sm text-red-600 dark:text-red-400">Erreur d&apos;envoi. Réessayez ou contactez-nous par email.</p>
              )}
            </form>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">FAQ</h3>
            {loadingFaq && (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass rounded-lg h-14 animate-pulse" />
                ))}
              </div>
            )}
            {!loadingFaq && faqItems.length > 0 && (
              <div className="space-y-2">
                {faqItems.map((item) => (
                  <div key={item.id} className="glass rounded-lg overflow-hidden">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between px-4 py-3 text-left text-[var(--text-primary)] font-medium hover:bg-white/5 transition-colors"
                      onClick={() => setOpenFaq(openFaq === item.id ? null : item.id)}
                      aria-expanded={openFaq === item.id}
                    >
                      {item.question}
                      <span className="shrink-0 ml-2 transition-transform" style={{ transform: openFaq === item.id ? 'rotate(180deg)' : 'rotate(0)' }}>
                        ▼
                      </span>
                    </button>
                    {openFaq === item.id && (
                      <div className="px-4 pb-3 text-[var(--text-secondary)] text-sm border-t border-[var(--card-border)] pt-2">
                        {item.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {!loadingFaq && faqItems.length === 0 && (
              <p className="text-[var(--text-secondary)] text-sm">Aucune question en base pour le moment.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
