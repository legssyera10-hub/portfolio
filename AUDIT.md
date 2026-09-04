# AUDIT COMPLET — Portfolio Legssyer Mohammed Anas

**Date :** 5 septembre 2026
**Production auditée :** https://portfolio-legssyer-mohammed-anas.vercel.app/
**Périmètre :** 41 fichiers source, 41 assets publics, 5 fichiers de configuration.
**Méthode :** lecture intégrale du code, build de production réel, mesure des assets,
calcul des ratios de contraste WCAG, tests HTTP sur la production.
**Aucune modification de code n'a été effectuée.**

---

## 1. STACK & ARCHITECTURE

### 1.1 Arborescence

```
portfolio/
├── index.html                          # Shell HTML (14 lignes, 4 balises meta)
├── vite.config.ts                      # Config Vite par défaut, aucune optimisation
├── tailwind.config.js                  # 2 couleurs custom, aucun autre token
├── postcss.config.js
├── tsconfig.json                       # strict: true
├── package.json                        # 17 deps, dont 4 jamais importées
├── README.md                           # Cahier des charges initial (11,5 Ko)
├── PROJECT_SETUP.md                    # Doc d'amorçage, partiellement obsolète
├── Cover Letter Capgemini.pdf          # /!\ 941 Ko — document personnel versionné
├── .env.local / .env.example           # Clés EmailJS (non suivies par git)
│
├── public/                             # 8,2 Mo au total
│   ├── profile.jpg                     # 2827x2827, 271 Ko — sert AUSSI de favicon
│   ├── about-profile.jpg               # 3160x4480, 2 419 Ko — affiché en 300 px
│   ├── bg/            ai-circuit-{light,dark}.svg
│   ├── icons/         23 SVG (4 jamais référencés)
│   ├── logos/         5 PNG (ONCF, CHU, UIR, CPGE, YoSoBox)
│   ├── projects/      11 captures (jusqu'à 7187x2693 px / 950 Ko)
│   └── LegssyerMohammedAnasCv2025{,-en}.pdf
│
└── src/
    ├── main.tsx                        # Bootstrap + application du thème
    ├── App.tsx                         # 5 routes, pas de route 404
    ├── index.css                       # 52 lignes — seul fichier CSS global
    ├── components/
    │   ├── layout/      Layout, Header, Footer
    │   ├── ui/          ThemeToggle, LanguageToggle, CallToAction
    │   ├── animations/  Reveal, Typewriter, WordReveal, CircuitRevealImage
    │   ├── backgrounds/ FuturisticBackground
    │   └── ProjectModal.tsx
    ├── sections/       Hero, About, Skills, Projects, ProjectCard,
    │                   Experience, ExperienceTimeline (mort), Education, Contact
    ├── pages/          Home, About, Projects, Experience, Contact
    ├── data/           profile, skills, projects, experience, education
    ├── i18n/           i18n.ts + fr.json / en.json
    ├── stores/         themeStore, languageStore (les deux morts)
    └── utils/          cv.ts, locale.ts
```

### 1.2 Stack exacte

| Domaine | Choix | Version | Remarque |
|---|---|---|---|
| Framework | React | 18.3.1 | SPA, pas de SSR/SSG |
| Langage | TypeScript | 5.6.2 | `strict: true`, correctement typé |
| Build | Vite + plugin-react-swc | 5.4.20 / 3.7 | Config par défaut, zéro personnalisation |
| Styling | Tailwind CSS | 3.4.10 | `darkMode: 'class'`, thème quasi vide |
| CSS global | `src/index.css` | — | 52 lignes, aucun système de tokens |
| Animation | Framer Motion | 11.2.10 | + composants maison |
| Scroll reveal | react-intersection-observer | 9.13.1 | |
| Routing | React Router | 6.26.2 | 5 routes, pas de lazy loading |
| i18n | i18next + react-i18next | 23.11 / 13.5 | FR/EN complet |
| Formulaire | react-hook-form + EmailJS | 7.53 / 4.4 | |
| Notifications | react-hot-toast | 2.4.1 | |
| Icônes | lucide-react + SVG locaux + **2 CDN externes** | 0.453 | incohérence, voir §3.7 |
| État global | Zustand | 4.5.2 | **installé, jamais utilisé** |
| Typographie | **aucune police chargée** | — | fallback système (voir §3.2) |
| Déploiement | Vercel | — | **aucun `vercel.json`** |

**Dépendances installées mais jamais importées :** `@headlessui/react`, `locomotive-scroll`,
`lottie-react`, `react-syntax-highlighter`. Elles n'alourdissent pas le bundle (tree-shaking),
mais polluent `package.json`, le lockfile et le temps d'installation.

### 1.3 Build de production (réel, exécuté)

```
dist/index.html                 0,69 Ko | gzip:   0,41 Ko
dist/assets/index-*.css        26,84 Ko | gzip:   5,20 Ko
dist/assets/index-*.js        435,90 Ko | gzip: 141,23 Ko
built in 40,61s
```

Build vert, **un seul avertissement** : `Browserslist: browsers data is 11 months old`.
Aucun code splitting : tout le site, modale projet et Framer Motion compris, arrive dans un
chunk unique de 436 Ko.

### 1.4 Déploiement — anomalie bloquante vérifiée

```
GET /            -> 200
GET /projects    -> 404   ECHEC
GET /about       -> 404   ECHEC
GET /robots.txt  -> 404
GET /sitemap.xml -> 404
```

Il n'y a **pas de rewrite SPA** sur Vercel. Les routes `/about`, `/projects`, `/experience`,
`/contact` fonctionnent en navigation interne mais renvoient une 404 en accès direct :
un lien partagé, un rafraîchissement de page ou une indexation Google tombe sur une erreur.
Le CTA principal du hero (« Voir mes projets ») mène précisément vers `/projects`.

---

## 2. REVUE FICHIER PAR FICHIER

Format : `chemin | rôle | qualité (1-5) | problèmes détectés`

### Racine & configuration

