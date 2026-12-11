/**
 * Inteligência Metodológica Extraída do Método de Vendas 2.0 (Precursor VIVA)
 * Fontes: 7 apresentações (.pptx · 607 slides) + Transcrições completas (3.898 linhas).
 * Este módulo alimenta o cérebro da IA de Treinamentos da Universidade VIVA.
 */

export const VIVA_METHOD_PILLARS = [
  {
    id: 'planejamento',
    name: 'Planejamento',
    rule: 'Sair do modo automático para o modo consciente antes de entrar em sala.',
  },
  {
    id: 'tijolos',
    name: 'Empilhar Tijolos',
    rule: 'Construir de baixo para cima (Fundação → Parede → Telhado): destino e público sustentam conteúdo, que sustenta narrativa.',
  },
  {
    id: 'intencionalidade',
    name: 'Intencionalidade',
    rule: 'Saber exatamente POR QUE cada slide, história, gatilho ou dinâmica está ali. Nada por acaso.',
  },
  {
    id: 'timing',
    name: 'Timing',
    rule: 'Usar a informação certa na hora certa. Uma boa informação fora de hora joga contra você.',
  },
  {
    id: 'conhecimento_aplicado',
    name: 'Conhecimento Aplicado',
    rule: 'O que acelera o resultado não é conhecimento, é conhecimento aplicado.',
  },
] as const;

export const VIVA_DORES_VS_OBJECOES_RULE = {
  dores: 'Resolvidas com o FRAME / PASSO A PASSO DO MÉTODO (Caixinha 04 · Conteúdo).',
  objecoes: 'Resolvidas com o DISCURSO / NARRATIVA DA AULA (Caixinha 05 · Gatilhos e Narrativa).',
};

export interface VivaTriggerDef {
  id: string;
  name: string;
  tier: 'principal' | 'possivel' | 'especifico';
  tierLabel: 'Principal (Uso Constante)' | 'Possível (Contextual)' | 'Específico (Cirúrgico)';
  vivaDefinition: string;
  integrityRule: string;
  howToApplyInClass: string;
}

export const VIVA_10_TRIGGERS: VivaTriggerDef[] = [
  // PRINCIPAIS (4)
  {
    id: 'historia',
    name: 'História',
    tier: 'principal',
    tierLabel: 'Principal (Uso Constante)',
    vivaDefinition: 'Conecta, gera atenção e retenção e potencializa todos os outros gatilhos.',
    integrityRule: 'Contar como "conselho de amigo" para a turma tirar a própria conclusão — nunca impor sermão nem inventar fatos.',
    howToApplyInClass: 'Abrir um bloco com uma cena real vivida na rede e parar no dilema antes da lição.',
  },
  {
    id: 'prova_social',
    name: 'Prova Social (Maioria Magnética)',
    tier: 'principal',
    tierLabel: 'Principal (Uso Constante)',
    vivaDefinition: 'Atalho de decisão: quando várias pessoas confiáveis seguem um caminho, a maioria puxa os demais.',
    integrityRule: 'Outras pessoas falando vale mais do que o facilitador contar; depende de volume real de evidências.',
    howToApplyInClass: 'Mostrar múltiplos exemplos reais de participantes/franquias que já aplicaram e aprovaram.',
  },
  {
    id: 'autoridade',
    name: 'Autoridade Percebida',
    tier: 'principal',
    tierLabel: 'Principal (Uso Constante)',
    vivaDefinition: 'Não está no título nem na imposição — está na percepção do outro ao ver valor real e domínio técnico.',
    integrityRule: 'Construída entregando profundidade prática e resultados reais, reforçada durante toda a aula sem arrogância.',
    howToApplyInClass: 'Compartilhar critérios técnicos concretos que o participante não descobriria sozinho.',
  },
  {
    id: 'razao',
    name: 'Razão ("POR QUE")',
    tier: 'principal',
    tierLabel: 'Principal (Uso Constante)',
    vivaDefinition: 'Verbalizar a palavra "POR QUE" acompanhada de uma justificativa lógica aumenta drasticamente a adesão.',
    integrityRule: 'A razão precisa ser íntegra, justa e verdadeira — nunca "porque sim".',
    howToApplyInClass: 'Explicar o porquê de cada passo, combinado e atividade antes de pedir ação à turma.',
  },
  // POSSÍVEIS (3)
  {
    id: 'prova_semelhanca',
    name: 'Prova / Semelhança',
    tier: 'possivel',
    tierLabel: 'Possível (Contextual)',
    vivaDefinition: '"Quem vê, crê" + confiamos mais em quem é semelhante a nós (mesma rotina, perfil e desafios).',
    integrityRule: 'Quanto mais pontos de semelhança com o Avatar da aula, maior a credibilidade; nunca fabricar resultados.',
    howToApplyInClass: 'Trazer evidências visuais (prints, antes×depois, relatos) de pessoas com o mesmo perfil da turma.',
  },
  {
    id: 'reciprocidade',
    name: 'Reciprocidade',
    tier: 'possivel',
    tierLabel: 'Possível (Contextual)',
    vivaDefinition: 'Entregar algo de valor real sem ser esperado, resolvendo uma dor concreta da rotina.',
    integrityRule: 'Se parecer troca comercial ou for prometido antes, perde o efeito.',
    howToApplyInClass: 'Entregar uma ferramenta/checklist pronto de surpresa que economiza horas do participante.',
  },
  {
    id: 'escassez',
    name: 'Escassez',
    tier: 'possivel',
    tierLabel: 'Possível (Contextual)',
    vivaDefinition: 'Prazo, condição ou janela limitada acelera a ação.',
    integrityRule: 'Só usar quando 100% real (ex.: janela de 48h ou prazo real da turma); sem confiança vira apelação.',
    howToApplyInClass: 'Definir prazo real de aplicação (ex.: 48h / Foguetinhos até 23h59) e cumprir o combinado.',
  },
  // ESPECÍFICOS (3)
  {
    id: 'ancoragem',
    name: 'Ancoragem',
    tier: 'especifico',
    tierLabel: 'Específico (Cirúrgico)',
    vivaDefinition: 'Oferecer uma referência clara (resultado ou emoção) para ancorar a percepção de valor.',
    integrityRule: 'Usar números ou contrastes reais da rotina do público ("Tamanho da Oportunidade").',
    howToApplyInClass: 'Comparar o cenário atual (ex.: 15% de protagonismo) com o potencial alcançável antes de apresentar os passos.',
  },
  {
    id: 'emocao_surpresa',
    name: 'Emoção / Surpresa',
    tier: 'especifico',
    tierLabel: 'Específico (Cirúrgico)',
    vivaDefinition: '"Não crie expectativas, crie experiências!" As pessoas decidem pela emoção e justificam pela razão.',
    integrityRule: 'Impacto emocional íntegro e pertinente, sem forçação de barra ou pirotecnia vazia.',
    howToApplyInClass: 'Criar 1 momento inesperado de virada de chave ou descoberta prática durante a aula.',
  },
  {
    id: 'especificidade',
    name: 'Especificidade',
    tier: 'especifico',
    tierLabel: 'Específico (Cirúrgico)',
    vivaDefinition: 'Detalhes específicos aumentam a credibilidade (+34,8%); generalidades geram desconfiança.',
    integrityRule: 'Substituir termos genéricos por tempos, passos, exemplos e critérios concretos e verificáveis.',
    howToApplyInClass: 'Nomear tempos exatos, perguntas reais e critérios observáveis em vez de falar "faça uma boa dinâmica".',
  },
];

