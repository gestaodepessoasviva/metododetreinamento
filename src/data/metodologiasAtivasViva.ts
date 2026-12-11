/**
 * BASE DE CONHECIMENTO | METODOLOGIAS ATIVAS E DINÂMICAS — VIVA (Versão 1.0)
 * Fonte oficial: O que falta/Banco_de_Metodologias_Ativas_VIVA.md
 * IDs estáveis: MET01–MET07 (Metodologias estruturantes) e AT01–AT42 (Catálogo de atividades).
 */

export interface StructuralMethodologyViva {
  id: string;
  name: string;
  whenToUse: string;
  structure: string;
}

export interface ActiveActivityViva {
  id: string;
  name: string;
  group:
    | 'Abertura e diagnóstico'
    | 'Compreensão e organização'
    | 'Análise e tomada de decisão'
    | 'Prática e simulação'
    | 'Colaboração e troca'
    | 'Criação e melhoria'
    | 'Consolidação e avaliação'
    | 'Transferência para o trabalho';
  modalities: ('P' | 'S' | 'A')[];
  duration: string;
  purpose: string;
}

export const VIVA_STRUCTURAL_METHODOLOGIES: StructuralMethodologyViva[] = [
  { id: 'MET01', name: 'Sala de aula invertida (Flipped Classroom)', whenToUse: 'Há conteúdo prévio antes do encontro e o tempo ao vivo deve ir para aplicação.', structure: 'Estudo prévio → verificação → prática assistida → síntese' },
  { id: 'MET02', name: 'Aprendizagem baseada em problemas (ABP / PBL)', whenToUse: 'Investigar problema aberto, descobrir o que falta saber e propor solução fundamentada.', structure: 'Problema antes da teoria → hipóteses → investigação → comparação → defesa' },
  { id: 'MET03', name: 'Aprendizagem baseada em projetos (PBL)', whenToUse: 'Exige produto, plano ou solução integrada em etapas com revisão e apresentação.', structure: 'Desafio autêntico → planejamento → construção → feedback → revisão → apresentação' },
  { id: 'MET04', name: 'Aprendizagem baseada em equipes (TBL)', whenToUse: 'Conteúdos prévios, equipes estáveis e decisões simultâneas fundamentadas.', structure: 'Preparo individual → teste individual → teste em equipe → esclarecimentos → escolha simultânea' },
  { id: 'MET05', name: 'Aprendizagem experiencial e prática deliberada', whenToUse: 'Desenvolver habilidade observável (reunião, processo, imprevisto) com repetição e feedback.', structure: 'Tentativa → observação/reflexão → feedback técnico → nova tentativa' },
  { id: 'MET06', name: 'Aprendizagem por investigação (Inquiry-Based)', whenToUse: 'Formular boas perguntas, examinar evidências/dados e construir explicações.', structure: 'Pergunta investigável → coleta/análise → hipótese → verificação → conclusão' },
  { id: 'MET07', name: 'Gamificação e aprendizagem baseada em jogos', whenToUse: 'Elementos lúdicos reforçam comportamentos relevantes, colaboração ou prática repetida.', structure: 'Objetivo → regras claras → desafio → feedback → reflexão (sem depender só de sorte)' },
];

