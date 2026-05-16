export default {
  id: 'conditions',
  title: 'Conditions',
  icon: '🔀',
  lessons: [
    {
      id: 'conditions-1',
      title: 'if/else et ternaire',
      xpReward: 15,
      exercises: [
        {
          id: 'ex-1',
          concept: 'if / else',
          explanation: 'Exécute du code selon une condition.',
          code: `if (score > 50) {\n  console.log('Gagné')\n} else {\n  console.log('Perdu')\n}`,
          mode: 'guided',
        },
        {
          id: 'ex-2',
          concept: 'Opérateur ternaire',
          explanation: 'condition ? siVrai : siFaux — version courte du if/else.',
          code: `const label = age >= 18 ? 'Adulte' : 'Mineur'`,
          mode: 'guided',
        },
        {
          id: 'ex-3',
          concept: 'Challenge — ternaire',
          explanation: null,
          code: `const discount = age < 18 ? 0.5 : age > 65 ? 0.3 : 0`,
          mode: 'challenge',
          timeLimit: 30,
        },
      ],
    },
    {
      id: 'conditions-2',
      title: 'Nullish, optional chaining et switch',
      xpReward: 20,
      exercises: [
        {
          id: 'ex-1',
          concept: 'Nullish coalescing ??',
          explanation: '?? retourne le côté droit si la valeur est null ou undefined.',
          code: `const name = user.name ?? 'Anonyme'`,
          mode: 'guided',
        },
        {
          id: 'ex-2',
          concept: 'Optional chaining ?.',
          explanation: '?. évite les erreurs si une propriété intermédiaire est undefined.',
          code: `const city = user?.address?.city`,
          mode: 'reconstruct',
        },
        {
          id: 'ex-3',
          concept: 'Challenge — switch',
          explanation: null,
          code: `switch (role) {\n  case 'admin':\n    return true\n  default:\n    return false\n}`,
          mode: 'challenge',
          timeLimit: 30,
        },
      ],
    },
  ],
  quiz: [
    {
      type: 'mcq',
      question: 'Quelle est la syntaxe correcte du ternaire ?',
      options: ['condition ? siVrai : siFaux', 'condition -> siVrai : siFaux', 'condition ! siVrai : siFaux', 'if(condition) siVrai else siFaux'],
      answer: 'condition ? siVrai : siFaux',
      xpReward: 10,
    },
    {
      type: 'truefalse',
      question: '`?.` lance une erreur si une propriété intermédiaire est `undefined`.',
      answer: false,
      xpReward: 5,
    },
    {
      type: 'mcq',
      question: 'Que retourne `??` si la valeur de gauche n\'est pas `null` ni `undefined` ?',
      options: ['null', 'false', 'La valeur de gauche', 'La valeur de droite'],
      answer: 'La valeur de gauche',
      xpReward: 10,
    },
  ],
}
