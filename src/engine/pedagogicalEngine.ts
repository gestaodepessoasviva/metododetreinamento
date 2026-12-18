import {
  AcademyCut,
  DeepLessonContent,
  GeneratedBlueprint,
  ImprovementSuggestion,
  LessonDraft,
  LivingMemoryState,
  PedagogicalMechanic,
  ReadinessCheckItem,
  SelectedTrigger,
  SlideSpec,
  TimelineBlock,
} from '../types/viva';
import { PROJECTS_CATALOG } from '../data/projects';
import { PEDAGOGICAL_MECHANICS } from '../data/mechanics';
import { evaluateRomaDSA } from '../data/formulaLancamentoIntelligence';
import { buildActiveMethodologiesPromptContext } from '../data/metodologiasAtivasViva';
import { ROMA_DSA_DIRECTIVE_PROMPT } from '../data/romaDirectiveViva';

export interface RomaDsaSuggestion {
  transformedInsight: string;
  recommendedRoma: string;
  dsaJustification: string;
  lessonContribution: string;
  pointToConfirm?: string;
  alternatives: { label: string; angle: string; text: string }[];
}

export function getProjectConfig(projectId: LessonDraft['projectId']) {
  return PROJECTS_CATALOG.find((p) => p.id === projectId) || PROJECTS_CATALOG[0];
}

