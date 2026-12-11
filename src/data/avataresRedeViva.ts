/**
 * Base Oficial de Conhecimento — 9 Personas (Avatares) da Universidade VIVA
 * Fontes reais: 6 ciclos e-NPS Rede VIVA (2024–2026), Diagnóstico de Negociação (50 franquias),
 * DNA Rocket 2026 (59 respostas), Consolidado de Vendedores (87 vendedores · Set/2026)
 * e MKT _ EXP _ MAPEAMENTOS.pdf (Expansão Franqueados).
 */

export type VivaAudienceId =
  | 'todos'
  | 'colaboradores'
  | 'franqueado'
  | 'lideres'
  | 'vendas_med'
  | 'vendas_gerais'
  | 'pos_atendimento'
  | 'pos_relacionamento'
  | 'pos_producao';

export interface VivaPersonaProfile {
  id: VivaAudienceId;
  group: 'Geral' | 'Liderança & Gestão' | 'Vendas' | 'Pós-Vendas';
  name: string;
  maturity: 'pronto' | 'forte' | 'parcial' | 'inicial';
  maturityPercent: number;
  governanceNote?: string;
  sources: string[];
  realMetrics?: string[];
  observedPains: string[];
  observedAspirations: string[];
  professorPromptGaps: string[];
}

