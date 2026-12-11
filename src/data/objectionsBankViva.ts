/**
 * Banco Real de Objeções da Rede VIVA (Diagnóstico Individual de Negociação — 50 franquias)
 * + Motor de Extração Automática de Objeções a partir de Textos Livres (pesquisas, entrevistas, transcrições).
 */

export interface ReferenceObjectionItem {
  id: string;
  layer: 'cliente' | 'participante';
  category: string;
  rawSymptom: string;
  objection: string; // Sempre em 1ª pessoa (Árvore de Objeções)
  situation: string;
  timing: 'antecipada' | 'plantada' | 'imediata';
  hardToAnswer?: boolean;
  source: string;
}

export const CLIENT_OBJECTIONS_VIVA: ReferenceObjectionItem[] = [
  {
    id: 'cli_preco_fee',
    layer: 'cliente',
    category: 'Preço · Fee · Adesões',
    rawSymptom: 'Outra empresa ofereceu um valor melhor / o fee de vocês é caro',
    objection: '"A proposta da concorrente está mais barata e tenho medo de a sala não aderir pagando esse valor."',
    situation: 'Comparação inicial focada só em parcela/valor final antes de entender entrega, segurança e reservas.',
    timing: 'imediata',
    hardToAnswer: true,
    source: 'Diagnóstico Negociação VIVA (SP, Go, Passos, BH, Ipatinga, Floripa, Linhares)',
  },
  {
    id: 'cli_empresa_nova',
    layer: 'cliente',
    category: 'Histórico Local · Medicina',
    rawSymptom: 'Vocês são novos na cidade / nunca entregaram Medicina aqui',
    objection: '"Vocês nunca entregaram um baile de Medicina desse porte aqui na cidade — por que a concorrente tem mais turmas na faculdade?"',
    situation: 'Concorrente usa hegemonia local para gerar medo em turmas novas ou de grande porte.',
    timing: 'antecipada',
    hardToAnswer: true,
    source: 'Diagnóstico Negociação VIVA (SP, Pouso Alegre, Floripa, Rio, Fortaleza, Curitiba, Ipatinga)',
  },
  {
    id: 'cli_reclame_pos',
    layer: 'cliente',
    category: 'Reputação · Pós-Vendas',
    rawSymptom: 'Vi reclamações no Reclame Aqui / pós-vendas ruim',
    objection: '"Vi reclamações da VIVA no Reclame Aqui e ouvi falar que o pós-vendas deixa a desejar ou não entrega conforme prometido."',
    situation: 'Concorrente mostra nota nacional sem contextualizar volume de formandos ou usa casos isolados.',
    timing: 'antecipada',
    source: 'Diagnóstico Negociação VIVA (BH, Contagem, Rio, Passos, João Pessoa, Cuiabá, Volta Redonda)',
  },
  {
    id: 'cli_franquia_sede',
    layer: 'cliente',
    category: 'Franquia · Estrutura Local',
    rawSymptom: 'É franquia e pode sumir / poucos funcionários / atendimento virtual',
    objection: '"Vocês são uma franquia com poucos funcionários (ou sem sede aqui) — quem garante que não vão sumir ou nos deixar na mão?"',
    situation: 'Objeção plantada por concorrentes locais ou quando a negociação acontece 100% online.',
    timing: 'antecipada',
    hardToAnswer: true,
    source: 'Diagnóstico Negociação VIVA (Recife, Barbacena, Go, Porto Alegre, Montes Claros, Contagem)',
  },
  {
    id: 'cli_financeiro_cdi',
    layer: 'cliente',
    category: 'Financeiro · Planilha · CDI',
    rawSymptom: 'Quero planilha aberta / por que o fundo não rende CDI? / dois contratos e multa',
    objection: '"Como funciona o Dinheiro Blindado na prática? Por que não abrem a planilha, por que não rende CDI e por que tem multa de desligamento?"',
    situation: 'Análise contratual e financeira em contratos de longo prazo (até 6 anos).',
    timing: 'plantada',
    hardToAnswer: true,
    source: 'Diagnóstico Negociação VIVA (Pouso Alegre, Porto Alegre, Linhares, JF, Montes Claros, Ipatinga)',
  },
  {
    id: 'cli_espaco_exclusivo',
    layer: 'cliente',
    category: 'Espaço · Atrações · Verticalização',
    rawSymptom: 'A concorrente tem salão próprio/exclusivo e fornecedores próprios',
    objection: '"A concorrente tem salão exclusivo e fornecedores próprios mais baratos — vocês não conseguem entregar no espaço que a turma quer."',
    situation: 'Mercados onde o concorrente controla casa de eventos ou usa verticalização como argumento.',
    timing: 'antecipada',
    hardToAnswer: true,
    source: 'Diagnóstico Negociação VIVA (Rio, Imperatriz, Montes Claros, Recife, João Pessoa, Linhares)',
  },
  {
    id: 'cli_id_visual',
    layer: 'cliente',
    category: 'Identidade Visual · Marca',
    rawSymptom: 'Comunicação tradicional / identidade visual e Instagram',
    objection: '"A VIVA parece uma empresa mais tradicional — o concorrente tem uma identidade visual e comunicação mais jovem e parecida com a nossa turma."',
    situation: 'Público de Medicina (Gen Z) buscando pertencimento, estética moderna e diferenciação no Instagram.',
    timing: 'antecipada',
    source: 'Diagnóstico Negociação VIVA (SP, BH, Ipatinga, Lavras/Varginha)',
  },
  {
    id: 'cli_beneficios_self',
    layer: 'cliente',
    category: 'Benefícios · Self-Service',
    rawSymptom: 'Poucos benefícios / lá podemos escolher eventos isolados',
    objection: '"Vocês oferecem poucos benefícios para a jornada — no concorrente podemos montar eventos isolados (self-service) ou ser turma vitrine."',
    situation: 'Comparação direta de pacote de cortesias/benefícios ou modelo flexível de arrecadação.',
    timing: 'plantada',
    source: 'Diagnóstico Negociação VIVA (SP, Pouso Alegre, JF, Linhares, Ipatinga)',
  },
  {
    id: 'cli_padrao_6anos',
    layer: 'cliente',
    category: 'Longo Prazo · Decisão em Grupo',
    rawSymptom: 'Manter padrão por 6 anos / convencer a sala inteira',
    objection: '"É um contrato de 6 anos — como vou garantir que vocês vão manter esse padrão até o baile e convencer a turma toda?"',
    situation: 'Insegurança natural da comissão ao assumir responsabilidade coletiva por um contrato longo.',
    timing: 'imediata',
    hardToAnswer: true,
    source: 'Diagnóstico Negociação VIVA (Porto Alegre, Ipatinga, Ubá)',
  },
];