function refineRomaFromInputs(draft: LessonDraft): string {
  if (draft.romaAcceptedRefinement && draft.romaRefined.trim()) {
    return draft.romaRefined.trim();
  }
  const stripVehicle = (txt: string) =>
    txt
      .replace(/\b(em|nos mesmos|usando os mesmos)\s+\d+\s*(min|minutos|horas|h)\b/gi, '')
      .replace(/\b(com\s+\d+\s*slides?|via\s+slides?)\b/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim()
      .replace(/\.$/, '');

  const fromState = stripVehicle(draft.romaFromState || '');
  const toState = stripVehicle(draft.romaToState || '');
  if (fromState && toState) {
    return `Deixar de ${fromState.toLowerCase()} e passar a ${toState.toLowerCase()}.`;
  }

  const raw = stripVehicle(draft.romaInitialIntent || '');
  if (!raw) return 'Defina na Caixinha 1 qual destino simples e atrativo o participante quer alcançar (sem citar o veículo).';

  const focusedAspiration = draft.avatarPostIts.find((p) => p.kind === 'aspiracao' && p.focus && p.text.trim());
  const looksLikeTopicOrVehicle =
    raw.length < 48 &&
    (/(aprender|estudar|curso|aula|treinamento|ferramenta|software|metodologia)/i.test(raw) ||
      !/(sair|deixar|conseguir|aplicar|dominar|conquistar|gerar|ver|dobrar)/i.test(raw));

  if (looksLikeTopicOrVehicle) {
    return focusedAspiration
      ? `${focusedAspiration.text.replace(/\.$/, '')} — sem cair na rotina travada de "${raw}".`
      : `Dominar "${raw}" na rotina real com autonomia — sem depender de teoria solta.`;
  }
  return raw;
}

function selectTriggers(draft: LessonDraft): SelectedTrigger[] {
  const triggers: SelectedTrigger[] = [];

  // PRINCIPAIS (4 — uso constante no Método VIVA)
  if (!draft.noRealStory && draft.realStory.trim()) {
    triggers.push({
      name: 'História (Conselho de Amigo)',
      tier: 'principal',
      category: 'Principal · Uso Constante',
      justification: 'Contar a cena real como "conselho de amigo" para a turma tirar a própria conclusão — nunca impor sermão.',
      whereToApply: 'Antes do Passo 1 da ROMA (máx. 3 min), potencializando os demais gatilhos.',
      groundedInRealData: true,
    });
  }

  if (draft.whyNow.trim()) {
    triggers.push({
      name: 'Razão ("POR QUE" Íntegro)',
      tier: 'principal',
      category: 'Principal · Uso Constante',
      justification: 'Verbalizar o "POR QUE" verdadeiro aumenta drasticamente a adesão (regra da fila da Xerox: 60% → 95%).',
      whereToApply: 'Na abertura, nos combinados e no Passo 2 do enfraquecimento de objeções.',
      groundedInRealData: true,
    });
  }

  if (draft.credibilitySource.trim()) {
    triggers.push({
      name: 'Autoridade Percebida',
      tier: 'principal',
      category: 'Principal · Uso Constante',
      justification: 'Autoridade não se impõe: é percebida quando você gera valor técnico real e mostra domínio prático.',
      whereToApply: 'Ao conduzir os passos do método e dar devolutiva técnica na atividade.',
      groundedInRealData: true,
    });
  }

  if (!draft.noProofData && draft.proofsData.trim()) {
    triggers.push({
      name: 'Prova Social (Maioria Magnética)',
      tier: 'principal',
      category: 'Principal · Uso Constante',
      justification: 'Mostra volume de casos/dados reais da rede (atalho de decisão: outros falando vale mais do que você contar).',
      whereToApply: 'Na transição para o método e no Passo 3 (Evidência Visual) das objeções.',
      groundedInRealData: true,
    });
  }

  // POSSÍVEIS (3 — contextuais)
  if (draft.avatarMainComplaint.trim() || draft.avatarPostIts.some((p) => p.focus && p.text.trim())) {
    triggers.push({
      name: 'Prova / Semelhança',
      tier: 'possivel',
      category: 'Possível · Contextual',
      justification: 'Conecta com situações idênticas às do Avatar ("matar a cobra e mostrar a cobra morta" com alta semelhança).',
      whereToApply: 'Slide de gancho inicial e exemplos práticos da mesma rotina do público.',
      groundedInRealData: true,
    });
  }

  if (draft.complementaryMaterials.some((m) => !m.toLowerCase().includes('nenhum'))) {
    triggers.push({
      name: 'Reciprocidade Real',
      tier: 'possivel',
      category: 'Possível · Contextual',
      justification: 'Entregar ferramenta/checklist pronto sem esperar troca, resolvendo uma dor imediata da rotina.',
      whereToApply: 'Entregar de surpresa durante a prática e no encerramento (sem prometer antes).',
      groundedInRealData: true,
    });
  }

  // ESPECÍFICOS (3 — cirúrgicos)
  if (draft.romaOpportunity?.trim() || draft.keyShift.trim()) {
    triggers.push({
      name: 'Ancoragem & Emoção/Surpresa',
      tier: 'especifico',
      category: 'Específico · Cirúrgico',
      justification: 'Pessoas decidem pela emoção e justificam pela razão — ancora o ganho real ("Tamanho da Oportunidade") antes dos passos.',
      whereToApply: 'Slide 2 (ROMA Mantra) e Slide 4 (Contraste / Virada de Chave).',
      groundedInRealData: true,
    });
  }

  if (!draft.noProofData && draft.proofsData.trim()) {
    triggers.push({
      name: 'Especificidade (+34,8% Credibilidade)',
      tier: 'especifico',
      category: 'Específico · Cirúrgico',
      justification: 'Detalhes concretos e tempos exatos geram confiança imediata; generalidades geram desconfiança.',
      whereToApply: 'Passos cronometrados, critérios objetivos e números reais confirmados.',
      groundedInRealData: true,
    });
  } else {
    triggers.push({
      name: 'Integridade Sem Prova Inventada (Dilema Situacional)',
      tier: 'especifico',
      category: 'Regra de Integridade VIVA',
      justification: 'Como não há dado numérico confirmado ("Não tenho"), a IA respeita a integridade total e conduz por dilema realista.',
      whereToApply: 'Slide 6 (marcado explicitamente como cenário didático).',
      groundedInRealData: true,
    });
  }

  return triggers;
}

function rankMechanics(draft: LessonDraft, memory: LivingMemoryState): {
  ranked: PedagogicalMechanic[];
  antiRepetitionNote: string;
} {
  const project = getProjectConfig(draft.projectId);
  const scored = PEDAGOGICAL_MECHANICS.map((baseMec) => {
    const memInfo = memory.mechanicScores[baseMec.id];
    const mec: PedagogicalMechanic = {
      ...baseMec,
      efficacyScore: memInfo ? memInfo.score : baseMec.efficacyScore,
      status: memInfo ? memInfo.status : baseMec.status,
    };

    let score = 50;
    // Match desafios
    for (const ch of draft.challengeTypes) {
      if (mec.bestForChallenges.includes(ch)) score += 22;
    }
    // Match experiências práticas
    for (const exp of draft.practicalExperiences) {
      if (mec.bestForExperiences.includes(exp)) score += 20;
    }
    // Gamificação obrigatória no Master Connect
    if (project.gamificationMandatory && mec.id === 'mec_bingo_mitos_gamificado') {
      score += 45;
    }
    // Bônus de eficácia da Fase 4
    score += Math.round((mec.efficacyScore - 75) * 0.5);

    // Penalidade anti-repetição (memória das últimas aulas da Jornada)
    const recentlyUsed = memory.recentMechanicsUsed.includes(mec.id);
    if (recentlyUsed && project.id === 'jornada') {
      score -= 14;
    }

    return { mec, score, recentlyUsed };
  });

  scored.sort((a, b) => b.score - a.score);

  const avoidedNames = scored
    .filter((s) => s.recentlyUsed)
    .map((s) => s.mec.name)
    .slice(0, 2);

  const antiRepetitionNote =
    project.id === 'jornada' && avoidedNames.length > 0
      ? `Memória anti-repetição ativa: nas últimas aulas da Jornada já usamos "${avoidedNames.join('" e "')}". Priorizamos uma mecânica diferente para manter a energia alta na trilha de 19 aulas.`
      : project.gamificationMandatory
        ? 'Regra do Master Connect aplicada: gamificação interativa com debriefing priorizada automaticamente.'
        : 'Seleção otimizada pelo cruzamento de desafio real, modalidade, evidência esperada e histórico da Fase 4.';

  return {
    ranked: scored.map((s) => s.mec),
    antiRepetitionNote,
  };
}

function buildDefaultTimeline(
  draft: LessonDraft,
  primaryMechanic: PedagogicalMechanic,
  refinedRoma: string
): TimelineBlock[] {
  const project = getProjectConfig(draft.projectId);
  const mainFac = draft.facilitators[0]?.name || 'Facilitador Principal';

  if (draft.timelineBlocks.length > 0) {
    return draft.timelineBlocks;
  }

  return project.timelineTemplate.map((tpl, idx) => {
    let keyAction = '';
    let objective = '';
    if (tpl.type === 'abertura') {
      objective = 'Gerar identificação imediata, quebrar a primeira objeção e alinhar a ROMA.';
      keyAction = `Abrir com pergunta situacional ("Você já...?") ligada à dor principal + apresentar ROMA: ${refinedRoma.slice(0, 80)}...`;
    } else if (tpl.type === 'conteudo') {
      objective = 'Conduzir o passo a passo até a ROMA usando exemplos reais e evitando repetir o Academy.';
      keyAction = `Percorrer os ${Math.max(draft.stepsToRoma.length, 3)} passos práticos com micro-interações a cada 10 min e quebra das objeções reais.`;
    } else if (tpl.type === 'atividade') {
      objective = `Colocar 100% da turma em protagonismo real via "${primaryMechanic.name}".`;
      keyAction = primaryMechanic.evidenceProduced;
    } else {
      objective = 'Colher aprendizados, tirar dúvidas e travar a Primeira Ação Prática de 48h.';
      keyAction = 'Debriefing guiado + retomada da ROMA + compromisso individual no chat da 1ª ação prática.';
    }

    return {
      id: `tb_${idx + 1}`,
      order: idx + 1,
      title: tpl.type === 'atividade' ? `Prática Ativa: ${primaryMechanic.name}` : tpl.label,
      minutes: tpl.minutes,
      blockType: tpl.type,
      facilitator: mainFac,
      objective,
      keyAction,
    };
  });
}

function buildSlides(
  draft: LessonDraft,
  refinedRoma: string,
  primaryMechanic: PedagogicalMechanic,
  timeline: TimelineBlock[],
  firstPracticalAction: string
): SlideSpec[] {
  // Se a IA já gerou slides apresentáveis completos para este treinamento, usa eles diretamente
  if (draft.aiGeneratedSlides && draft.aiGeneratedSlides.length > 0) {
    return draft.aiGeneratedSlides;
  }

  const project = getProjectConfig(draft.projectId);
  const mainFac = draft.facilitators[0]?.name || 'Facilitador(a) VIVA';
  const focusPains = draft.avatarPostIts.filter((p) => p.kind === 'dor' && p.focus && p.text.trim());
  const topPain = focusPains[0]?.text || draft.avatarMainComplaint || '';
  const steps =
    draft.stepsToRoma.length > 0
      ? draft.stepsToRoma
      : draft.knowledgeTopics.length > 0
        ? draft.knowledgeTopics.slice(0, 4).map((topic, i) => ({
            id: `kt_${i + 1}`,
            title: topic,
            detail: 'Aplicação prática orientada durante o encontro.',
          }))
        : [
            { id: 's1', title: 'Contexto e objetivo', detail: 'Alinhar o ponto de partida e o resultado esperado.' },
            { id: 's2', title: 'Aplicação guiada', detail: 'Executar na prática com critérios claros.' },
            { id: 's3', title: 'Validação e próximos passos', detail: 'Consolidar aprendizados e primeira ação.' },
          ];

  const tAbertura = timeline.find((t) => t.blockType === 'abertura')?.minutes || 10;
  const tConteudo = timeline.find((t) => t.blockType === 'conteudo')?.minutes || 40;
  const tAtividade = timeline.find((t) => t.blockType === 'atividade')?.minutes || 30;
  const tFechamento = timeline.find((t) => t.blockType === 'fechamento')?.minutes || 10;

  const isPassiveVsActiveTopic = /passiv|protagonism|prátic/i.test(draft.topic + ' ' + draft.keyShift);

  const slides: SlideSpec[] = [
    {
      number: 1,
      layout: 'cover',
      kicker: `${project.shortName.toUpperCase()}${draft.area ? ` · ${draft.area.toUpperCase()}` : ''}`,
      title: draft.topic || 'Novo Treinamento VIVA',
      subtitle: `${project.durationLabel} · Facilitador(a): ${mainFac}`,
      visualBadge: 'CAPA OFICIAL VIVA',
      speakerNotes: `Boas-vindas calorosas no tom VIVA (direto, próximo e confiante). Apresente o objetivo do encontro e o que o grupo vai construir na prática.`,
      minutes: 2,
    },
    {
      number: 2,
      layout: 'hook',
      kicker: 'PARA COMEÇAR',
      title: draft.romaFromState
        ? `O que hoje mais trava quando o assunto é ${draft.romaFromState}?`
        : `Qual é o maior desafio hoje em ${draft.topic || 'nosso dia a dia'}?`,
      subtitle: draft.avatarMainComplaint || topPain || 'Vamos partir da nossa realidade antes de entrar na prática.',
      highlightBox: draft.whyNow || 'Responda rapidamente: qual é a sua principal expectativa prática para hoje?',
      visualBadge: project.shortName,
      speakerNotes: `Comece conectando com a realidade do grupo antes de entrar na explicação. Ouça 2 a 3 respostas reais e conecte à dor mapeada no preparo.`,
      minutes: Math.max(4, Math.round(tAbertura * 0.5)),
    },
    {
      number: 3,
      layout: 'roma',
      kicker: 'OBJETIVO DO ENCONTRO',
      title: 'O que vamos construir juntos hoje',
      subtitle: refinedRoma,
      bullets: [
        draft.romaOpportunity?.trim()
          ? draft.romaOpportunity
          : `Foco prático em ${steps.length} etapas claras`,
        `Momento mão na massa (${tAtividade} min) para testar na prática`,
        'Saída com próximos passos definidos para aplicar imediatamente',
      ],
      visualBadge: project.shortName,
      speakerNotes: `Apresente o destino do encontro de forma natural para a plateia (sem usar termos internos do método). Reforce que o objetivo é sair aplicando.`,
      minutes: Math.max(4, Math.round(tAbertura * 0.5)),
    },
    {
      number: 4,
      layout: 'contrast',
      kicker: 'MUDANÇA DE PERSPECTIVA',
      title: draft.keyShift || 'Do jeito antigo para o novo padrão na prática',
      leftColumn: isPassiveVsActiveTopic
        ? {
            heading: 'O que não gera mudança',
            items: [
              'Apenas ouvir exemplos prontos sem participar',
              'Focar em teoria longa sem testar na hora',
              'Sair sem clareza do que fazer diferente amanhã',
            ],
          }
        : {
            heading: 'O que trava hoje',
            items: (draft.commonMistakes.length > 0
              ? draft.commonMistakes
              : ['Focar só em teoria sem exemplo real', 'Pular etapas importantes do processo', 'Sair sem definir a primeira ação']
            ).slice(0, 4),
          },
      rightColumn: isPassiveVsActiveTopic
        ? {
            heading: 'O que gera resultado real',
            items: [
              'Participar, testar e tomar decisões na hora',
              'Construir algo concreto com apoio do grupo',
              'Sair com uma primeira ação clara para aplicar já',
            ],
          }
        : {
            heading: 'Como fazer acontecer',
            items: steps.slice(0, 4).map((s) => `${s.title}: ${s.detail}`),
          },
      visualBadge: project.shortName,
      speakerNotes: `Use o contraste visual para provocar a virada de chave. Pergunte à turma em qual lado eles mais se reconhecem hoje, em tom de parceria.`,
      minutes: Math.round(tConteudo * 0.25),
    },
    {
      number: 5,
      layout: 'steps',
      kicker: 'NA PRÁTICA',
      title: `Como funciona em ${steps.length} etapas`,
      steps: steps.slice(0, 5).map((s, i) => ({
        num: `0${i + 1}`,
        title: s.title,
        desc: s.detail,
      })),
      visualBadge: project.shortName,
      speakerNotes: `Percorra cada etapa de forma objetiva (sem ler o slide). A cada 2 etapas, faça uma pergunta rápida ao grupo para manter a conversa viva.`,
      minutes: Math.round(tConteudo * 0.35),
    },
    {
      number: 6,
      layout: 'case_or_dilemma',
      kicker: !draft.noRealStory && draft.realStory.trim() ? 'NA VIDA REAL' : 'CENÁRIO PRÁTICO',
      title:
        !draft.noRealStory && draft.realStory.trim()
          ? 'O que acontece quando mudamos a abordagem'
          : 'Vamos olhar uma situação prática',
      subtitle:
        !draft.noRealStory && draft.realStory.trim()
          ? draft.realStory
          : `Imagine aplicar "${draft.topic || 'este conteúdo'}" na sua rotina real desta semana. Qual seria o primeiro passo que você daria?`,
      highlightBox:
        !draft.noProofData && draft.proofsData.trim()
          ? draft.proofsData
          : 'O que você faria primeiro nessa situação?',
      visualBadge: project.shortName,
      speakerNotes: !draft.noRealStory && draft.realStory.trim()
        ? `Conte a história em no máximo 3 minutos e pare antes da conclusão para ouvir o grupo.`
        : `Cenário ilustrativo (sem inventar dados reais): use para provocar discussão rápida antes da prática.`,
      minutes: Math.round(tConteudo * 0.2),
    },
    {
      number: 7,
      layout: 'objections',
      kicker: 'DÚVIDAS COMUNS',
      title: 'O que normalmente preocupa quem começa',
      bullets: (draft.objections.length > 0
        ? draft.objections.slice(0, 3).map((o) => o.objection)
        : ['Como encaixar isso na rotina sem perder tempo?', 'E se surgir uma situação diferente do padrão?']
      ),
      highlightBox: 'Vamos responder cada um desses pontos na prática durante o encontro.',
      visualBadge: project.shortName,
      speakerNotes: `Bastidor (não ler na tela): valide cada receio com empatia, explique o porquê de forma simples e mostre na prática como funciona.`,
      minutes: Math.round(tConteudo * 0.1),
    },
    {
      number: 8,
      layout: 'mistakes',
      kicker: 'PONTOS DE ATENÇÃO',
      title: 'O que evitar para ter um resultado melhor',
      bullets: (draft.commonMistakes.length > 0
        ? draft.commonMistakes.slice(0, 4)
        : ['Tentar fazer tudo de uma vez sem priorizar', 'Deixar de validar o resultado com o time']
      ),
      visualBadge: project.shortName,
      speakerNotes: `Peça para o grupo apontar qual desses pontos mais acontece no dia a dia. Use as respostas como ponte para a prática.`,
      minutes: Math.round(tConteudo * 0.1),
    },
    {
      number: 9,
      layout: 'activity',
      kicker: `HORA DE PRATICAR · ${tAtividade} MIN`,
      title: primaryMechanic.name,
      subtitle: primaryMechanic.vivaTranslation,
      steps: primaryMechanic.steps.map((st, idx) => {
        const [head, ...rest] = st.split('·');
        return {
          num: `0${idx + 1}`,
          title: head.trim(),
          desc: rest.join('·').trim() || st,
        };
      }),
      highlightBox: `Ao final: ${draft.learningEvidence || primaryMechanic.evidenceProduced}`,
      visualBadge: project.shortName,
      speakerNotes: `Projete este slide durante a atividade. Cuidado para não responder pelo grupo: ${primaryMechanic.antiPassiveWarning}. Perguntas para fechar: ${primaryMechanic.debriefingQuestions.join(' | ')}`,
      minutes: tAtividade,
    },
    {
      number: 10,
      layout: 'action_close',
      kicker: 'PRÓXIMOS PASSOS',
      title: 'Daqui para a prática',
      subtitle: firstPracticalAction,
      bullets: [
        refinedRoma,
        steps.slice(0, 3).map((s) => s.title).join(' → '),
        'Compartilhe seu feedback e qual será o seu primeiro teste',
      ],
      highlightBox: 'Qual será a primeira ação que você vai colocar em prática?',
      visualBadge: project.shortName,
      speakerNotes: `Feche retomando o objetivo do encontro, colhendo o compromisso prático de cada participante e o feedback da sessão.`,
      minutes: tFechamento,
    },
  ];

  return slides;
}

function evaluateReadiness(
  draft: LessonDraft,
  refinedRoma: string,
  timeline: TimelineBlock[]
): GeneratedBlueprint['readiness'] {
  const project = getProjectConfig(draft.projectId);
  const items: ReadinessCheckItem[] = [];

  // 1. ROMA
  if (!draft.romaInitialIntent.trim()) {
    items.push({
      id: 'chk_roma',
      level: 'blocker',
      label: 'ROMA não definida',
      detail: 'Preencha a Caixinha 1 indicando qual transformação prática a aula vai gerar.',
      boxTarget: 1,
    });
  } else if (draft.romaInitialIntent.trim().length < 25) {
    items.push({
      id: 'chk_roma',
      level: 'warning',
      label: 'ROMA muito curta',
      detail: 'Verifique se expressa um destino claro (transformação) e não apenas um assunto.',
      boxTarget: 1,
    });
  } else {
    items.push({
      id: 'chk_roma',
      level: 'ok',
      label: 'ROMA clara e orientada à transformação',
      detail: refinedRoma,
      boxTarget: 1,
    });
  }

  // 2. Avatar 10x10
  const filledDores = draft.avatarPostIts.filter((p) => p.kind === 'dor' && p.text.trim()).length;
  const filledAsp = draft.avatarPostIts.filter((p) => p.kind === 'aspiracao' && p.text.trim()).length;
  const hipCount = draft.avatarPostIts.filter((p) => p.text.trim() && p.origin === 'hipotese').length;
  const totalFilled = filledDores + filledAsp;

  if (filledDores < 10 || filledAsp < 10) {
    items.push({
      id: 'chk_avatar',
      level: 'warning',
      label: `Avatar parcial (${filledDores} dores · ${filledAsp} aspirações — opcional)`,
      detail: 'O ideal é completar as dimensões, mas isso NÃO bloqueia sua aula: a IA já constrói com o que você informou.',
      boxTarget: 2,
    });
  } else if (totalFilled > 0 && hipCount / totalFilled > 0.4) {
    items.push({
      id: 'chk_avatar',
      level: 'warning',
      label: 'Muitas hipóteses no Avatar (>40%)',
      detail: 'Valide os post-its com observações reais ou entrevistas após a primeira aplicação.',
      boxTarget: 2,
    });
  } else {
    items.push({
      id: 'chk_avatar',
      level: 'ok',
      label: 'Avatar 10 × 10 completo com base real',
      detail: `${filledDores} dores e ${filledAsp} aspirações mapeadas nas 5 dimensões.`,
      boxTarget: 2,
    });
  }

  // 3. Conteúdo / Passos até a ROMA (IA monta a partir dos tópicos se passos estiverem em branco)
  const validSteps = draft.stepsToRoma.filter((s) => s.title.trim()).length;
  const validTopics = draft.knowledgeTopics.filter((t) => t.trim()).length;
  if (validSteps === 0 && validTopics === 0) {
    items.push({
      id: 'chk_steps',
      level: 'warning',
      label: 'Nenhum tópico ou passo preenchido na Caixinha 4',
      detail: 'Adicione pelo menos 1 tópico essencial para a IA estruturar o caminho no Plano de Aula.',
      boxTarget: 4,
    });
  } else {
    items.push({
      id: 'chk_steps',
      level: 'ok',
      label:
        validSteps >= 2
          ? `Caminho estruturado em ${validSteps} passos`
          : `Conteúdo com ${validTopics} tópico(s) — IA gera os passos no Plano de Aula`,
      detail: 'Sequência prática pronta para conteúdo, slides e encerramento.',
      boxTarget: 4,
    });
  }

  // 4. Regra de Realidade (Evidências/Histórias)
  if ((draft.noProofData || !draft.proofsData.trim()) && (draft.noRealStory || !draft.realStory.trim())) {
    items.push({
      id: 'chk_reality',
      level: 'warning',
      label: 'Sem prova ou história real informada',
      detail: 'Regra de Realidade ativada: a IA não inventará números ou casos e usará dilema hipotético claramente identificado.',
      boxTarget: 5,
    });
  } else {
    items.push({
      id: 'chk_reality',
      level: 'ok',
      label: 'Narrativa ancorada em evidências reais',
      detail: 'Gatilhos selecionados somente com base nas fontes confirmadas.',
      boxTarget: 5,
    });
  }

  // 5. Protagonismo / Atividade Prática
  const hasActivityBlock = timeline.some((t) => t.blockType === 'atividade' && t.minutes >= 10);
  if (!hasActivityBlock && project.id !== 'conviva') {
    items.push({
      id: 'chk_activity',
      level: 'warning',
      label: 'Treinamento sem bloco suficiente de prática ativa',
      detail: 'Recomendado incluir tempo de prática ativa no Roteiro (Caixinha 7).',
      boxTarget: 7,
    });
  } else {
    const actMins = timeline.filter((t) => t.blockType === 'atividade').reduce((s, b) => s + b.minutes, 0);
    items.push({
      id: 'chk_activity',
      level: 'ok',
      label: `Protagonismo garantido (${actMins} min de prática ativa)`,
      detail: 'Atividade estruturada com decisão, ação observável e troca de aprendizados.',
      boxTarget: 6,
    });
  }

  // 6. Minutagem
  const totalMinutes = timeline.reduce((s, b) => s + b.minutes, 0);
  if (project.id !== 'outro' && totalMinutes > project.durationMinutes + 5) {
    items.push({
      id: 'chk_time',
      level: 'warning',
      label: `Roteiro acima do tempo padrão (${totalMinutes} min / referência ${project.durationMinutes} min)`,
      detail: 'Você pode ajustar a minutagem na Caixinha 7 se precisar caber no tempo padrão.',
      boxTarget: 7,
    });
  } else {
    items.push({
      id: 'chk_time',
      level: 'ok',
      label:
        project.id === 'outro'
          ? `Minutagem flexível (${totalMinutes} min totais)`
          : `Minutagem dentro do padrão (${totalMinutes}/${project.durationMinutes} min)`,
      detail: 'Ritmo equilibrado para manter energia e encerrar no horário.',
      boxTarget: 7,
    });
  }

  // 7. Filtro de Anti-Padrões VIVA (ROMA DSA + Realismo)
  const romaCheck = evaluateRomaDSA(refinedRoma);
  if (romaCheck.score < 3) {
    items.push({
      id: 'chk_roma_dsa',
      level: 'warning',
      label: 'ROMA precisa de lapidação (DSA / Realismo VIVA)',
      detail: romaCheck.feedback,
      boxTarget: 1,
    });
  }

  // 8. Gate do Roteiro
  if (!draft.validation3Approved) {
    items.push({
      id: 'chk_gate',
      level: 'warning',
      label: 'Validação do Roteiro pendente (Gate obrigatório)',
      detail: 'Aprove o roteiro na Caixinha 7 para liberar a exportação final dos arquivos.',
      boxTarget: 7,
    });
  }

  const blockers = items.filter((i) => i.level === 'blocker').length;
  const warnings = items.filter((i) => i.level === 'warning').length;
  const okCount = items.filter((i) => i.level === 'ok').length;
  const score = Math.round((okCount / items.length) * 100);

  return {
    status: blockers > 0 ? 'bloqueado' : warnings > 0 ? 'atencao' : 'pronto',
    score,
    items,
  };
}

export function generatePedagogicalBlueprint(
  draft: LessonDraft,
  memory: LivingMemoryState
): GeneratedBlueprint {
  const project = getProjectConfig(draft.projectId);
  const refinedRoma = refineRomaFromInputs(draft);
  const selectedTriggers = selectTriggers(draft);
  const { ranked, antiRepetitionNote } = rankMechanics(draft, memory);

  const safeIndex = Math.min(Math.max(0, draft.selectedMechanicAltIndex), ranked.length - 1);
  const baseMechanic = ranked[safeIndex];
  const primaryMechanic: PedagogicalMechanic = draft.aiGeneratedActivity
    ? {
        ...baseMechanic,
        id: 'ai_custom_activity',
        name: draft.aiGeneratedActivity.name,
        durationMinutes: draft.aiGeneratedActivity.durationMinutes || baseMechanic.durationMinutes,
        vivaTranslation: draft.aiGeneratedActivity.description,
        steps:
          draft.aiGeneratedActivity.steps.length > 0
            ? draft.aiGeneratedActivity.steps
            : baseMechanic.steps,
        evidenceProduced: draft.aiGeneratedActivity.deliverable || baseMechanic.evidenceProduced,
        antiPassiveWarning: draft.aiGeneratedActivity.facilitatorTip || baseMechanic.antiPassiveWarning,
        debriefingQuestions:
          draft.aiGeneratedActivity.debriefingQuestions.length > 0
            ? draft.aiGeneratedActivity.debriefingQuestions
            : baseMechanic.debriefingQuestions,
      }
    : baseMechanic;
  const alternativeMechanics = ranked.filter((_, i) => i !== safeIndex).slice(0, 2);

  const timeline =
    draft.aiGeneratedTimeline && draft.aiGeneratedTimeline.length > 0
      ? draft.aiGeneratedTimeline
      : buildDefaultTimeline(draft, primaryMechanic, refinedRoma);
  const totalMinutes = timeline.reduce((s, b) => s + b.minutes, 0);

  const academyOverlapAlert =
    project.academyAvoidOverlap && draft.academyPreStudy.trim()
      ? `Proteção anti-repetição do VIVA Academy ativa: "${draft.academyPreStudy.slice(0, 95)}..." foi movido para referência prévia — o roteiro ao vivo vai direto à aplicação prática.`
      : null;

  const objectionMatrix = draft.objections.map((o, idx) => {
    const timing = o.timing || (idx === 0 ? 'plantada' : 'antecipada');
    const hasRealProof = !draft.noProofData && Boolean(draft.proofsData.trim());
    const empathy = `É totalmente compreensível sentir isso — se eu estivesse vivendo "${o.situation}", eu também teria exatamente esse receio.`;
    const logicalArgument =
      idx === 0
        ? `POR QUE isso muda o jogo? Porque ouvir um case sem decidir é igual assistir alguém nadar e achar que aprendeu a nadar: o Frame em passos transfere a decisão para o aluno.`
        : idx === 1
          ? `POR QUE cabe nos ${project.durationMinutes} min? Porque a teoria básica fica no pré-estudo do VIVA Academy e a aula ao vivo foca só nos passos críticos + ${timeline.find((t) => t.blockType === 'atividade')?.minutes || 30} min de prática.`
          : `POR QUE funciona mesmo no online? Porque silêncio acontece em pergunta vaga — quando a turma recebe uma tarefa curta e estruturada em trios (${primaryMechanic.name}), 100% participa.`;
    const visualEvidence = hasRealProof
      ? `Evidência visual real (Regra São Tomé): apresentar "${draft.proofsData.slice(0, 120)}" em print/quadro comparativo valorizando os detalhes.`
      : `⚠️ Lacuna de Evidência Visual (Regra São Tomé): anexe um print, foto ou relato real de quem tinha essa objeção — não confunda lógica com prova!`;

    return {
      rawSymptom: o.rawSymptom,
      objection: o.objection,
      situation: o.situation,
      timing,
      empathy,
      logicalArgument,
      visualEvidence,
      howToAddress: `1) Empatia → 2) Razão ("POR QUE") → 3) Evidência Visual`,
      moment:
        timing === 'plantada'
          ? 'Abertura / Contraste (Plantada — Slide 4)'
          : timing === 'antecipada'
            ? 'Durante o conteúdo (Antecipada — Slide 7)'
            : 'Roteiro de bolso (Imediata — só tratar se surgir; registrar na Fase 4)',
    };
  });

  const firstStepTitle = draft.stepsToRoma[0]?.title || 'aplicar o primeiro passo do método';
  const firstPracticalAction =
    draft.aiGeneratedFirstAction?.trim() ||
    `Nas próximas 48 horas, escolha 1 situação real da sua rotina e execute "${firstStepTitle}", usando ${
      draft.complementaryMaterials[0] || 'o checklist da aula'
    } antes de validar o resultado.`;

  const slides = buildSlides(draft, refinedRoma, primaryMechanic, timeline, firstPracticalAction);

  const factCheckList: GeneratedBlueprint['factCheckList'] = [
    {
      item: `Parâmetros oficiais de "${project.shortName}" carregados automaticamente do cadastro`,
      status: 'confirmado',
    },
    {
      item: draft.noProofData || !draft.proofsData.trim()
        ? 'Dados/provas numéricas: marcados como ausentes (nenhum número inventado)'
        : 'Dados/evidências fornecidos pelo professor preservados com rastreabilidade',
      status: draft.noProofData || !draft.proofsData.trim() ? 'lacuna' : 'confirmado',
    },
    {
      item: draft.noRealStory || !draft.realStory.trim()
        ? 'História real ausente: slide 6 sinalizado explicitamente como cenário hipotético'
        : 'História real fornecida pelo especialista integrada na narrativa',
      status: draft.noRealStory || !draft.realStory.trim() ? 'hipotese' : 'confirmado',
    },
    {
      item: `Avatar: ${draft.avatarPostIts.filter((p) => p.origin === 'hipotese' && p.text.trim()).length} post-it(s) ainda marcados como hipótese a validar`,
      status:
        draft.avatarPostIts.filter((p) => p.origin === 'hipotese' && p.text.trim()).length > 0
          ? 'hipotese'
          : 'confirmado',
    },
  ];

  const readiness = evaluateReadiness(draft, refinedRoma, timeline);

  return {
    refinedRoma,
    romaCriteria: {
      destino: draft.romaInitialIntent.trim().length > 20,
      simples: refinedRoma.length <= 220,
      atrativa: draft.avatarPostIts.some((p) => p.focus && p.text.trim()),
      caminho: draft.stepsToRoma.filter((s) => s.title.trim()).length >= 2,
      coerente: totalMinutes <= project.durationMinutes + 5,
    },
    selectedTriggers,
    primaryMechanic,
    alternativeMechanics,
    antiRepetitionNote,
    academyOverlapAlert,
    objectionMatrix,
    timeline,
    totalMinutes,
    firstPracticalAction,
    slides,
    factCheckList,
    readiness,
  };
}

/**
 * Extrator assistido de Áudio/Texto de Contexto (Pré-etapa)
 * Preenche rascunhos com etiqueta de origem 'audio' sem apagar dados já confirmados.
 */
export function extractContextFromAudioOrText(transcript: string, current: LessonDraft): Partial<LessonDraft> {
  const clean = transcript.trim();
  if (!clean) return {};

  const sentences = clean
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);

  const patch: Partial<LessonDraft> = {};

  if (!current.romaInitialIntent.trim() && sentences[0]) {
    patch.romaInitialIntent = sentences.slice(0, 2).join('. ') + '.';
  }

  if (!current.keyShift.trim() && sentences.length >= 2) {
    patch.keyShift = sentences[sentences.length - 1] + '.';
  }

  // Se houver lacuna em objeções, tenta extrair frase com sinal de resistência
  const resistanceSentence = sentences.find((s) => /(mas|só que|medo|não dá|passivo|trava|dificuldade|ninguém)/i.test(s));
  if (resistanceSentence && current.objections.length === 0) {
    patch.objections = [
      {
        id: `obj_audio_${Date.now()}`,
        objection: `"${resistanceSentence}"`,
        situation: 'Extraído do áudio/anexo inicial — revise e especifique o momento exato em que aparece.',
        origin: 'audio',
      },
    ];
  }

  return patch;
}

