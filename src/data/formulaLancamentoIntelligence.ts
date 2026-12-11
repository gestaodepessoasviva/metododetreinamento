/**
 * Inteligência Educacional extraída da pasta "Fórmula de lançamento"
 * (Racional Macro Frame Insider, 5 Workbooks Módulos 1-5, Vídeos de Princípios e Obstáculos)
 * + Artigos Oficiais de ROMA (Método DSA — Erico Rocha).
 */

export interface RomaDsaDiagnosis {
  isDestination: boolean;
  isSimple: boolean;
  isAttractive: boolean;
  score: number; // 0..3
  detectedVehicles: string[];
  feedback: string;
}

export const VEHICLE_WARNING_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b\d+\s*(min|minutos|horas|h)\b/i, label: 'duração da aula ("em X min")' },
  { regex: /\b(slide|slides|ppt|powerpoint|apostila)\b/i, label: 'material/slide' },
  { regex: /\b(aprender a|estudar|ver sobre|conhecer o|entender o)\b/i, label: '"aprender/estudar" (processo)' },
  { regex: /\b(dinâmica|ferramenta|software|planilha|sistema|curso|workshop|módulo|palestra)\b/i, label: 'ferramenta/formato (veículo)' },
  { regex: /\b(metodologia|técnica|processo|framework)\b/i, label: 'nome da técnica/método (veículo)' },
];

export const UNREALISTIC_OR_VAGUE_PATTERNS: { regex: RegExp; label: string }[] = [
  { regex: /\b(impec[áa]ve(l|is)|perfeit[oa]s?|100%\s*sem\s*erro|zero\s*retrabalho|na\s+primeira\s+fala|sem\s+correria)\b/i, label: 'promessa irreal ("mundo perfeito")' },
  { regex: /\b(sair\s+da\s+estagna[çc][ãa]o|encantar\s+com\s+respostas|sentir\s+uma\s+[úu]nica)\b/i, label: 'escrita genérica / corporativês' },
];

