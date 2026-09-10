# Portfolio — Oussama Al Mouallim El Kanouni

Mon portfolio personnel. Une page unique qui présente ce que je fais :
automatisation n8n, développement full-stack, traitement de données et
déploiement cloud.

Thème clair et sombre, animations au défilement, responsive.

---

## Lancer le projet

```bash
npm install
npm run dev
```

Le site tourne sur <http://localhost:8080>.

| Commande | Ce qu'elle fait |
| --- | --- |
| `npm run dev` | serveur local, rechargement à chaud |
| `npm run build` | vérifie les types puis construit `dist/` |
| `npm run preview` | sert le build de production en local |
| `npm run lint` | passe ESLint sur tout le projet |

Node 20 minimum. Pas de base de données, pas de clé d'API, pas de variable
d'environnement : c'est un site statique.

---

## Stack

React 19, TypeScript, Vite 7, Tailwind CSS 4, Framer Motion pour les
animations, Lenis pour le défilement fluide, lucide-react pour les icônes.

---

## Organisation

```text
public/               photo, CV, favicon
src/
  main.tsx            point d'entrée
  App.tsx             ordre des sections, défilement fluide, dock flottant
  index.css           couleurs, thème clair et sombre
  App.css             police
  data/contact.ts     email, WhatsApp, GitHub, LinkedIn
  lib/utils.ts        fusion de classes Tailwind
  components/
    <Section>/        une section du site par dossier
    lightswind/       composants d'interface réutilisables
```

Chaque section est un fichier autonome : les données en haut, le rendu en
dessous. Pour changer un texte, il n'y a qu'un endroit à ouvrir.

### Les sections dans l'ordre

| Section | Dossier |
| --- | --- |
| Hero | `HeroSection` |
| About | `AboutSection` |
| What I Do | `ServicesSection` |
| Automation & n8n | `AutomationSection` |
| Specialized AI Skills | `SkillsLabSection` |
| Featured Projects | `ProjectsSection` |
| Coming Soon | `ComingSoonSection` |
| Professional Experience | `CareerSection` |
| Academic Background | `EducationSection` |
| Mission Highlights | `TestimonialsSection` |
| Let's Connect | `ContactSection` |

---

## Où modifier quoi

| Pour changer | Ouvrir |
| --- | --- |
| email, téléphone, GitHub, LinkedIn | `src/data/contact.ts` |
| les projets | tableau `projects` dans `ProjectsSection` |
| les projets à venir | tableau `projets` dans `ComingSoonSection` |
| les expériences et leurs technologies | tableau `postes` dans `CareerTimeline` |
| les diplômes et certifications | `EducationSection` |
| les compétences par domaine | `SkillCategory` |
| le CV téléchargeable | remplacer le PDF dans `public/` |
| la photo | remplacer `public/portrait.png` |
| les couleurs | variables en haut de `src/index.css` |

Le numéro de téléphone ouvre WhatsApp plutôt que l'application téléphone :
un recruteur écrit plus volontiers qu'il n'appelle. Tout part de
`src/data/contact.ts`.

---

## Deux pièges à connaître

**Le conteneur racine utilise `overflow-x-clip`, pas `overflow-x-hidden`.**
En CSS, `overflow-x: hidden` force `overflow-y` à `auto` : l'élément devient
une zone de défilement et tous les `position: sticky` qu'il contient cessent
de fonctionner. C'est ce qui casse le défilement horizontal des projets.

**`primary` n'est pas violet.** Dans la palette actuelle, `bg-primary` vaut
noir en thème clair et blanc en sombre. Pour un halo ou un dégradé violet,
écrire la teinte en clair : `bg-[#8b5cf6]`.

Le mécanisme du défilement horizontal est détaillé dans
[`docs/architecture.md`](docs/architecture.md).

---

## Déployer sur Netlify

Le build produit un dossier `dist/` statique.

| Réglage | Valeur |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | 20 |

Ces réglages sont déjà dans `netlify.toml` : en connectant le dépôt, Netlify
les reprend tout seul. Chaque push sur `main` redéploie le site.

---

## Auteur

Oussama Al Mouallim El Kanouni — Casablanca.
