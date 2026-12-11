import React, { useState } from 'react';
import {
  Plus,
  Search,
  LayoutList,
  LayoutGrid,
  ArrowRight,
  FolderOpen,
} from 'lucide-react';
import { LessonDraft } from '../types/viva';
import { PROJECTS_CATALOG } from '../data/projects';
import { CloudTrainingRecord } from '../lib/supabase';

export interface PhaseMeta {
  id: number;
  name: string;
  color: string;
  steps: { n: number; name: string; hint: string }[];
}

export const VIVA_PHASES: PhaseMeta[] = [
  {
    id: 1,
    name: 'Destino e público',
    color: '#C84500',
    steps: [
      { n: 1, name: 'ROMA', hint: 'Defina o destino simples e atrativo aonde o aluno quer chegar (sem citar o veículo).' },
      { n: 2, name: 'Avatar', hint: 'Confirme os dados do público e complete o que fizer sentido (opcional, sem travar).' },
      { n: 3, name: 'Objeções', hint: 'Traga as resistências reais na 1ª pessoa ou extraia direto de um diagnóstico.' },
    ],
  },
  {
    id: 2,
    name: 'Caminho até a ROMA',
    color: '#1F8A8A',
    steps: [
      { n: 4, name: 'Conteúdo', hint: 'Estruture em 3 a 5 passos claros o que leva o participante até a ROMA.' },
      { n: 5, name: 'Gatilhos e narrativa', hint: 'Escolha provas reais, histórias e gatilhos para dar ritmo e credibilidade.' },
      { n: 6, name: 'Metodologias educacionais', hint: 'Defina a prática ativa de verdade onde o aluno decide, faz e aplica.' },
    ],
  },
  {
    id: 3,
    name: 'Finalizar o treinamento',
    color: '#6B6BB0',
    steps: [
      { n: 7, name: 'Roteiro', hint: 'Revise a arquitetura completa da aula, slides, linha do tempo e falas.' },
      { n: 8, name: 'Materiais', hint: 'Exporte o PPT pronto no padrão VIVA, Plano de Aula, Roteiro e Guia Prático.' },
    ],
  },
  {
    id: 4,
    name: 'Retroalimentar o processo',
    color: '#2E7D32',
    steps: [
      { n: 9, name: 'Aprendizados', hint: 'Registre o que funcionou ao vivo e gere cortes (Nutella) para o VIVA Academy.' },
      { n: 10, name: 'Melhorias contínuas', hint: 'Valide evoluções na Base Viva para deixar a próxima turma ainda mais forte.' },
    ],
  },
];

export function computeStepStatuses(draft: LessonDraft): Record<number, 'done' | 'current' | 'todo'> {
  const filledDores = draft.avatarPostIts.filter((p) => p.kind === 'dor' && p.text.trim()).length;
  const filledAsp = draft.avatarPostIts.filter((p) => p.kind === 'aspiracao' && p.text.trim()).length;

  const doneMap: Record<number, boolean> = {
    1: Boolean((draft.romaRefined || draft.romaToState || draft.romaInitialIntent).trim()),
    2: filledDores >= 3 && filledAsp >= 3,
    3: draft.objections.length >= 1,
    4: draft.stepsToRoma.filter((s) => s.title.trim()).length >= 2,
    5: Boolean(draft.whyNow.trim() || draft.realStory.trim() || draft.noRealStory),
    6: Boolean(draft.learningEvidence.trim() || draft.realApplicationSituations.trim()),
    7: Boolean(draft.validation3Approved || draft.timelineBlocks.length >= 2),
    8: Boolean(draft.validation3Approved && draft.romaAcceptedRefinement),
    9: Boolean(draft.phase4Analyzed || draft.postLessonTranscript.trim() || draft.postLessonNps.trim()),
    10: draft.improvements.some((i) => i.status === 'aplicado'),
  };

  let foundCurrent = false;
  const result: Record<number, 'done' | 'current' | 'todo'> = {};
  for (let n = 1; n <= 10; n++) {
    if (doneMap[n]) {
      result[n] = 'done';
    } else if (!foundCurrent) {
      result[n] = 'current';
      foundCurrent = true;
    } else {
      result[n] = 'todo';
    }
  }
  return result;
}

interface ProjectsScreenProps {
  draft: LessonDraft;
  savedTrainings?: CloudTrainingRecord[];
  activeTrainingId?: string;
  isAdmin: boolean;
  onOpenCurrent: () => void;
  onSelectTraining?: (rec: CloudTrainingRecord) => void;
  onContinueStep: (stepNum: number) => void;
  onCreateNew: () => void;
}

const TABS = ['Todos', 'Em andamento', 'Concluídos'] as const;
const FILTER_THRESHOLD = 5;

