# Odyssée — Site vitrine d'une agence de voyage fictive

Site vitrine one-page multipage (3 vues) pour l'agence fictive **Odyssée**.
Réalisé avec **React 19 + Vite 7 + Tailwind CSS 4**, palette inspirée des couchers
de soleil sur les dunes (sable, ocre, terracotta, brun encre).

> Projet de démonstration : Odyssée, ses adresses, ses tarifs et ses témoignages
> sont entièrement fictifs. Aucun paiement ni envoi de données réelles.

---

## 1. Ce que contient l'archive

```
.
├── index.html                  Point d'entrée HTML (polices, favicon, titre, meta)
├── package.json                Dépendances et scripts
├── vite.config.ts              Configuration Vite (plugin Tailwind + single-file)
├── tsconfig.json               Configuration TypeScript
├── README.md                   Ce document
├── src/
│   ├── main.tsx                Montage React
│   ├── App.tsx                 Routage par ancres, transitions, préremplissage
│   ├── index.css               Palette @theme, composants CSS, animations, responsive
│   ├── data/
│   │   └── destinations.ts     Les 6 destinations, prix, programmes jour par jour
│   ├── components/
│   │   ├── Header.tsx          En-tête collant + menu mobile + navigation
│   │   ├── Footer.tsx          Pied de page, newsletter, ressources, crédits
│   │   ├── Icons.tsx           Bibliothèque d'icônes SVG sur mesure (aucune librairie)
│   │   ├── Logo (dans Icons)   Logo Odyssée dessiné à la main (SVG)
│   │   ├── DestinationCard.tsx Carte destination, favori, survol animé
│   │   ├── DestinationModal.tsx Fiche « fil du voyage » accessible
│   │   ├── Quiz.tsx            « Le Compas d'Odyssée » — élément interactif original
│   │   └── Reveal.tsx          Apparition au défilement (IntersectionObserver)
│   ├── pages/
│   │   ├── Home.tsx            Page d'accueil
│   │   ├── Destinations.tsx    Page destinations (filtres, favoris, fiches)
│   │   └── Contact.tsx         Formulaire fonctionnel + FAQ + confirmation
│   └── utils/cn.ts             Utilitaire clsx/tailwind-merge fourni par le socle
└── standalone/
    └── odyssee.html            Version HTML autonome (CSS + JS inlinés)
```

La version **`standalone/odyssee.html`** (également téléchargeable séparément) est
le site compilé : un seul fichier `.html` contenant le CSS et le JavaScript, prêt à
être ouvert dans un navigateur. Les images et les polices restent chargées depuis
Internet (voir la section 5).

---

## 2. Lancer le projet

```bash
npm install      # installe React, Vite, Tailwind (voir package.json)
npm run dev      # serveur de développement, généralement http://localhost:5173
npm run build    # génère dist/index.html (fichier unique, CSS/JS inlinés)
npm run preview  # sert le build de production
```

Node.js 20+ conseillé. Aucune variable d'environnement, aucune clé API, aucune base
de données : tout fonctionne côté navigateur.

---

## 3. Les trois pages

| Route          | Contenu |
| -------------- | ------- |
| `#/`           | Accueil : héros en arche, bandeau défilant, **Le Compas d'Odyssée**, sélection de 3 voyages, manifeste, témoignages, appel à l'action, pied de page |
| `#/destinations` | Les **6 destinations** filtrables par univers, favoris persistants (localStorage), fiches détaillées en modale, bloc sur-mesure |
| `#/contact`    | Formulaire complet (validation + alerte de confirmation), coordonnées, FAQ |

Navigation par `hash` : aucun serveur particulier n'est nécessaire, le site
fonctionne aussi en ouvrant simplement le fichier HTML.

### Destinations (6 cartes, exigence : au moins 3)

1. **Merzouga**, Maroc — Sahara, Erg Chebbi — 5 jours, dès 1 450 €
2. **Marrakech**, Maroc — Médina, Palmeraie — 4 jours, dès 980 €
3. **Cappadoce**, Turquie — Vallée de Göreme — 5 jours, dès 1 290 €
4. **Essaouira**, Maroc — Côte atlantique — 3 jours, dès 690 €
5. **Aït-Ben-Haddou**, Maroc — Vallée de l'Ourika — 4 jours, dès 1 120 €
6. **Désert d'Agafay**, Maroc — à 40 min de Marrakech — 2 jours, dès 420 €

---

## 4. Élément interactif original ajouté

**Le Compas d'Odyssée** (`src/components/Quiz.tsx`) : un mini-quiz de 3 questions
(trois réponses par question) qui :

- calcule un score pondéré pour chaque destination ;
- affiche la recommandation avec un taux d'affinité calculé ;
- permet de revenir en arrière, de relancer le test ;
- relie directement la fiche destination ou préremplit le formulaire de contact.

Autres attentions : coups de cœur persistants sur la page destinations, filtres
par univers, compteurs animés, apparitions au défilement, bandeau défilant,
survol des cartes, FAQ `<details>` natif, menu mobile accessible.

---

## 5. Ressources externes

### Polices (Google Fonts, licence OFL)