/**
 * Analisador da Fase 4 (Caixinhas 9 & 10)
 * Extrai novas objeções reais, cortes pro Academy e ações de melhoria contínua.
 */
export function analyzePhase4PostLesson(
  draft: LessonDraft,
  blueprint: GeneratedBlueprint
): { cuts: AcademyCut[]; improvements: ImprovementSuggestion[] } {
  const cuts: AcademyCut[] = [
    {
      id: 'cut_1',
      startTime: '00:08',
      endTime: '00:12',
      title: 'A ilusão da prática passiva: por que contar case não basta',
      hook: '"Você já saiu de uma aula elogiada e nada mudou na semana seguinte?"',
      romaStepRef: draft.stepsToRoma[0]?.title || 'Passo 1 · Diagnóstico',
      format: 'Puxada Curta (60-90s)',
    },
    {
      id: 'cut_2',
      startTime: '00:22',
      endTime: '00:26',
      title: 'Como interromper um estudo de caso no ponto de decisão',
      hook: 'O corte de 2 minutos que transforma ouvintes em decisores ativos.',
      romaStepRef: draft.stepsToRoma[1]?.title || 'Passo 2 · Interrupção ativa',
      format: 'Pilula Academy (3-5 min)',
    },
    {
      id: 'cut_3',
      startTime: '00:34',
      endTime: '00:38',
      title: 'Prática ativa em turmas grandes (35+ pessoas) no Google Meet',
      hook: 'Resposta real à dúvida ao vivo do chat sobre escalar feedback sem estourar o tempo.',
      romaStepRef: 'Objeção real surgida ao vivo',
      format: 'FAQ de Objecao',
    },
    {
      id: 'cut_4',
      startTime: '01:18',
      endTime: '01:22',
      title: 'Fechamento de 48h: como garantir a primeira ação após a aula',
      hook: 'O ritual final de 4 minutos que transforma teoria em compromisso no chat.',
      romaStepRef: draft.stepsToRoma[3]?.title || 'Passo 4 · Primeira ação',
      format: 'Pilula Academy (3-5 min)',
    },
  ];

  const improvements: ImprovementSuggestion[] = [];

  if (draft.postLessonChatQuestions.trim()) {
    const firstQ = draft.postLessonChatQuestions
      .split('\n')
      .map((l) => l.replace(/^[-•*]\s*/, '').trim())
      .find((l) => l.length > 8);
    if (firstQ) {
      improvements.push({
        id: 'imp_obj_1',
        category: 'objecao',
        outputChannel: 'discurso',
        title: `Transformar dúvida imediata do chat em Objeção Antecipada (1ª pessoa)`,
        detail: `Surgiu ao vivo: "${firstQ}". Enviar para Quarentena da Base Viva para entrar no discurso padrão das próximas turmas.`,
        targetScope: 'quarentena_base_viva',
        status: 'pendente',
      });
    }
  }

  if (draft.facilitatorQuickCheck.timeWorked === 'apertado' || draft.facilitatorQuickCheck.mainAdjustment.trim()) {
    improvements.push({
      id: 'imp_rot_1',
      category: 'roteiro',
      outputChannel: 'bastidor',
      title: 'Ação de Bastidor: preparar o caso passivo antes da sala',
      detail:
        draft.facilitatorQuickCheck.mainAdjustment.trim() ||
        'Entregar o cenário pré-selecionado por grupo para economizar 5–6 minutos na transição das salas simultâneas.',
      targetScope: 'aula_local',
      status: 'pendente',
    });
  }

  improvements.push({
    id: 'imp_mec_1',
    category: 'metodologia',
    outputChannel: 'ppt_padrao',
    title: `Incluir no PPT Padrão & promover "${blueprint.primaryMechanic.name}" para Validada`,
    detail: `Engajamento registrado: ${draft.facilitatorQuickCheck.activityEngaged || 'alto'} · NPS: ${draft.postLessonNps || 'positivo'}. Aumenta o score de recomendação para futuras aulas similares.`,
    targetScope: 'quarentena_base_viva',
    status: 'pendente',
  });

  improvements.push({
    id: 'imp_aca_1',
    category: 'academy',
    outputChannel: 'bastidor',
    title: 'Publicar 4 cortes mapeados no VIVA Academy (pré-estudo)',
    detail: 'Transformar as dúvidas reais e os melhores momentos da gravação em pílulas curtas para liberar ainda mais tempo prático na próxima turma.',
    targetScope: 'aula_local',
    status: 'pendente',
  });

  return { cuts, improvements };
}

