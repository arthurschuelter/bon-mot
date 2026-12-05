import type { Messages } from './types';

export const pt: Messages = {
  meta: {
    title: 'Bon Mot — Prática de francês, um joguinho de cada vez',
    description: 'Um pouco de prática de gramática francesa faz toda a diferença. Explore minijogos curtos sobre tempos passados e muito mais.'
  },
  language: {
    label: 'Idioma'
  },
  sidebar: {
    homeLabel: 'Início do Bon Mot',
    sectionLabel: 'SEU ESPAÇO',
    mainNavigation: 'Navegação principal',
    practiceRoom: 'Sala de prática',
    grammarLibrary: 'Biblioteca de gramática',
    streakTitle: 'Petit à petit',
    streakText: 'Um pouco a cada dia.',
    greeting: 'Olá!',
    learningSpace: 'Seu espaço de aprendizado'
  },
  home: {
    breadcrumbSection: 'SEU ESPAÇO',
    breadcrumbPage: 'SALA DE PRÁTICA',
    dailyNote: 'Um novo começo, todos os dias',
    eyebrow: 'SEU ATELIER DE FRANCÊS',
    titleLead: 'Faça do francês',
    titleEmphasis: 'sua segunda natureza.',
    description: 'Escolha um tópico de gramática francesa e pratique com um jogo curto.',
    browseTopics: 'Explorar tópicos',
    heroLabel: 'Ilustração de prática de francês',
    chooseLead: 'Escolha um',
    chooseEmphasis: 'tópico.',
    categoriesLabel: 'Categorias de tópicos',
    topicCount: (count) => `${count} ${count === 1 ? 'jogo' : 'jogos'}`,
    footerMade: 'Feito por amor às',
    footerEmphasis: 'palavras.',
    footerProgress: 'Seu progresso, no seu ritmo'
  },
  topic: {
    noGamesLead: 'Nenhum jogo disponível ainda.',
    noGamesEmphasis: 'Volte em breve!',
    chooseLead: 'Escolha um',
    chooseEmphasis: 'jogo.'
  },
  placeholder: {
    panelTitle: 'Seu jogo vai ficar aqui.',
    panelText: 'Este é um modelo de página em branco para um futuro minijogo.'
  },
  notFound: {
    topic: 'Não encontramos esse tópico.',
    practice: 'Não encontramos essa prática.',
    back: 'Voltar para a sala de prática'
  },
  catalog: {
    categories: {
      all: 'Todos os tópicos',
      pastTenses: 'Tempos passados',
      verbForms: 'Formas verbais',
      grammar: 'Gramática'
    },
    topics: {
      'passe-compose': {
        title: 'Passé composé',
        description: 'Fale sobre ações concluídas com avoir, être e particípios passados.'
      },
      imparfait: {
        title: 'Imparfait',
        description: 'Descreva hábitos do passado e prepare o cenário de uma história.'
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
        description: 'Combine adjetivos e substantivos em gênero e número.'
      },
      pronouns: {
        title: 'Pronomes',
        description: 'Use pronomes para substituir substantivos e evitar repetições.'
      }
    },
    games: {
      'passe-compose': {
        title: 'O passé composé',
        description: 'Monte frases sobre ontem com avoir, être e um particípio passado.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-match': {
        title: 'Complete o passado',
        description: 'Arraste cada verbo no passé composé para a frase certa.',
        level: 'A2 · 4 MIN'
      }
    }
  },
  common: {
    breadcrumb: 'Trilha de navegação',
    practiceRoom: 'SALA DE PRÁTICA',
    seeHowItWent: 'Ver como foi',
    check: 'Verificar',
    checkAgain: 'Verificar de novo',
    practiceAgain: 'Praticar de novo',
    backToTopic: (topic) => `Voltar para ${topic}`,
    backLink: (topic) => `← Voltar para ${topic}`,
    newBadge: 'Novo',
    openCard: (title, isNew) => `Abrir ${title}${isNew ? ', Novo' : ''}`,
    results: {
      firstTry: 'Primeira tentativa',
      withHint: 'Com uma dica',
      toReview: 'Para revisar'
    }
  },
  passeCompose: {
    eyebrow: 'TEMPOS PASSADOS · A2',
    titleLead: 'O',
    titleEmphasis: 'passé composé',
    lead: 'Monte frases sobre ontem. Cada frase está sem o verbo: escolha o sujeito com o auxiliar certo, avoir ou être, e depois o particípio passado adequado.',
    steps: {
      read: 'Leia a frase em inglês.',
      fill: 'Toque em duas peças para preencher as lacunas, na ordem.',
      check: 'Verifique. Um erro rende uma dica e uma segunda tentativa.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    progress: (index, total) => `Frase ${index} de ${total}`,
    promptLabel: 'Em francês, por favor',
    subjectHelper: 'sujeito + auxiliar',
    pastParticiple: 'particípio passado',
    blank: (position, label) => `Lacuna ${position}: ${label}`,
    removeTile: (tile) => `Remover ${tile}`,
    wordTiles: 'Peças de palavras',
    hintLabel: '✳ Ainda não.',
    hintText: 'Troque uma peça e verifique de novo.',
    correctLabel: '✓ Muito bem!',
    revealedLabel: 'Aqui está a frase:',
    fallbackHint: 'Comece pelo sujeito e seu verbo auxiliar, depois acrescente o particípio passado.',
    nextSentence: 'Próxima frase',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Muito bem!',
    doneLead: (total, first, second) =>
      `Você montou ${total} ${total === 1 ? 'frase' : 'frases'}: ${first} na primeira tentativa${second > 0 ? `, ${second} depois de uma dica` : ''}. Aqui estão todas.`
  },
  passeComposeMatch: {
    eyebrow: 'TEMPOS PASSADOS · A2',
    titleLead: 'Complete',
    titleEmphasis: 'o passado',
    lead: 'Algumas frases estão sem seus verbos, e alguns verbos no passé composé esperam para ser colocados. Alguns deles estão errados de propósito.',
    steps: {
      drag: 'Arraste cada verbo para a frase certa. Você também pode tocar em um verbo e depois em uma lacuna.',
      change: 'Mude de ideia à vontade: arraste um verbo colocado para outra lacuna ou de volta para o banco.',
      check: 'Verifique quando todas as lacunas estiverem preenchidas. Os erros rendem uma dica e uma segunda tentativa.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    bankLeft: (count) => `Banco de verbos · ${count} restante${count === 1 ? '' : 's'}`,
    selected: (tile) => `Agora toque em uma lacuna para ${tile}.`,
    bankInstruction: 'Arraste um verbo ou toque nele e depois em uma lacuna.',
    bankLabel: 'Banco de verbos',
    bankEmpty: 'Todos os verbos encontraram um lugar.',
    blankWithTile: (tile, position) => `${tile}, lacuna ${position}`,
    blank: (position) => `Lacuna ${position}`,
    tryAgain: 'tente de novo',
    dropHere: 'solte aqui',
    hintLabel: 'Dica:',
    answerShown: 'Resposta mostrada:',
    inPlace: (count) => `✳ ${count} no lugar.`,
    needsLook: (count) => `${count} ${count === 1 ? 'precisa' : 'precisam'} de outra olhada; as dicas estão embaixo de cada frase.`,
    keepGoing: 'Preencha as lacunas restantes e verifique de novo.',
    allComplete: '✓ Todas as frases completas.',
    allCompleteDetail: 'Cada verbo está no lugar certo.',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Muito bem!',
    doneLead: (total, first, second) =>
      `Você colocou ${total} ${total === 1 ? 'verbo' : 'verbos'}: ${first} na primeira tentativa${second > 0 ? `, ${second} depois de uma dica` : ''}. Aqui estão as frases.`
  }
};