export const VIVA_PERSONAS_MAP: VivaPersonaProfile[] = [
  {
    id: 'todos',
    group: 'Geral',
    name: 'TODOS (Rede VIVA Geral)',
    maturity: 'pronto',
    maturityPercent: 95,
    sources: ['6 ciclos e-NPS Rede VIVA (Mar/24–Jul/26 · ~2.000 respostas)'],
    realMetrics: [
      '62% têm até 34 anos (Jul/26 · 204 válidas)',
      '56% têm até 2 anos de casa (rede jovem em expansão)',
      '56% se veem na VIVA por 6 a 10+ anos (42% >10 anos)',
    ],
    observedPains: [
      'Comunicação desalinhada entre áreas (principalmente Comercial × Pós-Vendas) gerando retrabalho.',
      'Falta de fluxogramas e processos padronizados ("muitas coisas ficam subentendidas").',
      'Sobrecarga em picos e falta de clareza sobre plano de cargos e salários (PCS).',
    ],
    observedAspirations: [
      'Construir carreira longa na VIVA (6–10+ anos) em uma cultura jovem, acolhedora e humana.',
      'Sentir orgulho genuíno de realizar sonhos com excelência, processos maduros e autonomia.',
    ],
    professorPromptGaps: [],
  },
  {
    id: 'colaboradores',
    group: 'Geral',
    name: 'COLABORADORES',
    maturity: 'pronto',
    maturityPercent: 95,
    sources: ['e-NPS Julho 2026 (204 válidas)', 'Série histórica e-NPS 2024–2026'],
    observedPains: [
      'Falta de clareza no PCS e acúmulo de funções fora do cargo sem reconhecimento financeiro.',
      'Ruídos de comunicação entre gestores e passagem de bastão Comercial → Pós-Vendas.',
      'Percepção de favoritismo, cobrança desigual e medo de feedback expositivo em público.',
      'Estrutura/equipamentos limitados em algumas unidades (PCs, internet, sala de descanso).',
    ],
    observedAspirations: [
      'Evoluir profissionalmente com critérios claros, boa remuneração e reconhecimento semanal.',
      'Qualidade de vida, equilíbrio (modelo híbrido/previsibilidade) e segurança psicológica.',
      'Pertencer a um time unido ("família") e ver as entregas/sonhos acontecendo de perto.',
    ],
    professorPromptGaps: [],
  },
  {
    id: 'franqueado',
    group: 'Liderança & Gestão',
    name: 'FRANQUEADO',
    maturity: 'forte',
    maturityPercent: 80,
    governanceNote:
      'Os dados de MKT _ EXP _ MAPEAMENTOS.pdf representam motivações e desafios anteriores à entrada na VIVA (excelentes para Jornada de Novos Franqueados). Devem complementar o avatar, sem serem tratados como características obrigatórias de todos os franqueados atuais.',
    sources: ['MKT _ EXP _ MAPEAMENTOS.pdf (12 origens + 3 perfis)', 'DNA Rocket 2026 (21 franqueados comerciais)'],
    realMetrics: [
      '3 perfis de atuação: Operador de Vendas, Operador de Pós-Vendas e Investidor',
      '12 origens profissionais mapeadas (de vendedores a donos de buffet/cerimonial/produtora e multifranqueados)',
    ],
    observedPains: [
      'Na entrada/expansão: estagnação profissional, instabilidade financeira, falta de autonomia, sobrecarga operacional, dificuldade de escalar e insegurança para empreender.',
      'Na operação comercial: escalar VVR da unidade (5M–10M+), estruturar time replicável e vencer concorrência local.',
    ],
    observedAspirations: [
      'Independência, segurança e previsibilidade financeira com autonomia nas decisões.',
      'Reconhecimento no mercado regional, negócio sustentável e expansão empresarial (top performance).',
    ],
    professorPromptGaps: [
      'Dores específicas de gestão pós-inauguração (fluxo de caixa, turnover de equipe e rotina operacional).',
    ],
  },
  {
    id: 'lideres',
    group: 'Liderança & Gestão',
    name: 'LÍDERES',
    maturity: 'parcial',
    maturityPercent: 55,
    sources: ['e-NPS Rede VIVA (bloco Liderança)', 'DNA Rocket 2026 (6 líderes comerciais)'],
    observedPains: [
      'Pressão por bater metas agressivas mantendo o time engajado e unido.',
      'Comunicação e delegação sem cruzar funções, especialmente entre Comercial e Pós-Vendas.',
      'Equilibrar cobrança firme com feedback construtivo (sem expor) e falta de tempo para acompanhar processos.',
    ],
    observedAspirations: [
      'Construir times autônomos com processos replicáveis e alta performance consistente.',
      'Ser referência de cultura, desenvolver pessoas e expandir resultados da unidade.',
    ],
    professorPromptGaps: [
      'Voz direta do próprio líder (maiores travas para delegar, cobrar resultado e reter talentos em Pós-Vendas/Operação).',
    ],
  },
  {
    id: 'vendas_med',
    group: 'Vendas',
    name: 'VENDAS · Vendedores Med',
    maturity: 'pronto',
    maturityPercent: 95,
    sources: ['Diagnóstico Individual de Negociação — Medicina (50 franquias)', 'DNA Rocket 2026', 'Consolidado 87 Vendedores'],
    realMetrics: [
      '92% se autoavaliam nota 3 ou 4 (experientes, mas buscando método)',
      'Maiores gaps: Narrativa (34% baixo), Gatilhos (32%), Personalização (32%), Influências (26%), Objeções (24%)',
      'Ponto mais forte declarado: Conexão genuína (50% Muito!)',
    ],
    observedPains: [
      'Ir no automático sem preparação; investir horas em reuniões longas que não fecham.',
      'Perder para concorrentes com preço menor, salão exclusivo, Reclame Aqui ou hegemonia local.',
      'Travar em objeções duras (rendimento CDI, planilha aberta, falta de histórico Med local, ID visual tradicional).',
      'Medo de soar como "papo de vendedor/charlatão" com gatilhos; frustração com comissões "enviesadas".',
    ],
    observedAspirations: [
      'Dobrar conversão, dominar a narrativa e bater metas milionárias (4M–20M VVR).',
      'Conquistas financeiras grandes (casa própria), virar Legend, liderar time Med ou abrir própria franquia.',
      'Fechar turmas com 100% dos votos usando método replicável, IA e personalização real.',
    ],
    professorPromptGaps: ['Validar desgaste físico de agendas noturnas, festas de atléticas e viagens.'],
  },
  {
    id: 'vendas_gerais',
    group: 'Vendas',
    name: 'VENDAS · Vendedores Gerais',
    maturity: 'forte',
    maturityPercent: 75,
    sources: ['Consolidado de Vendedores Set/2026 (87 ativos)', 'DNA Rocket 2026 (32 vendedores)'],
    realMetrics: [
      '39% (34/87) estão Sem patamar (VVR médio R$ 166k em 2026) mesmo com 4,3 anos de casa',
      'Faixa Master vende R$ 2,57M com apenas 2,2 anos de casa',
      'Quem participa do Método de Vendas (42) vende 2,6x mais (R$ 2,08M vs R$ 793k)',
      'Engajamento VIVA Academy: média 73% (28% abaixo de 40%)',
    ],
    observedPains: [
      'Estagnação fora de patamar mesmo com tempo de casa; depender de improviso em vez de método.',
      'Dificuldade prática em Análise de Concorrentes, Gatilhos Mentais e Precificação de OP.',
      'Baixa adesão em turmas gerais/unificadas e disputa direta por preço.',
    ],
    observedAspirations: [
      'Entrar e subir nos patamares do Lançando Foguetes (Pro → Max → Master → Star → Legend) e ganhar o PIX da Puxada.',
      'Ter previsibilidade de comissão, confiança técnica nas reuniões e estabilidade financeira.',
    ],
    professorPromptGaps: ['Rotina específica de volume/prospecção em turmas gerais e unificadas.'],
  },
  {
    id: 'pos_atendimento',
    group: 'Pós-Vendas',
    name: 'PÓS-VENDAS · Atendimento',
    maturity: 'inicial',
    maturityPercent: 30,
    sources: ['e-NPS Rede VIVA (sinais transversais de atendimento e transição Comercial → Pós-Vendas)'],
    observedPains: [
      'Ruído na passagem de bastão Comercial → Pós-Vendas e conflitos em canais compartilhados (WhatsApp/e-mail).',
      'Falta de fluxogramas claros gerando retrabalho e sobrecarga.',
    ],
    observedAspirations: [
      'Orgulho genuíno de atender bem, clareza de processos e reconhecimento pelo impacto na experiência do formando.',
    ],
    professorPromptGaps: [
      'Principais reclamações/pressões diárias de formandos e pais.',
      'KPIs/metas que mais pesam na rotina do Atendimento.',
      'Diferença prática entre Atendimento × Relacionamento na ponta.',
    ],
  },
  {
    id: 'pos_relacionamento',
    group: 'Pós-Vendas',
    name: 'PÓS-VENDAS · Relacionamento',
    maturity: 'inicial',
    maturityPercent: 35,
    sources: ['e-NPS Rede VIVA', 'Diagnóstico Comercial (sinais de pós-vendas e turmas veteranas)'],
    observedPains: [
      'Atritos pós-assinatura que reduzem a disposição de turmas veteranas em indicar a VIVA.',
      'Desafio de manter expectativas alinhadas e engajamento da comissão por até 6 anos.',
    ],
    observedAspirations: [
      'Construir comissões promotoras de longo prazo, jornada previsível e reconhecimento pela fidelização.',
    ],
    professorPromptGaps: [
      'Principais travas com comissões (adesão, inadimplência, replanejamento).',
      'Desgastes emocionais/relacionais mais frequentes com lideranças estudantis.',
    ],
  },
  {
    id: 'pos_producao',
    group: 'Pós-Vendas',
    name: 'PÓS-VENDAS · Produção',
    maturity: 'inicial',
    maturityPercent: 30,
    sources: ['e-NPS Rede VIVA (sinais de produção, design, prazos e organização de materiais)'],
    observedPains: [
      'Falta de clareza sobre o motivo de escolhas no processo de produção e organização de materiais.',
      'Pressão de prazos e necessidade de reforço em produção/design nos picos de entrega.',
    ],
    observedAspirations: [
      'Entregar eventos incríveis, construir parcerias sólidas com fornecedores e viver a emoção da entrega ao vivo.',
    ],
    professorPromptGaps: [
      'Desgastes físicos/operacionais (finais de semana, madrugadas, fornecedores, imprevistos).',
      'Atritos de escopo prometido pelo Comercial × viabilidade técnica/orçamentária.',
    ],
  },
];