function buildAttachmentsContext(draft: LessonDraft): string {
  const valid = draft.attachments.filter(
    (a) =>
      a.extractedSummary &&
      a.extractedSummary.length > 40 &&
      !a.extractedSummary.startsWith('Anexo carregado') &&
      !a.extractedSummary.startsWith('Arquivo anexado (não foi possível')
  );
  if (valid.length === 0) return 'Nenhum arquivo técnico anexado.';
  return valid
    .map((a) => `=== CONTEÚDO EXTRAÍDO DO ARQUIVO "${a.name}" ===\n${a.extractedSummary.slice(0, 8000)}`)
    .join('\n\n');
}

/**
 * Helper resiliente de chamada ao Gemini (tenta modelos disponíveis automaticamente).
 */
async function callGeminiJson(
  apiKey: string,
  prompt: string,
  preferStrongModel = false
): Promise<string | null> {
  const models = preferStrongModel
    ? ['gemini-2.5-pro', 'gemini-3-flash-preview', 'gemini-flash-latest']
    : ['gemini-3-flash-preview', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];
  let lastStatus = 0;

  for (const model of models) {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      }
    );
    if (resp.ok) {
      const data = await resp.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
    }
    lastStatus = resp.status;
  }
  throw new Error(`Erro na API Gemini (${lastStatus})`);
}

