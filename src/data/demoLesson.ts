import { LessonDraft, LivingMemoryState, AvatarPostIt } from '../types/viva';

export const MASTER_AVATAR_FACILITATORS: AvatarPostIt[] = [
  // PESSOAL (2 dores, 2 aspirações)
  {
    id: 'av_d1',
    dimension: 'pessoal',
    kind: 'dor',
    text: 'Sente que preparar aula rouba tempo da rotina de gestão e acaba reaproveitando o mesmo PPT antigo.',
    origin: 'real',
    focus: true,
  },
  {
    id: 'av_d2',
    dimension: 'pessoal',
    kind: 'dor',
    text: 'Acha que precisa "virar pedagogo" para criar uma atividade boa e não sabe por onde começar.',
    origin: 'real',
    focus: false,
  },
  {
    id: 'av_a1',
    dimension: 'pessoal',
    kind: 'aspiracao',
    text: 'Montar aulas excelentes em menos tempo, com método simples que cabe na sua rotina.',
    origin: 'real',
    focus: true,
  },
  {
    id: 'av_a2',
    dimension: 'pessoal',
    kind: 'aspiracao',
    text: 'Sentir orgulho genuíno quando vê um aluno aplicando na ponta exatamente o que ensinou.',
    origin: 'real',
    focus: false,
  },

  // PROFISSIONAL (2 dores, 2 aspirações)
  {
    id: 'av_d3',
    dimension: 'profissional',
    kind: 'dor',
    text: 'Conta estudos de caso reais achando que a aula está "prática", mas na semana seguinte os alunos continuam errando o básico.',
    origin: 'real',
    focus: true,
  },
  {
    id: 'av_d4',
    dimension: 'profissional',
    kind: 'dor',
    text: 'Tem medo de abrir atividade prática e não dar tempo de passar todo o conteúdo técnico obrigatório.',
    origin: 'real',
    focus: true,
  },
  {
    id: 'av_a3',
    dimension: 'profissional',
    kind: 'aspiracao',
    text: 'Ser reconhecido como um facilitador que gera mudança real de resultado nas franquias, não apenas "boas palestras".',
    origin: 'real',
    focus: true,
  },
  {
    id: 'av_a4',
    dimension: 'profissional',
    kind: 'aspiracao',
    text: 'Dominar um roteiro replicável que transforma qualquer processo técnico em prática ativa em 30 minutos.',
    origin: 'real',
    focus: true,
  },

  // FÍSICA (2 dores, 2 aspirações)
  {
    id: 'av_d5',
    dimension: 'fisica',
    kind: 'dor',
    text: 'Termina 1h30 de Google Meet exausto, com a voz cansada de falar sozinho para uma tela cheia de câmeras fechadas.',
    origin: 'real',
    focus: false,
  },
  {
    id: 'av_d6',
    dimension: 'fisica',
    kind: 'dor',
    text: 'Fica tenso olhando o relógio, correndo com 50 slides nos últimos 15 minutos da aula.',
    origin: 'hipotese',
    focus: false,
  },
  {
    id: 'av_a5',
    dimension: 'fisica',
    kind: 'aspiracao',
    text: 'Sair da aula com energia alta porque a turma dividiu o protagonismo e o tempo fluiu com leveza.',
    origin: 'real',
    focus: false,
  },
  {
    id: 'av_a6',
    dimension: 'fisica',
    kind: 'aspiracao',
    text: 'Ter ritmo respirável: menos slides corridos e mais tempo de qualidade acompanhando a turma agir.',
    origin: 'real',
    focus: false,
  },

  // EMOCIONAL (2 dores, 2 aspirações)
  {
    id: 'av_d7',
    dimension: 'emocional',
    kind: 'dor',
    text: 'Medo de propor uma dinâmica e acontecer aquele silêncio constrangedor onde ninguém responde.',
    origin: 'real',
    focus: true,
  },
  {
    id: 'av_d8',
    dimension: 'emocional',
    kind: 'dor',
    text: 'Frustração ao ver elogios no NPS ("aula ótima!") mas perceber que nada mudou na prática da franquia.',
    origin: 'real',
    focus: false,
  },
  {
    id: 'av_a7',
    dimension: 'emocional',
    kind: 'aspiracao',
    text: 'Ter segurança emocional para fazer perguntas difíceis, segurar o silêncio e deixar o aluno pensar.',
    origin: 'real',
    focus: true,
  },
  {
    id: 'av_a8',
    dimension: 'emocional',
    kind: 'aspiracao',
    text: 'Sentir confiança de que a aula está redonda antes mesmo de abrir a sala no Google Meet.',
    origin: 'real',
    focus: false,
  },

  // RELACIONAMENTOS (2 dores, 2 aspirações)
  {
    id: 'av_d9',
    dimension: 'relacionamentos',
    kind: 'dor',
    text: 'Distância com a turma online: sensação de estar falando "para" os participantes e não "com" eles.',
    origin: 'real',
    focus: false,
  },
  {
    id: 'av_d10',
    dimension: 'relacionamentos',
    kind: 'dor',
    text: 'Sempre os mesmos 2 alunos falam enquanto o resto da turma fica mudo e desconectado.',
    origin: 'real',
    focus: false,
  },
  {
    id: 'av_a9',
    dimension: 'relacionamentos',
    kind: 'aspiracao',
    text: 'Criar troca real entre os participantes, onde aprendem uns com os outros em comunidade.',
    origin: 'real',
    focus: false,
  },
  {
    id: 'av_a10',
    dimension: 'relacionamentos',
    kind: 'aspiracao',
    text: 'Construir vínculo de parceria com a turma, sendo visto como mentor prático e próximo.',
    origin: 'real',
    focus: false,
  },
];