export const SELLER_OBJECTIONS_VIVA: ReferenceObjectionItem[] = [
  {
    id: 'vend_sem_formula',
    layer: 'participante',
    category: 'Ceticismo com Método',
    rawSymptom: 'Não existe fórmula certa / cada cliente é diferente',
    objection: '"Não existe fórmula certa nem receita de bolo em vendas — cada turma e cada negociação é completamente diferente."',
    situation: 'Resistência inicial de vendedores experientes em seguir um método estruturado de negociação.',
    timing: 'antecipada',
    source: 'Diagnóstico Negociação VIVA (Barbacena, Go, Montes Claros)',
  },
  {
    id: 'vend_gatilhos_saturados',
    layer: 'participante',
    category: 'Gatilhos Mentais',
    rawSymptom: 'Gatilho mental é papo de vendedor / charlatão',
    objection: '"Gatilho mental já está saturado e soa como papo de vendedor ou charlatão — prefiro conduzir no natural."',
    situation: '32% dos respondentes declararam domínio baixo em gatilhos e associam técnica à manipulação.',
    timing: 'antecipada',
    source: 'Diagnóstico Negociação VIVA (Barbacena, Governador Valadares, Ubá, Ipatinga)',
  },
  {
    id: 'vend_personalizacao_cara',
    layer: 'participante',
    category: 'Personalização',
    rawSymptom: 'Personalizar custa caro / turma só quer copiar veterana',
    objection: '"Personalizar custa caro demais para competir com kits prontos, e no fundo a turma só quer copiar a veterana."',
    situation: 'Quando o vendedor confunde personalização com gasto alto em brindes em vez de escuta no diagnóstico.',
    timing: 'plantada',
    source: 'Diagnóstico Negociação VIVA (Montes Claros, Ubá, Contagem, Volta Redonda)',
  },
  {
    id: 'vend_atletica_concorrente',
    layer: 'participante',
    category: 'Influências · Atléticas',
    rawSymptom: 'Atlética é 100% do concorrente / não temos verba',
    objection: '"Aqui as atléticas já são 100% do concorrente (ou não influenciam mais) e não temos verba para patrocinar."',
    situation: '26% declararam uso baixo de influências por dependerem só de patrocínio financeiro em atléticas.',
    timing: 'plantada',
    source: 'Diagnóstico Negociação VIVA (Curitiba, Ipatinga, Montes Claros, Pouso Alegre, Passos)',
  },
  {
    id: 'vend_veteranos_pos',
    layer: 'participante',
    category: 'Prova Social · Veteranos',
    rawSymptom: 'Veteranos descontentes com pós-vendas / sem Med local',
    objection: '"Não consigo usar turmas veteranas como prova social porque ainda não temos Med aqui ou há atrito com o pós-vendas."',
    situation: 'Trava comum em praças novas ou com ruído operacional, esquecendo provas da rede VIVA.',
    timing: 'imediata',
    source: 'Diagnóstico Negociação VIVA (SP, Floripa, Pouso Alegre, Maceió)',
  },
  {
    id: 'vend_comissao_comprada',
    layer: 'participante',
    category: 'Narrativa · Fatalismo',
    rawSymptom: 'Se a comissão estiver enviesada, não tem narrativa que dê jeito',
    objection: '"Quando a comissão já está enviesada ou ganhando 100% da formatura no concorrente, não existe narrativa que vire o jogo."',
    situation: 'Crença fatalista que faz o vendedor desistir de mapear influenciadores paralelos na turma.',
    timing: 'imediata',
    source: 'Diagnóstico Negociação VIVA (João Pessoa, Juiz de Fora)',
  },
  {
    id: 'vend_ponto_cego',
    layer: 'participante',
    category: 'Ponto Cego',
    rawSymptom: 'Aqui não tem muita objeção / já quebro tudo na conversa',
    objection: '"No meu mercado quase não surgem objeções novas — consigo resolver tudo no improviso da conversa."',
    situation: 'Excesso de confiança sem mapeamento estruturado (34% têm domínio baixo de narrativa).',
    timing: 'antecipada',
    source: 'Diagnóstico Negociação VIVA (Salvador, Manaus, Curitiba, Recife)',
  },
];