/**
 * Gera análise completa e ROMA recomendada via IA Gemini seguindo a Diretriz Oficial
 * de Construção da ROMA (Método DSA: Destino Simples e Atrativo).
 */
export async function generateRomaWithGeminiApi(
  apiKey: string,
  draft: LessonDraft
): Promise<RomaDsaSuggestion | null> {
  if (!apiKey.trim()) return null;

  const project = getProjectConfig(draft.projectId);
  const effectiveDuration =
    (draft.projectId === 'outro' || draft.projectId === 'tnf') && draft.customDurationMinutes
      ? draft.customDurationMinutes
      : project.durationMinutes;

  const prompt = `${ROMA_DSA_DIRECTIVE_PROMPT}

CONTEXTO E DIAGNÓSTICO DO ENCONTRO (APROVEITE TUDO ANTES DE SUGERIR):
- Programa / Tipo: ${project.shortName} · Duração: ${effectiveDuration} min
- Área / Disciplina: ${draft.area || 'Não informada'}
- Tema da aula: ${draft.topic || 'Não informado'}
- Nível da turma: ${draft.audienceLevel || 'Intermediário'} · Foco: ${draft.trainingFocus || 'Comportamental / prática'}
- Público já descrito (se houver): ${draft.avatarDemographics || 'Ainda não detalhado'}
- Regra ou detalhe técnico da VIVA: ${draft.vivaTechnicalRule || 'Nenhum informado'}
- Contexto inicial do professor: ${draft.audioTranscript || 'Não informado'}
- Materiais anexados (extraídos): ${buildAttachmentsContext(draft).slice(0, 3500)}
- Ideia bruta de transformação do professor: ${draft.romaInitialIntent || 'Não informado'}
- Situação atual (de onde estão saindo): ${draft.romaFromState || 'Não informado'}
- Situação desejada (para onde vão chegar): ${draft.romaToState || 'Não informado'}

TOM DE VOZ:
- Simples, leve, descontraído e profissional (sem clichês de IA como "potencializar", "alavancar", "jornada transformadora", "paradigma").

FORMATO DE ENTREGA OBRIGATÓRIO (APENAS JSON VÁLIDO):
{
  "transformedInsight": "Transformação identificada: síntese clara (1-2 frases) do destino desejado e do encadeamento conteúdo → mudança na rotina → conquista.",
  "recommendedRoma": "ROMA recomendada: 1 frase clara, simples, natural e atrativa que passou pelos 8 testes DSA.",
  "dsaJustification": "Justificativa DSA: explicação breve e direta de como a ROMA recomendada atende a Destino, Simplicidade e Atratividade para este público.",
  "lessonContribution": "Contribuição da aula: quais avanços concretos este encontro proporcionará em direção a esse destino (calibrado para a duração real).",
  "pointToConfirm": "Ponto a confirmar (deixe string vazia \"\" se não houver hipótese relevante pendente; use apenas se faltar uma decisão real para afinar a ROMA).",
  "alternatives": [
    {
      "label": "Caminho alternativo 1 · [Ângulo de posicionamento diferente]",
      "angle": "Breve explicação do posicionamento diferente (ex.: foco em superação de barreira ou em conquista aspiracional)",
      "text": "Frase completa da ROMA alternativa 1 (NUNCA apenas sinônimos da recomendada)"
    },
    {
      "label": "Caminho alternativo 2 · [Outro ângulo de posicionamento]",
      "angle": "Breve explicação do posicionamento diferente",
      "text": "Frase completa da ROMA alternativa 2"
    }
  ]
}`;

  const text = await callGeminiJson(apiKey, prompt);
  if (!text) return null;
  const parsed = JSON.parse(text);
  if (!parsed?.recommendedRoma) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const alternatives = Array.isArray(parsed.alternatives)
    ? parsed.alternatives
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .filter((a: any) => a && a.text)
        .slice(0, 2)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((a: any, i: number) => ({
          label: String(a.label || `Alternativa ${i + 1}`),
          angle: String(a.angle || ''),
          text: String(a.text || ''),
        }))
    : [];

  return {
    transformedInsight: String(parsed.transformedInsight || ''),
    recommendedRoma: String(parsed.recommendedRoma || ''),
    dsaJustification: String(parsed.dsaJustification || ''),
    lessonContribution: String(parsed.lessonContribution || ''),
    pointToConfirm: parsed.pointToConfirm ? String(parsed.pointToConfirm).trim() : '',
    alternatives,
  };
}

/**
 * Gera sugestões calibradas de dores e aspirações para o público informado pelo professor
 * (sempre marcadas como Hipótese para o professor validar, editar ou descartar).
 */
export async function generateAvatarSuggestionsWithGeminiApi(
  apiKey: string,
  draft: LessonDraft
): Promise<{ mainComplaint: string; pains: string[]; aspirations: string[] } | null> {
  if (!apiKey.trim()) return null;

  const prompt = `Você é Designer Instrucional da VIVA Eventos.
Com base no público e no tema abaixo, sugira hipóteses realistas de dores e aspirações para o professor revisar e ajustar (linguagem leve, humana, concreta e sem clichês de IA).

- Público descrito: ${draft.avatarDemographics || 'Não especificado'}
- Tema da aula: ${draft.topic || 'Não informado'} · Área: ${draft.area || 'Não informada'}
- ROMA: ${draft.romaRefined || draft.romaInitialIntent || 'Não informada'}
- Contexto inicial: ${draft.audioTranscript || 'Não informado'}

Retorne APENAS JSON válido:
{
  "mainComplaint": "1 frase na 1ª pessoa que esse público costuma falar no dia a dia",
  "pains": ["8 a 10 dores reais e concretas desse público ligadas ao tema"],
  "aspirations": ["8 a 10 aspirações concretas e realistas desse público ligadas ao tema"]
}`;

  const text = await callGeminiJson(apiKey, prompt);
  if (!text) return null;
  const parsed = JSON.parse(text);
  return {
    mainComplaint: String(parsed.mainComplaint || ''),
    pains: Array.isArray(parsed.pains) ? parsed.pains.map(String).slice(0, 10) : [],
    aspirations: Array.isArray(parsed.aspirations) ? parsed.aspirations.map(String).slice(0, 10) : [],
  };
}

/**
 * Recomenda uma atividade prática 100% sob medida para ESTE treinamento usando o Banco Oficial
 * de 42 Metodologias Ativas VIVA (AT01–AT42), nunca reutilizando textos fixos antigos.
 */
export async function recommendActivityWithGeminiApi(
  apiKey: string,
  draft: LessonDraft,
  excludeNames: string[] = [],
  customRequest?: string
): Promise<LessonDraft['aiGeneratedActivity'] | null> {
  if (!apiKey.trim()) return null;

  const project = getProjectConfig(draft.projectId);
  const modality =
    draft.projectId === 'outro' && draft.customModality
      ? draft.customModality
      : project.modality;

  const prompt = `Você é Designer Instrucional da VIVA Eventos.
Crie uma ATIVIDADE PRÁTICA COMPLETA E PRONTA PARA APLICAR AMANHÃ (como se o professor tivesse te pedido tudo pronto por prompt), usando o Banco Oficial abaixo.

DADOS DO TREINAMENTO:
- Programa: ${project.shortName} · Modalidade: ${modality}
- Área: ${draft.area || 'Não informada'} · Tema: ${draft.topic || 'Não informado'}
- Contexto inicial: ${draft.audioTranscript || 'Não informado'}
- Conteúdo extraído dos arquivos anexados: ${buildAttachmentsContext(draft).slice(0, 5000)}
- Destino desejado (ROMA): ${draft.romaRefined || draft.romaInitialIntent || 'Não informado'}
- Público: ${draft.avatarDemographics || 'Não especificado'}
- Onde vão aplicar na vida real: ${draft.realApplicationSituations || 'Não informado'}
- Desafios escolhidos: ${draft.challengeTypes.join(', ') || 'Não especificado'}
- Vivências escolhidas: ${draft.practicalExperiences.join(', ') || 'Não especificado'}
- Interação escolhida: ${draft.interactionModes.join(', ') || 'Não especificado'}
- Limites/formato: ${draft.resourceLimitations.join(', ') || 'Não especificado'}
${customRequest?.trim() ? `- PEDIDO ESPECÍFICO DO PROFESSOR PARA ESTA ATIVIDADE (SIGA À RISCA): ${customRequest.trim()}` : ''}
${excludeNames.length > 0 ? `- NÃO repita estas opções já mostradas: ${excludeNames.join(' | ')}` : ''}

${buildActiveMethodologiesPromptContext()}

REGRAS:
- Entregue TUDO PRONTO para o professor aplicar sem ter que inventar nada: preparação, texto pronto do comando para falar/projetar, material/perguntas/cenário pronto da dinâmica, passo a passo cronometrado, entregável, perguntas de fechamento e plano B.
- Adapte 100% ao tema, público e modalidade (${modality}). Se for presencial, nunca cite Google Meet, chat ou salas simultâneas.
- Tom simples, leve, descontraído e profissional (sem cara de robô).
- Retorne APENAS JSON válido:
{
  "name": "ID ATxx — Nome claro da atividade adaptada ao tema",
  "durationMinutes": 35,
  "description": "Explicação concreta em 2 frases de como esta atividade acontece neste treinamento",
  "preparation": "O que o professor precisa providenciar antes da aula (materiais, mesas, links, folha, critérios)",
  "participantCommand": "Texto pronto em 2-4 frases para o professor falar ou projetar explicando a tarefa aos participantes",
  "readyMaterial": "Conteúdo pronto da dinâmica (ex.: as 3 perguntas das mesas se for World Café, o cenário prático pronto se for caso, ou o roteiro/checklist exato que os participantes vão seguir)",
  "steps": ["0-5 min: ...", "5-15 min: ...", "15-25 min: ...", "25-35 min: ..."],
  "deliverable": "O que o participante produz, testa ou decide ao final",
  "facilitatorTip": "Principal cuidado para manter protagonismo + adaptação alternativa (plano B) se faltar tempo/recurso",
  "debriefingQuestions": ["Pergunta 1 para fechar a rodada", "Pergunta 2 para colher aprendizados"]
}`;

  const text = await callGeminiJson(apiKey, prompt);
  if (!text) return null;
  const parsed = JSON.parse(text);
  if (!parsed?.name) return null;
  return {
    name: String(parsed.name),
    durationMinutes: Math.max(10, Number(parsed.durationMinutes) || 30),
    description: String(parsed.description || ''),
    preparation: parsed.preparation ? String(parsed.preparation) : undefined,
    participantCommand: parsed.participantCommand ? String(parsed.participantCommand) : undefined,
    readyMaterial: parsed.readyMaterial ? String(parsed.readyMaterial) : undefined,
    steps: Array.isArray(parsed.steps) ? parsed.steps.map(String) : [],
    deliverable: String(parsed.deliverable || ''),
    facilitatorTip: String(parsed.facilitatorTip || ''),
    debriefingQuestions: Array.isArray(parsed.debriefingQuestions)
      ? parsed.debriefingQuestions.map(String)
      : [],
  };
}