export const INITIAL_LIVING_MEMORY: LivingMemoryState = {
  version: 1,
  appliedLessonsCount: 0,
  recentMechanicsUsed: [],
  validatedObjectionsBank: [],
  mechanicScores: {},
  stylePreferences: [
    'Tom VIVA: direto, humano, confiante e sem corporativês.',
    'Slides limpos (máx. 50 palavras por tela); aprofundamento sempre nas Notas do Facilitador.',
  ],
  quarantineQueue: [],
};

export function createDemoLessonDraft(): LessonDraft {
  return {
    isSimulationMode: true,
    projectId: 'jornada',
    area: 'Formação de Facilitadores (Piloto Teste)',
    macrotemaTD:
      'Macrotema definido por T&D (Fernanda): Elevar o protagonismo real nas aulas da Universidade VIVA — sair de exposições e estudos de caso passivos para práticas onde o participante decide, produz e aplica.',
    topic:
      'Da Prática Passiva ao Protagonismo Real: como desenhar treinamentos práticos de verdade na Universidade VIVA',
    academyPreStudy:
      'Trilha prévia no VIVA Academy: vídeo curto sobre a diferença entre aula expositiva e aprendizagem ativa + conceitos básicos de Andragogia (não repetir definições teóricas ao vivo).',
    audioTranscript:
      'Áudio da Fernanda (simulação de entrada rápida): "O que eu mais vejo hoje é professor especialista trazendo um estudo de caso super legal, contando a história inteira do começo ao fim, mostrando como ele resolveu... e saindo achando que a aula foi prática! Só que o aluno só ficou ouvindo, igual a uma palestra. Eu quero virar essa chave: mostrar que estudo de caso passivo não gera protagonismo. Prática de verdade é quando o aluno precisa decidir, botar a mão na massa, testar, errar com segurança e sair com algo concreto que vai aplicar amanhã."',
    attachments: [
      {
        id: 'att_1',
        name: 'Diagnostico_Aulas_Jornada_Simulacao.pdf',
        kind: 'documento',
        sizeLabel: '420 KB',
        extractedSummary:
          'Observação interna: 70% das aulas revisadas usavam cases contados pelo instrutor, sem momento estruturado de decisão ou produção pelos participantes.',
      },
      {
        id: 'att_2',
        name: 'Audio_Briefing_Fernanda_2m15s.m4a',
        kind: 'audio',
        sizeLabel: '1.8 MB',
        extractedSummary:
          'Foco principal extraído: quebrar a ilusão da "prática passiva" e ensinar um método simples em passos para transformar qualquer bloco expositivo em atividade de protagonismo real.',
      },
    ],

    // 01 ROMA (Método DSA: Destino Simples e Atrativo — NUNCA o veículo!)
    romaInitialIntent:
      'Quero virar a chave dos professores internos para que parem de fazer "prática passiva" (onde só contam estudos de caso) e passem a fazer os alunos participarem e aplicarem de verdade.',
    romaFromState: 'falar sozinho contando cases para uma turma passiva que nada aplica depois',
    romaToState: 'ver os alunos decidindo, praticando e aplicando na rotina da franquia já no dia seguinte',
    romaOpportunity: 'Dobrar a aplicação real na ponta sem precisar alongar a carga horária',
    romaRefined:
      'Fazer os participantes saírem aplicando na rotina da franquia já no dia seguinte — sem falar sozinho para uma turma passiva.',
    romaAcceptedRefinement: true,

    // 02 Avatar (10 dores + 10 aspirações)
    avatarDemographics:
      'Especialistas e gestores internos da franqueadora (Vendas, Marketing, Produção, Pós-Vendas, GP) que facilitam aulas além da rotina diária.',
    avatarMainComplaint:
      '"Eu preparo um super material com casos reais da VIVA, falo por 1 hora, pergunto se tem dúvida, ninguém abre a câmera — e depois na prática eles continuam fazendo do jeito antigo."',
    avatarPostIts: MASTER_AVATAR_FACILITATORS.map((p) => ({ ...p })),

    // 03 Objeções (Árvore de Objeções VIVA: Como chega [vermelho] -> 1ª pessoa [verde] + Timing)
    objections: [
      {
        id: 'obj_1',
        rawSymptom: 'Eu já faço aula prática porque trago vários estudos de caso reais da rede.',
        objection: '"Tenho medo de estar sendo injustiçado porque eu já preparo cases reais e achei que isso bastava para ser prático."',
        situation: 'Ao montar os slides, o especialista narra o problema e a solução pronta sem transferir nenhuma decisão para a turma.',
        origin: 'real',
        type: 'universal',
        timing: 'plantada',
      },
      {
        id: 'obj_2',
        rawSymptom: 'Se eu colocar 30 minutos de atividade, não vai dar tempo de passar todo o conteúdo técnico.',
        objection: '"Tenho medo de cortar slides, abrir espaço para a turma e faltar tempo para ensinar o que é obrigatório da minha área."',
        situation: 'Quando o professor tenta encaixar todo o manual na aula ao vivo em vez de deixar a base conceitual no VIVA Academy.',
        origin: 'real',
        type: 'contexto',
        timing: 'antecipada',
      },
      {
        id: 'obj_3',
        rawSymptom: 'No online ninguém liga a câmera nem abre o microfone quando peço participação.',
        objection: '"Tenho medo de propor uma atividade no Google Meet, ficar um silêncio constrangedor e eu perder o controle da aula."',
        situation: 'Quando a interação é feita com pergunta vaga ("Alguém quer comentar?") sem tarefa estruturada em trios ou voto.',
        origin: 'real',
        type: 'persona',
        timing: 'antecipada',
      },
    ],

    validation1Approved: true,

    // 04 Conteúdo
    knowledgeTopics: [
      'A armadilha da "prática passiva": por que ouvir um estudo de caso ainda é palestra',
      'Os 3 sinais de uma prática ativa de verdade (Decisão · Produção concreta · Feedback com critério)',
      'Método dos 3 Cortes: como encurtar teoria (que já está no Academy) para abrir espaço aos 30 min de protagonismo',
      'Como conduzir prática no Google Meet sem silêncio constrangedor (instrução clara, tempo curto, grupos pequenos e debriefing)',
    ],
    stepsToRoma: [
      {
        id: 'st_1',
        title: 'Diagnosticar onde o aluno virou espectador',
        detail: 'Aplicar o "Teste dos 10 Minutos": se o aluno só escutou ou anotou, o bloco é passivo — mesmo com case real.',
      },
      {
        id: 'st_2',
        title: 'Interromper o caso no ponto de decisão',
        detail: 'Em vez de contar o final da história, parar no dilema real e transferir a escolha para a turma antes da explicação.',
      },
      {
        id: 'st_3',
        title: 'Definir um produto mínimo observável',
        detail: 'Garantir que em 15–30 min o aluno produza algo concreto (uma decisão justificada, um checklist, uma fala simulada ou um plano).',
      },
      {
        id: 'st_4',
        title: 'Fechar com debriefing e primeira ação de 48h',
        detail: 'Perguntar o que funcionou, corrigir desvios sem punir e amarrar o primeiro passo aplicável na rotina real.',
      },
    ],
    evidences: [
      {
        id: 'ev_1',
        text: 'Comparação interna observada em aulas da rede: blocos com decisão guiada em grupos geram muito mais perguntas específicas e retenção do que 40 minutos de exposição de cases.',
        sourceLabel: 'Observação interna T&D (simulação piloto)',
      },
      {
        id: 'ev_2',
        text: 'Antes × Depois real de um slide de estudo de caso: cortando 2 parágrafos da "solução pronta" e colocando uma escolha A/B com justificativa de 5 min.',
        sourceLabel: 'Exemplo prático de redesenho',
      },
    ],
    noEvidenceAvailable: false,
    commonMistakes: [
      'Contar o estudo de caso inteiro (problema + solução) e chamar isso de "momento prático".',
      'Fazer dinâmica solta só para "quebrar gelo", sem conexão com a ROMA e sem debriefing.',
      'Fazer perguntas abertas genéricas ("Alguém quer comentar?") e, após 3 segundos de silêncio, responder a própria pergunta.',
      'Repetir ao vivo todo o conteúdo introdutório que o participante já viu no VIVA Academy.',
    ],

    // 05 Gatilhos e Narrativa
    whyNow:
      'Porque os especialistas da VIVA estão ganhando autonomia para criar suas próprias aulas e a rede precisa de treinamentos que mudem o comportamento na ponta — não apenas slides bonitos.',
    proofsData:
      'Diagnóstico interno das aulas da Jornada mostra que a maioria dos facilitadores já traz casos reais, mas ainda concentra mais de 80% do tempo de fala no professor.',
    noProofData: false,
    realStory:
      'Um especialista preparou 45 slides com 3 cases incríveis de franquias. No final, todos elogiaram no chat ("aula sensacional!"), mas na semana seguinte a equipe de suporte recebeu exatamente as mesmas dúvidas básicas — porque ninguém tinha treinado a decisão na hora.',
    noRealStory: false,
    credibilitySource:
      'Repertório pedagógico da Universidade VIVA, princípios de Andragogia/6Ds e vivência direta acompanhando turmas de novos franqueados e eventos da rede.',
    desiredFeelings: [
      'Virada de chave ("agora fez sentido!")',
      'Protagonismo e autonomia',
      'Segurança para testar sem medo de errar',
    ],
    keyShift:
      'Estudo de caso onde só o professor fala é palestra disfarçada. Prática de verdade só existe quando o aluno toma decisão, produz algo e recebe devolutiva.',

    // 06 Metodologias Educacionais
    realApplicationSituations:
      'Na hora de planejar e conduzir sua próxima aula ao vivo da Jornada (1h30 no Google Meet) ou oficina presencial da Universidade VIVA.',
    challengeTypes: ['Criar plano ou solução prática', 'Resolver problema real'],
    practicalExperiences: ['Oficina de redesenho mão na massa', 'Estudo de caso interativo (com decisão)'],
    interactionModes: ['Duplas ou trios (salas simultâneas)', 'Individual + troca comentada na plenária'],
    learningEvidence:
      'Cada trio entrega 1 bloco de "prática passiva" redesenhado em atividade ativa de 15–30 min (dilema, tarefa do aluno, tempo e pergunta de debriefing).',
    resourceLimitations: [
      'Tempo enxuto (90 min totais)',
      'Turma online no Google Meet (risco de câmeras fechadas)',
      'Sem ferramentas pagas extras (usar Meet, chat, quadro simples)',
    ],
    resourceLimitationsNote: 'Usar apenas Google Meet (salas simultâneas + chat) e um cartão simples editável.',
    selectedMechanicAltIndex: 0,

    validation2Approved: true,

    // 07 Roteiro
    mandatorySequence:
      'Abrir provocando o mito do "estudo de caso passivo" antes de mostrar qualquer conceito; garantir 30 min intactos para a Cirurgia de Aula em trios.',
    fixedTimings: 'Total obrigatório de 90 min (50 min conteúdo/interação + 30 min prática + 10 min dúvidas e fechamento).',
    facilitators: [
      {
        id: 'fac_1',
        name: 'Fernanda (T&D · Universidade VIVA)',
        role: 'Condução principal, mediação das salas e debriefing final',
      },
    ],
    conductionGuidance:
      'Usar o tom de voz VIVA (direto, humano, sem academicês). Dar o exemplo na própria condução: nunca falar mais de 10 minutos seguidos sem acionar a turma.',
    timelineBlocks: [],

    validation3Approved: false,

    // 08 Materiais
    mandatoryElements: [
      'Quadro comparativo: Prática Passiva × Prática Ativa de Verdade',
      'Os 4 Passos até a ROMA em fluxo visual',
      'Cartão da Atividade (Cirurgia de Aula) pronto para projetar',
    ],
    mandatoryElementsNote: 'Seguir rigorosamente a paleta oficial do Brandbook VIVA (#FC5B00, #1A1A1A, #FAF8F5).',
    complementaryMaterials: ['Checklist prático de bolso', 'Canvas / modelo editável para usar na aula'],
    materialRestrictions: 'Zero parede de texto nos slides; todo detalhamento de fala vai no Roteiro do Facilitador e nas Notas do Apresentador.',

    // Fase 4 (Caixinhas 9 & 10)
    postLessonTranscript:
      '[00:08] Facilitadora pergunta: "Quem aqui já deu um case incrível e depois o aluno errou igual?" — 14 respostas no chat em 20 segundos.\n[00:34] Dúvida recorrente do Marcos (Vendas): "E quando a turma tem 40 pessoas no Meet, como dar feedback sem estourar o tempo?"\n[00:52] Salas simultâneas de Cirurgia de Aula: trios engajaram muito na parte de cortar slides, mas 2 grupos demoraram 6 min extras para escolher qual caso redesenhar.\n[01:21] Fechamento: 100% dos participantes escreveram no chat qual bloco da próxima aula vão transformar em atividade ativa nas próximas 48h.',
    postLessonNps: '9.4 / 10 (18 respostas · 94% marcaram "saiu pronto para aplicar amanhã")',
    postLessonChatQuestions:
      '- Como fazer prática ativa com turmas grandes (35+ pessoas) no Google Meet?\n- Posso usar enquete rápida no meio da explicação ou só nos 30 min finais?\n- O que faço se um grupo da sala simultânea travar e ficar em silêncio?',
    postLessonKpiNote:
      'Nas 3 aulas seguintes da Jornada ministradas pelos participantes, o tempo médio de protagonismo dos alunos subiu de 12% para 38% da aula.',
    facilitatorQuickCheck: {
      timeWorked: 'apertado',
      activityEngaged: 'alto',
      mainAdjustment: 'Já entregar o caso passivo pronto para cada trio (economiza 6 min de escolha nas salas).',
    },
    phase4Analyzed: false,
    academyCuts: [],
    improvements: [],
  };
}