function getActionLabel(progress: number): 'Começar' | 'Continuar' | 'Abrir' {
  if (progress === 0) return 'Começar';
  if (progress === 100) return 'Abrir';
  return 'Continuar';
}

export const ProjectsScreen: React.FC<ProjectsScreenProps> = ({
  draft,
  savedTrainings = [],
  activeTrainingId,
  isAdmin,
  onOpenCurrent,
  onSelectTraining,
  onContinueStep,
  onCreateNew,
}) => {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Todos');
  const [programFilter, setProgramFilter] = useState<string>('todos');
  const [query, setQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const visiblePhases = isAdmin ? VIVA_PHASES : VIVA_PHASES.filter((p) => p.id !== 4);
  const totalSteps = isAdmin ? 10 : 8;

  const buildRow = (
    id: string,
    d: LessonDraft,
    updatedLabel: string,
    openFn: () => void,
    continueFn: (stepNum: number) => void
  ) => {
    const st = computeStepStatuses(d);
    const done = visiblePhases.flatMap((p) => p.steps).filter((s) => st[s.n] === 'done').length;
    const prog = Math.round((done / totalSteps) * 100);
    const firstPend = visiblePhases.flatMap((p) => p.steps).find((s) => st[s.n] !== 'done');
    const cNum = firstPend ? firstPend.n : totalSteps;
    const cPhase =
      visiblePhases.find((p) => p.steps.some((s) => s.n === cNum)) || visiblePhases[0];
    const pMeta = PROJECTS_CATALOG.find((p) => p.id === d.projectId) || PROJECTS_CATALOG[0];
    const hasT = Boolean(d.topic.trim());
    const hasA = Boolean(d.area.trim());
    return {
      id,
      name: hasT ? d.topic.trim() : hasA ? d.area.trim() : 'Novo treinamento',
      subtitle: hasT
        ? `${hasA ? d.area.trim() : 'Área a definir'} · ${updatedLabel}`
        : `Tema a definir · ${updatedLabel}`,
      programId: d.projectId,
      programLabel: pMeta.shortName,
      area: d.area.trim(),
      progress: prog,
      where: prog === 100 ? 'Concluído' : `Etapa ${cNum} de ${totalSteps} · ${cPhase.name}`,
      currentStepNum: cNum,
      actionLabel: getActionLabel(prog),
      onClick: openFn,
      onContinue: () => continueFn(cNum),
    };
  };

  const hasActiveContent = Boolean(
    draft.topic.trim() ||
      draft.area.trim() ||
      draft.romaInitialIntent.trim() ||
      draft.audioTranscript.trim()
  );

  // Combina treinamentos salvos na nuvem com o rascunho ativo (somente se tiver algum conteúdo real)
  const otherCloudItems = savedTrainings
    .filter((r) => r.id !== activeTrainingId)
    .map((rec) =>
      buildRow(
        rec.id,
        rec.draft,
        new Date(rec.updated_at).toLocaleDateString('pt-BR'),
        () => (onSelectTraining ? onSelectTraining(rec) : onOpenCurrent()),
        (stepNum) => {
          if (onSelectTraining) onSelectTraining(rec);
          onContinueStep(stepNum);
        }
      )
    );

  const items = [
    ...(hasActiveContent
      ? [
          buildRow(
            activeTrainingId || 'active',
            draft,
            'Editado agora',
            onOpenCurrent,
            (stepNum) => onContinueStep(stepNum)
          ),
        ]
      : []),
    ...otherCloudItems,
  ];

  // Banner "Continuar de onde parou" ativa automaticamente a partir de 2 treinamentos (se houver algum em andamento)
  const resumeItem =
    items.length >= 2
      ? items.find((item) => item.progress > 0 && item.progress < 100) || null
      : null;

  // Só exibe filtros avançados (programa, status, alternador de visão) a partir de 5 treinamentos
  const showAdvancedControls = items.length >= FILTER_THRESHOLD;

  const filtered = items.filter((item) => {
    const matchTab =
      !showAdvancedControls || tab === 'Todos'
        ? true
        : tab === 'Concluídos'
          ? item.progress === 100
          : item.progress < 100;
    const matchProgram =
      !showAdvancedControls || programFilter === 'todos' || item.programId === programFilter;
    const matchQuery =
      !query.trim() ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.area.toLowerCase().includes(query.toLowerCase()) ||
      item.programLabel.toLowerCase().includes(query.toLowerCase());
    return matchTab && matchProgram && matchQuery;
  });

  const activeViewMode = showAdvancedControls ? viewMode : 'list';

  return (
    <main className="mx-auto max-w-[1120px] px-5 py-8 sm:px-10 sm:py-10">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-3xl">
          Meus treinamentos
        </h1>
        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-5 font-display text-sm font-bold text-white shadow-sm transition hover:bg-[#A83900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84500] focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" /> Novo treinamento
        </button>
      </div>

      {/* Banner "Continuar de onde parou" (aparece automaticamente a partir de 2 treinamentos em andamento) */}
      {resumeItem && (
        <button
          type="button"
          onClick={resumeItem.onContinue}
          className="group mt-6 flex w-full cursor-pointer flex-col justify-between gap-4 rounded-2xl bg-[#1A1A1A] p-5 text-left text-white shadow-sm transition hover:bg-[#242424] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84500] focus-visible:ring-offset-2 sm:flex-row sm:items-center sm:px-7 sm:py-6"
        >
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-[#FF9E66]">Continuar de onde parou</div>
            <div className="mt-1 truncate font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
              {resumeItem.name}
            </div>
            <div className="mt-0.5 text-xs text-white/70">{resumeItem.where}</div>
            <div className="mt-3 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#FC5B00]"
                style={{ width: `${resumeItem.progress}%` }}
              />
            </div>
          </div>
          <span className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-white px-6 font-display text-sm font-bold text-[#1A1A1A] shadow-xs transition group-hover:bg-[#FAF8F5]">
            Continuar
          </span>
        </button>
      )}

      {/* Barra de busca só aparece quando já existe pelo menos 1 treinamento */}
      {items.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className={`flex flex-1 flex-wrap items-center gap-2 ${showAdvancedControls ? 'rounded-2xl border border-black/8 bg-white p-3 shadow-2xs' : ''}`}>
          {/* Busca rápida */}
          <div className={`relative min-w-[220px] ${showAdvancedControls ? 'flex-1' : 'w-full sm:max-w-md'}`}>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66676B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar treinamento por tema, área ou programa..."
              className={`w-full rounded-xl border border-black/10 py-2.5 pl-10 pr-3.5 text-xs font-medium text-[#1A1A1A] placeholder:text-[#75767A] focus:border-[#C84500] focus:bg-white focus:outline-none ${
                showAdvancedControls ? 'bg-[#FAF8F5]' : 'bg-white shadow-2xs'
              }`}
            />
          </div>

          {showAdvancedControls && (
            <>
              {/* Filtro por Programa (Jornada, CONVIVA, TNF, etc.) */}
              <select
                value={programFilter}
                onChange={(e) => setProgramFilter(e.target.value)}
                aria-label="Filtrar por programa"
                className="cursor-pointer rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2.5 text-xs font-semibold text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
              >
                <option value="todos">Todos os programas</option>
                {PROJECTS_CATALOG.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortName}
                  </option>
                ))}
              </select>

              {/* Status */}
              <div className="flex items-center gap-1 rounded-xl bg-[#FAF8F5] p-1" role="tablist">
                {TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      tab === t
                        ? 'bg-[#1A1A1A] text-white shadow-2xs'
                        : 'text-[#66676B] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Alternador Lista | Cards compactos */}
              <div className="ml-auto flex items-center gap-1 rounded-xl border border-black/10 bg-[#FAF8F5] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="Visualização em lista"
                  className={`cursor-pointer rounded-lg p-1.5 transition ${
                    viewMode === 'list' ? 'bg-white text-[#C84500] shadow-2xs' : 'text-[#66676B]'
                  }`}
                >
                  <LayoutList className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Visualização em cards"
                  className={`cursor-pointer rounded-lg p-1.5 transition ${
                    viewMode === 'grid' ? 'bg-white text-[#C84500] shadow-2xs' : 'text-[#66676B]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      )}

      {/* Estado vazio (conta nova sem treinamentos) ou busca sem resultados */}
      {items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-black/15 bg-white px-6 py-16 text-center shadow-2xs">
          <FolderOpen className="h-9 w-9 text-[#C84500]/70" />
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#1A1A1A]">
            Você ainda não criou nenhum treinamento
          </h2>
          <p className="mt-1 max-w-md text-xs text-[#66676B]">
            Comece agora para montar seus slides, plano de aula e roteiro do facilitador no padrão VIVA.
          </p>
          <button
            type="button"
            onClick={onCreateNew}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 font-display text-xs font-bold text-white shadow-sm transition hover:bg-[#A83900]"
          >
            <Plus className="h-4 w-4" /> Criar meu primeiro treinamento
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-black/15 bg-white/60 px-6 py-12 text-center">
          <FolderOpen className="h-8 w-8 text-[#75767A]/60" />
          <p className="mt-3 font-display text-sm font-bold text-[#1A1A1A]">
            Nenhum treinamento encontrado.
          </p>
          <button
            type="button"
            onClick={() => {
              setTab('Todos');
              setProgramFilter('todos');
              setQuery('');
            }}
            className="mt-3 cursor-pointer text-xs font-bold text-[#C84500] hover:underline"
          >
            Limpar busca
          </button>
        </div>
      ) : activeViewMode === 'list' ? (
        <>
          {/* DESKTOP/TABLET: Lista limpa com linha inteira clicável */}
          <div className="mt-5 hidden overflow-hidden rounded-2xl border border-black/8 bg-white shadow-2xs sm:block">
            <div className="grid grid-cols-12 border-b border-black/6 bg-[#FAF8F5] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#66676B]">
              <span className="col-span-5">Treinamento</span>
              <span className="col-span-3">Programa e etapa</span>
              <span className="col-span-2">Progresso</span>
              <span className="col-span-2 text-right">Ação</span>
            </div>
            <div className="divide-y divide-black/6">
              {filtered.map((p) => {
                const isDone = p.progress === 100;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={p.onClick}
                    className="group grid w-full cursor-pointer grid-cols-12 items-center gap-3 px-5 py-4 text-left transition hover:bg-[#FFF8F3] focus-visible:bg-[#FFF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C84500]"
                  >
                    <div className="col-span-5 pr-2">
                      <div className="font-display text-sm font-bold text-[#1A1A1A] transition group-hover:text-[#C84500]">
                        {p.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#66676B]">{p.subtitle}</div>
                    </div>
                    <div className="col-span-3">
                      <span className="inline-block rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-bold text-[#1A1A1A] ring-1 ring-black/6">
                        {p.programLabel}
                      </span>
                      <div className="mt-1 text-xs text-[#66676B]">{p.where}</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2.5">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/8">
                        <div
                          className={`h-full rounded-full ${
                            isDone ? 'bg-[#2E7D32]' : 'bg-[#FC5B00]'
                          }`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <span
                        className={`w-9 text-right text-xs font-extrabold ${
                          isDone ? 'text-[#2E7D32]' : 'text-[#1A1A1A]'
                        }`}
                      >
                        {p.progress}%
                      </span>
                    </div>
                    <div className="col-span-2 flex justify-end">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C84500]">
                        {p.actionLabel}{' '}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CELULAR: Cada linha vira um cartão completo e clicável */}
          <div className="mt-5 flex flex-col gap-3 sm:hidden">
            {filtered.map((p) => {
              const isDone = p.progress === 100;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={p.onClick}
                  className="group flex w-full cursor-pointer flex-col gap-3 rounded-2xl border border-black/8 bg-white p-4 text-left shadow-2xs transition active:scale-[0.99] hover:border-[#C84500]/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-bold text-[#1A1A1A] ring-1 ring-black/6">
                      {p.programLabel}
                    </span>
                    <span
                      className={`text-xs font-extrabold ${
                        isDone ? 'text-[#2E7D32]' : 'text-[#1A1A1A]'
                      }`}
                    >
                      {p.progress}%
                    </span>
                  </div>

                  <div>
                    <div className="font-display text-base font-bold leading-snug text-[#1A1A1A] group-hover:text-[#C84500]">
                      {p.name}
                    </div>
                    <div className="mt-0.5 text-xs text-[#66676B]">{p.subtitle}</div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-medium text-[#66676B]">{p.where}</div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/8">
                      <div
                        className={`h-full rounded-full ${
                          isDone ? 'bg-[#2E7D32]' : 'bg-[#FC5B00]'
                        }`}
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end border-t border-black/6 pt-2.5">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C84500]">
                      {p.actionLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        /* VISUALIZAÇÃO EM CARDS COMPACTOS (disponível quando há 5+ treinamentos) */
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const isDone = p.progress === 100;
            return (
              <button
                key={p.id}
                type="button"
                onClick={p.onClick}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-black/8 bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-[#C84500]/40 hover:shadow-sm"
              >
                <div className={`h-1.5 w-full ${isDone ? 'bg-[#2E7D32]' : 'bg-[#FC5B00]'}`} />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-bold text-[#1A1A1A] ring-1 ring-black/6">
                      {p.programLabel}
                    </span>
                    <span
                      className={`text-xs font-extrabold ${
                        isDone ? 'text-[#2E7D32]' : 'text-[#1A1A1A]'
                      }`}
                    >
                      {p.progress}%
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold leading-snug text-[#1A1A1A] group-hover:text-[#C84500]">
                    {p.name}
                  </h4>
                  <p className="text-xs text-[#66676B]">{p.where}</p>
                  <div className="mt-auto pt-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/8">
                      <div
                        className={`h-full rounded-full ${
                          isDone ? 'bg-[#2E7D32]' : 'bg-[#FC5B00]'
                        }`}
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#66676B]">
                      <span>{p.subtitle}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#C84500]">
                        {p.actionLabel} <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </main>
  );
};