Chargées dans `index.html` via `fonts.googleapis.com` :

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
```

- **Fraunces** — titres et italiques éditoriales : https://fonts.google.com/specimen/Fraunces
- **Manrope** — interface et textes : https://fonts.google.com/specimen/Manrope

### Images (Pexels — licence Pexels, utilisation gratuite)

Les 9 photographies sont **hotlinkées** depuis le CDN Pexels (aucune image générée
par IA, aucun fichier binaire dans le projet). Chaque URL utilise les paramètres
`auto=compress, cs=tinysrgb, fit=crop` de Pexels.

| # | Usage | Sujet | Auteur | Page Pexels |
|---|-------|-------|--------|-------------|
| 17877123 | Héros accueil, carte Merzouga, résultat du quiz | Dromadaires sur les dunes au coucher du soleil | Mo Eid | https://www.pexels.com/photo/cames-in-the-desert-17877123/ |
| 412050 | Carte Marrakech | Patio oriental, arches et mosaïques | Tomas Anunziata | https://www.pexels.com/photo/ornamental-arched-inner-yard-of-oriental-style-412050/ |
| 6173322 | Carte Cappadoce, visuel destinations | Montgolfières au lever du soleil | Julia Volk | https://www.pexels.com/photo/flying-hot-air-balloons-in-the-sky-6173322/ |
| 31070248 | Carte Essaouira | Barques bleues du port d'Essaouira | Moussa Idrissi | https://www.pexels.com/photo/blue-fishing-boats-in-essaouira-harbor-31070248/ |
| 14145449 | Carte Aït-Ben-Haddou | Ksar d'Aït-Ben-Haddou | Marcia Salido | https://www.pexels.com/photo/kazbie-ait-ben-haddou-in-morocco-14145449/ |
| 9349466 | Carte désert d'Agafay | Tentes sous les étoiles dans le désert | Abdelkarim Achtaou | https://www.pexels.com/photo/dome-tents-on-brown-rocky-sand-9349466/ |
| 31356131 | Section « Notre façon de voyager » | Patio de riad et bassin (PNG) | achraf borkadi | https://www.pexels.com/photo/elegant-moroccan-riad-courtyard-with-pool-31356131/ |
| 12378901 | Appel à l'action final | Caravane dans le désert au coucher du soleil | Moussa Idrissi | https://www.pexels.com/photo/a-man-pulling-camels-in-the-desert-12378901/ |
| 15848441 | Héros page destinations | Caravane sur les dunes | Valr Studio | https://www.pexels.com/photo/camels-caravan-on-desert-15848441/ |

Pour remplacer une photo par un fichier local : déposer l'image dans `public/` puis
remplacer l'URL correspondante dans `src/pages/*.tsx` ou `src/data/destinations.ts`.

### Bibliothèques

React, React DOM, Vite, Tailwind CSS, `clsx` et `tailwind-merge` (fournis dans
`package.json`). Aucune librairie d'icônes : toutes les icônes et le logo sont des
SVG écrits à la main dans `src/components/Icons.tsx`.

---

## 6. Palette

| Rôle | Nuances |
| ---- | ------- |
| Sable | `#fbf6ed` `#f6eee1` `#eddfcc` `#e2cdb1` `#cfb18b` `#b7956c` |
| Ocre | `#edc18a` `#e2a862` `#d18f40` `#b4762e` |
| Terracotta | `#cd7350` `#b95a36` `#a54a29` `#87391f` |
| Encre / nuit | `#2a1d15` `#36251b` `#4b3728` `#7a6656` · `#1e1410` `#281a13` `#352219` |

Déclarées dans `src/index.css` via `@theme` (Tailwind 4), utilisables comme
`bg-sand-100`, `text-clay-600`, etc.

---

## 7. Formulaire de contact — fonctionnement

- Validation côté client en français : prénom, nom, e-mail, téléphone facultatif,
  destination, message (15 caractères minimum), consentement obligatoire.
- Les messages d'erreur sont reliés aux champs (`aria-invalid`, `aria-describedby`)
  et le premier champ invalide reçoit le focus.
- À la soumission valide : **alerte de confirmation accessible** (`role="alertdialog"`)
  avec prénom, destination, e-mail et numéro de référence fictif, fermeture par
  bouton, fond, touche `Échap`, focus initial et verrouillage du défilement.
- Aucun envoi réseau : le formulaire est une démonstration front-end. Pour le
  brancher, remplacer le contenu de `handleSubmit` dans `src/pages/Contact.tsx` par
  un `fetch` vers votre endpoint (Formspree, Resend, API maison…).

---

## 8. Responsive et accessibilité

- Testé à 1440 px et 390 px : aucun débordement horizontal, grilles fluides,
  menu mobile en panneau, cibles tactiles de 36 à 44 px.
- Points de rupture Tailwind (`sm`, `md`, `lg`, `xl`) ; titre fluide en `clamp()`.
- Lien d'évitement « Aller au contenu », navigation avec `aria-current`,
  modales `aria-modal`, `aria-live` sur le quiz, labels explicites, contrastes
  soignés, animations désactivées avec `prefers-reduced-motion`.