export const FORMULA_LANCAMENTO_CORE = {
  romaDSA: {
    metaphor: 'Roma não é um avião, é uma cidade. Todas as estradas da aula levam à Roma.',
    goldenRule: 'Destino ≠ Veículo. Você vende/promete o destino que o aluno quer e entrega no caminho o método (veículo) de que ele precisa.',
    realismRule:
      'Regra de Realismo VIVA (validada por T&D): a ROMA precisa ser realista, concreta e pé no chão — NUNCA prometer mundo perfeito ("sem retrabalho", "impecável", "autonomia total em 30 dias", "na primeira fala") nem usar frases vagas/marqueteiras que não dizem nada com nada.',
    steps: [
      { key: 'D', name: 'Destino', question: 'É o resultado/estado aonde o aluno quer chegar — e não o curso, técnica ou ferramenta?' },
      { key: 'S', name: 'Simples', question: 'Preto no branco: o público entende e memoriza em 1 frase sem precisar de contexto?' },
      { key: 'A', name: 'Atrativo', question: 'Conversa diretamente com a dor/desejo real do avatar (Técnica Abre Aspas + Especificidade)?' },
    ],
    wordTest: 'As pessoas entendem essa palavra sem explicação? Colocá-la deixa o destino mais atrativo ou menos atrativo?',
    fourNos: [
      'Não ache que vai acertar de primeira (rascunhe Romas imperfeitas e lapide com o DSA).',
      'Não existe Roma perfeita — existe Roma validada na prática.',
      'Treinamento não é só Roma — método, prática e provas sustentam a entrega.',
      'Não precisa ser um destino garantido — é o norte claro para quem executa.',
    ],
    contrastExamples: [
      { wrongVehicle: 'Aprender a fazer lançamentos digitais', rightRoma: 'Chegar ao 6 em 7 (R$ 100 mil em 7 dias) — Érico Rocha' },
      { wrongVehicle: 'Fazer dieta restrita / reeducação alimentar', rightRoma: 'Ajudar mulheres a emagrecer comendo de tudo — Letícia' },
      { wrongVehicle: 'Aprender software de geoprocessamento de dados', rightRoma: 'Gerar mais renda produzindo mapas — Henrique e Adelino' },
      { wrongVehicle: 'Aprender a técnica de meditação', rightRoma: 'Ter mais serenidade no dia a dia — Saulo Cézar' },
      { wrongVehicle: 'Fazer curso de consultoria empresarial', rightRoma: 'Ganhar R$ 20 mil por mês atuando como consultor empresarial' },
      { wrongVehicle: 'Estudar inglês no modelo tradicional de escolas', rightRoma: 'Aprender inglês de verdade e alcançar a fluência por imersão — Mairo Vergara' },
      { wrongVehicle: 'Fazer artesanato como hobby', rightRoma: 'Viver do próprio artesanato e faturar alto trabalhando em casa — Karyne Otto' },
      { wrongVehicle: 'Aprender ferramentas de coaching', rightRoma: 'Lotar a agenda e construir um negócio de alto valor — Victor Damásio' },
      { wrongVehicle: 'Decorar regras gramaticais de inglês', rightRoma: 'Fazer adultos falarem inglês sem medo de errar — Jober Chaves' },
      { wrongVehicle: 'Tomar excesso de medicamentos', rightRoma: 'Recuperar a saúde, emagrecer e ter mais energia de forma natural — Dr. Dayan Siebra' },
      { wrongVehicle: 'Aparecer nas redes sociais para lançar', rightRoma: 'Faturar alto nos bastidores lançando especialistas, sem precisar aparecer — Priscila Zillo' },
      { wrongVehicle: 'Buscar fórmulas mágicas no marketing digital', rightRoma: 'Ganhar dinheiro na internet construindo negócios sólidos — Ícaro de Carvalho' },
      { wrongVehicle: 'Aprender a mexer em gerenciador de anúncios', rightRoma: 'Viver de gestão de tráfego online gerenciando anúncios para empresas — Pedro Sobral' },
      { wrongVehicle: 'Depender apenas de picos de lançamento', rightRoma: 'Vender todos os dias no piloto automático — Leandro Ladeira' },
      { wrongVehicle: 'Continuar insatisfeito no trabalho', rightRoma: 'Descobrir sua paixão e viver do seu propósito — Paula Abreu' },
      { wrongVehicle: 'Vender sem processo estruturado em PMEs', rightRoma: 'Escalar vendas e estruturar um processo comercial previsível — Conrado Adolpho' },
      { wrongVehicle: 'Falar inglês fluente para passar em concurso', rightRoma: 'Gabaritar as provas de inglês em concursos públicos, mesmo sem falar o idioma — André Cia' },
      { wrongVehicle: 'Fazer procedimentos comuns de estética', rightRoma: 'Faturar alto com procedimentos exclusivos e se tornar referência na região — Natália Beauty' },
      { wrongVehicle: 'Estudar produtividade teórica', rightRoma: 'Assumir o controle da própria vida e multiplicar resultados pessoais e financeiros — Wendell Carvalho' },
      { wrongVehicle: 'Configurar campanhas técnicas no Google Ads', rightRoma: 'Atrair clientes todos os dias usando o Google — Tiago Tessmann' },
      { wrongVehicle: 'Postar conteúdo aleatório nas redes sociais', rightRoma: 'Transformar seguidores em clientes usando Facebook e Instagram — Camila Porto' },
      { wrongVehicle: 'Atender clientes avulsos de coaching', rightRoma: 'Viver exclusivamente de coaching com agenda cheia e segurança financeira — Geronimo Theml' },
      { wrongVehicle: 'Estudar teoria de fitoenergética', rightRoma: 'Alinhar sua energia e prosperar usando a fitoenergética — Bruno Gimenes' },
      { wrongVehicle: 'Configurar plataforma de e-commerce', rightRoma: 'Montar e escalar uma loja virtual lucrativa do zero — Rui Ludovino' },
      { wrongVehicle: 'Assistir 7 aulas sobre Frame e OP (Método de Vendas 2.0 VIVA)', rightRoma: 'Dobrar sua conversão (50%+), deixar de ser refém do concorrente e dominar a negociação' },
    ],
  },
  formalizacaoMetodo: {
    stepsRange: [3, 5] as const,
    rule: 'Dividir a jornada até a ROMA em 3 a 5 passos e subdividir até o menor passo executável pelo aluno.',
  },
  avatarLifecycle: ['Especular', 'Entrevistar', 'Observar', 'Revisitar'] as const,
  raizNutella: {
    raiz: 'Aula ao vivo profunda (30+ min) que gera transformação e autoridade.',
    nutella: 'Recorte curto para o VIVA Academy extraído da aula transmitindo 1 ideia completa.',
  },
  obstacleAntidote3Steps: [
    'Normalização Empática (o medo/trava é humano e não some sozinho)',
    'Micro-ação Executável (ação pequena cura procrastinação; frequência gera excelência)',
    'Prova por Semelhança Real (alguém com menos recurso ou mais dificuldade conseguiu — nunca inventado)',
  ],
  learningCurveRule: 'Curva do Esquecimento (Ver → Resumir → Revisar): o que o aluno não resumiu nem praticou com as próprias mãos, ele não aprendeu.',
};

/**
 * Avalia uma frase de ROMA sob o crivo do Método DSA (Destino, Simples, Atrativo).
 */