export const VIVA_OBJECTION_TREE_RULES = {
  principle: 'Objeção é tudo o que impede o participante de chegar à ROMA. Não se "quebra" — se ENFRAQUECE.',
  mappingRules: [
    'Separar "Como a objeção chega" (vermelho/superficial) de "Como definir claramente" (verde/raiz).',
    'Escrever SEMPRE com especificidade (1 medo por vez) e em PRIMEIRA PESSOA ("Eu tenho medo de...", "Eu não quero...").',
    'Classificar Tipo: Universal | Específica de Contexto | Específica da Persona.',
    'Definir Timing: Antecipada (prevenir na aula) | Plantada (desconstruir modelo antigo) | Imediata (só se surgir → registrar na Fase 4 para virar Antecipada).',
  ],
  weakening3Steps: [
    {
      step: 1,
      name: 'Empatia',
      doRule: 'Descrever a situação geradora + validar ("É compreensível pensar/sentir assim", "Eu também pensaria isso se...").',
      dontRule: 'NUNCA discordar ou invalidar ("Não precisa se preocupar", "Não faz sentido achar isso").',
    },
    {
      step: 2,
      name: 'Argumento Lógico',
      doRule: 'Usar obrigatoriamente o Gatilho da RAZÃO ("POR QUE") + Analogia simples + conectar com a solução do método.',
      dontRule: 'NUNCA responder de forma genérica sem explicar o porquê nem mostrar o que resolve.',
    },
    {
      step: 3,
      name: 'Evidência Visual (Regra "São Tomé")',
      doRule: 'Apresentar prova visual (foto, print, vídeo, caso de quem tinha a mesma objeção ou dado com fonte) valorizando os detalhes.',
      dontRule: 'NUNCA confundir argumento lógico com evidência — e nunca inventar prova se o professor não tiver.',
    },
  ],
};

export const VIVA_PHASE4_OUTPUT_CHANNELS = [
  {
    id: 'bastidor',
    label: 'Ação de Bastidor',
    description: 'Ajuste fora da aula: alinhar com um grupo, mandar apoio individual ou corrigir pré-estudo.',
  },
  {
    id: 'discurso',
    label: 'Discurso na Próxima Aula',
    description: 'Tema pontual ou objeção imediata que surgiu ao vivo e agora será antecipada na fala.',
  },
  {
    id: 'ppt_padrao',
    label: 'Incluir no PPT Padrão',
    description: 'Evidência, exemplo ou melhoria que funcionou e deve virar parte definitiva do material oficial.',
  },
] as const;
