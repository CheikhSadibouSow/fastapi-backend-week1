-- Schéma Supabase pour Cheikh Digital Builder
-- Exécuter dans SQL Editor du dashboard Supabase

-- Table: products (Catalogue Digital)
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  price DECIMAL(10,2),
  link TEXT,
  description TEXT,
  image_url TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: expert_library (Outils et prompts - La Librairie de l'Expert)
CREATE TABLE IF NOT EXISTS expert_library (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('tool', 'prompt')),
  link TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: contact_messages (Formulaire de contact)
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: faq (FAQ dynamique)
CREATE TABLE IF NOT EXISTS faq (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS (Row Level Security) - Activer l'accès public en lecture pour products, expert_library, faq
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE expert_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE faq ENABLE ROW LEVEL SECURITY;

-- Politique: lecture publique pour products
CREATE POLICY "products_select" ON products FOR SELECT USING (true);

-- Politique: lecture publique pour expert_library
CREATE POLICY "expert_library_select" ON expert_library FOR SELECT USING (true);

-- Politique: lecture publique pour faq
CREATE POLICY "faq_select" ON faq FOR SELECT USING (true);

-- Politique: insertion publique pour contact_messages (formulaire)
CREATE POLICY "contact_messages_insert" ON contact_messages FOR INSERT WITH CHECK (true);

-- (Optionnel) Politique: seul le propriétaire peut voir les messages - à personnaliser si auth activée
-- CREATE POLICY "contact_messages_select" ON contact_messages FOR SELECT USING (auth.role() = 'service_role');

-- Données d'exemple (optionnel - exécuter une seule fois)
-- INSERT INTO products (title, price, link, description, sort_order) VALUES
--   ('Template Notion Productivité', 29.00, 'https://example.com/notion', 'Template complet pour gérer vos projets avec l''IA.', 1),
--   ('Pack Prompts ChatGPT Pro', 49.00, 'https://example.com/prompts', 'Collection de prompts pour automatiser vos tâches.', 2),
--   ('Formation Automatisation IA', 199.00, 'https://example.com/formation', 'Formation complète pour devenir autonome avec l''IA.', 3);

-- INSERT INTO expert_library (title, description, type, sort_order) VALUES
--   ('Prompt Rédactions commerciales', 'Génère des emails et textes professionnels en secondes.', 'prompt', 1),
--   ('Automatisation Zapier + IA', 'Connectez vos outils et déclenchez des workflows intelligents.', 'tool', 2),
--   ('Template Audit processus', 'Identifiez les tâches à automatiser dans votre activité.', 'prompt', 3);

-- INSERT INTO faq (question, answer, sort_order) VALUES
--   ('Comment prendre rendez-vous ?', 'Cliquez sur "Prendre RDV" et choisissez un créneau. Vous recevrez une confirmation par email.', 1),
--   ('Les produits sont-ils livrés immédiatement ?', 'Oui. Après paiement, vous recevez un lien d''accès par email sous quelques minutes.', 2),
--   ('Proposez-vous des accompagnements sur mesure ?', 'Oui. Nous pouvons concevoir des automatisations et solutions digitales adaptées à votre activité.', 3);
