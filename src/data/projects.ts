import { ProjectConfig } from '../types/viva';

export const VIVA_BRAND = {
  orange: '#FC5B00',
  orangeDark: '#C84500',
  ink: '#1A1A1A',
  gray: '#75767A',
  cream: '#FAF8F5',
  white: '#FFFFFF',
  promise: 'Da formação à formatura, VIVA a melhor fase da sua vida.',
  voicePillars: ['Confiante', 'Inspiradora', 'Autêntica', 'Humana'],
  voiceRules: [
    'Falar como gente: direta, clara e presente, sem corporativês nem formalidade engessada.',
    'Falar de transformação, autonomia e conquista — não apenas de processos isolados ou listas de slides.',
    'Tratar segurança como liberdade para executar com confiança na ponta.',
    'Nunca inventar números, casos, depoimentos ou políticas internas não fornecidos pelo professor.',
  ],
};

export const PROJECTS_CATALOG: ProjectConfig[] = [
  {
    id: 'jornada',
    name: 'Jornada de Novos Franqueados',
    shortName: 'Jornada de Novos Franqueados',
    audience: 'Novos franqueados de unidades novas e ativas (2 turmas/ano · 19 aulas ao vivo)',
    durationLabel: '90 min por aula ao vivo (50 min conteúdo/interação + 30 min prática ativa + 10 min dúvidas/fechamento)',
    durationMinutes: 90,
    modality: 'Híbrida (pré-estudo VIVA Academy + aula online ao vivo no Google Meet + TNF)',
    narrative:
      'Contexto universitário da Universidade VIVA: trajetória de aprendizagem, trilhas, desafios práticos, autonomia de gestão e conexão com a rede.',
    structureHint: 'Ciclo: Estudo prévio (Academy) → Aula ao vivo → Prática ativa (30 min) → Primeira ação prática',
    areas: [
      'Modelo de Negócios',
      'Marketing',
      'Vendas',
      'Fornecedores',
      'Gestão de Pessoas',
      'Pós-Vendas · Atendimento',
      'Pós-Vendas · Produção',
      'Pós-Vendas · Relacionamento',
      'Treinamento e Desenvolvimento',
    ],
    deliverables: [
      'PPT pronto (.pptx no padrão VIVA)',
      'Plano de Aula (arquivo final)',
      'Roteiro do Facilitador',
      'Guia de Atividade Executável (30 min)',
      'Avaliação / Material de apoio (quando aplicável)',
    ],
    mandatoryRules: [
      'Evitar repetição desnecessária do pré-estudo do VIVA Academy.',
      'Respeitar a referência de 90 min (50 min conteúdo/interação + 30 min prática ativa + 10 min dúvidas/fechamento).',
      'Explicitar ROMA, passo a passo claro e primeira ação prática no encerramento.',
    ],
    academyAvoidOverlap: true,
    gamificationMandatory: false,
    timelineTemplate: [
      { label: 'Acolhida + Quebra-gelo + Combinados + Objetivo', minutes: 10, type: 'abertura' },
      { label: 'Conteúdo (Conceito · Detalhamento · Solução)', minutes: 40, type: 'conteudo' },
      { label: 'Prática Ativa + Rodada de aprendizados', minutes: 30, type: 'atividade' },
      { label: 'Tira-dúvidas + Próximo passo prático', minutes: 10, type: 'fechamento' },
    ],
  },
  {
    id: 'master_connect',
    name: 'Master Connect',
    shortName: 'Master Connect',
    audience: 'Rockets e Experts (colaboradores de Vendas e Pós-Vendas)',
    durationLabel: '2 dias · 8 horas totais (4h Vendas + 4h Pós-Vendas)',
    durationMinutes: 60,
    modality: 'Online ao vivo · Alta interatividade',
    narrative:
      'Diretrizes do ano, fortalecimento cultural de Vendas e Pós-Vendas, conexão e programas Lançando Foguetes e Mestres da Jornada.',
    structureHint: 'Ritmo dinâmico, trocas reais e gamificação obrigatória com debriefing',
    areas: ['Vendas (Rockets)', 'Pós-Vendas (Experts)', 'Cultura e Tendências'],
    deliverables: [
      'PPT pronto (.pptx no padrão do evento)',
      'Cronograma com minutagem por momento',
      'Roteiro dos Apresentadores',
      'Roteiro Técnico Exclusivo da Produção',
      'Briefing de Vídeos (vinhetas e transições)',
    ],
    mandatoryRules: [
      'Gamificação e dinâmicas de alta interatividade são obrigatórias.',
      'Separar sempre o roteiro dos apresentadores do roteiro técnico da produção.',
    ],
    academyAvoidOverlap: false,
    gamificationMandatory: true,
    timelineTemplate: [
      { label: 'Vinheta + Gancho de alto impacto + ROMA', minutes: 8, type: 'abertura' },
      { label: 'Diretrizes + Passo a passo aplicado', minutes: 22, type: 'conteudo' },
      { label: 'Dinâmica Gamificada ao vivo + Ranking/Debriefing', minutes: 22, type: 'atividade' },
      { label: 'Encerramento + Primeira Ação na rotina', minutes: 8, type: 'fechamento' },
    ],
  },
  {
    id: 'conviva',
    name: 'CONVIVA',
    shortName: 'CONVIVA',
    audience: 'Todos os colaboradores da rede VIVA',
    durationLabel: '3 dias (26h) · Arena temática: referência 20 min / Palco principal: 40 min',
    durationMinutes: 20,
    modality: 'Presencial · Palco Principal ou Arena Temática',
    narrative:
      'Cultura, pertencimento, protagonismo, boas práticas da rede e inspiração orientada a resultados.',
    structureHint: 'Fala direta de palco/arena: abertura memorável, virada de chave, caso real e ação imediata',
    areas: ['Arena Temática (20 min)', 'Palco Principal', 'Boas Práticas da Rede', 'Cultura e Liderança'],
    deliverables: [
      'PPT pronto (.pptx no modelo oficial do evento)',
      'Briefing de Vídeos (vinhetas e transições)',
      'Roteiro Técnico para a Equipe de Produção',
    ],
    mandatoryRules: [
      'Alta densidade visual e texto mínimo nos slides (padrão palco/arena).',
      'Manter foco total em protagonismo, pertencimento e aplicação prática.',
    ],
    academyAvoidOverlap: false,
    gamificationMandatory: false,
    timelineTemplate: [
      { label: 'Abertura de palco + Pergunta provocativa + ROMA', minutes: 3, type: 'abertura' },
      { label: 'Virada de chave + Caso real + Passos', minutes: 11, type: 'conteudo' },
      { label: 'Interação relâmpago com a plateia', minutes: 4, type: 'atividade' },
      { label: 'Fechamento inspirador + Primeira Ação', minutes: 2, type: 'fechamento' },
    ],
  },
  {
    id: 'tnf',
    name: 'Treinamento Presencial de Novos Franqueados (TNF)',
    shortName: 'TNF Presencial',
    audience: 'Novos franqueados da Jornada (imersão presencial integrada)',
    durationLabel: 'Presencial · Duração personalizável',
    durationMinutes: 120,
    modality: 'Presencial',
    narrative:
      'Mão na massa com autonomia operacional: aplicar processos reais da franquia sem repetir teoria do Academy.',
    structureHint: 'Demonstração real + Laboratório presencial em grupos + Debriefing + Checklist de campo',
    areas: [
      'Cultura e Modelo de Negócio',
      'Marketing',
      'Vendas e Negociação',
      'Pós-Vendas e Produção',
      'Operação de Eventos',
    ],
    deliverables: [
      'PPT pronto (.pptx no padrão VIVA)',
      'Plano de Aula (arquivo final)',
      'Roteiro do Facilitador',
      'Guia de Atividades Presenciais',
    ],
    mandatoryRules: [
      'Privilegiar prática presencial e simulação real; nunca repetir o Academy.',
      'Conectar a prática à operação real de eventos e à vivência do baile.',
    ],
    academyAvoidOverlap: true,
    gamificationMandatory: false,
    timelineTemplate: [
      { label: 'Acolhida + Contexto real + ROMA', minutes: 15, type: 'abertura' },
      { label: 'Demonstração prática + Passos essenciais', minutes: 35, type: 'conteudo' },
      { label: 'Oficina presencial mão na massa', minutes: 55, type: 'atividade' },
      { label: 'Colheita + Checklist + Primeira Ação', minutes: 15, type: 'fechamento' },
    ],
  },
  {
    id: 'outro',
    name: 'Outros',
    shortName: 'Outros',
    audience: 'Público definido livremente pelo facilitador',
    durationLabel: 'Formato flexível (padrão sugerido: 90 min — ajustável no roteiro)',
    durationMinutes: 90,
    modality: 'Online ao vivo ou Presencial (flexível)',
    narrative:
      'Treinamento avulso, piloto, oficina interna ou capacitação sob demanda fora dos programas fixos.',
    structureHint: 'Abertura com ROMA → Passos essenciais → Prática ativa real → Fechamento com primeira ação',
    areas: [
      'Treinamento e Desenvolvimento',
      'Gestão de Pessoas',
      'Vendas',
      'Pós-Vendas',
      'Marketing',
      'Operação e Processos',
      'Liderança',
    ],
    deliverables: [
      'PPT pronto (.pptx no padrão VIVA)',
      'Plano de Aula (arquivo final)',
      'Roteiro do Facilitador',
      'Guia de Atividade Executável',
      'Roteiro Técnico (Produção)',
      'Checklist / Material de apoio',
      'Avaliação / Pesquisa de feedback',
      'Briefing de Vídeo',
    ],
    mandatoryRules: [
      'Manter protagonismo real do participante (prática ativa onde o aluno decide, testa ou produz).',
      'Respeitar o limite visual de slides limpos (aprofundamento sempre no roteiro do facilitador).',
    ],
    academyAvoidOverlap: false,
    gamificationMandatory: false,
    timelineTemplate: [
      { label: 'Acolhida + Contexto + ROMA', minutes: 10, type: 'abertura' },
      { label: 'Passos essenciais + Demonstração', minutes: 35, type: 'conteudo' },
      { label: 'Prática ativa mão na massa + Debriefing', minutes: 35, type: 'atividade' },
      { label: 'Dúvidas + Feedback + Primeira ação', minutes: 10, type: 'fechamento' },
    ],
  },
  {
    id: 'master_plan',
    name: 'Master Plan',
    shortName: 'Master Plan (Pendente)',
    audience: 'Franqueados (Dias 1 e 2 do ciclo conjunto com o Master Connect)',
    durationLabel: '2 dias · estrutura pedagógica a definir',
    durationMinutes: 90,
    modality: 'A definir pela VIVA',
    narrative: 'Definições pendentes — a IA não presume regras antes da configuração oficial.',
    structureHint: 'Projeto cadastrado como pendente conforme diretriz oficial',
    areas: ['Estrutura em definição'],
    deliverables: ['A definir'],
    mandatoryRules: ['Não presumir formato, duração ou entregáveis até validação oficial.'],
    academyAvoidOverlap: false,
    gamificationMandatory: false,
    pendingDefinition: true,
    timelineTemplate: [
      { label: 'Bloco inicial (a definir)', minutes: 90, type: 'conteudo' },
    ],
  },
];