/**
 * PASSO 1 DA CRIAÇÃO: Gera o CONTEÚDO APROFUNDADO DA AULA (como um especialista real no tema,
 * sem as amarras de layout de slide), para o professor revisar e enriquecer ANTES de virar PPT.
 */
export async function generateDeepLessonContentWithGeminiApi(
  apiKey: string,
  draft: LessonDraft,
  blueprint: GeneratedBlueprint,
  userGuidance?: string
): Promise<DeepLessonContent | null> {
  if (!apiKey.trim()) return null;

  const project = getProjectConfig(draft.projectId);
  const level = draft.audienceLevel || 'Intermediário';
  const focus = draft.trainingFocus || 'Comportamental / prática';
  const attachmentsText = buildAttachmentsContext(draft);

  const prompt = `Você é um Especialista Sênior no tema "${draft.topic || draft.area || 'Treinamento Corporativo'}" e autor de aulas corporativas de altíssimo nível na VIVA Eventos.

SUA MISSÃO (PASSO 1 — CONTEÚDO DE VERDADE, SEM AMARRAS DE SLIDE):
Escreva o CONTEÚDO APROFUNDADO desta aula como se você fosse um especialista preparando uma aula memorável.
ATENÇÃO CRÍTICA:
- NÃO se limite a repetir ou resumir o que o professor escreveu no formulário! O formulário é só a direção e o recorte.
- TRAGA REPERTÓRIO REAL E PROFUNDO sobre o tema: explique o que o conceito realmente significa, de onde surgiu / qual o contexto histórico ou prático, por que ele muda o jogo na rotina, quais são os pilares fundamentais explicados com substância, exemplos concretos e reflexões que façam a turma parar para pensar.
- Tom de voz: humano, inteligente, leve, descontraído e profissional (ZERO clichês de IA como "no mundo atual", "potencializar", "alavancar", "jornada transformadora", "paradigma").
- Nunca invente estatísticas ou cases fictícios atribuindo como fatos da VIVA.

CONTEXTO DO PROFESSOR:
- Programa: ${project.shortName} · Área: ${draft.area || 'Não informada'} · Tema: ${draft.topic || 'Não informado'}
- Nível da turma: ${level} · Foco: ${focus}
- Destino desejado (ROMA): ${blueprint.refinedRoma}
- Público: ${draft.avatarDemographics || 'Não especificado'}
- Principal dor do público: ${draft.avatarMainComplaint || 'Não informada'}
- Assuntos essenciais pedidos pelo professor: ${draft.knowledgeTopics.join(' | ') || 'Livre — estruture você'}
- Virada de chave: ${draft.keyShift || 'Não informada'}
- Regra técnica VIVA: ${draft.vivaTechnicalRule || 'Nenhuma'}
- Contexto inicial: ${draft.audioTranscript || 'Não informado'}
- Materiais anexados: ${attachmentsText.slice(0, 6000)}
${userGuidance?.trim() ? `- PEDIDO ESPECÍFICO DO PROFESSOR PARA APROFUNDAR/AJUSTAR O CONTEÚDO: ${userGuidance.trim()}` : ''}

Retorne APENAS JSON válido:
{
  "summary": "Tese central da aula em 2 a 3 frases fortes e claras",
  "originAndContext": "Parágrafo rico (4 a 6 frases) explicando o que é este tema, como surgiu / de onde vem e por que ele importa tanto para este público hoje",
  "pillars": [
    {
      "heading": "Título claro e instigante do pilar 1",
      "explanation": "Explicação substancial e bem escrita (3 a 5 frases) que ensina de verdade, sem frase genérica",
      "example": "Exemplo concreto e observável da rotina real que ilustra este pilar"
    }
  ],
  "keyReflections": [
    "Reflexão ou pergunta provocativa 1 para fazer a turma pensar",
    "Reflexão ou pergunta provocativa 2",
    "Reflexão ou pergunta provocativa 3"
  ]
}`;

  const text = await callGeminiJson(apiKey, prompt, true);
  if (!text) return null;
  const parsed = JSON.parse(text);
  if (!parsed?.originAndContext && !Array.isArray(parsed?.pillars)) return null;

  return {
    summary: String(parsed.summary || ''),
    originAndContext: String(parsed.originAndContext || ''),
    pillars: Array.isArray(parsed.pillars)
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        parsed.pillars.slice(0, 5).map((p: any) => ({
          heading: String(p.heading || ''),
          explanation: String(p.explanation || ''),
          example: String(p.example || ''),
        }))
      : [],
    keyReflections: Array.isArray(parsed.keyReflections)
      ? parsed.keyReflections.map(String).slice(0, 4)
      : [],
  };
}

/**
 * Geração REAL e SINCRONIZADA de toda a entrega via Gemini:
 * 1º Conteúdo Aprofundado (reusa o validado pelo professor ou gera agora)
 * 2º Slides com LAYOUTS VARIADOS (reflexão grande, história com foto, 3 cartões, pergunta para a sala, etc.)
 */
