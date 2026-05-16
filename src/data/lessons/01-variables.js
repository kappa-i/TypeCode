export default {
  id: 'variables',
  title: 'Variables & Types',
  icon: '📦',
  lessons: [
    {
      id: 'variables-1',
      title: 'const et let',
      xpReward: 15,
      exercises: [
        {
          id: 'ex-1',
          concept: 'Déclarer une constante',
          explanation: 'const empêche la réassignation. Utilise-le par défaut.',
          code: `const name = 'Alice'`,
          mode: 'guided',
        },
        {
          id: 'ex-2',
          concept: 'let pour les valeurs qui changent',
          explanation: 'let permet la réassignation, contrairement à const.',
          code: `let score = 0\nscore = score + 10`,
          mode: 'guided',
        },
        {
          id: 'ex-3',
          concept: 'Challenge — const vs let',
          explanation: null,
          code: `const max = 100\nlet current = 0\ncurrent = current + 25`,
          mode: 'challenge',
          timeLimit: 30,
        },
      ],
    },
    {
      id: 'variables-2',
      title: 'Types & template literals',
      xpReward: 15,
      exercises: [
        {
          id: 'ex-1',
          concept: 'Les types primitifs',
          explanation: 'string, number, boolean — les trois types les plus courants.',
          code: `const age = 25\nconst active = true\nconst city = 'Paris'`,
          mode: 'guided',
        },
        {
          id: 'ex-2',
          concept: 'Template literals',
          explanation: 'Les backticks permettent d\'insérer des variables dans une string.',
          code: `const name = 'Bob'\nconst msg = \`Bonjour \${name}\``,
          mode: 'reconstruct',
        },
        {
          id: 'ex-3',
          concept: 'Challenge — template literals',
          explanation: null,
          code: `const user = 'Alice'\nlet points = 100\nconst msg = \`\${user} a \${points} pts\``,
          mode: 'challenge',
          timeLimit: 35,
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'mcq',
      question: 'Quel mot-clé empêche la réassignation d\'une variable ?',
      options: ['var', 'let', 'const', 'function'],
      answer: 'const',
      xpReward: 10,
    },
    {
      type: 'truefalse',
      question: '`let` permet de réassigner une variable après sa déclaration.',
      answer: true,
      xpReward: 5,
    },
    {
      type: 'mcq',
      question: 'Quel symbole délimite un template literal ?',
      options: ["'", '"', '`', '#'],
      answer: '`',
      xpReward: 10,
    },
  ],
}