export const DIMENSION_META: Record<
  'pessoal' | 'profissional' | 'fisica' | 'emocional' | 'relacionamentos',
  { label: string; dorHint: string; aspiracaoHint: string; accent: string }
> = {
  pessoal: {
    label: 'Pessoal',
    dorHint: 'O que pesa na rotina, no tempo ou no senso de realização pessoal?',
    aspiracaoHint: 'Que liberdade, orgulho ou equilíbrio pessoal deseja conquistar?',
    accent: '#FC5B00',
  },
  profissional: {
    label: 'Profissional',
    dorHint: 'O que trava o desempenho, a autoridade ou os resultados no trabalho?',
    aspiracaoHint: 'Que domínio, reconhecimento ou resultado profissional quer alcançar?',
    accent: '#1A1A1A',
  },
  fisica: {
    label: 'Física',
    dorHint: 'O que gera cansaço, desgaste de voz/energia, sobrecarga ou falta de ritmo?',
    aspiracaoHint: 'Que leveza, energia e sustentabilidade física deseja na execução?',
    accent: '#C84500',
  },
  emocional: {
    label: 'Emocional',
    dorHint: 'Que medo, insegurança, frustração ou ansiedade aparece nesse tema?',
    aspiracaoHint: 'Que segurança emocional, confiança e tranquilidade quer sentir?',
    accent: '#5B4B8A',
  },
  relacionamentos: {
    label: 'Relacionamentos',
    dorHint: 'Que atrito, silêncio, falta de conexão ou ruído acontece com a turma/equipe/clientes?',
    aspiracaoHint: 'Que nível de conexão, troca genuína e parceria quer viver com o grupo?',
    accent: '#0E7490',
  },
};

