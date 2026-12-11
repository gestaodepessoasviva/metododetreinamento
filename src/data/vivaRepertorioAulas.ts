/**
 * Repertório Oficial da Universidade VIVA (extraído da pasta "O que falta"):
 * 1. Modelo Oficial de Plano de Aula — Aulas ao Vivo (Jornada de Novos Franqueados · Online · 2h)
 * 2. Banco Oficial de Dinâmicas & Ferramentas Interativas (inclui 4 usos de IA ao vivo)
 * 3. Modelo Oficial de Estudo de Caso Ativo em Salas Simultâneas (Aprendizagem Baseada em Problemas)
 */

export const PLANO_AULA_JORNADA_AOVIVO = {
  evento: 'Jornada de Novos Franqueados — Aulas ao Vivo (Online)',
  cargaHorariaMinutos: 120,
  faixaEtaria: '30 a 55 anos',
  publicoAlvo: 'Novos Franqueados',
  macroEstrutura: '1h de conteúdo + 30 min de prática/tira-dúvidas + 15 a 30 min de avaliação ao vivo',
  etapasOficiais: [
    { bloco: 'Abertura', etapa: 'Saudação / Acolhida', minutos: 10, dica: 'Boas-vindas + quebra-gelo rápido no chat ou nuvem de palavras.' },
    { bloco: 'Abertura', etapa: 'Contextualização e Combinados', minutos: 5, dica: 'Agenda do dia, câmeras ligadas, espaço seguro sem julgamento.' },
    { bloco: 'Abertura', etapa: 'Objetivos / ROMA', minutos: 3, dica: 'Apresentar os 3 resultados concretos que o franqueado leva da aula.' },
    { bloco: 'Conteúdo', etapa: 'Conceito', minutos: 10, dica: 'Tópicos claros sem sobrecarregar slides de texto.' },
    { bloco: 'Conteúdo', etapa: 'Detalhamento', minutos: 15, dica: 'Dados, gráficos, dashboards e fontes reais que validam a fala.' },
    { bloco: 'Conteúdo', etapa: 'Solução', minutos: 15, dica: 'Exemplos práticos, perguntas, analogias, gatilhos e storytelling.' },
    { bloco: 'Prática', etapa: 'Prática + Dinâmica', minutos: 12, dica: 'Exercitar os conceitos (ex.: Quiz Mentimeter 3–5 perguntas ou dinâmica ativa).' },
    { bloco: 'Prática', etapa: 'Relato e Processamento', minutos: 10, dica: 'Fase mais importante do ciclo da aprendizagem vivencial: sentir → analisar → conectar.' },
    { bloco: 'Fechamento', etapa: 'Conclusão', minutos: 5, dica: 'Recapitular com palavras-chave e frases de efeito.' },
    { bloco: 'Fechamento', etapa: 'Tira-dúvidas', minutos: 15, dica: 'Levantar a mão e responder dúvidas reais da operação.' },
    { bloco: 'Fechamento', etapa: 'Feedback + CTA', minutos: 5, dica: 'Pesquisa de satisfação + desafio prático para compartilhar no grupo de WhatsApp.' },
    { bloco: 'Avaliação', etapa: 'Avaliação ao Vivo (valendo nota)', minutos: 20, dica: 'Estudo de Caso em salas simultâneas (12 min debate → 2 soluções → 3 min apresentação).' },
    { bloco: 'Fechamento', etapa: 'Encerramento', minutos: 2, dica: 'Agradecimento e avisos finais.' },
  ],
};