export async function generateSlidesWithGeminiApi(
  apiKey: string,
  draft: LessonDraft,
  blueprint: GeneratedBlueprint
): Promise<{
  slides: SlideSpec[];
  lessonContent?: DeepLessonContent;
  activity?: LessonDraft['aiGeneratedActivity'];
  timeline?: TimelineBlock[];
  firstPracticalAction?: string;
  executiveSuggestion?: string;
} | null> {
  if (!apiKey.trim()) return null;

  const project = getProjectConfig(draft.projectId);
  const effectiveModality =
    draft.projectId === 'outro' && draft.customModality
      ? draft.customModality
      : project.modality;
  const effectiveDuration =
    (draft.projectId === 'outro' || draft.projectId === 'tnf') && draft.customDurationMinutes
      ? draft.customDurationMinutes
      : blueprint.totalMinutes;

  const pains = draft.avatarPostIts
    .filter((p) => p.kind === 'dor' && p.text.trim())
    .map((p) => p.text.trim());
  const aspirations = draft.avatarPostIts
    .filter((p) => p.kind === 'aspiracao' && p.text.trim())
    .map((p) => p.text.trim());

  const level = draft.audienceLevel || 'Intermediário';
  const focus = draft.trainingFocus || 'Comportamental / prática';
  const attachmentsText = buildAttachmentsContext(draft);

  const sharedBriefing = `BRIEFING COMPLETO DO TREINAMENTO:
- Programa: ${project.shortName} · Modalidade: ${effectiveModality} · Duração total: ${effectiveDuration} min
- Área: ${draft.area || 'Não informada'} · Tema: ${draft.topic || 'Não informado'}
- Nível da turma neste assunto: ${level} (${level === 'Iniciante' ? 'explique do zero com modelos e exemplos passo a passo' : level === 'Avançado' ? 'evite o básico, foque em decisões complexas, exceções e aprofundamento prático' : 'vá direto ao ponto prático sem repetir conceitos básicos'})
- Foco principal do encontro: ${focus}
- Regra ou detalhe técnico da VIVA que NÃO pode faltar: ${draft.vivaTechnicalRule || 'Nenhuma regra extra informada'}
- Contexto inicial / proposta e estrutura pedida pelo professor: ${draft.audioTranscript || 'Não informado'}
- CONTEÚDO TÉCNICO REAL EXTRAÍDO DOS ARQUIVOS ANEXADOS (FONTE PRINCIPAL DE PROFUNDIDADE):
${attachmentsText}
- Transformação desejada (bastidor): ${blueprint.refinedRoma}
- Público real: ${draft.avatarDemographics || 'Não especificado'}
- Principal reclamação/dor: ${draft.avatarMainComplaint || 'Não informada'}
- Dores mapeadas: ${pains.slice(0, 10).join(' | ') || 'Nenhuma'}
- Aspirações mapeadas: ${aspirations.slice(0, 10).join(' | ') || 'Nenhuma'}
- Resistências/dúvidas do público: ${draft.objections.map((o) => o.objection).join(' | ') || 'Nenhuma'}
- Conhecimentos essenciais: ${draft.knowledgeTopics.join(' | ') || 'Nenhum'}
- Passos sugeridos: ${draft.stepsToRoma.map((s) => `${s.title}: ${s.detail}`).join(' | ') || 'Organize você a melhor sequência didática'}
- Exemplos, casos e contexto extra: ${draft.noEvidenceAvailable ? 'Não informados' : draft.contentContext || 'Nenhum contexto extra'}
- Erros a evitar: ${draft.commonMistakes.join(' | ') || 'Nenhum'}
- Por que importa agora: ${draft.whyNow || 'Não informado'}
- Credibilidade: ${draft.credibilitySource || 'Não informado'}
- Dados/provas reais: ${draft.noProofData ? 'Sem dados' : draft.proofsData || 'Não informado'}
- História real: ${draft.noRealStory ? 'Sem história' : draft.realStory || 'Não informada'}
- Virada de chave: ${draft.keyShift || 'Não informada'}
- Onde vão aplicar na vida real: ${draft.realApplicationSituations || 'Não informado'}
- Desafios / Vivências / Interação / Limites: ${[...draft.challengeTypes, ...draft.practicalExperiences, ...draft.interactionModes, ...draft.resourceLimitations].join(', ') || 'Não especificado'}
- O que o participante faz/testa ao final da prática: ${draft.learningEvidence || 'Não especificado'}
- Sequência ou horários obrigatórios: ${[draft.mandatorySequence, draft.fixedTimings].filter(Boolean).join(' | ') || 'Nenhum'}
- Facilitador(es) e orientações especiais: ${draft.facilitators.map((f) => f.name).join(', ') || 'Não informado'} · ${draft.conductionGuidance || 'Nenhuma'}
- Elementos obrigatórios ou restrições de material: ${[draft.mandatoryElementsNote, draft.materialRestrictions].filter(Boolean).join(' | ') || 'Nenhum'}`;

  // =========================================================================
  // ETAPA 1 (INVISÍVEL): CÉREBRO PEDAGÓGICO — Plano de Aula + Conteúdo Rico + Atividade
  // =========================================================================
  const lockedActivity = draft.aiGeneratedActivity;
  const stage1Prompt = `Você é Especialista no Tema e Designer Instrucional Sênior da VIVA Eventos.
TOM DE VOZ: Descontraído, simples, leve e profissional (sem corporativês nem clichês de IA como "potencializar", "alavancar", "jornada transformadora", "paradigma").

SUA MISSÃO (ETAPA 1 DE 2):
Estruturar o PLANO DE AULA, o APROFUNDAMENTO REAL DO CONTEÚDO e garantir total coerência com o nível da turma (${level}), o foco (${focus}), a modalidade (${effectiveModality}) e os arquivos anexados.

REGRA DE PROFUNDIDADE DE CONTEÚDO (CRÍTICO — VÁ ALÉM DO BRIEFING):
- O que o professor escreveu é a direção e o recorte — NÃO se limite a repetir ou parafrasear só as frases dele!
- Enriqueça de verdade o conteúdo com repertório sólido sobre o tema: explique o conceito com clareza, de onde surgiu ou por que existe quando ajudar a entender, traga reflexões práticas sobre o processo, modelos mentais úteis, exemplos concretos do dia a dia e armadilhas reais.
- Exemplo: se a aula for sobre construir ROMA, traga o que é, como surgiu o conceito, reflexões sobre o caminho do conteúdo técnico até o destino desejado, critérios práticos de avaliação e exemplos claros.

REGRAS OBRIGATÓRIAS:
${
  lockedActivity
    ? `- ATIVIDADE TRAVADA PELO PROFESSOR (OBEDEÇA 100% — NÃO TROQUE O NOME NEM INVENTE OUTRA OFICINA):
  Nome: ${lockedActivity.name}
  Duração: ${lockedActivity.durationMinutes} min
  Descrição: ${lockedActivity.description}
  Comando: ${lockedActivity.participantCommand || ''}
  Passos: ${(lockedActivity.steps || []).join(' | ')}
  Entregável: ${lockedActivity.deliverable || ''}
  Use EXATAMENTE esta atividade na linha do tempo e no retorno.`
    : '- Escolha e adapte a melhor atividade do Banco Oficial (AT01–AT42) 100% sob medida para este tema.'
}
- Se for PRESENCIAL, nunca mencione chat do Google Meet, câmeras fechadas ou salas simultâneas.
- REGRA DE REALIDADE: Nunca invente estatísticas, percentuais, faturamentos ou cases fictícios atribuindo-os como fatos reais da VIVA.

${buildActiveMethodologiesPromptContext()}

${sharedBriefing}

Retorne APENAS JSON válido:
{
  "executiveSuggestion": "1 dica leve e prática de condução para o facilitador",
  "firstPracticalAction": "1 frase clara com o próximo passo prático que o participante leva desse encontro",
  "contentDeepDive": [
    { "topic": "Bloco ou tópico aprofundado 1 (incluindo conceito, origem/contexto ou reflexão)", "keyPoints": ["ponto concreto e aprofundado 1", "ponto concreto e aprofundado 2", "reflexão ou critério prático"], "practicalExample": "exemplo concreto do dia a dia adequado ao nível ${level}" }
  ],
  "activity": {
    "name": "Nome exato da atividade prática",
    "durationMinutes": 35,
    "description": "Explicação clara em 2 frases de como a atividade funciona na prática",
    "preparation": "O que o professor precisa providenciar antes do encontro",
    "participantCommand": "Texto pronto para falar ou projetar explicando a atividade aos participantes",
    "readyMaterial": "Conteúdo/perguntas/cenário/roteiro pronto da dinâmica para aplicar sem criar nada do zero",
    "steps": ["0-5 min: ...", "5-15 min: ...", "15-25 min: ...", "25-35 min: ..."],
    "deliverable": "Frase limpa e profissional do que o participante produz/testa ao final",
    "facilitatorTip": "Principal cuidado para manter protagonismo + adaptação alternativa (plano B)",
    "debriefingQuestions": ["Pergunta 1 para fechar a rodada", "Pergunta 2 para colher aprendizados"]
  },
  "timeline": [
    { "label": "Nome do bloco 1", "minutes": 10, "blockType": "abertura", "objective": "Objetivo", "keyAction": "O que acontece na prática" },
    { "label": "Nome do bloco 2", "minutes": 30, "blockType": "conteudo", "objective": "Objetivo", "keyAction": "O que acontece na prática" },
    { "label": "Nome do bloco 3 (a atividade exata)", "minutes": 35, "blockType": "atividade", "objective": "Objetivo da prática", "keyAction": "Resumo executável da atividade" },
    { "label": "Nome do bloco 4", "minutes": 15, "blockType": "fechamento", "objective": "Objetivo do fechamento", "keyAction": "Fechamento e próximos passos" }
  ]
}`;

  // Garante que existe um Conteúdo Aprofundado da Aula antes de desenhar os slides
  const lessonContent =
    draft.aiLessonContent && draft.aiLessonContent.pillars.length > 0
      ? draft.aiLessonContent
      : await generateDeepLessonContentWithGeminiApi(apiKey, draft, blueprint);

  const stage1Text = await callGeminiJson(apiKey, stage1Prompt, false);
  if (!stage1Text) return null;
  const stage1 = JSON.parse(stage1Text);

  // Se o professor já travou uma atividade na Etapa 6, garante sincronia absoluta
  const finalActivityForStage2 = lockedActivity || stage1.activity;
  const stage1Synced = { ...stage1, activity: finalActivityForStage2, lessonContent };

  // =========================================================================
  // ETAPA 2 (INVISÍVEL): ROTEIRISTA DE PALCO — Slides Variados + Fotos Reais + Fala-Guia
  // =========================================================================
  const stage2Prompt = `Você é Roteirista Sênior e Diretor de Arte de Apresentações Corporativas da VIVA Eventos.

TOM DE VOZ OBRIGATÓRIO (ANTI-ROBÔ / ANTI-IA):
- Escreva de forma **descontraída, simples, leve e profissional** — como um especialista real da VIVA conduzindo uma conversa inteligente e envolvente.
- LISTA NEGRA (NUNCA USE): "no mundo atual", "é fundamental", "potencializar", "alavancar", "jornada transformadora", "desbloquear", "ecossistema", "sinergia", "paradigma", "diante desse cenário", "vale ressaltar", "nesse sentido", "excelência operacional", "elevar o patamar", "virar o jogo".

SUA MISSÃO (ETAPA 2 DE 2):
Transformar o CONTEÚDO APROFUNDADO DA AULA e a Atividade Prática abaixo em uma apresentação de **10 a 13 slides MEMORÁVEIS, VISUAIS E VARIADOS**, prontos para projetar amanhã, com **fala-guia completa e natural** do facilitador em "speakerNotes".

REGRAS INEGOCIÁVEIS DE CONTEÚDO E VARIEDADE VISUAL:
1. USE DE VERDADE O CONTEÚDO APROFUNDADO: Traga para a apresentação a origem/contexto do tema, os pilares explicados de forma inteligente, exemplos concretos e reflexões provocativas — nunca frases genéricas de 1 linha!
2. VARIE OS LAYOUTS — NUNCA REPITA O MESMO LAYOUT EM 2 SLIDES SEGUIDOS! Use esta paleta de formatos distintos:
   - "cover": Capa de impacto (só slide 1)
   - "story_photo": História, origem ou conceito com 1 parágrafo curto bem escrito em "subtitle" + foto editorial real ("imageTheme" obrigatório!)
   - "big_quote": 1 grande ideia ou reflexão marcante sozinha no centro (ZERO listas/bullets! Apenas "title" forte e "subtitle" curto)
   - "cards_3": 3 cartões lado a lado usando "steps" (3 itens com title + desc curto) — excelente para pilares ou critérios
   - "room_question": Slide de respiro/interação com 1 pergunta aberta provocativa para a sala (fundo escuro ou destaque, sem bullets!)
   - "case_or_dilemma": Exemplo prático real comentado (title + subtitle + highlightBox)
   - "steps": Sequência prática (use no máximo em 1 ou 2 slides, NUNCA em todos!)
   - "activity": A atividade prática oficial (use EXATAMENTE a atividade abaixo, nunca invente outra!)
   - "action_close": Fechamento e próximo passo prático
3. PROIBIDO SLIDE DE "VS." / "JEITO ANTIGO VS JEITO VIVA".
4. NÃO FAÇA LISTA EM TODOS OS SLIDES: Pelo menos metade dos slides NÃO deve ter bullets nem barrinhas — use "big_quote", "story_photo", "room_question" e "cards_3"!
5. SLIDES RESPIRÁVEIS (25 a 50 palavras na tela) + FALA COMPLETA E PROFUNDA EM "speakerNotes" (6 a 9 frases ricas em tom de conversa real).
6. FOTOS EDITORIAIS REAIS EM 2 A 3 SLIDES (especialmente nos slides "story_photo"): preencha "imageTheme" com EXATAMENTE UM destes códigos: "team_meeting" | "strategy_planning" | "presentation_stage" | "finance_analysis" | "leadership_huddle" | "focus_workspace" | "celebration_event". Nos demais slides, deixe "imageTheme" vazio "".
7. REGRA DE REALIDADE: Nunca invente estatísticas, percentuais ou cases fictícios como fatos reais da VIVA.

CONTEÚDO APROFUNDADO DA AULA, PLANO E ATIVIDADE OFICIAL:
${JSON.stringify(stage1Synced)}

RESUMO DO CONTEXTO:
- Programa: ${project.shortName} · Modalidade: ${effectiveModality} · Nível: ${level} · Foco: ${focus}
- Tema: ${draft.topic || 'Não informado'} · Área: ${draft.area || 'Não informada'}
- Regra técnica obrigatória VIVA: ${draft.vivaTechnicalRule || 'Nenhuma'}
- Público: ${draft.avatarDemographics || 'Não especificado'}

Retorne APENAS JSON válido:
{
  "slides": [
    {
      "number": 1,
      "layout": "cover | story_photo | big_quote | cards_3 | room_question | case_or_dilemma | steps | activity | action_close",
      "kicker": "Rótulo curto de palco (ex.: BEM-VINDOS, ORIGEM, REFLEXÃO, NA PRÁTICA, PERGUNTA PARA A SALA, EXEMPLO, MÃO NA MASSA)",
      "title": "Título forte, natural e claro para a plateia",
      "subtitle": "Parágrafo curto ou subtítulo (essencial em story_photo, big_quote, room_question e case_or_dilemma)",
      "bullets": ["opcional — use só quando realmente precisar de lista"],
      "steps": [{ "num": "01", "title": "usado em cards_3, steps ou activity", "desc": "explicação prática clara" }],
      "highlightBox": "opcional: síntese final ou pergunta de apoio",
      "imageTheme": "opcional (2 a 3 slides, obrigatório em story_photo): team_meeting | strategy_planning | presentation_stage | finance_analysis | leadership_huddle | focus_workspace | celebration_event",
      "visualBadge": "${project.shortName}",
      "speakerNotes": "Roteiro completo, rico e natural do que o facilitador deve falar neste slide (6 a 9 frases)",
      "minutes": 5
    }
  ]
}`;

  const stage2Text = await callGeminiJson(apiKey, stage2Prompt, true);
  if (!stage2Text) return null;
  const stage2 = JSON.parse(stage2Text);
  const parsed = { ...stage1Synced, slides: stage2.slides };
  if (!Array.isArray(parsed.slides) || parsed.slides.length === 0) return null;

  const validLayouts = new Set([
    'cover',
    'hook',
    'roma',
    'steps',
    'case_or_dilemma',
    'objections',
    'mistakes',
    'activity',
    'action_close',
    'big_quote',
    'story_photo',
    'cards_3',
    'room_question',
  ]);

  const CURATED_SLIDE_PHOTOS: Record<string, string> = {
    team_meeting:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    strategy_planning:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    presentation_stage:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80',
    finance_analysis:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    leadership_huddle:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    focus_workspace:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
    celebration_event:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
  };

  let imagesAssigned = 0;
  const usedThemes = new Set<string>();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const normalized: SlideSpec[] = parsed.slides.map((s: any, idx: number) => {
    const themeKey = typeof s.imageTheme === 'string' ? s.imageTheme.trim() : '';
    let generatedImageUrl: string | undefined;
    if (
      themeKey &&
      CURATED_SLIDE_PHOTOS[themeKey] &&
      !usedThemes.has(themeKey) &&
      idx > 0 &&
      s.layout !== 'activity' &&
      imagesAssigned < 3
    ) {
      imagesAssigned += 1;
      usedThemes.add(themeKey);
      generatedImageUrl = CURATED_SLIDE_PHOTOS[themeKey];
    }

    return {
      number: idx + 1,
      layout: validLayouts.has(s.layout) ? s.layout : idx === 0 ? 'cover' : 'steps',
      kicker: String(s.kicker || project.shortName).toUpperCase(),
      title: String(s.title || draft.topic || 'Slide'),
      subtitle: s.subtitle ? String(s.subtitle) : undefined,
      bullets: Array.isArray(s.bullets) && s.bullets.length > 0 ? s.bullets.map(String) : undefined,
      steps:
        Array.isArray(s.steps) && s.steps.length > 0
          ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
            s.steps.map((st: any, si: number) => ({
              num: String(st.num || `0${si + 1}`),
              title: String(st.title || ''),
              desc: String(st.desc || ''),
            }))
          : undefined,
      highlightBox: s.highlightBox ? String(s.highlightBox) : undefined,
      imageUrl: generatedImageUrl,
      visualBadge: project.shortName,
      speakerNotes: String(s.speakerNotes || ''),
      minutes: Number(s.minutes) || 5,
    };
  });

  const mainFac = draft.facilitators[0]?.name || 'Facilitador(a)';
  const validBlockTypes = new Set(['abertura', 'conteudo', 'atividade', 'fechamento']);
  const timeline: TimelineBlock[] | undefined = Array.isArray(parsed.timeline)
    ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
      parsed.timeline.map((b: any, i: number) => ({
        id: `ai_tb_${i + 1}`,
        order: i + 1,
        title: String(b.label || b.title || `Bloco ${i + 1}`),
        minutes: Math.max(5, Number(b.minutes) || 15),
        blockType: validBlockTypes.has(b.blockType) ? b.blockType : 'conteudo',
        facilitator: mainFac,
        objective: String(b.objective || ''),
        keyAction: String(b.keyAction || ''),
      }))
    : undefined;

  const activity: LessonDraft['aiGeneratedActivity'] = lockedActivity
    ? lockedActivity
    : parsed.activity
      ? {
          name: String(parsed.activity.name || 'Atividade Prática'),
          durationMinutes: Math.max(10, Number(parsed.activity.durationMinutes) || 30),
          description: String(parsed.activity.description || ''),
          preparation: parsed.activity.preparation ? String(parsed.activity.preparation) : undefined,
          participantCommand: parsed.activity.participantCommand
            ? String(parsed.activity.participantCommand)
            : undefined,
          readyMaterial: parsed.activity.readyMaterial
            ? String(parsed.activity.readyMaterial)
            : undefined,
          steps: Array.isArray(parsed.activity.steps) ? parsed.activity.steps.map(String) : [],
          deliverable: String(parsed.activity.deliverable || ''),
          facilitatorTip: String(parsed.activity.facilitatorTip || ''),
          debriefingQuestions: Array.isArray(parsed.activity.debriefingQuestions)
            ? parsed.activity.debriefingQuestions.map(String)
            : [],
        }
      : undefined;

  return {
    slides: normalized,
    lessonContent: lessonContent || undefined,
    activity,
    timeline,
    firstPracticalAction: parsed.firstPracticalAction ? String(parsed.firstPracticalAction) : undefined,
    executiveSuggestion: parsed.executiveSuggestion ? String(parsed.executiveSuggestion) : undefined,
  };
}

