export default {
  id: 'loops',
  title: 'Boucles',
  icon: '🔁',
  lessons: [
    {
      id: 'loops-1',
      title: 'for et while',
      xpReward: 15,
      exercises: [
        {
          id: 'ex-1',
          concept: 'Boucle for classique',
          explanation: 'Répète du code un nombre défini de fois.',
          code: `for (let i = 0; i < 5; i++) {\n  console.log(i)\n}`,
          mode: 'guided',
        },
        {
          id: 'ex-2',
          concept: 'while',
          explanation: 'while répète tant que la condition est vraie.',
          code: `let count = 0\nwhile (count < 3) {\n  count++\n}`,
          mode: 'guided',
        },
        {
          id: 'ex-3',
          concept: 'Challenge — boucle for',
          explanation: null,
          code: `const result = []\nfor (let i = 1; i <= 5; i++) {\n  result.push(i * i)\n}`,
          mode: 'challenge',
          timeLimit: 40,
        },
      ],
    },
    {
      id: 'loops-2',
      title: 'forEach, for...of et for...in',
      xpReward: 20,
      exercises: [
        {
          id: 'ex-1',
          concept: 'forEach',
          explanation: 'forEach appelle une fonction pour chaque élément du tableau.',
          code: `const fruits = ['pomme', 'kiwi']\nfruits.forEach(f => console.log(f))`,
          mode: 'guided',
        },
        {
          id: 'ex-2',
          concept: 'for...of',
          explanation: 'for...of est plus lisible que forEach pour parcourir un tableau.',
          code: `for (const fruit of fruits) {\n  console.log(fruit)\n}`,
          mode: 'reconstruct',
        },
        {
          id: 'ex-3',
          concept: 'Challenge — for...in',
          explanation: null,
          code: `const user = { name: 'Alice', age: 25 }\nfor (const key in user) {\n  console.log(key, user[key])\n}`,
          mode: 'challenge',
          timeLimit: 40,
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'mcq',
      question: 'Quelle boucle est la plus lisible pour parcourir un tableau ?',
      options: ['for classique', 'while', 'for...of', 'do...while'],
      answer: 'for...of',
      xpReward: 10,
    },
    {
      type: 'truefalse',
      question: '`for...in` parcourt les valeurs d\'un tableau.',
      answer: false,
      xpReward: 5,
    },
    {
      type: 'mcq',
      question: 'Que fait `forEach` comparé à `map` ?',
      options: ['Retourne un nouveau tableau', 'Ne retourne rien', 'Filtre les éléments', 'Trie les éléments'],
      answer: 'Ne retourne rien',
      xpReward: 10,
    },
  ],
}
