# Appli-Note (k-note)

Une application moderne et gratuite de prise de notes.

**Démo en ligne :** [k-note.duckdns.org](https://k-note.duckdns.org)

---

## Stack Technique

| Technologie | Description |
|---|---|
| [Next.js 16](https://nextjs.org/) | Framework fullstack (App Router) |
| [NextAuth.js](https://next-auth.js.org/) | Authentification (OAuth & session) |
| [Prisma](https://www.prisma.io/) + PostgreSQL | ORM & base de données |
| [Tailwind CSS v4](https://tailwindcss.com/) & [Shadcn/ui](https://ui.shadcn.com/) | Styling & composants UI |
| [Tiptap](https://tiptap.dev/) | Éditeur de Texte Riche (WYSIWYG) |
| [Lucide React](https://lucide.dev/) | Icones |
| [Gemini API](https://aistudio.google.com/) (gemini-3.6-flash) | IA pour assistance a la redaction |

---

## Fonctionnalites

- **Authentification Securisee** : Connexion et inscription via NextAuth.js (OAuth).
- **Gestion des Notes** : Creation, modification, suppression et epinglage de notes.
- **Éditeur de Texte Riche** : Mise en forme avancée du texte grâce à l'éditeur intégré (Tiptap).
- **Exportation** : Export des notes au format PDF propre (natif).
- **Assistance IA** : Correction orthographique, restructuration intelligente et amelioration de style via l'API Gemini.
- **Design Responsive** : Interface optimisee pour mobile, tablette et desktop.
- **Mode Sombre/Clair** : Support complet du theme systeme.

---

## Installation

### 1. Cloner le projet

```bash
git clone https://github.com/ton-username/appli-note.git
cd appli-note
```

### 2. Installer les dependances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Cree un fichier `.env` a la racine et remplis les cles suivantes :

```env
# Base de donnees
DATABASE_URL=

# NextAuth
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GOOGLE_ID=
GOOGLE_SECRET=
GITHUB_ID=
GITHUB_SECRET=

# Gemini (cle gratuite sur https://aistudio.google.com/apikey)
GEMINI_API_KEY=
GEMINI_PROXY_URL= # Optionnel : URL du proxy Cloudflare si l'API est bloquée dans ta région
```

### 4. Initialiser une base PostgreSQL vierge

```bash
npx prisma generate
npx prisma migrate deploy
```

La migration initiale crée les tables nécessaires à l'application. Elle est destinée à une base PostgreSQL neuve ; ne l'applique pas avant le basculement de la base de production.

### 5. Lancer le serveur de developpement

```bash
npm run dev
```

---

## Configuration Gemini (IA)

L'application utilise l'API gratuite de Google Gemini (gemini-2.5-flash) pour les fonctionnalites d'assistance a la redaction.

### Obtenir une cle API

1. Aller sur [Google AI Studio](https://aistudio.google.com/apikey)
2. Creer une cle API (gratuit, sans carte bancaire)
3. Ajouter la cle dans le fichier `.env` : `GEMINI_API_KEY=ta_cle_ici`

### Fonctionnalites IA disponibles

- **Corriger** : corrige les fautes d'orthographe et de grammaire
- **Restructurer** : organise le contenu visuellement (titres, listes)
- **Ameliorer le style** : ameliore le vocabulaire et la fluidite