export const VIVA_ACTIVE_ACTIVITIES_CATALOG: ActiveActivityViva[] = [
  // A. Abertura, diagnóstico e curiosidade
  { id: 'AT01', name: 'Pergunta disparadora', group: 'Abertura e diagnóstico', modalities: ['P', 'S', 'A'], duration: '5–10 min', purpose: 'Ativar conhecimentos prévios com uma situação curta e decisão difícil.' },
  { id: 'AT02', name: 'Enquete diagnóstica', group: 'Abertura e diagnóstico', modalities: ['P', 'S', 'A'], duration: '5–10 min', purpose: 'Identificar dúvidas, conceitos equivocados e nível inicial (3–5 perguntas).' },
  { id: 'AT03', name: 'Mito ou verdade com justificativa', group: 'Abertura e diagnóstico', modalities: ['P', 'S', 'A'], duration: '5–15 min', purpose: 'Revelar crenças incorretas confrontando afirmações plausíveis com a regra validada.' },
  { id: 'AT04', name: 'Previsão antes da demonstração', group: 'Abertura e diagnóstico', modalities: ['P', 'S', 'A'], duration: '8–15 min', purpose: 'Pedir previsão justificada antes de revelar resultado e comparar hipóteses.' },
  { id: 'AT05', name: 'Networking com propósito', group: 'Abertura e diagnóstico', modalities: ['P', 'S'], duration: '10–20 min', purpose: 'Duplas rotativas compartilhando desafio real e prática útil ligada ao tema.' },

  // B. Compreensão e organização do conhecimento
  { id: 'AT06', name: 'Pense, discuta e compartilhe (Think-Pair-Share)', group: 'Compreensão e organização', modalities: ['P', 'S'], duration: '6–15 min', purpose: 'Reflexão individual → duplas comparam justificativas → síntese coletiva.' },
  { id: 'AT07', name: 'Instrução entre pares (Peer Instruction)', group: 'Compreensão e organização', modalities: ['P', 'S'], duration: '8–15 min', purpose: 'Voto individual em questão conceitual → debate entre pares → novo voto → explicação.' },
  { id: 'AT08', name: 'Quebra-cabeça cooperativo (Jigsaw)', group: 'Compreensão e organização', modalities: ['P', 'S'], duration: '30–55 min', purpose: 'Grupos especialistas estudam partes complementares e recompõem equipes para síntese única.' },
  { id: 'AT09', name: 'Mapa conceitual', group: 'Compreensão e organização', modalities: ['P', 'S', 'A'], duration: '15–30 min', purpose: 'Organizar nós e conexões nomeadas para visualizar relações, causas e dependências.' },
  { id: 'AT10', name: 'Sequenciamento de etapas', group: 'Compreensão e organização', modalities: ['P', 'S', 'A'], duration: '10–25 min', purpose: 'Ordenar etapas embaralhadas de um processo com justificativa e exceções.' },

  // C. Análise, resolução de problemas e tomada de decisão
  { id: 'AT11', name: 'Estudo de caso', group: 'Análise e tomada de decisão', modalities: ['P', 'S', 'A'], duration: '20–50 min', purpose: 'Analisar cenário contextualizado com restrições, escolher e justificar solução.' },
  { id: 'AT12', name: 'Problema investigativo em equipe', group: 'Análise e tomada de decisão', modalities: ['P', 'S', 'A'], duration: '35–90 min', purpose: 'Separar fatos/hipóteses/dúvidas em problema aberto com fontes liberadas em etapas.' },
  { id: 'AT13', name: 'Detetive de indicadores', group: 'Análise e tomada de decisão', modalities: ['P', 'S', 'A'], duration: '20–45 min', purpose: 'Interpretar painel/planilha fictícia ou anonimizada e definir 3 prioridades justificadas.' },
  { id: 'AT14', name: 'Caça ao erro', group: 'Análise e tomada de decisão', modalities: ['P', 'S', 'A'], duration: '15–30 min', purpose: 'Localizar, classificar impacto e corrigir falhas intencionais em documento/fluxo.' },
  { id: 'AT15', name: 'Matriz de priorização', group: 'Análise e tomada de decisão', modalities: ['P', 'S', 'A'], duration: '15–30 min', purpose: 'Ordenar demandas concorrentes por critérios (impacto, urgência, esforço, risco).' },
  { id: 'AT16', name: 'Dilema e decisão sob restrições', group: 'Análise e tomada de decisão', modalities: ['P', 'S', 'A'], duration: '15–35 min', purpose: 'Avaliar trade-offs, escolher sob restrição, ver consequência e revisar com fundamento.' },

  // D. Prática, simulação e execução
  { id: 'AT17', name: 'Role-play em trios', group: 'Prática e simulação', modalities: ['P', 'S'], duration: '20–40 min', purpose: 'Trios (profissional, interlocutor, observador com checklist) com troca de papéis e repetição.' },
  { id: 'AT18', name: 'Simulação ramificada', group: 'Prática e simulação', modalities: ['P', 'S', 'A'], duration: '20–45 min', purpose: 'Caso em rodadas onde cada escolha gera consequência plausível na rodada seguinte.' },
  { id: 'AT19', name: 'Demonstração, prática e feedback', group: 'Prática e simulação', modalities: ['P', 'S', 'A'], duration: '20–45 min', purpose: 'Especialista demonstra → turma executa em ambiente seguro → feedback → nova tentativa.' },
  { id: 'AT20', name: 'Circuito de estações práticas', group: 'Prática e simulação', modalities: ['P', 'S'], duration: '35–75 min', purpose: '3–4 estações rotativas com tarefas técnicas específicas, critérios e síntese final.' },
  { id: 'AT21', name: 'Simulação de imprevisto (Tabletop)', group: 'Prática e simulação', modalities: ['P', 'S'], duration: '25–50 min', purpose: 'Grupos com papéis respondem a ocorrências operacionais sob pressão controlada.' },
  { id: 'AT22', name: 'Laboratório mão na massa', group: 'Prática e simulação', modalities: ['P', 'S', 'A'], duration: '30–90 min', purpose: 'Produzir artefato profissional utilizável (proposta, plano, fluxo, treinamento) com revisão.' },

  // E. Colaboração, discussão e troca de experiências
  { id: 'AT23', name: '1–2–4–Todos (1-2-4-All)', group: 'Colaboração e troca', modalities: ['P', 'S'], duration: '12–20 min', purpose: 'Individual → duplas → quartetos → plenária para diversidade máxima de contribuições.' },
  { id: 'AT24', name: 'Debate estruturado', group: 'Colaboração e troca', modalities: ['P', 'S'], duration: '20–40 min', purpose: 'Preparar argumentos com evidências, alternar defesa/réplica e fazer síntese com contraponto.' },
  { id: 'AT25', name: 'Aquário (Fishbowl)', group: 'Colaboração e troca', modalities: ['P', 'S'], duration: '20–35 min', purpose: 'Grupo interno conversa ou pratica enquanto observadores anotam comportamentos por critério.' },
  { id: 'AT26', name: 'Café de conversas (World Café)', group: 'Colaboração e troca', modalities: ['P', 'S'], duration: '30–50 min', purpose: 'Mesas/salas rotativas com perguntas conectadas e registro cumulativo para explorar um desafio.' },
  { id: 'AT27', name: 'Consultoria entre pares', group: 'Colaboração e troca', modalities: ['P', 'S'], duration: '20–35 min', purpose: 'Trios onde um traz desafio real, colegas fazem perguntas/hipóteses e ele escolhe uma ação.' },
  { id: 'AT28', name: 'Tour com observação orientada', group: 'Colaboração e troca', modalities: ['P', 'S'], duration: '30–60 min', purpose: 'Visita física ou demonstração real guiada por 3–5 perguntas de observação + conversa final.' },

  // F. Criação, inovação e melhoria
  { id: 'AT29', name: 'Brainwriting', group: 'Criação e melhoria', modalities: ['P', 'S', 'A'], duration: '10–20 min', purpose: 'Ideias escritas em silêncio → colegas complementam → agrupamento e seleção por critérios.' },
  { id: 'AT30', name: 'Mapa de jornada', group: 'Criação e melhoria', modalities: ['P', 'S', 'A'], duration: '25–50 min', purpose: 'Mapear etapas, pontos de contato, dificuldades e oportunidades de melhoria da experiência.' },
  { id: 'AT31', name: 'Oficina de prototipagem', group: 'Criação e melhoria', modalities: ['P', 'S', 'A'], duration: '30–70 min', purpose: 'Construir versão simples testável (fluxo, roteiro, tela), testar com colegas e revisar.' },
  { id: 'AT32', name: 'Inversão de problema (TRIZ)', group: 'Criação e melhoria', modalities: ['P', 'S'], duration: '20–40 min', purpose: 'Listar como gerar o pior resultado possível, reconhecer rotinas reais e definir substituições.' },
  { id: 'AT33', name: 'Cinco porquês com evidências', group: 'Criação e melhoria', modalities: ['P', 'S', 'A'], duration: '15–30 min', purpose: 'Investigar cadeia causal de um problema com evidências e hipóteses a validar.' },
  { id: 'AT34', name: 'Galeria de soluções (Gallery Walk)', group: 'Criação e melhoria', modalities: ['P', 'S', 'A'], duration: '20–40 min', purpose: 'Expor produções, receber devolutivas por critérios e revisar antes da síntese final.' },

  // G. Consolidação, avaliação e reflexão
  { id: 'AT35', name: 'Quiz de recuperação ativa', group: 'Consolidação e avaliação', modalities: ['P', 'S', 'A'], duration: '5–15 min', purpose: 'Perguntas com cenários sem consulta imediata + retorno explicado valorizando qualidade.' },
  { id: 'AT36', name: 'Ensine de volta (Teach-back)', group: 'Consolidação e avaliação', modalities: ['P', 'S', 'A'], duration: '10–20 min', purpose: 'Explicar com palavras próprias (com exemplo e contraexemplo) como se ensinasse um colega.' },
  { id: 'AT37', name: 'Bilhete de saída (Exit Ticket)', group: 'Consolidação e avaliação', modalities: ['P', 'S', 'A'], duration: '3–8 min', purpose: '1 síntese + 1 dúvida + 1 situação de aplicação prática ao final do encontro.' },
  { id: 'AT38', name: 'Banca de demonstração', group: 'Consolidação e avaliação', modalities: ['P', 'S'], duration: '15–30 min/grupo', purpose: 'Apresentação de entregável com perguntas técnicas e devolutiva por rubrica.' },

  // H. Transferência para o trabalho
  { id: 'AT39', name: 'Plano de ação individual', group: 'Transferência para o trabalho', modalities: ['P', 'S', 'A'], duration: '10–20 min', purpose: 'Ação específica, contexto, prazo, evidência e apoio revisados com colega ou professor.' },
  { id: 'AT40', name: 'Desafio de campo', group: 'Transferência para o trabalho', modalities: ['P', 'S', 'A'], duration: '10–15 min prep', purpose: 'Tarefa autêntica de baixo risco no trabalho real após o encontro com registro e retorno.' },
  { id: 'AT41', name: 'Revisão pós-ação (After Action Review)', group: 'Transferência para o trabalho', modalities: ['P', 'S', 'A'], duration: '15–30 min', purpose: 'Comparar esperado × observado, causas, o que funcionou e ajustes (sem caça às bruxas).' },
  { id: 'AT42', name: 'Recuperação espaçada e prática de reforço', group: 'Transferência para o trabalho', modalities: ['P', 'S', 'A'], duration: '5–15 min/rodada', purpose: 'Perguntas/desafios curtos em dias posteriores para consolidar retenção.' },
];

