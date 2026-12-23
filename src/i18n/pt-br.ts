import type { Messages } from './types';

export const pt: Messages = {
  meta: {
    title: 'Bon Mot — Prática de francês, um joguinho de cada vez',
    description: 'Um pouco de prática de gramática francesa já faz muita diferença. Explore minijogos rápidos sobre os tempos do passado e muito mais.'
  },
  language: {
    label: 'Idioma'
  },
  sidebar: {
    homeLabel: 'Início do Bon Mot',
    sectionLabel: 'SEU ESPAÇO',
    mainNavigation: 'Navegação principal',
    practiceRoom: 'Sala de prática',
    grammarLibrary: 'Gramática',
    vocabulary: 'Vocabulário',
    streakTitle: 'Petit à petit',
    streakText: 'Um pouco a cada dia.',
    greeting: 'Bonjour!',
    learningSpace: 'Seu espaço de aprendizado',
    collapseLabel: 'Recolher barra lateral',
    expandLabel: 'Expandir barra lateral'
  },
  home: {
    breadcrumbSection: 'SEU ESPAÇO',
    breadcrumbPage: 'SALA DE PRÁTICA',
    dailyNote: 'Todo dia, um novo começo',
    eyebrow: 'VOTRE ATELIER DE FRANÇAIS',
    titleLead: 'Deixe o francês',
    titleEmphasis: 'na ponta da língua.',
    description: 'Escolha um tópico de gramática e pratique com um jogo rápido.',
    browseTopics: 'Ver tópicos',
    heroLabel: 'Ilustração de prática de francês',
    chooseLead: 'Escolha um',
    chooseEmphasis: 'tópico.',
    categoriesLabel: 'Categorias de tópicos',
    topicCount: (count) => `${count} ${count === 1 ? 'jogo' : 'jogos'}`,
    footerMade: 'Feito com amor a',
    footerEmphasis: 'les mots.',
    footerProgress: 'Seu progresso, no seu ritmo'
  },
  topic: {
    noGamesLead: 'Ainda não há jogos aqui.',
    noGamesEmphasis: 'Volte em breve!',
    chooseLead: 'Escolha um',
    chooseEmphasis: 'jogo.'
  },
  library: {
    breadcrumbPage: 'GRAMÁTICA',
    eyebrow: 'REFERÊNCIA · A1–B1',
    titleLead: 'Biblioteca de',
    titleEmphasis: 'gramática.',
    lead: 'Explicações curtas e tranquilas sobre os pontos que você pratica nos jogos. Leia uma nota, veja um exemplo e depois experimente.',
    sectionLead: 'Explore as',
    sectionEmphasis: 'fichas.',
    openEntry: (title) => `Abrir a ficha de ${title}`,
    practiceLabel: (title) => `Praticar ${title}`,
    readLabel: 'Ler a ficha',
    detail: {
      patternLabel: 'Estrutura',
      pointsLabel: 'Pontos principais',
      exampleLabel: 'Em uso',
      tipLabel: 'Lembre-se',
      practiceLead: 'Pronto para praticar? Jogue o exercício deste tópico.',
      practiceCta: (title) => `Praticar ${title}`,
      backToLibrary: 'Voltar à biblioteca de gramática'
    },
    entries: {
      'passe-compose': {
        title: 'Passé composé',
        summary: 'O passado concluído: avoir ou être no presente, seguido de um particípio passado.',
        example: 'Hier, j’ai fini mon livre.',
        exampleTranslation: 'Ontem eu terminei meu livro.',
        level: 'A2',
        pattern: 'sujeito + avoir / être + particípio passado',
        points: [
          'A maioria dos verbos usa avoir: j’ai fini, tu as mangé.',
          'Verbos de movimento e reflexivos usam être, e o particípio concorda: elle est allée, nous nous sommes levés.',
          'O particípio dos verbos em -er termina em -é: parler → parlé.'
        ],
        tip: 'Pergunte quem pratica a ação e se o verbo é um dos verbos com être antes de montar a frase.'
      },
      imparfait: {
        title: 'Imparfait',
        summary: 'O passado do cenário: hábitos, descrições e ações que costumavam acontecer.',
        example: 'Quand j’étais petit, je lisais chaque soir.',
        exampleTranslation: 'Quando eu era pequeno, lia todas as noites.',
        level: 'A2',
        pattern: 'radical de nous no presente + -ais, -ais, -ait, -ions, -iez, -aient',
        points: [
          'Use para hábitos no passado: je lisais chaque soir.',
          'Use para descrever o cenário de uma história: il faisait beau.',
          'A única exceção é être: j’étais, tu étais, il était.'
        ],
        tip: 'Pense no imparfait como o cenário; o passé composé é o que aconteceu nele.'
      },
      'past-tense-mix': {
        title: 'Passé composé x imparfait',
        summary: 'Escolha o tempo perguntando se a ação é um evento concluído ou o cenário ao redor dele.',
        example: 'Je lisais quand le téléphone a sonné.',
        exampleTranslation: 'Eu estava lendo quando o telefone tocou.',
        level: 'B1',
        pattern: 'cenário no imparfait + acontecimento no passé composé',
        points: [
          'Use o imparfait para o que estava acontecendo ou costumava acontecer.',
          'Use o passé composé para a ação concluída que fez a história avançar.',
          'Palavras como quand, soudain e tout à coup costumam indicar o acontecimento concluído.'
        ],
        tip: 'Pergunte: isso é o cenário ou o acontecimento? O cenário fica no imparfait.'
      },
      'present-tense': {
        title: 'Presente',
        summary: 'Verbos regulares e irregulares comuns para o que acontece agora, hábitos e verdades gerais.',
        example: 'Nous prenons le café chaque matin.',
        exampleTranslation: 'Tomamos café todas as manhãs.',
        level: 'A1',
        pattern: 'sujeito + verbo no presente',
        points: [
          'Verbos regulares em -er perdem o -er e recebem -e, -es, -e, -ons, -ez, -ent.',
          'Use o presente para o que acontece agora, hábitos e verdades gerais.',
          'Irregulares comuns: être, avoir, aller, faire, prendre.'
        ],
        tip: 'A terminação -ent em ils parlent não se pronuncia; preste atenção ao radical.'
      },
      agreement: {
        title: 'Concordância dos adjetivos',
        summary: 'Os adjetivos acompanham o gênero e o número do substantivo, com algumas formas irregulares.',
        example: 'Une petite maison, des jardins fleuris.',
        exampleTranslation: 'Uma casinha, jardins floridos.',
        level: 'A1',
        pattern: 'substantivo + adjetivo (mesmo gênero e número)',
        points: [
          'A maioria dos adjetivos acrescenta -e no feminino e -s no plural: petite, petits, petites.',
          'Adjetivos terminados em -e não mudam no feminino: un livre utile, une idée utile.',
          'Formas irregulares: beau/belle, vieux/vieille, blanc/blanche.'
        ],
        tip: 'Encontre primeiro o substantivo e depois faça o adjetivo concordar em gênero e número.'
      },
      pronouns: {
        title: 'Pronomes',
        summary: 'Substitua pessoas e coisas por pronomes diretos, indiretos e tônicos.',
        example: 'Je le vois demain.',
        exampleTranslation: 'Eu o vejo amanhã.',
        level: 'A2',
        pattern: 'sujeito + pronome + verbo',
        points: [
          'Objetos diretos (le, la, les) substituem a coisa que recebe a ação: je le vois.',
          'Objetos indiretos (lui, leur) substituem à + pessoa: je lui parle.',
          'Pronomes tônicos (moi, toi, lui, elle, nous, vous, eux, elles) vêm depois de preposição ou sozinhos.'
        ],
        tip: 'Pergunte ao verbo “quem ou o quê?” para objeto direto e “a quem?” para objeto indireto.'
      }
    }
  },
  vocabulary: {
    breadcrumbPage: 'VOCABULÁRIO',
    eyebrow: 'BANCO DE PALAVRAS · A1–B1',
    titleLead: 'Biblioteca de',
    titleEmphasis: 'vocabulário.',
    lead: 'Reúna as palavras que você precisa para o francês do dia a dia. Explore um tema e depois pratique nos jogos.',
    sectionLead: 'Escolha um',
    sectionEmphasis: 'tema.',
    openCategory: (title) => `Abrir ${title}`,
    emptyTitle: 'As palavras estão a caminho.',
    emptyText: 'Esta categoria de vocabulário ainda está vazia. Volte em breve para novas listas e práticas.',
    backToVocabulary: 'Voltar ao vocabulário',
    categories: {
      'everyday-life': {
        title: 'Dia a dia',
        description: 'Palavras úteis para rotinas, tarefas e os pequenos momentos do dia.'
      },
      'food-and-drink': {
        title: 'Comida e bebida',
        description: 'Peça, cozinhe e fale sobre o que está à mesa.'
      },
      travel: {
        title: 'Viagens',
        description: 'Circule, peça informações e aproveite bem a viagem.'
      },
      'home-and-family': {
        title: 'Casa e família',
        description: 'Palavras para as pessoas e os lugares que são próximos.'
      },
      'work-and-study': {
        title: 'Trabalho e estudo',
        description: 'Fale sobre projetos, horários e aprendizado.'
      },
      'nature-and-weather': {
        title: 'Natureza e clima',
        description: 'Descreva o céu, as estações e o mundo lá fora.'
      }
    }
  },
  placeholder: {
    panelTitle: 'Seu jogo vai ficar aqui.',
    panelText: 'Esta é uma página em branco, modelo para um futuro minijogo.'
  },
  notFound: {
    topic: 'Não encontramos esse tópico.',
    practice: 'Não encontramos esse exercício.',
    vocabulary: 'Não encontramos essa categoria de vocabulário.',
    libraryEntry: 'Não encontramos essa ficha de referência.',
    back: 'Voltar para a sala de prática',
    backVocabulary: 'Voltar ao vocabulário',
    backLibrary: 'Voltar à biblioteca de gramática'
  },
  catalog: {
    categories: {
      all: 'Todos os tópicos',
      pastTenses: 'Tempos do passado',
      verbForms: 'Formas verbais',
      grammar: 'Gramática'
    },
    topics: {
      'passe-compose': {
        title: 'Passé composé',
        description: 'Fale de ações concluídas com avoir, être e particípios passados.'
      },
      imparfait: {
        title: 'Imparfait',
        description: 'Descreva hábitos do passado e monte o pano de fundo de uma história.'
      },
      'past-tense-mix': {
        title: 'Passé composé x imparfait',
        description: 'Escolha entre os dois tempos do passado conforme a história se desenrola.'
      },
      'present-tense': {
        title: 'Presente',
        description: 'Pratique a conjugação de verbos franceses do dia a dia no presente.'
      },
      agreement: {
        title: 'Concordância dos adjetivos',
        description: 'Faça os adjetivos concordarem com os substantivos em gênero e número.'
      },
      pronouns: {
        title: 'Pronomes',
        description: 'Use pronomes para substituir substantivos e evitar repetições.'
      }
    },
    games: {
      'passe-compose': {
        title: 'O passé composé',
        description: 'Reconstrua o dia de ontem com avoir, être e um particípio passado.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-match': {
        title: 'Complete o dia de ontem',
        description: 'Arraste cada verbo no passé composé para a frase em que ele se encaixa.',
        level: 'A2 · 4 MIN'
      }
    }
  },
  common: {
    breadcrumb: 'Trilha de navegação',
    practiceRoom: 'SALA DE PRÁTICA',
    seeHowItWent: 'Ver meu resultado',
    check: 'Verificar',
    checkAgain: 'Verificar de novo',
    practiceAgain: 'Praticar de novo',
    backToTopic: (topic) => `Voltar para ${topic}`,
    backLink: (topic) => `← Voltar para ${topic}`,
    newBadge: 'Novo',
    openCard: (title, isNew) => `Abrir ${title}${isNew ? ', Novo' : ''}`,
    results: {
      firstTry: 'De primeira',
      withHint: 'Com dica',
      toReview: 'Para revisar'
    }
  },
  passeCompose: {
    eyebrow: 'TEMPOS DO PASSADO · A2',
    titleLead: 'O',
    titleEmphasis: 'passé composé',
    lead: 'Reconstrua o dia de ontem. Cada frase está sem o verbo: escolha o sujeito com o auxiliar certo (avoir ou être) e depois o particípio passado que combina.',
    steps: {
      read: 'Leia a frase em inglês.',
      fill: 'Toque em duas peças, na ordem, para preencher as lacunas.',
      check: 'Verifique. Se errar, você ganha uma dica e outra chance.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    progress: (index, total) => `Frase ${index} de ${total}`,
    promptLabel: 'Em francês, por favor',
    subjectHelper: 'sujeito + auxiliar',
    pastParticiple: 'particípio passado',
    blank: (position, label) => `Lacuna ${position}: ${label}`,
    removeTile: (tile) => `Remover ${tile}`,
    wordTiles: 'Peças com palavras',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Troque uma peça e verifique de novo.',
    correctLabel: '✓ Très bien!',
    revealedLabel: 'Esta é a frase certa:',
    fallbackHint: 'Comece pelo sujeito e o verbo auxiliar, depois acrescente o particípio passado.',
    nextSentence: 'Próxima frase',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Você montou ${total} ${total === 1 ? 'frase' : 'frases'}: ${first} de primeira${second > 0 ? ` e ${second} depois de uma dica` : ''}. Aqui estão todas juntas.`
  },
  passeComposeMatch: {
    eyebrow: 'TEMPOS DO PASSADO · A2',
    titleLead: 'Complete',
    titleEmphasis: 'o dia de ontem',
    lead: 'Algumas frases perderam os verbos, e alguns verbos no passé composé estão esperando um lugar. Dois ou três deles são pegadinhas.',
    steps: {
      drag: 'Arraste cada verbo para a frase em que ele se encaixa. Se preferir, toque em um verbo e depois em uma lacuna.',
      change: 'Mudou de ideia? Arraste um verbo já colocado para outra lacuna ou de volta para o banco.',
      check: 'Quando todas as lacunas estiverem preenchidas, verifique. Se errar, você ganha uma dica e outra chance.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    bankLeft: (count) => `Banco de verbos · ${count === 1 ? 'falta' : 'faltam'} ${count}`,
    selected: (tile) => `Agora toque em uma lacuna para colocar ${tile}.`,
    bankInstruction: 'Arraste um verbo ou toque nele e depois em uma lacuna.',
    bankLabel: 'Banco de verbos',
    bankEmpty: 'Todos os verbos já encontraram seu lugar.',
    blankWithTile: (tile, position) => `${tile}, lacuna ${position}`,
    blank: (position) => `Lacuna ${position}`,
    tryAgain: 'tente de novo',
    dropHere: 'solte aqui',
    hintLabel: 'Dica:',
    answerShown: 'Resposta certa:',
    inPlace: (count) => `✳ ${count} no lugar certo.`,
    needsLook: (count) => `${count} ainda ${count === 1 ? 'precisa' : 'precisam'} de ajuste; veja as dicas embaixo de cada frase.`,
    keepGoing: 'Preencha as lacunas que faltam e verifique de novo.',
    allComplete: '✓ Todas as frases estão completas.',
    allCompleteDetail: 'Cada verbo está no lugar certo.',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Você colocou ${total} ${total === 1 ? 'verbo' : 'verbos'}: ${first} de primeira${second > 0 ? ` e ${second} depois de uma dica` : ''}. Aqui estão as frases, todas juntas.`
  }
};