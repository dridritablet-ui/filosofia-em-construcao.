const MODULES = [
  {
    "n": 1,
    "title": "Introdução à Filosofia",
    "period": "fundamentos",
    "topics": [
      "O que é Filosofia?",
      "Mito, religião e razão",
      "Atitude filosófica",
      "Problema e argumento",
      "Áreas da Filosofia"
    ]
  },
  {
    "n": 2,
    "title": "Filosofia Antiga: os pré-socráticos",
    "period": "antiga",
    "topics": [
      "Nascimento da Filosofia na Grécia",
      "Tales de Mileto",
      "Anaximandro e Anaxímenes",
      "Heráclito",
      "Parmênides",
      "Pitágoras e os pitagóricos"
    ]
  },
  {
    "n": 3,
    "title": "Sócrates e os sofistas",
    "period": "antiga",
    "topics": [
      "Contexto da democracia ateniense",
      "Os sofistas",
      "Protágoras",
      "Sócrates",
      "Método socrático",
      "Julgamento e morte de Sócrates"
    ]
  },
  {
    "n": 4,
    "title": "Platão",
    "period": "antiga",
    "topics": [
      "Vida e obra de Platão",
      "Teoria das Ideias",
      "Mito da Caverna",
      "Conhecimento e opinião",
      "Alma e virtude",
      "Política em Platão"
    ]
  },
  {
    "n": 5,
    "title": "Aristóteles",
    "period": "antiga",
    "topics": [
      "Vida e pensamento",
      "Quatro causas",
      "Ato e potência",
      "Ética e felicidade",
      "Justo meio",
      "Política"
    ]
  },
  {
    "n": 6,
    "title": "Filosofias helenísticas e antigas não ocidentais",
    "period": "antiga",
    "topics": [
      "Contexto helenístico",
      "Estoicismo",
      "Epicurismo",
      "Ceticismo",
      "Filosofias indianas",
      "Pensamento chinês antigo"
    ]
  },
  {
    "n": 7,
    "title": "Filosofia Medieval",
    "period": "medieval",
    "topics": [
      "Filosofia e cristianismo",
      "Patrística e Agostinho",
      "Escolástica",
      "Tomás de Aquino",
      "Filosofia islâmica e judaica"
    ]
  },
  {
    "n": 8,
    "title": "Filosofia do Renascimento",
    "period": "moderna",
    "topics": [
      "Humanismo renascentista",
      "Ciência e nova imagem do cosmos",
      "Maquiavel",
      "Utopia e sociedade"
    ]
  },
  {
    "n": 9,
    "title": "Racionalismo e empirismo",
    "period": "moderna",
    "topics": [
      "Descartes",
      "Espinosa",
      "Leibniz",
      "Empirismo: Locke",
      "Berkeley e Hume",
      "Racionalismo e empirismo"
    ]
  },
  {
    "n": 10,
    "title": "Iluminismo e Filosofia Política Moderna",
    "period": "moderna",
    "topics": [
      "Iluminismo",
      "Montesquieu",
      "Rousseau",
      "Hobbes",
      "Locke e direitos",
      "Kant: esclarecimento"
    ]
  },
  {
    "n": 11,
    "title": "Kant e o Idealismo Alemão",
    "period": "moderna",
    "topics": [
      "Kant e a crítica do conhecimento",
      "Ética kantiana",
      "Idealismo alemão",
      "Hegel",
      "Liberdade e história"
    ]
  },
  {
    "n": 12,
    "title": "Século XIX: críticas e transformações",
    "period": "contemporanea",
    "topics": [
      "Marx",
      "Kierkegaard",
      "Schopenhauer",
      "Nietzsche",
      "Positivismo",
      "Utilitarismo"
    ]
  },
  {
    "n": 13,
    "title": "Filosofia Contemporânea: século XX",
    "period": "contemporanea",
    "topics": [
      "Fenomenologia",
      "Existencialismo",
      "Heidegger",
      "Escola de Frankfurt",
      "Filosofia analítica",
      "Wittgenstein"
    ]
  },
  {
    "n": 14,
    "title": "Escolas e teorias contemporâneas",
    "period": "contemporanea",
    "topics": [
      "Estruturalismo e pós-estruturalismo",
      "Foucault",
      "Hannah Arendt",
      "Feminismos filosóficos",
      "Pós-colonialismo e decolonialidade",
      "Pragmatismo"
    ]
  },
  {
    "n": 15,
    "title": "Ética e Filosofia Moral",
    "period": "temas",
    "topics": [
      "O que é ética?",
      "Virtudes e caráter",
      "Deontologia",
      "Consequencialismo",
      "Ética aplicada",
      "Ética, direitos e justiça"
    ]
  },
  {
    "n": 16,
    "title": "Filosofia Política e Social",
    "period": "temas",
    "topics": [
      "Estado e poder",
      "Democracia",
      "Liberdade e igualdade",
      "Justiça social",
      "Ideologias políticas",
      "Cidadania e direitos humanos"
    ]
  },
  {
    "n": 17,
    "title": "Teoria do Conhecimento, Lógica e Ciência",
    "period": "temas",
    "topics": [
      "O que é conhecimento?",
      "Ceticismo e verdade",
      "Lógica e validade",
      "Falácias",
      "Filosofia da ciência",
      "Tecnologia e conhecimento"
    ]
  },
  {
    "n": 18,
    "title": "Metafísica, Estética e Filosofia da Linguagem",
    "period": "temas",
    "topics": [
      "Metafísica",
      "Identidade e pessoa",
      "Tempo, espaço e causalidade",
      "Estética",
      "Filosofia da linguagem",
      "Filosofia da mente"
    ]
  },
  {
    "n": 19,
    "title": "Filosofias Africanas, Latino-Americanas e Brasileiras",
    "period": "temas",
    "topics": [
      "Filosofias africanas",
      "Filosofia latino-americana",
      "Filosofia brasileira",
      "Pensamento indígena",
      "Lélia Gonzalez e Sueli Carneiro",
      "Paulo Freire"
    ]
  },
  {
    "n": 20,
    "title": "Filosofia e os desafios do século XXI",
    "period": "temas",
    "topics": [
      "Ética ambiental",
      "Bioética",
      "Inteligência artificial",
      "Redes sociais e verdade",
      "Democracia e crise contemporânea",
      "Projeto filosófico pessoal"
    ]
  }
];
