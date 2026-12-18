# K-note — Application de prise de notes SaaS

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white)

Une application moderne de prise de notes avec un modèle économique SaaS, incluant une gestion d'abonnements Premium.


---

---

## Fonctionnalités

- **Authentification sécurisée** : Connexion et inscription via NextAuth.js (OAuth).
- **Gestion des notes** : Création, modification, suppression et épinglage de notes.
- **Éditeur de texte riche** : Mise en forme avancée du texte grâce à l'éditeur intégré (Tiptap).
- **Exportation** : Export des notes au format PDF propre (natif) pour les utilisateurs Premium.
- **Assistance IA** : Correction orthographique, restructuration intelligente et amélioration de style via l'API Gemini.
- **Pass Premium** : Système d'abonnement mensuel via Stripe.
- **Espace Client Stripe** : Gestion de l'abonnement et des factures via le portail client Stripe.
- **Design responsive** : Interface optimisée pour mobile, tablette et desktop.
- **Mode sombre/clair** : Support complet du thème système.

---

---

## Stack technique

| Technologie | Description |
|---|---|
| [Next.js 16](https://nextjs.org/) | Framework fullstack (App Router) |
| [NextAuth.js](https://next-auth.js.org/) | Authentification (OAuth & session) |
| [Prisma](https://www.prisma.io/) + PostgreSQL | ORM & base de données |
| [Stripe](https://stripe.com/) | Abonnements & Webhooks |
| [Tailwind CSS v4](https://tailwindcss.com/) & [Shadcn/ui](https://ui.shadcn.com/) | Styling & composants UI |
| [Tiptap](https://tiptap.dev/) | Éditeur de texte riche (WYSIWYG) |
| [Lucide React](https://lucide.dev/) | Icônes |
| [Gemini API](https://aistudio.google.com/)  | IA pour assistance à la rédaction |

---

---

## Installation

### 1. Cloner le projet

```bash
git clone https://github.com/kabirsib349/appli-note.git
cd appli-note
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env` à la racine et renseigner les clés suivantes :

```env
# Base de données
DATABASE_URL=
DIRECT_URL=

# NextAuth
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000

# Stripe
STRIPE_API_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Gemini (clé gratuite sur https://aistudio.google.com/apikey)
GEMINI_API_KEY=
```

### 4. Initialiser la base de données

```bash
npx prisma generate
npx prisma db push
```

### 5. Lancer l'application en local

```bash
npm run dev
```

---

---

## Notes

### Configuration Stripe en local

Pour tester les paiements en local, utiliser le Stripe CLI pour rediriger les webhooks vers l'environnement local :

```bash
stripe listen --forward-to localhost:3000/api/webhook/stripe
```

---

---

### Configuration Gemini (IA)

L'application utilise l'API gratuite de Google Gemini  pour les fonctionnalités d'assistance à la rédaction.

### Obtenir une clé API

1. Aller sur [Google AI Studio](https://aistudio.google.com/apikey)
2. Créer une clé API (gratuit, sans carte bancaire)
3. Ajouter la clé dans le fichier `.env` : `GEMINI_API_KEY=cle_api_ici`

### Fonctionnalités IA disponibles

- **Corriger** : corrige les fautes d'orthographe et de grammaire
- **Restructurer** : organise le contenu visuellement (titres, listes)
- **Améliorer le style** : améliore le vocabulaire et la fluidité

### Scripts de maintenance

Les scripts de vérification de la base locale se trouvent dans `scripts/` (`check-users.js`, `check-accounts.js`) et s'exécutent depuis la racine du projet.