| Fichier | Rôle | Q | Problèmes |
|---|---|:-:|---|
| `index.html` | Shell HTML | **2** | 1 seule meta description ; aucun Open Graph / Twitter Card ; pas de canonical ; pas de theme-color ; pas de préconnexion aux CDN utilisés ; favicon = photo JPEG 2827x2827 de 271 Ko ; classes de fond en dur sur `<body>`, hors système de thème |
| `vite.config.ts` | Build | **2** | Config brute : aucun alias de chemin, aucun `manualChunks`, aucun budget d'assets, aucun plugin d'optimisation d'images |
| `tailwind.config.js` | Thème | **1** | Seulement `primary` et `accent`. Aucune échelle typographique, aucun espacement, aucun rayon, aucune ombre, aucune police, aucune keyframe. C'est la cause racine de l'absence de système de design |
| `tsconfig.json` | TS | **4** | Strict et correct ; il manque `noUnusedLocals` / `noUnusedParameters` (des imports morts passent) |
| `package.json` | Deps | **3** | 4 dépendances fantômes ; aucun script `lint`, `typecheck`, `format` ; pas d'ESLint ni Prettier |
| `Cover Letter Capgemini.pdf` | — | **1** | Lettre de motivation nominative versionnée dans le dépôt (941 Ko). À retirer du suivi git |
| `README.md` | Doc | **2** | Décrit un cahier des charges (« Développeur Full Stack ») qui contredit le positionnement Big Data & IA du site |

### Entrée & structure

| Fichier | Rôle | Q | Problèmes |
|---|---|:-:|---|
| `src/main.tsx` | Bootstrap | **2** | Le thème est appliqué dans un `useEffect` — donc **après** le premier paint, malgré le commentaire « before paint » : flash blanc à chaque chargement. Force le mode sombre et **écrit** dans `localStorage` dès la 1re visite, ce qui ignore définitivement `prefers-color-scheme` |
| `src/App.tsx` | Routes | **3** | Pas de route `*` : une URL inconnue affiche un `<main>` vide. Aucun `React.lazy`. Les 4 routes secondaires dupliquent le contenu de la home |
| `src/index.css` | CSS global | **2** | 52 lignes pour tout le site. Zéro token. `.card` applique `border-slate-600/40` en clair (bordure sombre sur fond clair). Anneau de focus codé en dur avec `outline: none` (invisible en mode contrastes forcés Windows). Dégradés de fond répétés à l'identique en clair et sombre. `.theme-transition` n'est appliqué qu'au conteneur racine |
| `src/components/layout/Layout.tsx` | Coquille | **4** | Correct et sobre. Manque : lien d'évitement, `id` sur `<main>`, gestion du scroll au changement de route |
| `src/components/layout/Header.tsx` | Navigation | **1** | **Aucun menu mobile** : `hidden sm:flex` supprime toute navigation sous 640 px. Les 7 liens pointent vers `/#ancre`, donc React Router les résout tous vers le pathname `/` -> **les 7 items sont marqués actifs simultanément** sur la home. `reloadDocument` force un rechargement complet du document à chaque clic (bundle retéléchargé). Aucun `aria-current`, aucun indicateur de section active au scroll |
| `src/components/layout/Footer.tsx` | Pied | **2** | Le lien GitHub pointe vers `https://github.com` (page d'accueil du site, pas le profil). Le lien CV fait `preventDefault` puis ouvre un onglet **et** déclenche un téléchargement : double action, souvent bloquée par le navigateur. Pas de `<nav>` sémantique |

### Pages

| Fichier | Rôle | Q | Problèmes |
|---|---|:-:|---|
| `src/pages/Home.tsx` | Page unique | **2** | Contient un bloc CTA inline qui fait doublon avec `<CallToAction />` monté 3 lignes plus bas -> **deux CTA quasi identiques enchaînés**. `text-slate-300` en dur (contraste 1,41:1 en clair). Aucune balise `<title>`/meta par page |
| `src/pages/About.tsx` | Route | **2** | Wrapper de 11 lignes ; duplique la section de la home ; 404 en production ; aucune métadonnée propre |
| `src/pages/Projects.tsx` | Route | **2** | Idem |
| `src/pages/Experience.tsx` | Route | **2** | Idem |
| `src/pages/Contact.tsx` | Route | **2** | Idem |

### Sections

| Fichier | Rôle | Q | Problèmes |
|---|---|:-:|---|
| `src/sections/Hero.tsx` | Accroche | **2** | H1 en dégradé bleu->violet `bg-clip-text` — signature visuelle « template gratuit ». Composition entièrement centrée : eyebrow, titre, sous-titre, avatar rond, bio, 2 boutons. La bio passe par `Typewriter` -> le texte s'écrit caractère par caractère **dans la zone LCP**, ce qui décale toute la page (CLS) et retarde la compréhension du message. L'avatar (`profile.jpg`, 2827², 271 Ko) est chargé sans dimensions ni `loading`. Le fallback initiales manipule le DOM à la main (`nextSibling.style`). Le CTA principal mène à `/projects` -> 404 au rafraîchissement |
| `src/sections/AboutSection.tsx` | À propos | **2** | Deux « bulles » floutées décoratives (`bg-primary/30 blur`) — décor gratuit, sans intention. Les 6 puces d'expertise utilisent `bg-slate-900/40 border-slate-700/60` sans préfixe `dark:` -> cartes sombres sur fond clair. Sous-titre en `Typewriter`. Photo 2,4 Mo rendue dans 300 px de haut |
| `src/sections/SkillsSection.tsx` | Compétences | **1** | `text-slate-100` sur `.card` claire = **contraste 1,01:1, texte totalement invisible en mode clair**. Les icônes viennent de deux CDN tiers (`cdn.jsdelivr.net`, `cdn.simpleicons.org`) alors que **les mêmes icônes existent en local** dans `/public/icons` — requêtes externes inutiles, dépendance réseau, aucun fallback. Chaque carte répète sous le nom le libellé de catégorie déjà présent dans le filtre actif (bruit). Filtres sans `aria-pressed`, sans transition au changement |
| `src/sections/ProjectsSection.tsx` | Projets | **3** | Logique de filtrage propre. Mais le `<Reveal>` enveloppe **toute la grille** : les 6 cartes apparaissent d'un bloc au lieu d'une révélation échelonnée. En-tête identique aux 5 autres sections |
| `src/sections/ProjectCard.tsx` | Carte projet | **1** | `<article onClick>` sans `tabIndex`, sans `role`, sans gestion clavier -> **les projets sont totalement inaccessibles au clavier**. La description passe par `Typewriter` -> les 6 cartes s'écrivent lettre par lettre et changent de hauteur pendant la lecture, la grille tressaute. Un `<ProjectModal>` est monté **par carte** (6 instances). Couleurs sombres en dur. Image de 176 px de haut sans dimensions ni lazy loading |
| `src/sections/ExperienceSection.tsx` | Parcours | **2** | Chaque expérience est rendue **deux fois dans le DOM** (variante desktop `hidden md:block` + variante mobile `md:hidden`) : contenu dupliqué pour les lecteurs d'écran, images téléchargées deux fois. Deux `<div>` vides servent de cellules de grille. Le fond utilise le SVG *dark* même en mode clair. Pastille de timeline `bg-slate-950` = point noir sur fond clair |
| `src/sections/ExperienceTimeline.tsx` | — | **0** | **Code mort** : jamais importé nulle part |
| `src/sections/EducationSection.tsx` | Formation | **2** | Même duplication DOM que ci-dessus. La carte est stylée à la main (`rounded-2xl border bg-slate-900/40…`) au lieu de réutiliser `.card`, alors que la mise en page est identique à celle des expériences -> deux composants presque jumeaux, divergents. `text-slate-100` / `text-slate-300` sans `dark:` |
| `src/sections/ContactSection.tsx` | Contact | **2** | **Aucun `<label htmlFor>` / `id`** sur les 4 champs : cliquer sur un libellé ne fait rien, les lecteurs d'écran n'annoncent pas le champ. Erreurs non reliées (`aria-describedby`, `aria-invalid`, `role="alert"` absents). Aucun `autocomplete`. Champs `bg-transparent border-slate-700` -> bordures sombres en mode clair. Carte de disponibilité en dégradé bleu->violet. `<Toaster />` monté dans la section plutôt qu'à la racine (double instance si `/contact` est visité) |

### Composants

| Fichier | Rôle | Q | Problèmes |
|---|---|:-:|---|
| `src/components/ProjectModal.tsx` | Modale projet | **2** | Pas de piège de focus, pas de restitution du focus à la fermeture, pas de `role="dialog"` ni `aria-modal`, pas de verrouillage du scroll d'arrière-plan. Le bouton de fermeture affiche le **caractère `x`**, les flèches les caractères `<` et `>` — détail qui trahit le prototype. Le listener clavier est posé sur `window` alors que 6 modales sont montées. Images du carrousel sans dimensions (jusqu'à 7187x2693 px) |
| `src/components/animations/Reveal.tsx` | Reveal scroll | **4** | Propre et réutilisable. Ne respecte pas `prefers-reduced-motion` |
| `src/components/animations/Typewriter.tsx` | Machine à écrire | **1** | Le nettoyage ne libère que `startTimer` : la chaîne récursive de `setTimeout` continue après démontage ou changement de props -> frappes concurrentes, fuite de timers. Se relance intégralement à chaque changement de langue. `aria-label` posé sur un `<p>` est ignoré par les lecteurs d'écran (pas de rôle) -> texte annoncé partiellement. Sur le fond, l'effet est appliqué à du **texte de contenu** (bio, descriptions de projets, sous-titres) : il retarde la lecture et provoque du CLS |
| `src/components/animations/WordReveal.tsx` | Titre animé | **3** | Correct, mais délai cumulé de 0,05 s/mot : un titre de 5 mots met 250 ms de plus à s'afficher. Texte dupliqué pour les lecteurs d'écran (`aria-label` + contenu) |
| `src/components/animations/CircuitRevealImage.tsx` | Image révélée | **2** | 137 lignes pour un fade. `whileInView` reçoit une **fonction** (API non supportée) dans la variante `circuit`, contournée par un `useRef` — code qui ne fonctionne pas comme prévu. Variante `circuit` jamais utilisée. Props `className`, `imgClassName`, `radius` partiellement inertes. Lit le thème via `classList.contains('dark')` une seule fois au montage -> ne suit pas le changement de thème |
| `src/components/backgrounds/FuturisticBackground.tsx` | Décor | **2** | Import `React` inutilisé. Injecte une balise `<style>` à chaque instance. Animation `twinkle` infinie sans `prefers-reduced-motion` (batterie mobile). Utilise indigo `#6366f1` et cyan `#38bdf8`, **absents de la palette** définie dans Tailwind -> 4e et 5e couleurs non déclarées |
| `src/components/ui/CallToAction.tsx` | CTA | **2** | Doublon du bloc CTA inline de `Home.tsx`. `text-slate-300` en dur. `reloadDocument` = rechargement complet |
| `src/components/ui/LanguageToggle.tsx` | FR/EN | **3** | Fonctionne. État local dupliqué avec i18next. Pas d'`aria-pressed`, pas d'annonce du changement, pas de `lang` sur le libellé |
| `src/components/ui/ThemeToggle.tsx` | Thème | **2** | L'état React est initialisé à `false` puis corrigé en `useEffect` -> l'icône peut être fausse au premier rendu. Libellés **codés en dur en français** (`'Clair'` / `'Sombre'`) alors que tout le reste est traduit. Pas d'option « système », pas d'`aria-pressed` |