export const CHALLENGE_OPTIONS = [
  'Criar plano ou solução prática',
  'Executar processo com autonomia',
  'Tomar decisões em cenário ambíguo',
  'Resolver problema real',
  'Comunicar, conduzir ou negociar',
  'Compreender e aplicar conceitos',
];

export const EXPERIENCE_OPTIONS = [
  'Oficina mão na massa (construir ou testar algo na hora)',
  'Simulação na prática (testar uma situação real e receber retorno)',
  'Análise de cenários reais (o grupo decide o que faria)',
  'Exercício guiado com checklist',
  'Jogo ou desafio em equipe com rodada de aprendizados',
  'Estudo de caso interativo (o grupo resolve antes da resposta)',
];

export const INTERACTION_OPTIONS = [
  'Mesas / grupos presenciais com atividade mão na massa',
  'Duplas ou trios (presencial ou salas online)',
  'Individual + troca comentada na plenária',
  'Roda de conversa / debate guiado presencial',
  'Testes práticos com computador ou celular',
  'Votação ao vivo + discussão guiada',
];

export const LIMITATION_OPTIONS = [
  'Encontro presencial em sala',
  'Encontro online no Google Meet',
  'Tempo enxuto',
  'Níveis diferentes de experiência na turma',
  'Sem ferramentas pagas extras',
  'Sem limitações relevantes',
];

export const FEELING_OPTIONS = [
  'Protagonismo e autonomia',
  'Virada de chave ("agora fez sentido!")',
  'Segurança para testar sem medo de errar',
  'Urgência positiva para aplicar já',
  'Pertencimento à comunidade VIVA',
  'Leveza e energia durante a aula',
];

export const COMPLEMENTARY_OPTIONS = [
  'Checklist prático de bolso',
  'Canvas / modelo editável para usar na aula',
  'Guia rápido de perguntas disparadoras',
  'Rubrica de autoavaliação',
  'Nenhum material complementar',
];