export const UNIVERSAL_OBJECTIONS_VIVA: ReferenceObjectionItem[] = [
  {
    id: 'univ_tempo',
    layer: 'participante',
    category: 'Tempo / Rotina corrida',
    rawSymptom: 'Não tenho tempo na rotina para aplicar isso',
    objection: '"Minha rotina já é corrida demais — não vou dar conta de aplicar isso sem atrasar o que já preciso entregar."',
    situation: 'Objeção universal (Hipótese): ideal para Pós-Vendas, Líderes e Franqueados sobrecarregados.',
    timing: 'antecipada',
    source: 'Objeção Universal · Fórmula de Lançamento (Hipótese a validar)',
  },
  {
    id: 'univ_recurso',
    layer: 'participante',
    category: 'Verba / Equipe / Estrutura',
    rawSymptom: 'Na minha unidade não temos gente ou verba para isso',
    objection: '"Na minha franquia/área a equipe é enxuta e não temos verba ou estrutura para rodar isso do jeito ideal."',
    situation: 'Objeção universal (Hipótese): trava de recurso financeiro, equipe reduzida ou ferramenta.',
    timing: 'plantada',
    source: 'Objeção Universal · Fórmula de Lançamento (Hipótese a validar)',
  },
  {
    id: 'univ_medo',
    layer: 'participante',
    category: 'Medo de errar / Exposição',
    rawSymptom: 'Tenho receio de testar e dar errado na frente do time/cliente',
    objection: '"Tenho medo de mudar o jeito que faço hoje, dar errado e gerar atrito com a equipe ou com o cliente."',
    situation: 'Objeção universal (Hipótese): insegurança natural diante de mudança de hábito ou exposição.',
    timing: 'antecipada',
    source: 'Objeção Universal · Fórmula de Lançamento (Hipótese a validar)',
  },
  {
    id: 'univ_diferente',
    layer: 'participante',
    category: '"Aqui é diferente"',
    rawSymptom: 'Na teoria funciona, mas na minha realidade é diferente',
    objection: '"Isso funciona bem na teoria ou em outras franquias, mas na realidade da minha área/cidade é diferente."',
    situation: 'Objeção universal (Hipótese): ceticismo inicial até ver aplicação concreta no próprio contexto.',
    timing: 'imediata',
    source: 'Objeção Universal · Fórmula de Lançamento (Hipótese a validar)',
  },
];

