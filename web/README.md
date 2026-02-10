# Cheikh Digital Builder — Site professionnel

Site web personnel pour **AI Automation Specialist and Digital Builder** : prise de rendez-vous, boutique digitale et contact, avec backend Supabase.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (Dark/Light, Glassmorphism)
- **Supabase** (produits, librairie outils/prompts, messages contact, FAQ)

## Démarrage

### 1. Installer les dépendances

```bash
cd web
npm install
```

### 2. Configurer Supabase

1. Créez un projet sur [supabase.com](https://supabase.com).
2. Dans le **SQL Editor**, exécutez le schéma : `../supabase/schema.sql`.
3. Copiez `.env.local.example` vers `.env.local` et renseignez :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Logo

Placez votre logo (format PNG) dans `web/public/logo.png` pour l’affichage dans le header et le footer.

### 4. Lancer en dev

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

### 5. Build production

```bash
npm run build
npm start
```

## Structure des données (Supabase)

- **products** : catalogue (title, price, link, description, image_url, sort_order).
- **expert_library** : outils et prompts (title, description, type: `tool` | `prompt`, link, sort_order).
- **contact_messages** : formulaire de contact (name, email, subject, message).
- **faq** : FAQ (question, answer, sort_order).

Les produits, la librairie et la FAQ sont en lecture publique ; seuls les messages de contact sont insérés depuis le site.