export const BANCO_DINAMICAS_VIVA = {
  quebraGelo: [
    { nome: 'Nuvem de palavras', como: 'Pergunta de 1 palavra no Mentimeter ("Como você está hoje?" ou "O que vem à mente sobre [tema]?").' },
    { nome: 'Complete a frase (A/B)', como: 'Todos digitam no chat: "Hoje eu precisava de..." ou "A última coisa que me surpreendeu foi ___".' },
    { nome: 'Mapa mental coletivo', como: 'Padlet ou Miro com 1 palavra no centro; turma adiciona palavras/ideias em 2 min.' },
  ],
  interacaoDiagnostico: [
    { nome: 'Quiz Interativo (Mentimeter)', como: 'Competição de Quiz (3–5 perguntas, 4 alternativas plausíveis, timer + ranking ao vivo para testar, não ensinar).' },
  ],
  aprofundamentoAtivo: [
    { nome: 'O Intruso', como: 'Projetar 4 conceitos/imagens onde 1 não pertence; turma debate qual é o intruso e justifica o porquê.' },
    { nome: 'Sala de Aula Invertida Express (Peer Instruction)', como: 'Texto de 1 pág. ou infográfico (4 min leitura) → duplas explicam uma para outra → desafio conceitual.' },
    { nome: 'Técnica do Aquário (Fishbowl)', como: 'Pequeno círculo interno debate ao vivo enquanto o restante observa e pode entrar no círculo.' },
    { nome: 'Batata Quente', como: 'Professor lança pergunta, aluno responde e escolhe o próximo colega para complementar ou responder a seguinte.' },
    { nome: 'Role-play com IA (Cliente Difícil)', como: 'IA assume papel de cliente/comissão difícil com prompt pronto; participantes praticam atendimento ao vivo.' },
    { nome: 'IA como Banca Examinadora', como: 'Após apresentação dos grupos, IA configurada com critérios faz 1–2 perguntas de aprofundamento em tempo real.' },
    { nome: 'IA para Feedback Instantâneo por Rubrica', como: 'IA compara a solução do grupo com a rubrica e projeta feedback imediato enquanto o facilitador comenta.' },
    { nome: 'Resumo em 3 Linhas com IA', como: 'Ao final da dinâmica, cada grupo usa IA para sintetizar sua solução em 3 linhas antes de apresentar.' },
  ],
  ferramentasOficiais: ['Mentimeter', 'Padlet', 'Miro', 'MindMeister'],
};

export const MODELO_ESTUDO_CASO_ATIVO_VIVA = {
  titulo: 'Caso Franqueado Carlos — Operação Gargalando após Crescimento Comercial',
  formato: 'Aprendizagem Baseada em Problemas · Avaliação ao Vivo em 4 Salas Simultâneas',
  duracaoMinutos: 25,
  dinamicaExecucao: '2 min leitura → 12 min debate em subsalas para definir 2 soluções práticas → 3 min apresentação por grupo',
  cenarioResumo:
    'Franquia com 2 anos, 15 grandes contratos fechados, mas operação gargalando: comissão de Medicina insatisfeita (atraso no cronograma, atendimento lento, Meio Médico fora do padrão visual VIVA), franqueado centralizando tudo, equipe sobrecarregada e franqueadora recebendo notificações.',
  gruposMissao: [
    { grupo: 1, foco: 'Modelo e Rede', pilares: 'Estrutura do modelo de negócio · Funcionamento da franquia' },
    { grupo: 2, foco: 'Experiência e Cultura', pilares: 'Jornada do cliente · Cultura VIVA (celebração, encantamento, transparência)' },
    { grupo: 3, foco: 'Operação e Franqueado', pilares: 'Estrutura operacional · Papel do franqueado (sair da centralização)' },
    { grupo: 4, foco: 'Estratégia e Futuro', pilares: 'Visão estratégica · KPIs (NPS, SLA de atendimento, Margem por evento)' },
  ],
};