export interface ExtractedObjectionCandidate {
  id: string;
  layer: 'cliente' | 'participante';
  rawSymptom: string;
  objection: string;
  situation: string;
  timing: 'antecipada' | 'plantada' | 'imediata';
}

interface PatternRule {
  id: string;
  regex: RegExp;
  layer: 'cliente' | 'participante';
  objection: string;
  situation: string;
  timing: 'antecipada' | 'plantada' | 'imediata';
}

const EXTRACTION_RULES: PatternRule[] = [
  {
    id: 'ext_preco',
    regex: /(pre[çc]o|caro|barato|valor(es)?|fee|parcela|desconto|or[çc]amento menor)/i,
    layer: 'cliente',
    objection: '"A proposta está mais cara que a do concorrente — não sei se a turma consegue pagar ou vai aderir."',
    situation: 'Captada no texto: resistência ligada a comparação direta de preço, fee ou poder de adesão.',
    timing: 'imediata',
  },
  {
    id: 'ext_nova',
    regex: /(empresa nova|novos na|nunca entreg|sem hist[óo]rico|primeira turma|n[ãa]o entregou)/i,
    layer: 'cliente',
    objection: '"Vocês são novos aqui na região e ainda não têm histórico de entregas desse porte."',
    situation: 'Captada no texto: insegurança por falta de histórico local (geralmente reforçada pelo concorrente).',
    timing: 'antecipada',
  },
  {
    id: 'ext_reclame',
    regex: /(reclame aqui|p[óo]s[- ]?venda|reclama[çc][õo]es|insatisfa[çc][ãa]o|entrega ruim|n[ãa]o entrega)/i,
    layer: 'cliente',
    objection: '"Vi reclamações (Reclame Aqui / pós-vendas) e tenho receio de não entregarem o que prometeram."',
    situation: 'Captada no texto: ruído de reputação, Reclame Aqui ou entregas anteriores.',
    timing: 'antecipada',
  },
  {
    id: 'ext_franquia',
    regex: /(franquia|sem sede|sede local|[àa] dist[âa]ncia|virtual|poucos funcion[áa]rios|pode sumir)/i,
    layer: 'cliente',
    objection: '"Vocês são franquia / atendem à distância — quem garante estrutura e suporte de perto?"',
    situation: 'Captada no texto: desconfiança sobre modelo de franquia, sede física ou tamanho do time local.',
    timing: 'antecipada',
  },
  {
    id: 'ext_financeiro',
    regex: /(planilha aberta|cdi|rendimento|dinheiro blindado|multa|dois contratos|arrecada[çc][ãa]o|seguran[çc]a financeira)/i,
    layer: 'cliente',
    objection: '"Quero segurança no dinheiro: por que a planilha não é aberta, não rende CDI ou tem multa contratual?"',
    situation: 'Captada no texto: dúvidas financeiras e contratuais de longo prazo.',
    timing: 'plantada',
  },
  {
    id: 'ext_espaco',
    regex: /(sal[ãa]o|espa[çc]o pr[óo]prio|exclusiv|casa de eventos|verticaliza|fornecedor(es)?|atra[çc][õo]es)/i,
    layer: 'cliente',
    objection: '"O concorrente tem espaço exclusivo / fornecedores próprios e vocês não conseguem o local ou atrações que queremos."',
    situation: 'Captada no texto: trava ligada à exclusividade de espaço, atrações ou verticalização.',
    timing: 'antecipada',
  },
  {
    id: 'ext_mkt',
    regex: /(identidade visual|marketing|tradicional|instagram|comunica[çc][ãa]o mais jovem|mascote)/i,
    layer: 'cliente',
    objection: '"A identidade visual e a comunicação parecem tradicionais demais para o perfil da nossa turma."',
    situation: 'Captada no texto: percepção de marca/estética frente a concorrentes com linguagem mais jovem.',
    timing: 'antecipada',
  },
  {
    id: 'ext_sem_formula',
    regex: /(n[ãa]o existe f[óo]rmula|receita de bolo|cada cliente [ée] diferente|cada negocia[çc][ãa]o|improviso|autom[áa]tico)/i,
    layer: 'participante',
    objection: '"Não existe fórmula pronta — cada turma e cada negociação é diferente, prefiro conduzir do meu jeito."',
    situation: 'Captada no texto: resistência do próprio participante/vendedor em adotar método estruturado.',
    timing: 'antecipada',
  },
  {
    id: 'ext_gatilho',
    regex: /(gatilho(s)? mentai|papo de vendedor|charlat[ãa]o|saturado|frases prontas|aplico errado)/i,
    layer: 'participante',
    objection: '"Usar gatilhos mentais parece papo de vendedor forçado — tenho receio de soar artificial."',
    situation: 'Captada no texto: bloqueio do participante com técnicas de persuasão por associá-las a manipulação.',
    timing: 'antecipada',
  },
  {
    id: 'ext_tempo',
    regex: /(falta de tempo|n[ãa]o d[áa] tempo|corrido|rotina|sem tempo|30 minutos)/i,
    layer: 'participante',
    objection: '"Não tenho tempo na minha rotina para aplicar tudo isso sem atrasar o que já preciso entregar."',
    situation: 'Captada no texto: objeção universal de tempo e sobrecarga operacional.',
    timing: 'antecipada',
  },
  {
    id: 'ext_sem_verba',
    regex: /(sem verba|custa caro|investimento|n[ãa]o temos capital|atl[ée]tica.*concorrente|n[ãa]o influencia)/i,
    layer: 'participante',
    objection: '"Não temos verba/estrutura para competir nisso (ou o canal já está tomado pela concorrência)."',
    situation: 'Captada no texto: trava de recurso financeiro ou percepção de canal bloqueado.',
    timing: 'plantada',
  },
  {
    id: 'ext_participacao',
    regex: /(c[âa]mera fechada|ningu[ée]m responde|sil[êe]ncio|passiv|muito t[ée]cnico|n[ãa]o d[áa] para fazer din[âa]mica)/i,
    layer: 'participante',
    objection: '"Meu tema é técnico demais ou a turma não interage — na prática ninguém participa."',
    situation: 'Captada no texto: resistência à condução ativa em sala ou online.',
    timing: 'imediata',
  },
];

