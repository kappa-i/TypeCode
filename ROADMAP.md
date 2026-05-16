# Roadmap — CodeFlow

## Étape 1 — Setup des dépendances
- [ ] Installer Vue Router et Tailwind
- [ ] Configurer `vite.config.js` pour Tailwind
- [ ] Créer les 3 views vides : `HomeView.vue`, `LessonView.vue`, `ResultView.vue`
- [ ] Configurer `src/router/index.js` avec les routes `/`, `/lesson/:id`, `/result`
- [ ] Brancher le router dans `main.js` et `App.vue`

**Concepts Vue/JS :** structure d'une SFC, Vue Router, `<RouterView>`.

---

## Étape 2 — Les données des leçons
- [ ] Créer `src/data/lessons/01-variables.js` avec 2-3 exercices
- [ ] Créer `src/data/lessons/index.js` qui exporte toutes les leçons
- [ ] Vérifier la structure dans la console (`console.log`)

**Concepts Vue/JS :** modules ES6, `export default`, structure de données JS.

---

## Étape 3 — HomeView : afficher les leçons
- [ ] Importer les leçons dans `HomeView.vue`
- [ ] Afficher chaque leçon sous forme de carte avec `v-for`
- [ ] Cliquer sur une carte navigue vers `/lesson/:id`

**Concepts Vue/JS :** `v-for`, `v-bind`, `useRouter`, binding de classe Tailwind.

---

## Étape 4 — `useProgress` composable
- [ ] Créer `src/composables/useProgress.js`
- [ ] Déclarer `xp`, `streak`, `lastPlayedDate`, `completedLessons`, `completedExercises` comme `ref`
- [ ] Persister chaque `ref` en localStorage via `watch`
- [ ] Afficher l'XP dans `HomeView` pour valider

**Concepts Vue/JS :** composables, `ref`, `watch`, localStorage.

---

## Étape 5 — `useSession` composable + LessonView
- [ ] Créer `src/composables/useSession.js` avec `currentLessonId`, `currentExerciseIndex`, `hearts`, `sessionXP`, `errors`
- [ ] Dans `LessonView.vue`, récupérer l'id depuis l'URL avec `useRoute`
- [ ] Charger la bonne leçon et afficher le `concept` et `explanation` de l'exercice courant

**Concepts Vue/JS :** `useRoute`, `computed`, `onMounted`.

---

## Étape 6 — Mode Guided (TypingEditor)
- [ ] Créer `src/components/typing/TypingEditor.vue`
- [ ] Recevoir le `code` cible en prop
- [ ] Capter l'input clavier caractère par caractère
- [ ] Comparer l'input avec le code cible et colorier en vert (correct) / rouge (erreur)
- [ ] Émettre un événement `completed` quand tout le code est tapé correctement

**Concepts Vue/JS :** `props`, `emit`, événements clavier, manipulation de string, `computed`.

---

## Étape 7 — Navigation entre exercices
- [ ] Dans `LessonView.vue`, écouter l'événement `completed` de `TypingEditor`
- [ ] Passer à l'exercice suivant (`currentExerciseIndex++`)
- [ ] Quand tous les exercices sont finis, naviguer vers `/result`
- [ ] Passer l'XP gagné en query param ou via le composable

**Concepts Vue/JS :** `emit`, flux parent-enfant, navigation programmatique.

---

## Étape 8 — ResultView + màj useProgress
- [ ] Afficher l'XP gagné dans `ResultView.vue`
- [ ] Appeler une fonction de `useProgress` pour ajouter l'XP et marquer la leçon complétée
- [ ] Mettre à jour le streak selon `lastPlayedDate`
- [ ] Bouton retour vers `/`

**Concepts Vue/JS :** persister l'état, logique de date JS.

---

## Étape 9 — Mode Reconstruct
- [ ] Dans `ExerciseFlow.vue`, afficher le code 3 secondes puis le cacher
- [ ] Réutiliser `TypingEditor` (sans afficher le code cible)
- [ ] Ajouter un bouton "indice" qui révèle le prochain mot (coûte des points)

**Concepts Vue/JS :** `setTimeout`, `v-if`, état local temporaire.

---

## Étape 10 — Mode Challenge
- [ ] Ajouter un countdown timer au mode Reconstruct
- [ ] Nettoyer le timer avec `onUnmounted`
- [ ] Calculer un bonus XP si complété sans erreur

**Concepts Vue/JS :** `setInterval`, `onUnmounted`, lifecycle hooks.

---

## Étape 11 — Polish UI
- [ ] Composant `XPBar.vue` avec animation de progression
- [ ] Composant `StreakBadge.vue`
- [ ] Composant `HeartBar.vue` (3 cœurs, un perdu par erreur en mode challenge)
- [ ] Transitions entre exercices
- [ ] Marquer les leçons complétées sur la HomeView (icône, couleur différente)
