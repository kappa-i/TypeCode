# CodeFlow — Duolingo x Type Trainer

## Vue d'ensemble du projet

App web d'apprentissage du code par le typing, avec une progression gamifiée style Duolingo. L'utilisateur avance dans des leçons JavaScript structurées, gagne de l'XP, maintient des streaks, et s'entraîne via trois modes d'exercice progressifs.

---

## Stack technique

- **Framework** : Vue 3 (Composition API, SFCs)
- **Build tool** : Vite
- **Styling** : Tailwind CSS
- **Persistance** : localStorage (pas de backend pour le MVP)
- **Routing** : Vue Router

---

## Structure du projet

```
src/
├── assets/
├── components/
│   ├── typing/
│   │   ├── TypingEditor.vue       # Composant central de typing
│   │   ├── CodeHighlight.vue      # Highlighting du code en temps réel
│   │   └── ProgressBar.vue        # Barre de progression de l'exercice
│   ├── lessons/
│   │   ├── LessonCard.vue         # Card d'une leçon sur le dashboard
│   │   ├── LessonMap.vue          # Map des leçons style Duolingo
│   │   └── ExerciseFlow.vue       # Orchestration des 3 modes
│   └── ui/
│       ├── XPBar.vue
│       ├── StreakBadge.vue
│       └── HeartBar.vue
├── composables/
│   ├── useProgress.js             # XP, streak, leçons complétées
│   └── useSession.js              # État de la session en cours
├── data/
│   └── lessons/
│       ├── index.js               # Export de toutes les leçons
│       ├── 01-variables.js
│       ├── 02-functions.js
│       ├── 03-arrays.js
│       ├── 04-objects.js
│       └── 05-async.js
├── pages/
│   ├── home.vue               # Dashboard / map des leçons
│   ├── lesson.vue             # Flow d'une leçon complète
│   └── result.vue             # Résultats après une leçon
├── router/
│   └── index.js
└── App.vue
```

---

## Structure d'une leçon

Les leçons sont définies en dur dans `src/data/lessons/`. Chaque fichier exporte un objet avec ce format :

```js
// src/data/lessons/01-variables.js
export default {
  id: 'variables',
  title: 'Variables & Types',
  description: 'let, const, et les types de base en JS',
  xpReward: 20,
  exercises: [
    {
      id: 'ex-1',
      concept: 'Déclarer une variable avec const',
      explanation: 'const empêche la réassignation. Utilise-le par défaut.',
      code: `const name = 'Gabriel'`,
      mode: 'guided', // guided | reconstruct | challenge
    },
    {
      id: 'ex-2',
      concept: 'let pour les valeurs qui changent',
      explanation: 'let permet la réassignation, contrairement à const.',
      code: `let score = 0\nscore = score + 10`,
      mode: 'reconstruct',
    },
    {
      id: 'ex-3',
      concept: 'Challenge — types mixtes',
      explanation: null,
      code: `const user = {\n  name: 'Gab',\n  age: 22,\n  active: true\n}`,
      mode: 'challenge',
      timeLimit: 30, // secondes
    },
  ],
}
```

---

## Les 3 modes d'exercice

### 1. Guided
- Le code est affiché en entier
- L'utilisateur le retape caractère par caractère
- Highlighting en temps réel (vert = correct, rouge = erreur)
- Pas de timer, pas de pression

### 2. Reconstruct
- Le code est affiché 3 secondes puis disparaît
- L'utilisateur doit le retrouver de mémoire
- Indices disponibles (coûtent des points)

### 3. Challenge
- Comme reconstruct mais avec un timer
- Score basé sur vitesse + précision
- Bonus XP si complété sans erreur

---

## Composables

### `composables/useProgress.js`
State persisté en localStorage. Exporté comme singleton via `ref` partagées.

```js
// état
const xp = ref(0)
const streak = ref(0)
const lastPlayedDate = ref(null)
const completedLessons = ref([])    // ids des leçons terminées
const completedExercises = ref([])  // ids des exercices terminés

// persistance auto via watch sur chaque ref → localStorage
```

### `composables/useSession.js`
State de la session en cours, réinitialisé à chaque nouvelle leçon. Pas de persistance.

```js
const currentLessonId = ref(null)
const currentExerciseIndex = ref(0)
const hearts = ref(3)
const sessionXP = ref(0)
const errors = ref(0)
```

---

## Leçons prévues (MVP)

| # | Titre | Concepts clés |
|---|-------|---------------|
| 1 | Variables & Types | `const`, `let`, string, number, boolean |
| 2 | Fonctions | `function`, arrow functions, paramètres, return |
| 3 | Arrays | `map`, `filter`, `reduce`, spread |
| 4 | Objets & Destructuring | création, accès, destructuring, spread |
| 5 | Async/Await | `async`, `await`, `fetch`, gestion d'erreurs |

---

## Règles de développement

- Un composant = une responsabilité
- Pas de logique métier dans les composants UI → tout dans les composables
- Les données des leçons sont immuables (pas de mutation côté store)
- Tailwind uniquement pour le styling, pas de CSS custom sauf exception justifiée
- Nommage : PascalCase pour les composants, camelCase pour les fonctions/variables

---

## Commandes

```bash
npm install
npm run dev       # Dev server
npm run build     # Build production
npm run preview   # Preview du build
```

---

## Ce qui n'est PAS dans le MVP

- Authentification / comptes utilisateurs
- Backend / base de données
- Leçons générées par IA
- Autres langages que JavaScript
- Mode multijoueur
- Application mobile

---

## Prochaines étapes après MVP

1. Ajouter PHP/Laravel comme second langage
2. Génération d'exercices via API Claude selon les erreurs fréquentes
3. Backend Laravel + auth pour synchroniser la progression
4. PWA pour usage offline