/**
 * Extrai objeções automaticamente de qualquer texto colado (diagnósticos, pesquisas, transcrições).
 * Respeita a Regra de Realidade: só retorna padrões efetivamente encontrados no texto,
 * sempre acompanhados do trecho original encontrado.
 */
export function extractObjectionsFromText(rawText: string): ExtractedObjectionCandidate[] {
  const clean = rawText.trim();
  if (!clean) return [];

  const fragments = clean
    .split(/[\n\r.;!?]+/)
    .map((f) => f.trim())
    .filter((f) => f.length >= 6);

  const found: ExtractedObjectionCandidate[] = [];
  const usedRuleIds = new Set<string>();

  for (const rule of EXTRACTION_RULES) {
    const matchedFragment = fragments.find((frag) => rule.regex.test(frag));
    if (matchedFragment && !usedRuleIds.has(rule.id)) {
      usedRuleIds.add(rule.id);
      found.push({
        id: `${rule.id}_${Date.now()}`,
        layer: rule.layer,
        rawSymptom:
          matchedFragment.length > 120 ? `${matchedFragment.slice(0, 117)}...` : matchedFragment,
        objection: rule.objection,
        situation: rule.situation,
        timing: rule.timing,
      });
    }
  }

  // Fallback honesto: se houver frases com sinais de dificuldade/trava fora dos padrões pré-mapeados,
  // extrai diretamente o trecho real em 1ª pessoa sem inventar contexto.
  if (found.length === 0) {
    const resistanceCue = /(dificuldade|problema|medo|receio|trava|obje[çc][ãa]o|barreira|n[ãa]o consigo|dif[íi]cil|desconfian[çc]a)/i;
    const genericMatches = fragments.filter((f) => resistanceCue.test(f)).slice(0, 4);
    genericMatches.forEach((frag, idx) => {
      found.push({
        id: `ext_gen_${Date.now()}_${idx}`,
        layer: 'participante',
        rawSymptom: frag.length > 120 ? `${frag.slice(0, 117)}...` : frag,
        objection: `"${frag.charAt(0).toUpperCase() + frag.slice(1).replace(/\.$/, '')}."`,
        situation: 'Trecho de resistência/dificuldade detectado diretamente no texto colado.',
        timing: 'imediata',
      });
    });
  }

  return found;
}