export function evaluateRomaDSA(text: string): RomaDsaDiagnosis {
  const clean = text.trim();
  if (!clean) {
    return {
      isDestination: false,
      isSimple: false,
      isAttractive: false,
      score: 0,
      detectedVehicles: [],
      feedback: 'Escreva aonde o participante quer chegar (sem citar o formato, slides ou duração da aula).',
    };
  }

  const detectedVehicles: string[] = [];
  for (const item of VEHICLE_WARNING_PATTERNS) {
    if (item.regex.test(clean)) {
      detectedVehicles.push(item.label);
    }
  }
  const detectedUnrealistic: string[] = [];
  for (const item of UNREALISTIC_OR_VAGUE_PATTERNS) {
    if (item.regex.test(clean)) {
      detectedUnrealistic.push(item.label);
    }
  }

  const isDestination = detectedVehicles.length === 0;
  const wordCount = clean.split(/\s+/).filter(Boolean).length;
  const isSimple = wordCount >= 5 && wordCount <= 28;
  const hasAttractiveSignal =
    detectedUnrealistic.length === 0 &&
    /(sem |dobrar|dominar|sair de|passar a|conquistar|aplicar|autonomia|resultado|vender|faturar|equipe|turma|rotina|indica|f[ãa]s|lucro|caixa)/i.test(
      clean
    );
  const isAttractive = hasAttractiveSignal && wordCount >= 6;

  const score = [isDestination, isSimple, isAttractive].filter(Boolean).length;

  let feedback = 'ROMA redondinha no crivo DSA: destino realista, simples e atrativo.';
  if (!isDestination) {
    feedback = `Atenção (Destino ≠ Veículo): detectamos ${detectedVehicles.join(', ')}. Tire o "como" e foque só no destino que o aluno deseja.`;
  } else if (detectedUnrealistic.length > 0) {
    feedback = `Atenção (Realismo VIVA): detectamos ${detectedUnrealistic.join(', ')}. Deixe o destino mais concreto, humano e pé no chão.`;
  } else if (!isSimple) {
    feedback =
      wordCount > 28
        ? 'Simplifique para 1 frase memorável (menos de 25 palavras), preto no branco.'
        : 'Traga um pouco mais de clareza para que o aluno entenda o destino sem precisar de contexto.';
  } else if (!isAttractive) {
    feedback =
      'Deixe mais atrativo usando a Técnica Abre Aspas (palavras reais do aluno + alívio da maior dor).';
  }

  return {
    isDestination,
    isSimple,
    isAttractive,
    score,
    detectedVehicles,
    feedback,
  };
}

/**
 * Gera 3 opções distintas de ROMA lapidadas (sem veículo) usando EXCLUSIVAMENTE o que o professor escreveu.
 */
export function generateRomaCandidates(params: {
  fromState?: string;
  toState?: string;
  rawIntent?: string;
  mainPain?: string;
  mainAspiration?: string;
}): { label: string; angle: string; text: string }[] {
  const cleanPiece = (s?: string) =>
    (s || '')
      .replace(/\b(em|nos mesmos|usando os mesmos)\s+\d+\s*(min|minutos|horas|h)\b/gi, '')
      .replace(/\b(neste treinamento|nessa aula|nesta aula|nesse curso|com slides?)\b/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim()
      .replace(/\.$/, '');

  const rawClean = cleanPiece(params.rawIntent);
  const toClean = cleanPiece(params.toState);
  const fromClean = cleanPiece(params.fromState);

  if (!rawClean && !toClean && !fromClean) {
    return [];
  }

  const dest = toClean || rawClean;
  const results: { label: string; angle: string; text: string }[] = [];

  if (dest) {
    results.push({
      label: 'Opção 1 · Direta',
      angle: 'Foco no resultado desejado',
      text: `${dest.charAt(0).toUpperCase() + dest.slice(1)}.`,
    });
  }

  if (fromClean && dest) {
    results.push({
      label: 'Opção 2 · Antes e Depois',
      angle: 'Sair da dor atual para o novo cenário',
      text: `Deixar de ${fromClean.toLowerCase()} e passar a ${dest.toLowerCase()}.`,
    });
  } else if (rawClean && toClean && rawClean.toLowerCase() !== toClean.toLowerCase()) {
    results.push({
      label: 'Opção 2 · Combinada',
      angle: 'Unindo transformação e destino',
      text: `${toClean.charAt(0).toUpperCase() + toClean.slice(1)} — ${rawClean.toLowerCase()}.`,
    });
  }

  if (fromClean && dest) {
    results.push({
      label: 'Opção 3 · Destino sem a trava',
      angle: 'Resultado claro eliminando o principal obstáculo',
      text: `${dest.charAt(0).toUpperCase() + dest.slice(1)} — sem ${fromClean.toLowerCase()}.`,
    });
  }

  return results;
}
