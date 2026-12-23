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
      theoryLabel: 'Referência completa',
      practiceLead: 'Pronto para praticar? Explore os jogos deste tópico.',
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
          'A maioria dos verbos usa avoir. Um conjunto limitado de verbos de movimento e mudança de estado, além de todos os pronominais, usa être.',
          'Com être, o particípio concorda com o sujeito. Com avoir, ele concorda apenas com um objeto direto colocado antes do verbo.',
          'Particípios regulares terminam em -é, -i ou -u; os irregulares precisam ser memorizados.'
        ],
        tip: 'Pergunte quem pratica a ação e se o verbo é um dos verbos com être, depois verifique a concordância com o sujeito ou com um objeto anterior.',
        theory: [
          {
            id: 't01',
            title: 'O que é o passé composé',
            blocks: [
              { type: 'paragraph', text: 'O passé composé é a forma usual de falar de acontecimentos passados concluídos no francês do dia a dia. Ele tem duas partes:' },
              { type: 'paragraph', text: 'auxiliar (avoir ou être, no presente) + particípio passado' },
              { type: 'paragraph', text: 'Uma forma em francês pode corresponder a várias em inglês:' },
              {
                type: 'table',
                headers: ['Francês', 'Possíveis equivalentes em inglês'],
                rows: [['J’ai fini.', 'I finished. / I have finished. / I did finish.']]
              }
            ]
          },
          {
            id: 't02',
            title: 'Particípios passados regulares',
            blocks: [
              {
                type: 'table',
                headers: ['Terminação do infinitivo', 'Terminação do particípio', 'Exemplo'],
                rows: [
                  ['-er', '-é', 'chanter → chanté (cantado)'],
                  ['-ir', '-i', 'dormir → dormi (dormiu)'],
                  ['-re', '-u', 'répondre → répondu (respondeu)']
                ]
              }
            ]
          },
          {
            id: 't03',
            title: 'Conjugando com avoir',
            blocks: [
              { type: 'paragraph', text: 'A maioria dos verbos usa avoir.' },
              {
                type: 'table',
                headers: ['Sujeito', 'avoir', 'Exemplo com regarder'],
                rows: [
                  ['je', 'ai', 'j’ai regardé'],
                  ['tu', 'as', 'tu as regardé'],
                  ['il / elle / on', 'a', 'il a regardé'],
                  ['nous', 'avons', 'nous avons regardé'],
                  ['vous', 'avez', 'vous avez regardé'],
                  ['ils / elles', 'ont', 'ils ont regardé']
                ]
              },
              { type: 'paragraph', text: 'Com avoir, o particípio não concorda com o sujeito: elle a chanté, ils ont chanté.' },
              { type: 'heading', text: 'Concordância com objeto direto anteposto' },
              { type: 'paragraph', text: 'O particípio concorda em gênero e número com o objeto direto somente se esse objeto vier antes do verbo.' },
              {
                type: 'table',
                headers: ['Objeto depois do verbo (sem concordância)', 'Objeto antes do verbo (com concordância)'],
                rows: [
                  ['J’ai acheté une robe.', 'Je l’ai achetée.'],
                  ['Tu as écrit les cartes.', 'Les cartes que tu as écrites.']
                ]
              },
              {
                type: 'table',
                headers: ['Objeto direto', 'Acrescentado ao particípio'],
                rows: [
                  ['masculino singular', 'nada'],
                  ['feminino singular', '-e'],
                  ['masculino plural', '-s (nada se já terminar em -s)'],
                  ['feminino plural', '-es']
                ]
              }
            ]
          },
          {
            id: 't04',
            title: 'Particípios passados irregulares',
            blocks: [
              { type: 'paragraph', text: 'É preciso memorizá-los.' },
              {
                type: 'table',
                headers: ['Infinitivo', 'Significado', 'Particípio passado'],
                rows: [
                  ['avoir', 'ter', 'eu'],
                  ['être', 'ser, estar', 'été'],
                  ['faire', 'fazer', 'fait'],
                  ['dire', 'dizer', 'dit'],
                  ['écrire', 'escrever', 'écrit'],
                  ['conduire', 'dirigir', 'conduit'],
                  ['mettre', 'colocar', 'mis'],
                  ['prendre', 'pegar, tomar', 'pris'],
                  ['apprendre', 'aprender', 'appris'],
                  ['comprendre', 'entender, compreender', 'compris'],
                  ['boire', 'beber', 'bu'],
                  ['lire', 'ler', 'lu'],
                  ['voir', 'ver', 'vu'],
                  ['savoir', 'saber', 'su'],
                  ['pouvoir', 'poder', 'pu'],
                  ['vouloir', 'querer', 'voulu'],
                  ['devoir', 'dever, ter que', 'dû'],
                  ['falloir', 'ser necessário', 'fallu'],
                  ['pleuvoir', 'chover', 'plu'],
                  ['plaire', 'agradar', 'plu'],
                  ['recevoir', 'receber', 'reçu'],
                  ['vivre', 'viver', 'vécu'],
                  ['suivre', 'seguir', 'suivi'],
                  ['rire', 'rir', 'ri'],
                  ['ouvrir', 'abrir', 'ouvert'],
                  ['offrir', 'oferecer', 'offert'],
                  ['peindre', 'pintar', 'peint'],
                  ['craindre', 'temer', 'craint'],
                  ['acquérir', 'adquirir', 'acquis'],
                  ['naître', 'nascer', 'né'],
                  ['mourir', 'morrer', 'mort']
                ]
              }
            ]
          },
          {
            id: 't05',
            title: 'Conjugando com être',
            blocks: [
              { type: 'paragraph', text: 'Um conjunto limitado de verbos, muitos descrevendo movimento ou mudança de estado, usa être. Todos os verbos pronominais também usam (veja T07).' },
              {
                type: 'table',
                headers: ['Verbo', 'Significado', 'Particípio passado'],
                rows: [
                  ['aller', 'ir', 'allé'],
                  ['venir', 'vir', 'venu'],
                  ['arriver', 'chegar', 'arrivé'],
                  ['partir', 'sair', 'parti'],
                  ['entrer', 'entrar', 'entré'],
                  ['sortir', 'sair', 'sorti'],
                  ['monter', 'subir', 'monté'],
                  ['descendre', 'descer', 'descendu'],
                  ['naître', 'nascer', 'né'],
                  ['mourir', 'morrer', 'mort'],
                  ['rester', 'ficar', 'resté'],
                  ['tomber', 'cair', 'tombé'],
                  ['rentrer', 'voltar para casa', 'rentré'],
                  ['retourner', 'voltar', 'retourné'],
                  ['revenir', 'voltar, regressar', 'revenu'],
                  ['devenir', 'tornar-se', 'devenu']
                ]
              },
              { type: 'paragraph', text: 'O particípio concorda com o sujeito:' },
              {
                type: 'table',
                headers: ['Sujeito', 'Exemplo'],
                rows: [
                  ['masculino singular', 'Paul est parti.'],
                  ['feminino singular', 'Julie est partie.'],
                  ['masculino ou plural misto', 'Paul et Julie sont partis.'],
                  ['feminino plural', 'Julie et Anne sont parties.']
                ]
              }
            ]
          },
          {
            id: 't06',
            title: 'Verbos que podem usar avoir ou être',
            blocks: [
              { type: 'paragraph', text: 'sortir, rentrer, monter, descendre, retourner e passer usam avoir quando têm objeto direto. O significado muda, e aplica-se a regra de concordância com avoir.' },
              {
                type: 'table',
                headers: ['Verbo', 'Com être (sem objeto direto)', 'Com avoir (objeto direto)'],
                rows: [
                  ['sortir', 'Elle est sortie. (Ela saiu.)', 'Elle a sorti le chien. (Ela levou o cachorro para passear.)'],
                  ['rentrer', 'Il est rentré tard. (Ele voltou tarde para casa.)', 'Il a rentré les chaises. (Ele trouxe as cadeiras para dentro.)'],
                  ['monter', 'Nous sommes montés. (Nós subimos.)', 'Nous avons monté les valises. (Nós subimos as malas.)'],
                  ['descendre', 'Ils sont descendus. (Eles desceram.)', 'Ils ont descendu la poubelle. (Eles desceram a lixeira.)'],
                  ['retourner', 'Je suis retourné à Lyon. (Eu voltei para Lyon.)', 'J’ai retourné la crêpe. (Eu virei a panqueca.)'],
                  ['passer', 'Elle est passée chez moi. (Ela passou na minha casa.)', 'Elle a passé un mois à Nice. (Ela passou um mês em Nice.)']
                ]
              }
            ]
          },
          {
            id: 't07',
            title: 'Verbos pronominais',
            blocks: [
              { type: 'paragraph', text: 'Verbos pronominais sempre usam être. O pronome vem antes do auxiliar.' },
              {
                type: 'table',
                headers: ['Sujeito', 'se lever (levantar-se)'],
                rows: [
                  ['je', 'me suis levé(e)'],
                  ['tu', 't’es levé(e)'],
                  ['il / elle', 's’est levé / levée'],
                  ['nous', 'nous sommes levé(e)s'],
                  ['vous', 'vous êtes levé(e)(s)'],
                  ['ils / elles', 'se sont levés / levées']
                ]
              },
              { type: 'heading', text: 'Concordância' },
              {
                type: 'table',
                headers: ['Caso', 'Concordância', 'Exemplo'],
                rows: [
                  ['O pronome é objeto direto, ou o verbo existe principalmente na forma pronominal', 'Sim, com o sujeito', 'Elle s’est levée. Elles se sont souvenues de moi.'],
                  ['Um objeto direto vem depois do verbo', 'Não', 'Elle s’est lavé les mains.'],
                  ['O pronome é objeto indireto (se parler, se téléphoner, s’écrire)', 'Não', 'Ils se sont parlé.'],
                  ['se faire + infinitivo', 'Não', 'Elle s’est fait couper les cheveux.']
                ]
              },
              { type: 'paragraph', text: 'Verbos recíprocos seguem a mesma regra: ils se sont vus (voir quelqu’un), mas ils se sont téléphoné (téléphoner à quelqu’un).' }
            ]
          },
          {
            id: 't08',
            title: 'Negativas',
            blocks: [
              { type: 'paragraph', text: 'ne / n’ e pas envolvem o auxiliar. Com verbos pronominais, ne vem antes do pronome.' },
              {
                type: 'examples',
                items: [
                  { french: 'Je n’ai pas compris.', translation: 'Não entendi.' },
                  { french: 'Elle n’est pas venue.', translation: 'Ela não veio.' },
                  { french: 'Nous ne nous sommes pas levés tôt.', translation: 'Não nos levantamos cedo.' }
                ]
              }
            ]
          },
          {
            id: 't09',
            title: 'Perguntas',
            blocks: [
              {
                type: 'table',
                headers: ['Método', 'Com avoir ou être', 'Com verbo pronominal'],
                rows: [
                  ['Intonação', 'Tu as mangé ?', 'Tu t’es reposé ?'],
                  ['Est-ce que', 'Est-ce que tu as mangé ?', 'Est-ce que tu t’es reposé ?'],
                  ['Inversão', 'As-tu mangé ?', 'T’es-tu reposé ?']
                ]
              }
            ]
          },
          {
            id: 'cinema',
            title: 'Vocabulário: no cinema',
            blocks: [
              {
                type: 'table',
                headers: ['Francês', 'Português'],
                rows: [
                  ['un film', 'um filme'],
                  ['une séance', 'uma sessão'],
                  ['un billet', 'um ingresso'],
                  ['un écran', 'uma tela'],
                  ['le réalisateur, la réalisatrice', 'diretor, diretora'],
                  ['l’acteur, l’actrice', 'ator, atriz'],
                  ['le scénario', 'o roteiro'],
                  ['la bande-annonce', 'o trailer'],
                  ['en version originale', 'na versão original'],
                  ['les sous-titres (m.)', 'as legendas']
                ]
              }
            ]
          }
        ]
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
      },
      'passe-compose-fill': {
        title: 'Complete o verbo',
        description: 'Digite o auxiliar e o particípio passado para completar cada frase.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-choice': {
        title: 'Avoir ou être?',
        description: 'Escolha a forma certa do auxiliar nas frases que aceitam os dois.',
        level: 'A2 · 3 MIN'
      },
      'passe-compose-translate': {
        title: 'Traduza o dia de ontem',
        description: 'Transforme frases do dia a dia em inglês no passé composé.',
        level: 'A2 · 5 MIN'
      },
      'passe-compose-halves': {
        title: 'Ligue as metades',
        description: 'Una cada verbo no passé composé à metade que completa a frase.',
        level: 'A2 · 3 MIN'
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
  },
  passeComposeFill: {
    eyebrow: 'TEMPOS DO PASSADO · A2',
    titleLead: 'Complete',
    titleEmphasis: 'o verbo',
    lead: 'Cada frase está sem o verbo no passé composé. Leia a frase em francês, confira o infinitivo entre parênteses e digite o auxiliar e o particípio passado na lacuna.',
    steps: {
      read: 'Leia a frase e o infinitivo entre parênteses.',
      type: 'Digite a forma no passé composé na lacuna.',
      check: 'Verifique. Se errar, você ganha uma dica e outra chance.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    progress: (index, total) => `Frase ${index} de ${total}`,
    promptLabel: 'Coloque o verbo no passé composé',
    answerLabel: (position) => `Passé composé da frase ${position}`,
    placeholder: 'Forma no passé composé',
    inversionNote: 'Use a inversão nesta pergunta.',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Altere sua resposta e verifique de novo.',
    correctLabel: '✓ Très bien!',
    revealedLabel: 'Esta é a frase:',
    fallbackHint: 'Escolha o auxiliar, monte o particípio passado e confira a concordância.',
    nextSentence: 'Próxima frase',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Você completou ${total} ${total === 1 ? 'frase' : 'frases'}: ${first} de primeira${second > 0 ? ` e ${second} depois de uma dica` : ''}. Aqui estão todas juntas.`,
    hints: {
      avoirEr: 'Verbo regular em -er com avoir: escolha a forma de avoir no presente e mantenha o particípio terminado em -é. Com avoir, ele não concorda com o sujeito.',
      avoirIrRe: 'Verbo regular em -ir ou -re com avoir: escolha a forma de avoir no presente e o particípio regular (-i ou -u). Com avoir, ele não concorda com o sujeito.',
      irregularParticiple: 'Particípio irregular: consulte a lista T04 na biblioteca e acrescente a forma de avoir no presente. Com avoir, o particípio não concorda com o sujeito.',
      avoirNegation: 'A negação envolve o auxiliar: ne / n’ + avoir + pas + particípio passado. O particípio não muda conforme o sujeito.',
      etreAgreement: 'Este verbo usa être. Escolha a forma de être no presente e faça o particípio concordar com o sujeito em gênero e número.',
      etreInversion: 'Use a inversão com être: auxiliar + hífen + pronome sujeito. Depois faça o particípio concordar com o sujeito.',
      pronominalAgreement: 'Verbos pronominais usam être, com o pronome reflexivo antes do auxiliar. Aqui o pronome é objeto direto, então o particípio concorda com o sujeito.',
      pronominalNoAgreement: 'Verbos pronominais usam être, com o pronome reflexivo antes do auxiliar. Aqui o pronome é indireto ou um objeto direto vem depois, então o particípio não concorda.',
      pronominalNegation: 'Com verbo pronominal, ne / n’ vem antes do pronome reflexivo e pas depois do auxiliar. O pronome é objeto direto, então o particípio concorda.'
    }
  },
  passeComposeTranslate: {
    eyebrow: 'TEMPOS DO PASSADO · A2',
    titleLead: 'Traduza',
    titleEmphasis: 'o dia de ontem',
    lead: 'Leia a frase em inglês e digite sua tradução em francês. Use o passé composé, observe o auxiliar e confira a concordância com être e verbos pronominais.',
    steps: {
      read: 'Leia a frase em inglês e note quem pratica a ação.',
      type: 'Digite a frase completa em francês no passé composé.',
      check: 'Verifique. Se errar, você ganha uma dica e outra chance.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    progress: (index, total) => `Frase ${index} de ${total}`,
    promptLabel: 'Em francês, por favor',
    answerLabel: (position) => `Tradução em francês da frase ${position}`,
    placeholder: 'Escreva em francês…',
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Ajuste sua frase e verifique de novo.',
    correctLabel: '✓ Très bien!',
    revealedLabel: 'Uma tradução correta:',
    fallbackHint: 'Escolha o auxiliar, monte o particípio passado e confira a concordância.',
    nextSentence: 'Próxima frase',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Você traduziu ${total} ${total === 1 ? 'frase' : 'frases'}: ${first} de primeira${second > 0 ? ` e ${second} depois de uma dica` : ''}. Aqui estão todas juntas.`,
    hints: {
      avoirRegular: 'Use avoir no presente e o particípio passado. Com avoir, o particípio não concorda com o sujeito.',
      avoirIrregular: 'Use avoir no presente e consulte a lista de particípios irregulares na biblioteca. Sem concordância com o sujeito.',
      avoirAfterObject: 'Use avoir no presente. O objeto direto vem depois do verbo, então o particípio não concorda com o sujeito.',
      etreAgreement: 'Este verbo usa être no presente. Faça o particípio concordar com o sujeito em gênero e número.',
      pronominalAgreement: 'Verbo pronominal: pronome reflexivo + être, e o particípio concorda com o sujeito quando o pronome é objeto direto.',
      pronominalNoAgreement: 'Verbo pronominal: o pronome reflexivo é indireto ou um objeto direto vem depois, então o particípio não concorda.',
      negationEtre: 'Coloque ne … pas em volta do auxiliar. Com être, o particípio concorda com o sujeito.'
    }
  },
  passeComposeChoice: {
    eyebrow: 'TEMPOS DO PASSADO · A2',
    titleLead: 'Avoir ou',
    titleEmphasis: 'être ?',
    lead: 'Alguns verbos podem usar avoir ou être conforme a frase. Leia a linha, procure um objeto direto e escolha a forma que combina.',
    steps: {
      read: 'Leia a frase e procure um objeto direto.',
      choose: 'Escolha a forma com avoir ou être.',
      check: 'Verifique. Se errar, você ganha uma dica e outra chance.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    progress: (index, total) => `Frase ${index} de ${total}`,
    promptLabel: 'Qual forma completa a frase?',
    optionGroup: 'Opções de resposta',
    optionLabel: (sentence, option) => `${option} para ${sentence}`,
    hintLabel: '✳ Pas tout à fait.',
    hintText: 'Escolha de novo e verifique mais uma vez.',
    correctLabel: '✓ Très bien!',
    revealedLabel: 'Esta é a frase:',
    fallbackHint: 'Procure um objeto direto: com ele, use avoir; sem ele, o verbo usa être e concorda.',
    nextSentence: 'Próxima frase',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Você escolheu ${total} ${total === 1 ? 'forma' : 'formas'}: ${first} de primeira${second > 0 ? ` e ${second} depois de uma dica` : ''}. Aqui estão as frases, todas juntas.`,
    hints: {
      avoirDirectObject: 'O verbo tem objeto direto aqui, então usa avoir. Com avoir, o particípio não concorda com o sujeito.',
      etreNoObject: 'Não há objeto direto; o verbo descreve movimento ou mudança de lugar, então usa être e concorda com o sujeito.'
    }
  },
  passeComposeHalves: {
    eyebrow: 'TEMPOS DO PASSADO · A2',
    titleLead: 'Ligue',
    titleEmphasis: 'as metades',
    lead: 'Cinco inícios no passé composé esperam por seus finais. Escolha uma metade no banco e depois toque na frase que ela completa.',
    steps: {
      choose: 'Toque em uma metade no banco e depois na frase. Toque em uma metade colocada para devolvê-la.',
      change: 'Mude de ideia livremente, passando uma metade para outra frase.',
      check: 'Verifique quando todas as frases estiverem completas. Cada erro dá uma dica e outra chance.'
    },
    start: (count) => `Começar · ${count} ${count === 1 ? 'frase' : 'frases'}`,
    bankLeft: (count) => `Banco de metades · ${count === 1 ? 'falta' : 'faltam'} ${count}`,
    selected: (tile) => `Agora toque em uma frase para “${tile}”.`,
    bankInstruction: 'Toque em uma metade e depois na frase dela.',
    bankLabel: 'Banco de metades',
    bankEmpty: 'Cada metade já encontrou sua frase.',
    blankWithTile: (tile, position) => `${tile}, frase ${position}`,
    blank: (position) => `Final da frase ${position}`,
    tryAgain: 'tente de novo',
    dropHere: 'escolha uma metade',
    hintLabel: 'Dica:',
    answerShown: 'Resposta certa:',
    inPlace: (count) => `✳ ${count} no lugar certo.`,
    needsLook: (count) => `${count} ainda ${count === 1 ? 'precisa' : 'precisam'} de ajuste; veja as dicas embaixo de cada frase.`,
    keepGoing: 'Preencha as lacunas que faltam e verifique de novo.',
    allComplete: '✓ Todas as frases estão completas.',
    allCompleteDetail: 'Cada metade está no lugar certo.',
    doneEyebrow: 'PRÁTICA CONCLUÍDA',
    doneTitle: 'Bien joué.',
    doneLead: (total, first, second) =>
      `Você ligou ${total} ${total === 1 ? 'frase' : 'frases'}: ${first} de primeira${second > 0 ? ` e ${second} depois de uma dica` : ''}. Aqui estão todas juntas.`,
    hints: {
      boire: 'Boire (beber) combina com o que está no seu copo.',
      ecrire: 'Écrire (escrever) combina com algo que você envia ou lê.',
      conduire: 'Conduire (dirigir) combina com um veículo.',
      ouvrir: 'Ouvrir (abrir) combina com algo que pode ser aberto.',
      apprendre: 'Apprendre (aprender, saber de algo) combina com notícias.'
    }
  }
};