export const ESTRUTURA_PRESENCIAL_CONVIVA = {
  projeto: 'CONVIVA (Imersão Presencial · 3 dias · Todos os públicos)',
  proposito:
    'Plataforma estratégica de transformação que conecta pessoas, acelera resultados e fortalece a identidade da rede por meio de experiências práticas, imersivas e aplicáveis.',
  ambientes: [
    'Palco Principal / Plenária (inspiracional, visão estratégica da franqueadora, premiações e grandes talks)',
    'Arenas Simultâneas por função (30 min · máx. 30 participantes · foco total em aplicabilidade real e workshops mão na massa)',
    'Feira de Negócios (fornecedores e parcerias)',
    'Espaços Experienciais (Corpo e Alma, Bem Laranja, Network)',
  ],
  eixosConteudo: ['Pessoas', 'Gestão e Resultados', 'Eventos', 'Cliente', 'Marketing'],
  camposRoteiroTecnicoOficial: [
    'Horário & Bloco (Plenária / Arena / Feira)',
    'TELÃO (PPT oficial, vídeos/vinhetas, cronômetro)',
    'SOM (música entrada/saída sem letra, trilha de premiação)',
    'ILUMINAÇÃO & EFEITOS DE PALCO (ex.: feixes coloridos, chuva de prata)',
    'DINÂMICA & PREMIAÇÃO',
    'OPERACIONAL & HOST DE ARENA (check-in app, microfones, cronômetro)',
  ],
  gamificacaoPresencial: [
    'Ranking de XP no aplicativo do evento (Top 3 + sorteio Top 50)',
    'Meta coletiva de pesquisa de satisfação ao vivo para destravar premiação XP',
    'Premiação de pontualidade (sorteio entre os 100 primeiros a chegar)',
  ],
};

export const ESTRUTURA_PRESENCIAL_MASTER_PLAN = {
  projeto: 'MASTER PLAN (Imersão Presencial Estratégica · 2 dias · Franqueados e Lideranças)',
  estruturaNarrativa: [
    'Abertura Oficial & Propósito/Cultura',
    'Programa de Excelência + Dinâmica Prática de Construção do PE em Mesas',
    'Blocos Estratégicos por Área (Financeiro, Estratégia Meds, Pós-Vendas, Marketing, Pessoas, VIVA Trends)',
    'Resumos das palestras gerados com IA + Encerramento e Happy Hour',
  ],
  dinamicasPresenciais: [
    'Batalha Naval no telão (gamificação entre mesas com pontuação e premiação da mesa vencedora)',
    'Dinâmica de Construção do Programa de Excelência em mesas',
    'Dinâmica mão na massa com LEGO em mesas',
    'Entrega de resumos de palestras criados com IA ao final do evento',
  ],
};

export const ANTI_PADROES_AULAS_VIVA = {
  fontesAnalisadas: [
    'Módulo 13 - POS-VENDAS.pptx (59 slides — exemplo do que NÃO fazer)',
    'Módulo 4 - Cultura - Marcola.pptx (45 slides — exemplo do que NÃO fazer)',
  ],
  regrasProibidas: [
    'Despejo de manual em dezenas de slides (45 a 59 slides listando todos os documentos, itens de buffet/colação ou 25 listas soltas sem foco na ROMA).',
    'Abertura burocrática ou definição de dicionário ("Introdução → O que faz a área?" ou "O que é Cultura? São os termos que definem...").',
    'Paredes de texto no slide (90 a 207 palavras em um único slide — texto denso vai para as Notas do Facilitador, nunca para a tela).',
    '100% exposição passiva: passar o deck inteiro sem 1 único momento de decisão, prática ativa, pergunta situacional ou protagonismo do participante.',
    'Ignorar objeções reais da rotina (tratar tudo como lista ideal sem abordar as travas de tempo, equipe e operação da franquia).',
  ],
  kpisOficiaisPosVendasExtraidos: [
    'MAC (Meta de adesão do contrato)',
    'MC (Margem de contribuição do evento)',
    'Endividamento aluno',
    'NPS geral e NPS Pós-evento',
    'Churn (taxa de alunos desligados)',
    '3 Primeiros boletos',
  ],
};