/**
 * Monta o bloco compacto do Banco Oficial de Metodologias Ativas VIVA (MET01–07 + AT01–42)
 * para ser injetado diretamente na inteligência da IA na geração de treinamentos.
 */
export function buildActiveMethodologiesPromptContext(): string {
  const metList = VIVA_STRUCTURAL_METHODOLOGIES.map(
    (m) => `- ${m.id} (${m.name}): ${m.whenToUse}`
  ).join('\n');

  const actList = VIVA_ACTIVE_ACTIVITIES_CATALOG.map(
    (a) => `- ${a.id} ${a.name} [${a.modalities.join('/')} · ${a.duration}]: ${a.purpose}`
  ).join('\n');

  return `BANCO OFICIAL DE METODOLOGIAS ATIVAS VIVA (USE COMO REFERÊNCIA PRIORITÁRIA):
Regras de seleção obrigatórias:
1. Comece pelo comportamento que o participante deve demonstrar — nunca proponha dinâmica só para preencher tempo ou divertir.
2. Priorize reutilizar, adaptar ou combinar atividades deste catálogo (citando o ID exato ATxx / METxx no nome da atividade do Plano de Aula, mas sem colocar código ATxx no título do slide de palco).
3. Adequar à modalidade (P=presencial, S=online síncrono, A=assíncrono) e nunca presumir ferramentas pagas ou salas simultâneas se for presencial.
4. Garantir participação de todos (sem exposição constrangedora ou infantilização) e sempre prever feedback técnico/síntese.
5. Na orientação da atividade (Plano de Aula e Roteiro), entregue instrução executável: preparação do professor, comando pronto aos participantes, passo a passo cronometrado, evidência/entregável, perguntas de fechamento e adaptação alternativa (plano B).

METODOLOGIAS ESTRUTURANTES (MET01–MET07):
${metList}

CATÁLOGO DE ATIVIDADES (AT01–AT42):
${actList}`;
}