export function createCleanLessonDraft(): LessonDraft {
  return {
    isSimulationMode: false,
    projectId: 'jornada',
    area: '',
    macrotemaTD: '',
    topic: '',
    academyPreStudy: '',
    audioTranscript: '',
    attachments: [],
    romaInitialIntent: '',
    romaFromState: '',
    romaToState: '',
    romaOpportunity: '',
    romaRefined: '',
    romaAcceptedRefinement: false,
    avatarDemographics: '',
    avatarMainComplaint: '',
    avatarPostIts: (['pessoal', 'profissional', 'fisica', 'emocional', 'relacionamentos'] as const).flatMap((dim, di) => [
      { id: `c_d_${di}_1`, dimension: dim, kind: 'dor', text: '', origin: 'hipotese', focus: false },
      { id: `c_d_${di}_2`, dimension: dim, kind: 'dor', text: '', origin: 'hipotese', focus: false },
      { id: `c_a_${di}_1`, dimension: dim, kind: 'aspiracao', text: '', origin: 'hipotese', focus: false },
      { id: `c_a_${di}_2`, dimension: dim, kind: 'aspiracao', text: '', origin: 'hipotese', focus: false },
    ]),
    objections: [],
    validation1Approved: false,
    knowledgeTopics: [],
    stepsToRoma: [],
    evidences: [],
    noEvidenceAvailable: false,
    commonMistakes: [],
    whyNow: '',
    proofsData: '',
    noProofData: false,
    realStory: '',
    noRealStory: false,
    credibilitySource: '',
    desiredFeelings: [],
    keyShift: '',
    realApplicationSituations: '',
    challengeTypes: [],
    practicalExperiences: [],
    interactionModes: [],
    learningEvidence: '',
    resourceLimitations: [],
    resourceLimitationsNote: '',
    selectedMechanicAltIndex: 0,
    validation2Approved: false,
    mandatorySequence: '',
    fixedTimings: '',
    facilitators: [],
    conductionGuidance: '',
    timelineBlocks: [],
    validation3Approved: false,
    mandatoryElements: [],
    mandatoryElementsNote: '',
    complementaryMaterials: [],
    materialRestrictions: '',
    postLessonTranscript: '',
    postLessonNps: '',
    postLessonChatQuestions: '',
    postLessonKpiNote: '',
    facilitatorQuickCheck: { timeWorked: null, activityEngaged: null, mainAdjustment: '' },
    phase4Analyzed: false,
    academyCuts: [],
    improvements: [],
  };
}
