export type ProjectId = 'jornada' | 'master_connect' | 'conviva' | 'tnf' | 'outro' | 'master_plan';

export type AvatarDimension =
  | 'pessoal'
  | 'profissional'
  | 'fisica'
  | 'emocional'
  | 'relacionamentos';

export type EvidenceOrigin = 'real' | 'hipotese' | 'audio' | 'anexo' | 'base_viva';

export type PracticeStatus = 'planejado' | 'aplicado' | 'validado';

export interface ProjectConfig {
  id: ProjectId;
  name: string;
  shortName: string;
  audience: string;
  durationLabel: string;
  durationMinutes: number;
  modality: string;
  narrative: string;
  structureHint: string;
  areas: string[];
  deliverables: string[];
  mandatoryRules: string[];
  academyAvoidOverlap: boolean;
  gamificationMandatory: boolean;
  pendingDefinition?: boolean;
  timelineTemplate: { label: string; minutes: number; type: 'abertura' | 'conteudo' | 'atividade' | 'fechamento' }[];
}

export interface AvatarPostIt {
  id: string;
  dimension: AvatarDimension;
  kind: 'dor' | 'aspiracao';
  text: string;
  origin: EvidenceOrigin;
  focus: boolean;
}

export type ObjectionType = 'universal' | 'contexto' | 'persona';
export type ObjectionTiming = 'antecipada' | 'plantada' | 'imediata';

export interface ObjectionCard {
  id: string;
  rawSymptom?: string; // "Como a objeção chega" (vermelho)
  objection: string; // "Definir em 1ª pessoa" (verde)
  situation: string;
  origin: EvidenceOrigin;
  type?: ObjectionType;
  timing?: ObjectionTiming;
}

export interface ContentStep {
  id: string;
  title: string;
  detail: string;
}

export interface EvidenceItem {
  id: string;
  text: string;
  sourceLabel: string;
}

export interface ContextAttachment {
  id: string;
  name: string;
  kind: 'documento' | 'audio' | 'imagem' | 'planilha';
  sizeLabel: string;
  extractedSummary: string;
}

export interface TimelineBlock {
  id: string;
  order: number;
  title: string;
  minutes: number;
  blockType: 'abertura' | 'conteudo' | 'atividade' | 'fechamento';
  facilitator: string;
  objective: string;
  keyAction: string;
  locked?: boolean;
}

export interface FacilitatorItem {
  id: string;
  name: string;
  role: string;
}

export interface AcademyCut {
  id: string;
  startTime: string;
  endTime: string;
  title: string;
  hook: string;
  romaStepRef: string;
  format: 'Pilula Academy (3-5 min)' | 'Puxada Curta (60-90s)' | 'FAQ de Objecao';
}

export interface ImprovementSuggestion {
  id: string;
  category: 'avatar' | 'objecao' | 'metodologia' | 'roteiro' | 'academy';
  outputChannel?: 'bastidor' | 'discurso' | 'ppt_padrao';
  title: string;
  detail: string;
  targetScope: 'aula_local' | 'quarentena_base_viva';
  status: 'pendente' | 'aplicado' | 'descartado';
}

export interface DeepLessonContent {
  summary: string;
  originAndContext: string;
  pillars: {
    heading: string;
    explanation: string;
    example: string;
  }[];
  keyReflections: string[];
}

export interface LessonDraft {
  isSimulationMode: boolean;
  projectId: ProjectId;
  customDeliverables?: string[];
  customModality?: 'Presencial' | 'Online ao vivo' | 'Híbrido';
  customDurationMinutes?: number;
  audienceLevel?: 'Iniciante' | 'Intermediário' | 'Avançado';
  trainingFocus?: 'Técnico / passo a passo' | 'Comportamental / prática' | 'Alinhamento / sensibilização';
  vivaTechnicalRule?: string;
  area: string;
  macrotemaTD: string;
  topic: string;
  academyPreStudy: string;
  audioTranscript: string;
  attachments: ContextAttachment[];

  // Caixinha 1: ROMA (Estrutura real VIVA: SAIR DE -> PASSAR A + Oportunidade)
  romaInitialIntent: string;
  romaFromState?: string;
  romaToState?: string;
  romaOpportunity?: string;
  romaRefined: string;
  romaAcceptedRefinement: boolean;

  // Caixinha 2: Avatar (10 dores x 10 aspirações)
  avatarDemographics: string;
  avatarMainComplaint: string;
  avatarPostIts: AvatarPostIt[];

  // Caixinha 3: Objeções
  objections: ObjectionCard[];

  // Validação 1
  validation1Approved: boolean;

  // Caixinha 4: Conteúdo
  knowledgeTopics: string[];
  contentContext?: string;
  stepsToRoma: ContentStep[];
  evidences: EvidenceItem[];
  noEvidenceAvailable: boolean;
  commonMistakes: string[];

  // Caixinha 5: Gatilhos e Narrativa
  whyNow: string;
  proofsData: string;
  noProofData: boolean;
  realStory: string;
  noRealStory: boolean;
  credibilitySource: string;
  desiredFeelings: string[];
  keyShift: string;