/**
 * Aplica alterações cirúrgicas pedidas pelo professor via prompt sobre o Plano de Aula,
 * o Roteiro do Facilitador e/ou os Slides atuais, mantendo tudo sincronizado!
 */
export async function refineAllMaterialsWithPromptGeminiApi(
  apiKey: string,
  draft: LessonDraft,
  currentSlides: SlideSpec[],
  currentTimeline: TimelineBlock[],
  userInstruction: string,
  target: 'all' | 'slides' | 'plan' | 'script' = 'all'
): Promise<{
  slides: SlideSpec[];
  timeline?: TimelineBlock[];
  summary?: string;
} | null> {
  if (!apiKey.trim() || !userInstruction.trim()) return null;

  const project = getProjectConfig(draft.projectId);
  const imageMap = new Map<number, string>();
  const lightSlides = currentSlides.map((s) => {
    if (s.imageUrl) imageMap.set(s.number, s.imageUrl);
    const { imageUrl: _img, ...rest } = s;
    return rest;
  });

  const targetHint =
    target === 'plan'
      ? 'O foco do pedido é o PLANO DE AULA (blocos, tempos e objetivos), mantendo os slides e falas coerentes.'
      : target === 'script'
        ? 'O foco do pedido é o ROTEIRO DO FACILITADOR (speakerNotes e condução), mantendo os slides coerentes.'
        : 'Aplique o pedido nos slides, falas e plano de aula mantendo tudo sincronizado.';

  const prompt = `Você é Designer Instrucional e Roteirista da VIVA Eventos (tom descontraído, simples, leve e profissional — zero clichês de IA, sem slide "Jeito Antigo vs Jeito VIVA").

${targetHint}

PEDIDO EXATO DO PROFESSOR:
"${userInstruction.trim()}"

PLANO DE AULA ATUAL (timeline):
${JSON.stringify(currentTimeline)}

SLIDES E ROTEIRO ATUAIS (slides + speakerNotes):
${JSON.stringify(lightSlides)}

REGRAS:
1. Aplique fielmente o pedido do professor (editar, adicionar, remover, aprofundar com mais contexto/origem/reflexões, mudar tom ou tempos).
2. PRESERVE intacto tudo o que o professor NÃO pediu para mudar.
3. Nunca invente estatísticas fictícias como fatos reais da VIVA.

Retorne APENAS JSON válido:
{
  "summary": "Resumo em 1 frase curta do que foi ajustado",
  "timeline": [ ...array atualizado de blocos com title, minutes, blockType, objective, keyAction... ],
  "slides": [ ...array completo de slides atualizados no mesmo formato... ]
}`;

  const text = await callGeminiJson(apiKey, prompt, true);
  if (!text) return null;
  const parsed = JSON.parse(text);
  if (!Array.isArray(parsed.slides) || parsed.slides.length === 0) return null;

  const validLayouts = new Set([
    'cover',
    'hook',
    'roma',
    'steps',
    'case_or_dilemma',
    'objections',
    'mistakes',
    'activity',
    'action_close',
    'big_quote',
    'story_photo',
    'cards_3',
    'room_question',
  ]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const normalized: SlideSpec[] = parsed.slides.map((s: any, idx: number) => ({
    number: idx + 1,
    layout: validLayouts.has(s.layout) ? s.layout : idx === 0 ? 'cover' : 'steps',
    kicker: String(s.kicker || project.shortName).toUpperCase(),
    title: String(s.title || draft.topic || 'Slide'),
    subtitle: s.subtitle ? String(s.subtitle) : undefined,
    bullets: Array.isArray(s.bullets) && s.bullets.length > 0 ? s.bullets.map(String) : undefined,
    steps:
      Array.isArray(s.steps) && s.steps.length > 0
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          s.steps.map((st: any, si: number) => ({
            num: String(st.num || `0${si + 1}`),
            title: String(st.title || ''),
            desc: String(st.desc || ''),
          }))
        : undefined,
    highlightBox: s.highlightBox ? String(s.highlightBox) : undefined,
    imageUrl: imageMap.get(Number(s.number) || idx + 1),
    visualBadge: project.shortName,
    speakerNotes: String(s.speakerNotes || ''),
    minutes: Number(s.minutes) || 5,
  }));

  const mainFac = draft.facilitators[0]?.name || 'Facilitador(a)';
  const validBlockTypes = new Set(['abertura', 'conteudo', 'atividade', 'fechamento']);
  const timeline: TimelineBlock[] | undefined = Array.isArray(parsed.timeline)
    ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
      parsed.timeline.map((b: any, i: number) => ({
        id: `ai_tb_${i + 1}`,
        order: i + 1,
        title: String(b.title || b.label || `Bloco ${i + 1}`),
        minutes: Math.max(5, Number(b.minutes) || 15),
        blockType: validBlockTypes.has(b.blockType) ? b.blockType : 'conteudo',
        facilitator: mainFac,
        objective: String(b.objective || ''),
        keyAction: String(b.keyAction || ''),
      }))
    : undefined;

  return {
    slides: normalized,
    timeline,
    summary: parsed.summary ? String(parsed.summary) : undefined,
  };
}

export async function refineSlidesWithPromptGeminiApi(
  apiKey: string,
  draft: LessonDraft,
  currentSlides: SlideSpec[],
  userInstruction: string
): Promise<{ slides: SlideSpec[]; summary?: string } | null> {
  const res = await refineAllMaterialsWithPromptGeminiApi(
    apiKey,
    draft,
    currentSlides,
    draft.aiGeneratedTimeline || draft.timelineBlocks || [],
    userInstruction,
    'slides'
  );
  return res ? { slides: res.slides, summary: res.summary } : null;
}

export async function enhanceWithGeminiApi(
  apiKey: string,
  draft: LessonDraft,
  blueprint: GeneratedBlueprint
): Promise<{ refinedRoma?: string; keyShift?: string; executiveSuggestion?: string } | null> {
  const res = await generateSlidesWithGeminiApi(apiKey, draft, blueprint);
  return res ? { executiveSuggestion: res.executiveSuggestion } : null;
}
