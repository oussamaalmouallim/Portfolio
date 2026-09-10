# Architecture

Notes techniques sur les mécanismes qui ne se lisent pas d'un coup d'œil dans le
code. Pour l'installation et la structure des fichiers, voir le
[README](../README.md).

---

## 1. Ordre de rendu

`main.tsx` monte `App`. `App` fait trois choses :

1. il enveloppe la page dans `ReactLenis` (défilement fluide) ;
2. il affiche les sections dans l'ordre, sans routeur — le site est une page unique ;
3. il affiche un dock flottant qui apparaît quand on descend et disparaît en haut.

La navigation entre sections se fait par ancre (`#projects`, `#contact`…), pilotée
par Lenis pour garder un défilement fluide.

---

## 2. Le conteneur racine

```tsx
<div className="... overflow-x-clip ...">
```

Ce `clip` est important et ne doit pas redevenir `hidden`.

En CSS, dès que `overflow-x` vaut `hidden`, le navigateur force `overflow-y` à
`auto`. L'élément devient alors une **zone de défilement**. Tous les
`position: sticky` situés à l'intérieur s'accrochent à cette zone au lieu de
s'accrocher à la fenêtre — et comme c'est la fenêtre qui défile réellement, ils ne
s'accrochent jamais.

`overflow-x: clip` coupe le débordement horizontal sans créer de zone de
défilement. Les `sticky` fonctionnent de nouveau.

---

## 3. Défilement horizontal des projets

Le comportement attendu : on descend normalement, la section se cale à l'écran,
le défilement vertical fait défiler les cartes horizontalement une par une, puis
la page repart vers le bas sans saut.

### Le principe

Un conteneur très haut (`piste`) contient un enfant collé (`sticky top-0`) haut
d'un écran. Tant qu'on traverse la piste, l'enfant reste à l'écran ; sa
progression sert à translater le rail de cartes sur l'axe X.

```text
piste     hauteur = 100svh + défilement
  └─ scène   sticky top-0, min-h-100svh
       └─ rail   translaté en X selon la progression
```

### Les mesures

Tout est mesuré dans le DOM, jamais deviné :

| Mesure | Définition |
| --- | --- |
| `centres` | centre de chaque carte dans le rail |
| `ancre` | position du centre de l'écran dans le repère du rail |
| `course` | centre de la dernière carte moins l'ancre |
| `pause` | réserve de défilement après le centrage de la dernière carte |
| `défilement` | `course × 1.35 + pause` — la hauteur ajoutée à la piste |

La dernière carte est donc **parfaitement centrée avant** que la section ne
relâche la page. La `pause` évite l'effet de blocage à la sortie.

Les mesures sont refaites au redimensionnement, au chargement des polices
(`document.fonts.ready`) et via un `ResizeObserver` sur le rail et les cartes.

### La progression

`useScroll` sur la piste donne une progression de 0 à 1, lissée par un ressort
(`useSpring`). Le rail est translaté de `0` à `-course`. Chaque carte calcule sa
distance au centre de l'écran et en déduit son échelle, son opacité et sa
rotation : les cartes latérales reculent, la carte centrale est nette.

Comme tout dépend de la position de défilement et non d'un déclencheur, **le sens
inverse fonctionne à l'identique**.

### Repli

Si les cartes tiennent à l'écran ou si les mesures ne sont pas encore faites, la
section rend une grille normale, sans épinglage. Rien ne casse sur petit écran.

---

## 4. Thème clair et sombre

Les couleurs sont des variables CSS déclarées deux fois dans `index.css` : une
fois sur `:root`, une fois sous `.dark`. Aucun composant ne code une couleur en
dur ; tous passent par les classes Tailwind associées (`bg-background`,
`text-foreground`, `border-border`…).

Le bouton de bascule ajoute ou retire la classe `dark` sur `<html>`.

---

## 5. Animations

Trois familles, toutes en Framer Motion :

| Type | Utilisation |
| --- | --- |
| `whileInView` | apparition des blocs à l'arrivée dans l'écran |
| `useScroll` + `useTransform` | frise chronologique, galerie de projets |
| `animate` en boucle | pipeline d'automatisation, halos, orbes |

Les animations en boucle sont déclarées en `@keyframes` dans une balise `<style>`
locale à la section qui les utilise, pour rester lisibles à côté de leur usage.

---

## 6. Composants d'interface

`src/components/lightswind/` contient uniquement les **14 composants réellement
utilisés**, extraits de la bibliothèque lightswind :

`HangingIdCard`, `aurora-text-effect`, `badge`, `button`, `card`, `dock`,
`dot-pattern`, `input`, `magic-card`, `morphing-text`, `scroll-timeline`,
`smooth-cursor`, `textarea`, `theme-toggle`.

Ils importent tous `cn` depuis `@/lib/utils`. Si vous en ajoutez un depuis la
bibliothèque d'origine, pensez à corriger cet import.
