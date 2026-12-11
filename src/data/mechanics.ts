import { PedagogicalMechanic } from '../types/viva';

/**
 * Catálogo de Mecânicas Pedagógicas da Plataforma VIVA
 * Abstrai a lógica dos 14 padrões (P01-P14) e das práticas A01-A36
 * em mecânicas 100% ATIVAS traduzidas para a realidade da Universidade VIVA.
 * Regra do Manual: nunca exibir códigos internos (Axx/Fxx) para os alunos.
 */
export const PEDAGOGICAL_MECHANICS: PedagogicalMechanic[] = [
  {
    id: 'mec_cirurgia_ativa',
    name: 'Cirurgia de Aula: Do Passivo ao Protagonismo',
    sourceRef: 'P02 + P05 + A05/A19 traduzidos para oficina de redesenho',
    pureLogic:
      'Pegar um artefato real imperfeito (ex.: bloco expositivo ou caso passivo), diagnosticar em grupo onde o aluno ficou espectador e reconstruir em 15 minutos com decisão e produto concreto.',
    vivaTranslation:
      'Em trios no Google Meet, os participantes recebem um trecho real de "prática passiva" (onde o professor só conta um estudo de caso) e aplicam o Método dos 3 Cortes para transformá-lo em 1 atividade onde o aluno decide, produz e recebe feedback.',
    bestForChallenges: ['Criar plano ou solução prática', 'Resolver problema real'],
    bestForExperiences: ['Oficina de redesenho mão na massa', 'Estudo de caso interativo (com decisão)'],
    modalities: ['online', 'presencial', 'hibrida'],
    durationMinutes: 30,
    energyLevel: 'alta',
    protagonismLevel: 'ativo_criacao',
    evidenceProduced: '1 bloco de aula redesenhado contendo: dilema inicial, tarefa concreta do aluno, tempo e pergunta de debriefing.',
    steps: [
      '0-3 min · Contextualização e regra de ouro: dividir em trios e entregar 1 cenário real de "estudo de caso passivo" (onde o instrutor falava 20 min sobre um caso).',
      '3-18 min · Mão na massa em salas simultâneas: cada trio preenche o Cartão de Virada Ativa (1. Qual decisão o aluno vai tomar? 2. O que vai produzir em 10 min? 3. Que feedback vai receber?).',
      '18-26 min · Galeria rápida (2 trios apresentam em 2 min cada + colegas comentam no chat o que aplicariam amanhã).',
      '26-30 min · Debriefing guiado: conectar o antes × depois com a ROMA da aula.',
    ],
    debriefingQuestions: [
      'O que mudou na energia do grupo quando vocês saíram de "ouvir o caso" para "reconstruir a atividade"?',
      'Qual foi a parte mais difícil de cortar da explicação do professor para dar espaço ao aluno?',
      'Qual trecho da sua próxima aula você já consegue operar amanhã com esse mesmo modelo?',
    ],
    antiPassiveWarning:
      'Não deixe o facilitador resolver o primeiro exemplo por completo antes dos grupos: mostre só o critério em 2 minutos e deixe a turma testar.',
    status: 'aplicado',
    efficacyScore: 86,
  },
  {
    id: 'mec_duelo_cenarios',
    name: 'Duelo de Cenários com Escolha Forçada',
    sourceRef: 'P01 + P05 + P12 + A25/A26 traduzidos para decisão ao vivo',
    pureLogic:
      'Contrastar dois cenários igualmente plausíveis (sem alternativa óbvia), forçar posicionamento individual antes da discussão, debater critérios e entregar feedback explicativo não punitivo.',
    vivaTranslation:
      'Apresentar 2 conduções reais de um mesmo tema (Cenário A: "Case contado pelo professor + perguntas abertas no final" × Cenário B: "Caso interrompido no dilema + votação + defesa em dupla"). Turma vota, justifica no chat/microfone e constrói os critérios de protagonismo.',
    bestForChallenges: ['Tomar decisões em cenário ambíguo', 'Compreender e aplicar conceitos'],
    bestForExperiences: ['Duelo de cenários (decisão ativa)', 'Estudo de caso interativo (com decisão)'],
    modalities: ['online', 'presencial', 'hibrida'],
    durationMinutes: 30,
    energyLevel: 'alta',
    protagonismLevel: 'ativo_decisao',
    evidenceProduced: 'Escolha posicionada + justificativa baseada em 3 critérios objetivos de aprendizagem ativa.',
    steps: [
      '0-5 min · Apresentação dos 2 cenários plausíveis (sem revelar qual é "o certo").',
      '5-10 min · Voto individual obrigatório (enquete ou chat) + escolha de 1 frase-justificativa.',
      '10-20 min · Defesa cruzada em duplas/grupos: quem votou A conversa com quem votou B para listar riscos ocultos de cada escolha.',
      '20-30 min · Síntese com feedback não punitivo ("O que cada escolha gera na prática?") + tabela de critérios para levar.',
    ],
    debriefingQuestions: [
      'O que quase enganou vocês no Cenário A a ponto de parecer "prático"?',
      'Como o fato de votar antes mudou o nível de atenção na explicação seguinte?',
      'Onde na sua próxima aula existe um dilema real que pode virar escolha forçada em vez de slide expositivo?',
    ],
    antiPassiveWarning:
      'Garanta que os dois cenários sejam realistas e tentadores — se um for caricatura absurda, o aluno não pensa de verdade.',
    status: 'validado',
    efficacyScore: 91,
  },
  {
    id: 'mec_simulacao_hotseat',
    name: 'Simulação ao Vivo + Feedback de Critério (Micro-Ensaio)',
    sourceRef: 'P02 + P03 + P12 + A33 traduzidos para role-play seguro',
    pureLogic:
      'Treinar comportamento real em ambiente seguro com papéis claros, tempo cronometrado e devolutiva estruturada por observadores com checklist.',
    vivaTranslation:
      'Em trios (Facilitador · Participante cético · Observador com Checklist), cada pessoa testa por 4 minutos como abrir uma atividade prática no Google Meet sem perder o controle do tempo e sem dar a resposta pronta.',
    bestForChallenges: ['Comunicar, conduzir ou negociar', 'Executar processo com autonomia'],
    bestForExperiences: ['Simulação / Role-play com feedback', 'Exercício guiado com checklist'],
    modalities: ['online', 'presencial', 'hibrida'],
    durationMinutes: 30,
    energyLevel: 'alta',
    protagonismLevel: 'ativo_execucao',
    evidenceProduced: 'Execução observável de uma condução ativa de 4 min + checklist preenchido pelo par com 1 ponto forte e 1 ajuste.',
    steps: [
      '0-4 min · Combinados de segurança emocional e entrega do Checklist de 4 sinais de protagonismo.',
      '4-20 min · 2 rodadas rápidas em trios (4 min de condução + 3 min de feedback pelo checklist, trocando papéis).',
      '20-26 min · Colheita na plenária: quais falas travaram a turma e quais destravaram a participação imediatamente?',
      '26-30 min · Compromisso individual de 1 frase de abertura prática para usar na próxima entrega.',
    ],
    debriefingQuestions: [
      'Qual foi a sensação de ficar 10 segundos em silêncio esperando o aluno pensar, sem resgatar dando a resposta?',
      'Que sinal do checklist fez mais diferença na resposta do "participante cético"?',
      'O que você vai ajustar na sua condução logo nos primeiros 5 minutos da próxima aula?',
    ],
    antiPassiveWarning:
      'Nunca faça simulação apenas com 1 voluntário no palco enquanto 30 pessoas assistem: use trios simultâneos para 100% da turma agir.',
    status: 'aplicado',
    efficacyScore: 88,
  },
  {
    id: 'mec_laboratorio_checklist',
    name: 'Laboratório Guiado + Caça-Erros com Checklist',
    sourceRef: 'P05 + P09 + P10 + A32/A35 traduzidos para execução operacional',
    pureLogic:
      'Demonstrar o padrão mínimo rapidamente, desafiar o grupo a encontrar falhas ocultas em um modelo real e validar a execução com checklist aplicável no dia seguinte.',
    vivaTranslation:
      'O facilitador demonstra em 5 minutos a estrutura de uma prática ativa de 30 min; em seguida, os participantes entram no Laboratório Caça-Erros para identificar 4 armadilhas de "prática passiva disfarçada" em um plano real e saem com um Checklist de Bolso validado.',
    bestForChallenges: ['Executar processo com autonomia', 'Resolver problema real'],
    bestForExperiences: ['Exercício guiado com checklist', 'Oficina de redesenho mão na massa'],
    modalities: ['online', 'presencial', 'hibrida'],
    durationMinutes: 30,
    energyLevel: 'media',
    protagonismLevel: 'ativo_execucao',
    evidenceProduced: '4 armadilhas diagnosticadas com correção proposta + Checklist de Bolso personalizado para a própria área.',
    steps: [
      '0-5 min · Demonstração objetiva dos 4 ingredientes de uma prática ativa real.',
      '5-17 min · Caça-Erros em duplas: analisar 1 roteiro de aula com 4 armadilhas ocultas e marcar como corrigir cada uma.',
      '17-24 min · Conferência interativa: cada dupla defende 1 erro encontrado; facilitador valida e explica o porquê.',
      '24-30 min · Cada participante adapta 1 item do Checklist de Bolso para a realidade da sua próxima aula.',
    ],
    debriefingQuestions: [
      'Qual das 4 armadilhas é a mais comum nos treinamentos da sua área hoje?',
      'Qual item do checklist você sente que vai economizar mais tempo de preparo?',
      'Quando você vai passar o checklist na sua próxima apresentação?',
    ],
    antiPassiveWarning:
      'O erro precisa ser descoberto pela turma antes do gabarito: segure a ansiedade de apontar as falhas antes do tempo acabar.',
    status: 'aplicado',
    efficacyScore: 84,
  },
  {
    id: 'mec_bingo_mitos_gamificado',
    name: 'Arena Gamificada: Mito × Prática Real (com Debriefing)',
    sourceRef: 'P04 + P07 + A07/A13/A28 traduzidos para gamificação com propósito',
    pureLogic:
      'Usar mecânica lúdica (rodadas curtas, pontos por justificativa — não só sorte/acerto — e cooperação) como gatilho para quebrar crenças e construir repertório coletivo.',
    vivaTranslation:
      'Rodadas rápidas de "Mito ou Prática Ativa?" com pontuação por equipes baseada na qualidade da adaptação sugerida (ex.: "Trazer 1 estudo de caso real torna minha aula prática" → equipe precisa defender por que pode ser passivo e propor a virada em 60s).',
    bestForChallenges: ['Compreender e aplicar conceitos', 'Comunicar, conduzir ou negociar'],
    bestForExperiences: ['Dinâmica gamificada com debriefing', 'Duelo de cenários (decisão ativa)'],
    modalities: ['online', 'presencial', 'hibrida'],
    durationMinutes: 30,
    energyLevel: 'alta',
    protagonismLevel: 'ativo_decisao',
    evidenceProduced: 'Argumentação oral/escrita quebrando 5 mitos + 1 micro-adaptação ativa criada por rodada.',
    steps: [
      '0-4 min · Regras claras: pontos só contam quando a equipe explica o "porquê" e propõe uma ação concreta do aluno.',
      '4-22 min · 4 rodadas relâmpago (4 min cada) com afirmações polêmicas reais dos professores + placar transparente.',
      '22-27 min · Rodada bônus colaborativa: equipe líder ajuda as demais a melhorar 1 ideia de prática.',
      '27-30 min · Debriefing: o que a pontuação despertou e qual mito caiu hoje?',
    ],
    debriefingQuestions: [
      'Qual afirmação gerou mais debate e por quê?',
      'Se tirássemos os pontos e mantivéssemos só a pergunta, o engajamento seria igual? O que isso ensina sobre desenho de aula?',
      'Qual mito você nunca mais vai repetir ao planejar seu próximo treinamento?',
    ],
    antiPassiveWarning:
      'Gamificação sem critério de aprendizagem vira entretenimento vazio: pontue a justificativa e a aplicabilidade, não velocidade pura.',
    status: 'planejado',
    efficacyScore: 79,
  },
];
