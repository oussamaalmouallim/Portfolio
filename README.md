# Portfolio — Oussama Al Mouallim El Kanouni

Portfolio personnel d'un **Cloud Solutions & AI Automation Engineer** : automatisation
n8n, développement full-stack, traitement de données et déploiement cloud.

Site à page unique, animé, responsive, en thème clair ou sombre.

---

## Démarrer

```bash
npm install
npm run dev
```

Le site tourne alors sur <http://localhost:8080>.

| Commande | Rôle |
| --- | --- |
| `npm run dev` | serveur de développement, rechargement à chaud |
| `npm run build` | vérification TypeScript puis build de production dans `dist/` |
| `npm run preview` | sert le build de production en local |
| `npm run lint` | ESLint sur tout le projet |

Node 20 ou plus. Aucune variable d'environnement, aucune base de données, aucun
serveur : le site est entièrement statique.

---

## Ce qu'il y a dedans

| Brique | Version | Rôle |
| --- | --- | --- |
| React | 19 | interface |
| TypeScript | 5.8 | typage strict |
| Vite | 7 | serveur de dev et build |
| Tailwind CSS | 4 | styles, via `@tailwindcss/vite` |
| Framer Motion | 12 | animations et animations pilotées par le scroll |
| Lenis | 1.3 | défilement fluide |
| lightswind | 3.1 | composants d'interface animés |
| lucide-react | — | icônes |

---

## Organisation des fichiers

```text
public/               images, CV, favicon — servis tels quels
src/
  main.tsx            point d'entrée
  App.tsx             ordre des sections, défilement fluide, dock flottant
  index.css           couleurs, thème clair/sombre, styles de base
  App.css             police et import des styles lightswind
  data/contact.ts     source unique des coordonnées (email, WhatsApp, GitHub…)
  lib/utils.ts        fusion de classes Tailwind (cn)
  components/
    <Section>/        une section du site par dossier
    lightswind/       composants d'interface réutilisables (14 fichiers)
```

Chaque section est autonome : son contenu est déclaré en haut du fichier, son
rendu en dessous. Pour modifier un texte, il n'y a qu'un fichier à ouvrir.

### Les sections, dans l'ordre d'affichage

| Section | Fichier | Contenu |
| --- | --- | --- |
| Hero | `HeroSection` | présentation, carte d'identité, accès au CV |
| About | `AboutSection` | parcours en quelques chiffres |
| What I Do | `ServicesSection` | quatre domaines d'intervention |
| Automation & n8n | `AutomationSection` | point fort principal, pipeline animé |
| Specialized AI Skills | `SkillsLabSection` | bénéfices des skills sur mesure |
| Featured Projects | `ProjectsSection` | huit projets, défilement horizontal |
| Coming Soon | `ComingSoonSection` | quatre projets en préparation |
| Professional Experience | `CareerSection` | cinq postes, frise chronologique |
| Academic Background | `EducationSection` | diplômes, auto-formation, compétences |
| Mission Highlights | `TestimonialsSection` | ce qui a été livré chez chaque client |
| Let's Connect | `ContactSection` | coordonnées et formulaire |

---

## Modifier le contenu

| Ce que vous voulez changer | Où |
| --- | --- |
| email, téléphone, GitHub, LinkedIn | `src/data/contact.ts` |
| projets | tableau `projects` dans `ProjectsSection` |
| projets en préparation | tableau `projets` dans `ComingSoonSection` |
| expériences et technologies associées | tableau `postes` dans `CareerTimeline` |
| diplômes et certifications | `EducationSection` |
| compétences techniques par domaine | `SkillCategory` |
| CV téléchargeable | remplacer le PDF dans `public/` |
| photo | remplacer `public/portrait.png` |
| couleurs du thème | variables CSS en haut de `src/index.css` |

Le téléphone ouvre WhatsApp, pas l'application téléphone : c'est plus direct pour
un recruteur. Tout part de `src/data/contact.ts`.

---

## Points techniques notables

**Défilement horizontal des projets.** La section est épinglée à l'écran le temps
que les cartes défilent latéralement, puis relâche la page. Voir
[`docs/architecture.md`](docs/architecture.md) pour le détail du mécanisme.

**`overflow-x-clip` et non `overflow-x-hidden`.** En CSS, `overflow-x: hidden`
force `overflow-y` à `auto` et transforme l'élément en zone de défilement, ce qui
casse tous les `position: sticky` qu'il contient. `clip` coupe le débordement sans
créer de zone de défilement.

**Thème clair et sombre.** Piloté par la classe `dark` sur `<html>`, avec des
variables CSS définies une seule fois dans `index.css`.

---

## Déploiement

Le build produit un dossier `dist/` statique, déployable tel quel sur Vercel,
Netlify, GitHub Pages, S3 + CloudFront ou n'importe quel hébergeur de fichiers.

```bash
npm run build
```

Aucune configuration serveur n'est nécessaire.

---

## Crédits

Interface construite à partir de la bibliothèque de composants
[lightswind](https://www.npmjs.com/package/lightswind). Contenu, données et
projets : Oussama Al Mouallim El Kanouni.