  // Caixinha 6: Metodologias Educacionais
  realApplicationSituations: string;
  challengeTypes: string[];
  practicalExperiences: string[];
  interactionModes: string[];
  learningEvidence: string;
  resourceLimitations: string[];
  resourceLimitationsNote: string;
  selectedMechanicAltIndex: number;

  // Validação 2
  validation2Approved: boolean;

  // Caixinha 7: Roteiro
  mandatorySequence: string;
  fixedTimings: string;
  facilitators: FacilitatorItem[];
  conductionGuidance: string;
  timelineBlocks: TimelineBlock[];

  // Validação 3 (Gate obrigatório)
  validation3Approved: boolean;

  // Caixinha 8: Materiais
  mandatoryElements: string[];
  mandatoryElementsNote: string;
  complementaryMaterials: string[];
  materialRestrictions: string;
  aiGeneratedSlides?: SlideSpec[];
  aiGeneratedActivity?: {
    name: string;
    durationMinutes: number;
    description: string;
    preparation?: string;
    participantCommand?: string;
    readyMaterial?: string;
    steps: string[];
    deliverable: string;
    facilitatorTip: string;
    debriefingQuestions: string[];
  };
  aiGeneratedTimeline?: TimelineBlock[];
  aiGeneratedFirstAction?: string;
  aiLessonContent?: DeepLessonContent;

  // Fase 4: Caixinhas 9 & 10
  postLessonTranscript: string;
  postLessonNps: string;
  postLessonChatQuestions: string;
  postLessonKpiNote: string;
  facilitatorQuickCheck: {
    timeWorked: 'sim' | 'apertado' | 'sobrou' | null;
    activityEngaged: 'alto' | 'medio' | 'baixo' | null;
    mainAdjustment: string;
  };
  phase4Analyzed: boolean;
  academyCuts: AcademyCut[];
  improvements: ImprovementSuggestion[];
}

export interface PedagogicalMechanic {
  id: string;
  name: string;
  sourceRef: string; // interno, nunca exibido ao aluno
  pureLogic: string;
  vivaTranslation: string;
  bestForChallenges: string[];
  bestForExperiences: string[];
  modalities: string[];
  durationMinutes: number;
  energyLevel: 'alta' | 'media' | 'reflexiva';
  protagonismLevel: 'ativo_criacao' | 'ativo_decisao' | 'ativo_execucao';
  evidenceProduced: string;
  steps: string[];
  debriefingQuestions: string[];
  antiPassiveWarning: string;
  status: PracticeStatus;
  efficacyScore: number; // 0-100 atualizado na Fase 4
}

export interface SelectedTrigger {
  name: string;
  tier?: 'principal' | 'possivel' | 'especifico';
  category: string;
  justification: string;
  whereToApply: string;
  groundedInRealData: boolean;
}

export interface SlideSpec {
  number: number;
  layout:
    | 'cover'
    | 'hook'
    | 'roma'
    | 'contrast'
    | 'steps'
    | 'objections'
    | 'case_or_dilemma'
    | 'mistakes'
    | 'activity'
    | 'action_close'
    | 'big_quote'
    | 'story_photo'
    | 'cards_3'
    | 'room_question';
  kicker: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  leftColumn?: { heading: string; items: string[] };
  rightColumn?: { heading: string; items: string[] };
  steps?: { num: string; title: string; desc: string }[];
  highlightBox?: string;
  imageUrl?: string;
  imageSuggestion?: string;
  visualBadge: string;
  speakerNotes: string;
  minutes: number;
}

export interface ReadinessCheckItem {
  id: string;
  level: 'blocker' | 'warning' | 'ok';
  label: string;
  detail: string;
  boxTarget: number;
}

export interface GeneratedBlueprint {
  refinedRoma: string;
  romaCriteria: {
    destino: boolean;
    simples: boolean;
    atrativa: boolean;
    caminho: boolean;
    coerente: boolean;
  };
  selectedTriggers: SelectedTrigger[];
  primaryMechanic: PedagogicalMechanic;
  alternativeMechanics: PedagogicalMechanic[];
  antiRepetitionNote: string;
  academyOverlapAlert: string | null;
  objectionMatrix: {
    rawSymptom?: string;
    objection: string;
    situation: string;
    timing: ObjectionTiming;
    empathy: string;
    logicalArgument: string;
    visualEvidence: string;
    howToAddress: string;
    moment: string;
  }[];
  timeline: TimelineBlock[];
  totalMinutes: number;
  firstPracticalAction: string;
  slides: SlideSpec[];
  factCheckList: { item: string; status: 'confirmado' | 'hipotese' | 'lacuna' }[];
  readiness: {
    status: 'bloqueado' | 'atencao' | 'pronto';
    score: number;
    items: ReadinessCheckItem[];
  };
}

export interface LivingMemoryState {
  version: number;
  appliedLessonsCount: number;
  recentMechanicsUsed: string[]; // memória anti-repetição das últimas aulas da Jornada
  validatedObjectionsBank: { objection: string; situation: string; source: string }[];
  mechanicScores: Record<string, { score: number; status: PracticeStatus; applications: number }>;
  stylePreferences: string[];
  quarantineQueue: ImprovementSuggestion[];
}