### Données, i18n, utilitaires

| Fichier | Rôle | Q | Problèmes |
|---|---|:-:|---|
| `src/data/profile.ts` | Profil | **3** | Structure bilingue propre. Mais `social.github` = `'https://github.com'` — **lien invalide** (repris tel quel dans le footer et la section contact). Téléphone brut `0682850803`, non formaté, non cliquable. Commentaires en français sans accents |
| `src/data/skills.ts` | Compétences | **3** | Bien typé. 20 entrées sur 22 pointent vers des CDN externes ; `/public/icons` contient les équivalents locaux inutilisés. Aucune notion de niveau ou de contexte d'usage |
| `src/data/projects.ts` | Projets | **4** | Le meilleur fichier du projet : typé, bilingue, descriptions longues et courtes, captures. Un nom de fichier contient des espaces (`Representation conjointe texte-graphes…webp`). 4 projets sur 6 n'ont pas de démo. Aucun chiffre de résultat structuré (ils sont noyés dans le texte) |
| `src/data/experience.ts` | Expériences | **4** | Complet, bilingue, structuré (résumé / responsabilités / tech / réalisations). `period: 'fév 2026 - Present'` mélange français et anglais dans la même chaîne |
| `src/data/education.ts` | Formation | **4** | Propre et bilingue |
| `src/stores/themeStore.ts` | — | **0** | **Code mort** |
| `src/stores/languageStore.ts` | — | **0** | **Code mort** |
| `src/utils/cv.ts` | CV | **3** | `openAndDownloadCv` ouvre un onglet **et** force un téléchargement : comportement double, bloqué par les bloqueurs de pop-up. Export `cvUrl` « pour compatibilité » jamais consommé |
| `src/utils/locale.ts` | i18n util | **5** | Court, typé, sans défaut |
| `src/i18n/i18n.ts` | Config i18n | **4** | Correct. Pas de détection de la langue du navigateur. Effet de bord DOM au niveau module |
| `src/i18n/locales/{fr,en}.json` | Traductions | **4** | Couverture complète et symétrique. Clé `hero.title` (« Développeur Full Stack passionné par l'innovation ») **définie dans les deux langues mais jamais utilisée** — et en contradiction avec le positionnement Big Data & IA |

**Synthèse :** qualité moyenne **2,3 / 5**. Les couches *données* et *utilitaires* sont saines
(4-5). La couche *présentation* est le point faible systématique (1-2), pour trois raisons
récurrentes : absence de système de design, couleurs sombres codées en dur, et animations
appliquées au mauvais endroit.

---

## 3. AUDIT DESIGN

### 3.1 Palette et cohérence chromatique

**Ce qui est déclaré** (`tailwind.config.js`) : `primary #3B82F6`, `primary.dark #1E3A8A`, `accent #8B5CF6`.
**Ce qui est réellement utilisé** : ces 3 couleurs + toute l'échelle `slate` de Tailwind
+ `green-500` (puces de réalisations) + `red-500` (erreurs) + `indigo #6366f1` et
`cyan #38bdf8` codés en dur dans `FuturisticBackground` + `rgba(99,102,241,…)` dans
`CircuitRevealImage`. **Sept familles chromatiques pour un site à une seule voix.**

Le duo bleu -> violet est le cliché absolu du template gratuit de 2021. Il apparaît sur :
le H1 du hero, la carte de disponibilité, tous les placeholders, les halos de fond, la ligne
de timeline. Ce n'est pas une couleur d'accent utilisée avec parcimonie, c'est une texture
appliquée partout — donc plus rien ne ressort.

**Le mode clair est cassé.** Environ **50 occurrences** de classes sombres (`bg-slate-900/40`,
`text-slate-100`, `border-slate-700/60`, `bg-slate-950`) sont écrites **sans préfixe `dark:`**,
réparties sur 11 fichiers. Elles s'appliquent donc aux deux thèmes. Ratios mesurés :

| Élément | Couleur / fond (mode clair) | Ratio | WCAG AA |
|---|---|:-:|:-:|
| Nom des compétences | `#f1f5f9` sur `#f4f6f9` | **1,01:1** | ECHEC — invisible |
| Textes des CTA | `#cbd5e1` sur `#f7f9fc` | **1,41:1** | ECHEC |
| Sous-titres de section | `#94a3b8` sur `#f7f9fc` | **2,43:1** | ECHEC |
| Accent bleu sur fond clair | `#3B82F6` sur `#f7f9fc` | **3,49:1** | ECHEC (petit texte) |
| Texte blanc sur bouton bleu | `#ffffff` sur `#3B82F6` | **3,68:1** | ECHEC (petit texte) |
| Fin du dégradé du H1 | `#8B5CF6` sur `#f7f9fc` | **4,01:1** | ECHEC |
| Accent bleu sur fond sombre | `#3B82F6` sur `#0f172a` | 4,85:1 | OK |

Le mode sombre étant forcé par défaut, ce désastre reste invisible — jusqu'au premier
visiteur qui clique sur l'interrupteur de thème.

### 3.2 Typographie

**Aucune police n'est chargée.** Ni `<link>` Google Fonts, ni `@font-face`, ni `fontFamily`
dans Tailwind. Le site s'affiche donc en `ui-sans-serif / system-ui` : **Segoe UI** sur Windows,
**San Francisco** sur Mac, **Roboto** sur Android. Le rendu change complètement d'une machine à
l'autre, et sur Windows — la machine de la majorité des recruteurs — Segoe UI donne
instantanément une impression de document Office.

C'est **le premier signal « ce n'est pas un designer »**. Une identité typographique
est le levier le moins cher et le plus visible d'un portfolio.

Échelle utilisée : `text-5xl md:text-7xl` (hero) -> `text-3xl md:text-5xl` (6 titres de section,
tous identiques) -> `text-xl` (h3) -> `text-lg` (corps) -> `text-sm` -> `text-[11px]`.
Aucune progression modulaire cohérente, une valeur arbitraire (`text-[11px]`), et surtout
**la même graisse `font-extrabold` sur les 6 titres de section** : aucune hiérarchie entre eux,
donc aucune section ne domine. Interlettrage : `tracking-tight` appliqué au hero uniquement.
Longueur de ligne non contrainte (`max-w-4xl` sur la bio, environ 110 caractères, au-delà des
65-75 recommandés).

### 3.3 Hiérarchie visuelle

Le site répète **six fois exactement le même bloc** : titre centré `text-3xl md:text-5xl
font-extrabold` + sous-titre gris centré + contenu. Aucune variation de rythme, aucune
asymétrie, aucune section qui respire différemment des autres.

**Tout est centré.** Hero, titres, sous-titres, filtres, CTA. Le centrage systématique
supprime le bord gauche de lecture, ruine la scannabilité et donne un aspect « page de
présentation » plutôt que composition éditoriale. Il n'existe aucun point d'entrée visuel
fort dans la page.

### 3.4 Rythme vertical et espacements

`py-20` sur les six sections, sans exception, sans respiration différenciée. Les marges
internes sont saisies au cas par cas : `mb-10`, `mb-12`, `mt-2`, `mt-3`, `mt-4`, `mt-5`,
`mt-8`, `space-y-14`, `gap-3`, `gap-6`, `gap-8`, `gap-10`. **Aucune échelle d'espacement
n'a été définie**, donc aucune ne peut être respectée. Les blancs ne sont pas généreux :
ils sont uniformes, ce qui est très différent — un espace blanc n'a de valeur que s'il
contraste avec une zone dense.

### 3.5 Grille et densité

Conteneur unique `--container: 1200px` pour tout le site. Une seule grille utilisée :
`sm:grid-cols-2 lg:grid-cols-3`. Sur un écran 1920 px, le contenu occupe 62 % de la largeur
avec des marges vides identiques partout. La section Compétences affiche 22 cartes de même
taille, sans hiérarchie : Python et VS Code ont exactement le même poids visuel, alors que
l'un est le cœur du profil et l'autre un détail. **La densité ne raconte rien.**

### 3.6 Traitement des images

- `about-profile.jpg` : **3160x4480 px, 2,4 Mo**, affiché dans un cadre de 300 px de haut.
  Facteur de gaspillage d'environ 150x.
- `ocr-uploader3.png` : **7187x2693 px, 938 Ko**.
- `optimisation.png` : 950 Ko. `ocr-uploader.png` : 859 Ko.
- **Total `/public` : 8,2 Mo**, dont environ 7 Mo d'images.
- **Zéro `loading="lazy"`, zéro attribut `width`/`height`** sur les 15 `<img>` du projet
  -> réservation d'espace absente -> CLS garanti.
- Aucun format moderne systématique : un seul `.webp` sur 17 images ; le reste en PNG/JPEG.
- Aucun traitement visuel unifié : les captures de projets sont des screenshots bruts, de
  ratios différents, recadrés en `object-cover` dans une hauteur fixe de 176 px — les
  interfaces montrées deviennent illisibles.
- Trois gestionnaires d'erreur différents coexistent pour le même besoin de fallback
  (`style.display='none'`, `nextSibling`, `useState`).

### 3.7 Iconographie

Trois sources mélangées : **lucide-react** (Calendar, MapPin, Github, Linkedin, Moon, Sun),
**SVG locaux** dans `/public/icons` (23 fichiers, dont 4 orphelins : `git.svg`, `llm.svg`,
`mysql.svg`, `vscode.svg`), et **deux CDN externes** (`cdn.jsdelivr.net/devicon` et
`cdn.simpleicons.org`) pour 20 des 22 compétences — alors que les équivalents locaux existent
déjà. Résultat : des icônes multicolores de marques (React cyan, Python bleu/jaune, MongoDB
vert) côtoient des glyphes monochromes fins. Aucune grille optique commune, aucun poids de
trait commun. La modale utilise même une icône **HTML5 pour représenter Tailwind** et
**JavaScript pour représenter TypeScript**.

### 3.8 États d'interaction

| État | Traitement actuel | Verdict |
|---|---|---|
| Hover boutons | `hover:opacity-90` | Paresseux : baisser l'opacité assombrit *aussi* le texte |
| Hover cartes | `hover:border-primary/60` | Seul un liseré change, aucune élévation, aucun mouvement |
| Focus | Un seul `box-shadow` bleu global, avec `outline: none` | Invisible en mode contrastes forcés ; non stylé sur les cartes projet |
| Active / pressed | **Aucun** | Aucun retour tactile au clic |
| Loading | Uniquement le texte « Envoi… » du formulaire | Pas de spinner, pas de skeleton, aucun état de chargement d'image |
| Vide | **Aucun** | Filtrer sur une catégorie sans résultat affiche une grille vide, sans message |
| Désactivé | `disabled:opacity-50` | Correct mais isolé |
| Erreur | Texte rouge sous le champ | Non relié au champ, pas d'icône, pas de `role="alert"` |

### 3.9 Verdict design — ce qui fait « template gratuit »

1. **Aucune police chargée** -> rendu Segoe UI / Office sur Windows.
2. **Le dégradé bleu->violet sur le H1** — le cliché le plus reconnaissable du genre.
3. **Six sections au motif rigoureusement identique**, toutes centrées.
4. **L'avatar rond entouré d'un anneau coloré**, centré sous le titre.
5. **Les « bulles » floutées décoratives** de la section À propos.
6. **L'effet machine à écrire sur du texte de contenu** — effet démo, pas effet produit.
7. **Le fond en dégradés radiaux bleu/violet** appliqué à la page entière.
8. **Les caractères `x`, `<`, `>` en guise d'icônes** dans la modale.
9. **Toutes les cartes en `rounded-2xl`** avec la même bordure et la même ombre.
10. **Le pictogramme constellation animé** en fond de la section contact.

Ce qui manque à l'inverse : une police, une seule couleur d'accent tenue, une variation de
rythme entre sections, un alignement à gauche assumé, un détail typographique signé
(chiffres tabulaires, petites capitales, numérotation de sections), et une hiérarchie qui
distingue l'essentiel de l'accessoire.

---

## 4. AUDIT UX

### 4.1 Le test des 5 secondes

Ce qu'un recruteur voit en arrivant : « Salut, je suis » -> **LEGSSYER Mohammed Anas** en
dégradé violet -> « Ingénieur en Big Data & Intelligence Artificielle » -> une photo ronde ->
puis une phrase qui **s'écrit lentement lettre par lettre**.

**Problème central : au bout de 5 secondes, la phrase de positionnement n'a pas fini de
s'afficher.** L'information la plus importante de la page est délibérément retardée par une
animation. Et le contenu qui finit par apparaître (« passionné par l'innovation, la Data,
l'IA et le développement de solutions intelligentes ») est générique : aucun chiffre, aucune
preuve, aucun signal distinctif. Rien n'indique le stage PFE en cours à l'ONCF, pourtant
l'élément le plus vendeur du profil.

**Absent du premier écran :** la disponibilité, la localisation, le niveau d'études, et tout
lien direct vers LinkedIn ou GitHub.

### 4.2 Parcours du visiteur

Le site est **hybride non assumé : une page unique ET un site multi-pages**. La navigation
pointe vers des ancres (`/#about`, `/#projects`…) tandis que le CTA du hero pointe vers une
route (`/projects`) qui affiche exactement le même contenu — et qui renvoie une **404 en accès
direct**. Le même contenu existe donc à deux URL, ce qui est mauvais pour l'utilisateur
comme pour le référencement.

Pire : `reloadDocument` est actif sur les liens de navigation, donc **chaque clic dans le
menu recharge intégralement la page** (bundle de 436 Ko retéléchargé, écran blanc, scroll
réinitialisé). L'intérêt d'une SPA est annulé.

### 4.3 CTA

Six blocs d'appel à l'action sont dispersés dans la page, dont **deux consécutifs et
quasi identiques** entre la section Projets et la section Expérience (`Home.tsx` ligne 20 +
`<CallToAction />`). Le message principal (« Intéressé par mon travail ? ») est en
`text-slate-300` — illisible en mode clair. Aucun CTA n'est persistant : une fois le hero
dépassé, plus rien ne permet de contacter sans faire défiler jusqu'en bas.
Aucun bouton « Voir le CV » dans l'en-tête, alors que c'est la première action d'un recruteur.

### 4.4 Scannabilité

Mauvaise. Tout est centré, donc l'œil n'a pas de bord d'appui. Les descriptions de projet
s'écrivent progressivement, ce qui rend le survol impossible. Les cartes d'expérience
contiennent 5 responsabilités + 7 technologies + 2 réalisations, sans hiérarchie : le
bloc le plus important (les résultats obtenus) est en bas, en petit, après tout le
reste. Aucun chiffre n'est mis en valeur typographiquement, alors que le contenu en
contient d'excellents : **RF 87 %**, **550 étudiants**, **environ 40 % de temps de chargement gagné**.

### 4.5 Longueur des sections

La page fait environ 7 écrans. Compétences (22 cartes de poids égal) et Expérience (3 cartes
très denses) sont les plus longues et les moins hiérarchisées. La section Éducation
reprend exactement la même timeline que l'Expérience, ce qui donne une impression de
redite structurelle.

### 4.6 Navigation

- **Aucun menu sur mobile** (`hidden sm:flex`) : sous 640 px, la navigation disparaît
  purement et simplement. Seul le défilement reste.
- Les **7 liens apparaissent actifs simultanément** sur la page d'accueil (bug de résolution
  React Router décrit en §2).
- Aucun indicateur de section courante au défilement, aucun bouton « retour en haut »,
  aucun fil d'Ariane.

### 4.7 Comportement mobile

- Navigation absente (ci-dessus).
- Expériences et formations sont rendues **en double dans le DOM** ; la version mobile est
  masquée en CSS sur desktop et inversement — les images sont donc téléchargées deux fois.
- Le hero empile : eyebrow, H1 48 px, sous-titre, avatar 176 px, bio, 2 boutons.
  Avant même la fin du premier écran, on n'a lu aucune information concrète.
- Les cibles tactiles des vignettes de la modale (`h-16 w-24`) sont acceptables, mais le
  bouton de fermeture (`px-2 py-1`, environ 28 px) est **sous le seuil recommandé de 44 px**.
- Le formulaire de contact ne déclenche pas les bons claviers (aucun `inputMode`, aucun
  `autocomplete`).

---

## 5. AUDIT TECHNIQUE

### 5.1 Responsive (360 -> 1920 px)

| Largeur | État | Détail |
|---|:-:|---|
| 360 px | Moyen | Aucune navigation. Hero très haut avant le premier contenu utile |
| 640 px | Moyen | Apparition brutale de la nav complète (7 liens) sans état intermédiaire |
| 768 px | Moyen | Bascule des timelines vers 2 colonnes ; les cartes deviennent étroites et le texte se casse |
| 1024-1440 px | Bon | Zone la mieux traitée |
| 1920 px | Moyen | Contenu figé à 1200 px, 62 % de la largeur ; aucune adaptation de l'échelle typographique |

**Aucun débordement horizontal détecté** : les éléments en `w-[120%]` sont bien contenus par
`overflow-hidden`. C'est correct. En revanche il n'existe que **deux points de rupture réels**
(`sm`, `md`), `lg` n'étant utilisé que pour la colonne de grille — le design ne s'adapte pas,
il se reflow.

### 5.2 Accessibilité

| Critère | État | Détail |
|---|:-:|---|
| Contrastes AA | ECHEC | 6 combinaisons mesurées sous 4,5:1, dont une à **1,01:1** (§3.1) |
| Navigation clavier | ECHEC | Les cartes projet (`<article onClick>`) sont **inatteignables au clavier** |
| Focus visible | Partiel | Un seul `box-shadow` global avec `outline: none` -> invisible en contrastes forcés |
| Piège de focus (modale) | ECHEC | Absent, comme la restitution du focus et `aria-modal` |
| Labels de formulaire | ECHEC | **Aucun `htmlFor`/`id`** sur les 4 champs |
| Erreurs de formulaire | ECHEC | Pas d'`aria-invalid`, `aria-describedby`, ni `role="alert"` |
| Lien d'évitement | ECHEC | Absent |
| Landmarks | Partiel | `header`/`main`/`footer` présents ; aucun `<nav>` dans le footer, aucun `aria-label` sur les nav |
| Attributs `alt` | Partiel | Tous présents, mais souvent redondants (`alt={s.name}` doublant le texte visible) ou peu informatifs (`alt="miniature"`) |
| Hiérarchie des titres | Partiel | Un seul `h1` (correct), mais des `h4` sans `h3` parent dans les cartes d'expérience |
| `prefers-reduced-motion` | ECHEC | **Zéro occurrence** dans tout le code, alors que le site anime en permanence |
| Contenu dupliqué (SR) | ECHEC | Expériences et formations lues deux fois par les lecteurs d'écran |
| `aria-pressed` | ECHEC | Absent des filtres et des interrupteurs thème/langue |
| `lang` | OK | Correctement synchronisé au changement de langue |

**Estimation : environ 12 critères WCAG 2.1 AA en échec.**

### 5.3 Performance

| Métrique | Valeur | Commentaire |
|---|---|---|
| JS (gzip) | **141 Ko** | Chunk unique, aucun code splitting, aucun `React.lazy` |
| CSS (gzip) | 5,2 Ko | Correct |
| Images `/public` | **environ 7 Mo** | Aucune optimisée, aucune redimensionnée |
| `loading="lazy"` | **0 / 15** | Toutes les images se chargent immédiatement |
| `width` / `height` | **0 / 15** | Aucune réservation d'espace |
| Polices | 0 | Rien à charger — seul point positif involontaire |
| Requêtes tierces | 2 CDN | jsdelivr + simpleicons, sans `preconnect` |
| CLS | **Élevé** | Trois causes cumulées : images sans dimensions, `Typewriter` dans la zone LCP, cartes de hauteur variable pendant la frappe |
| LCP | **Dégradé** | L'image du hero (271 Ko, 2827²) n'est ni préchargée ni dimensionnée |
| Cache | Par défaut Vercel | Aucun en-tête personnalisé |
| Build | Vert | 1 avertissement : base browserslist vieille de 11 mois |

### 5.4 SEO & métadonnées

| Élément | État |
|---|:-:|
| `<title>` | Partiel — unique pour les 5 routes (« Portfolio \| Legssyer Mohammed Anas ») |
| `<meta description>` | Partiel — une seule, générique, identique partout |
| **Open Graph** | ECHEC — **totalement absent**, un partage LinkedIn affiche une carte vide |
| **Twitter Card** | ECHEC — absent |
| Image OG | ECHEC — inexistante |
| Canonical | ECHEC — absent |
| `robots.txt` | ECHEC — 404 |
| `sitemap.xml` | ECHEC — 404 |
| Données structurées (JSON-LD `Person`) | ECHEC — absentes |
| **Favicon** | ECHEC — photo JPEG **2827x2827 px / 271 Ko** |
| `apple-touch-icon` | ECHEC — absent |
| `theme-color` | ECHEC — absent |
| Rendu SPA | Partiel — contenu injecté par JS, `<body>` vide au premier octet |
| Routes indexables | ECHEC — **404 en accès direct** (§1.4) |
| Balises `hreflang` FR/EN | ECHEC — absentes malgré un site bilingue |

**LinkedIn est le canal n°1 de partage d'un portfolio. Aujourd'hui, un lien partagé affiche
une vignette vide.** C'est le défaut technique le plus coûteux du site.

### 5.5 Sécurité & hygiène du dépôt

- `Cover Letter Capgemini.pdf` (941 Ko) — **document personnel nominatif versionné**.
- Clés EmailJS exposées côté client (inhérent à EmailJS, mais aucune limite de débit ni
  honeypot n'est en place -> formulaire spammable).
- Aucun ESLint, aucun Prettier, aucun `typecheck` en CI.
- 3 fichiers morts (`ExperienceTimeline.tsx`, `themeStore.ts`, `languageStore.ts`),
  4 dépendances fantômes, 4 icônes orphelines, 1 clé i18n inutilisée.

---

## 6. TOP 10 — CLASSÉ PAR IMPACT VISUEL DÉCROISSANT

> Impact visuel = ce qu'un recruteur perçoit, consciemment ou non, dans les 30 premières
> secondes. Effort estimé pour un développeur maîtrisant la base de code.

---

### 1. Aucune identité typographique — le site s'affiche en Segoe UI
**Impact : maximal.** C'est le premier signal, avant même la couleur : le portfolio a
l'apparence d'un document Word sur la machine de la majorité des recruteurs. Aucune police
n'est déclarée nulle part.
**Correctif :** charger un duo typographique (une grotesque de caractère pour les titres,
une police optimisée pour le corps), l'auto-héberger ou la précharger, déclarer `fontFamily`
dans `tailwind.config.js`, et définir une échelle modulaire de 8 niveaux avec interlettrage
et hauteurs de ligne explicites.
**Effort : 2-3 h.**

---

### 2. Le dégradé bleu->violet et la palette à 7 familles
**Impact : très élevé.** Le H1 en `bg-gradient-to-r from-primary to-accent bg-clip-text` est
la signature visuelle la plus reconnaissable du template gratuit. Le duo est répété sur la
carte de disponibilité, les halos, les placeholders et la timeline — il n'accentue donc plus rien.
S'y ajoutent indigo et cyan codés en dur hors palette.
**Correctif :** supprimer le dégradé sur le texte. Passer à **une seule couleur d'accent**,
utilisée sur moins de 5 % de la surface. Définir la palette complète en tokens CSS
(fond, 2 niveaux de surface, bordure, texte primaire/secondaire/tertiaire, accent, 3 états
sémantiques) et éliminer les 7 familles concurrentes.
**Effort : 3-4 h** (le gros du travail est la purge des couleurs en dur).

---

### 3. Le mode clair est inutilisable — jusqu'à 1,01:1 de contraste
**Impact : très élevé.** Environ 50 classes sombres sans préfixe `dark:` dans 11 fichiers. Les
noms de compétences sont **littéralement invisibles**, les CTA à 1,41:1, les sous-titres à 2,43:1.
Le mode sombre forcé par défaut masque le problème jusqu'au premier clic sur l'interrupteur.
**Correctif :** cesser d'écrire des couleurs Tailwind brutes dans les composants. Définir des
variables CSS sémantiques (`--surface`, `--text-secondary`, `--border`…) redéfinies sous
`.dark`, et n'utiliser que celles-ci. Vérifier chaque combinaison à 4,5:1 minimum.
**Effort : 4-5 h.**

---

### 4. Six sections au motif rigoureusement identique, tout centré
**Impact : très élevé.** Titre extrabold centré + sous-titre gris centré + grille, répété six
fois. Aucun rythme, aucune asymétrie, aucun bord de lecture, aucune section qui domine.
C'est l'écart le plus net avec une composition éditoriale.
**Correctif :** casser le motif. Alignement à gauche par défaut, en-têtes de section sur deux
colonnes (numérotation + titre à gauche, chapô à droite), alternance de largeurs de
conteneur, une section pleine largeur qui rompt le rythme, et des espacements verticaux
différenciés au lieu de `py-20` partout.
**Effort : 6-8 h** (c'est le cœur de la refonte visuelle).

---

### 5. L'effet machine à écrire sur du texte de contenu
**Impact : élevé.** Appliqué à la bio du hero, aux 6 descriptions de projet et aux 6
sous-titres de section. Il retarde le message principal au-delà de 5 secondes, provoque du
CLS dans la zone LCP, fait tressauter la grille de projets, et empêche tout survol du contenu.
Le composant fuit en plus ses timers (le nettoyage n'annule que le délai initial).
**Correctif :** supprimer `Typewriter` de tout texte de contenu. Le réserver éventuellement à
un seul mot rotatif dans le hero, ou le supprimer complètement. Remplacer par une révélation
en opacité de 200-300 ms.
**Effort : 1 h** — meilleur rapport impact/effort du rapport.

---

### 6. Aucune navigation sur mobile + 7 liens actifs simultanément
**Impact : élevé.** `hidden sm:flex` supprime le menu sous 640 px : sur téléphone, il n'y a
littéralement aucune navigation. Sur desktop, les 7 liens `/#ancre` se résolvent tous vers le
pathname `/`, donc `NavLink` les marque **tous actifs** sur la page d'accueil. En prime,
`reloadDocument` recharge intégralement la page à chaque clic.
**Correctif :** menu mobile (panneau plein écran ou tiroir) avec piège de focus et
verrouillage du scroll ; remplacer la détection d'état actif par un observateur de section
au défilement ; retirer `reloadDocument` et gérer le défilement vers l'ancre côté client.
**Effort : 3-4 h.**

---

### 7. Aucune Open Graph — un partage LinkedIn affiche une vignette vide
**Impact : élevé** (hors du site, mais c'est le premier point de contact réel). Aucune balise
`og:*` ni `twitter:*`, aucune image de partage, pas de canonical, pas de `robots.txt`, pas de
`sitemap.xml`. Le favicon est une photo JPEG de 2827x2827 px et 271 Ko.
**Correctif :** métadonnées complètes dans `index.html` (et par route), image OG 1200x630
dessinée dans la nouvelle direction artistique, favicon SVG + PNG 32/180 px, JSON-LD `Person`,
`robots.txt` et `sitemap.xml`.
**Effort : 2-3 h.**

---

### 8. Les routes renvoient 404 en production
**Impact : élevé et immédiatement disqualifiant.** `/projects` et `/about` renvoient un 404
Vercel — vérifié. Or le CTA principal du hero pointe exactement vers `/projects` : un
rafraîchissement ou un lien partagé mène à une page d'erreur. Aucun `vercel.json` n'existe,
et aucune route `*` n'est déclarée côté React.
**Correctif :** ajouter un `vercel.json` avec un rewrite SPA vers `/index.html`, trancher
entre page unique et multi-pages (le contenu est aujourd'hui dupliqué aux deux endroits),
et ajouter une page 404 soignée.
**Effort : 1 h** pour le correctif technique, davantage si l'architecture est revue.

---

### 9. Images non optimisées — 7 Mo, aucune dimension, aucun lazy loading
**Impact : moyen-élevé.** `about-profile.jpg` fait 3160x4480 px et 2,4 Mo pour être affichée
dans 300 px. `ocr-uploader3.png` fait 7187 px de large. Aucune des 15 balises `<img>` ne porte
`width`, `height` ou `loading` -> décalages de mise en page pendant tout le chargement. Les
captures brutes recadrées en `object-cover` sur 176 px rendent les interfaces illisibles.
**Correctif :** redimensionner et convertir en AVIF/WebP (viser moins de 150 Ko par image),
ajouter `width`/`height`/`loading="lazy"`/`decoding="async"` partout, précharger la seule
image du hero, et adopter un traitement visuel unifié des captures (cadre, ratio et
recadrage constants).
**Effort : 3-4 h.**

---

### 10. États d'interaction pauvres et cartes projet inaccessibles au clavier
**Impact : moyen, mais c'est exactement le « détail qui trahit l'intention ».**
`hover:opacity-90` sur les boutons (qui atténue aussi le texte), un simple liseré sur les
cartes, aucun état `:active`, aucun état vide, aucun skeleton, un anneau de focus unique et
générique. Les cartes projet sont des `<article onClick>` sans `tabIndex` ni gestion clavier :
**impossible d'ouvrir un projet sans souris**. La modale affiche les caractères `x`, `<` et `>`
en guise d'icônes, sans piège de focus.
**Correctif :** rendre les cartes réellement focusables (bouton ou lien enveloppant),
concevoir un anneau de focus esthétique et cohérent, définir hover/active/focus sur tous les
éléments interactifs, ajouter les états vides et de chargement, et remplacer les glyphes
texte par de vraies icônes.
**Effort : 4-5 h.**

---

### Récapitulatif

| # | Problème | Impact | Effort |
|:-:|---|:-:|:-:|
| 1 | Aucune police chargée | 5/5 | 2-3 h |
| 2 | Dégradé bleu->violet, palette à 7 familles | 5/5 | 3-4 h |
| 3 | Mode clair cassé (1,01:1) | 4/5 | 4-5 h |
| 4 | Six sections identiques, tout centré | 4/5 | 6-8 h |
| 5 | Machine à écrire sur le contenu | 4/5 | 1 h |
| 6 | Pas de nav mobile, 7 liens actifs | 3/5 | 3-4 h |
| 7 | Aucune Open Graph, favicon 271 Ko | 3/5 | 2-3 h |
| 8 | Routes 404 en production | 3/5 | 1 h |
| 9 | 7 Mo d'images, aucun lazy loading | 3/5 | 3-4 h |
| 10 | États d'interaction, clavier | 2/5 | 4-5 h |

**Total estimé : 29 à 38 heures** pour traiter le TOP 10, hors refonte complète de la
direction artistique.

---

## 7. CE QUI EST DÉJÀ BON

Il serait malhonnête de ne lister que les défauts. Les fondations suivantes sont saines et
seront conservées :

- **La couche données** (`src/data/*`) : typée, bilingue, bien structurée, avec des
  descriptions longues et courtes par projet. C'est un excellent point de départ.
- **Le bilinguisme FR/EN** est complet et symétrique — rare dans un portfolio étudiant, et
  réellement différenciant.
- **`src/utils/locale.ts`** : court, typé, sans défaut.
- **TypeScript en mode strict**, respecté partout.
- **Le build passe**, sans erreur, sans dépendance lourde superflue dans le bundle.
- **Aucun débordement horizontal** de 360 à 1920 px.
- **Le contenu de fond est solide** : un PFE à l'ONCF, trois stages, six projets réels avec
  dépôts publics, des chiffres exploitables (RF 87 %, 550 étudiants, moins 40 % de temps de
  chargement). La matière est là — c'est sa mise en forme qui ne lui rend pas justice.

---

## 8. TEXTES QUE JE SUGGÉRERAIS DE RÉÉCRIRE

*(Signalés à part, conformément à la contrainte : aucun texte ne sera modifié sans validation.)*

1. **La bio du hero** — « passionné par l'innovation, la Data, l'IA et le développement de
   solutions intelligentes » : quatre mots-valises, aucune preuve. Le PFE en cours à l'ONCF
   n'apparaît nulle part dans le premier écran.
2. **`hero.title`** — « Développeur Full Stack passionné par l'innovation » : clé définie en
   FR et EN, **jamais utilisée**, et en contradiction directe avec le positionnement Big Data & IA.
3. **`about.paragraphs`** — trois paragraphes construits sur « je suis motivé / je recherche /
   mon objectif est ». Formulations d'introduction de lettre de motivation, sans élément concret.
4. **`cta.primary`** et **`cta.ready`** — deux messages d'appel à l'action très proches,
   affichés à trois lignes d'écart.
5. **Le titre du README** — « Portfolio Professionnel - Développeur Full Stack » contredit le
   positionnement de tout le site.
6. **`experience.period`** — `'fév 2026 - Present'` mélange français et anglais dans la même
   chaîne, et n'est pas traduit.
7. **Les libellés du sélecteur de thème** — `'Clair'` / `'Sombre'` codés en dur en français
   alors que tout le reste passe par i18next.

---

*Fin de l'audit — Phase 1. Aucune ligne de code n'a été modifiée.*
