import React, { useRef, useState } from 'react';
import {
  Upload,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Trash2,
  Plus,
  ChevronDown,
} from 'lucide-react';
import { LessonDraft } from '../types/viva';
import { PROJECTS_CATALOG } from '../data/projects';
import { extractContextFromAudioOrText, getProjectConfig } from '../engine/pedagogicalEngine';
import { extractTextFromUploadedFile } from '../engine/fileReader';
import { VoiceMicButton } from './VoiceMicButton';
import { HelpTip } from './HelpTip';

interface StepPreSetupProps {
  draft: LessonDraft;
  apiKey?: string;
  onUpdate: (patch: Partial<LessonDraft>) => void;
  onBackToOverview?: () => void;
  onNext: () => void;
}

const STANDALONE_DELIVERABLES = [
  { id: 'Apresentação (PPT)', title: 'Apresentação (PPT)', subtitle: 'Slides prontos' },
  { id: 'Roteiro', title: 'Roteiro', subtitle: 'Texto para conduzir a aula' },
  { id: 'Plano de aula', title: 'Plano de aula', subtitle: 'Objetivos e atividades' },
  { id: 'Vídeo', title: 'Vídeo', subtitle: 'Roteiro em cenas' },
  { id: 'Materiais de apoio', title: 'Materiais de apoio', subtitle: 'Para o aluno' },
];

const PROGRAM_SUBTITLES: Record<string, string> = {
  jornada: '90 min · Híbrida',
  'master-connect': '60 min · Online ao vivo · Alta interatividade',
  conviva: '20 min · Presencial · Palco Principal ou Arena Temática',
  tnf: 'Presencial · Duração personalizável',
  'master-plan': '90 min · A definir pela VIVA',
};

export const StepPreSetup: React.FC<StepPreSetupProps> = ({
  draft,
  apiKey,
  onUpdate,
  onBackToOverview,
  onNext,
}) => {
  const hasExistingData = Boolean(
    draft.topic.trim() || draft.area.trim() || draft.audioTranscript.trim()
  );
  const [subScreen, setSubScreen] = useState<'fit' | 'details'>(
    hasExistingData ? 'details' : 'fit'
  );
  const [linkChoice, setLinkChoice] = useState<'program' | 'standalone' | null>(
    hasExistingData ? (draft.projectId === 'outro' ? 'standalone' : 'program') : null
  );
  const [customDurationOpen, setCustomDurationOpen] = useState<boolean>(
    Boolean(
      draft.customDurationMinutes &&
        ![20, 30, 60, 90].includes(draft.customDurationMinutes)
    )
  );
  const [areaMenuOpen, setAreaMenuOpen] = useState(false);
  const [customAreaMode, setCustomAreaMode] = useState(false);
  const [extracted, setExtracted] = useState(false);
  const [readingFiles, setReadingFiles] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isLinkedToProgram = linkChoice === 'program';
  const project = getProjectConfig(draft.projectId);
  const fixedPrograms = PROJECTS_CATALOG.filter((p) => p.id !== 'outro');

  const handleSelectLinked = (choice: 'program' | 'standalone') => {
    setLinkChoice(choice);
    setValidationError(null);
    if (choice === 'standalone') {
      const currentDelivs =
        draft.customDeliverables && draft.customDeliverables.length > 0
          ? draft.customDeliverables
          : ['Apresentação (PPT)', 'Roteiro'];
      onUpdate({
        projectId: 'outro',
        customDurationMinutes: draft.customDurationMinutes || 60,
        customModality: draft.customModality || 'Online ao vivo',
        customDeliverables: currentDelivs,
        timelineBlocks: [],
      });
    } else if (draft.projectId === 'outro') {
      onUpdate({ projectId: 'jornada', timelineBlocks: [] });
    }
  };

  const handleContinueFromFit = () => {
    if (!linkChoice) {
      setValidationError('Escolha se o treinamento faz parte de um programa ou é conteúdo avulso.');
      return;
    }
    if (!isLinkedToProgram) {
      if ((draft.customDeliverables || []).length === 0) {
        setValidationError('Escolha pelo menos um entregável para continuar.');
        return;
      }
    }
    setValidationError(null);
    setSubScreen('details');
  };

  const handleContinue = () => {
    const missing: string[] = [];
    if (!draft.projectId) missing.push('Programa ou formato');
    if (draft.projectId === 'outro' && (draft.customDeliverables || []).length === 0) {
      missing.push('pelo menos 1 entregável');
    }
    if (!draft.area.trim()) missing.push('Área / Disciplina');
    if (!draft.topic.trim()) missing.push('Tema específico');
    if (!draft.audioTranscript.trim() && draft.attachments.length === 0) {
      missing.push('Contexto ou material de apoio (texto, áudio ou arquivo)');
    }
    if (missing.length > 0) {
      setValidationError(
        `Preencha os campos obrigatórios antes de continuar: ${missing.join(', ')}.`
      );
      return;
    }
    setValidationError(null);
    onNext();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const fileList = Array.from(files);
    e.target.value = '';
    setReadingFiles(true);
    setValidationError(null);

    const added = [...draft.attachments];
    for (const file of fileList) {
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      const { text, kind } = await extractTextFromUploadedFile(file, apiKey);
      added.push({
        id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        name: file.name,
        kind,
        sizeLabel: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
        extractedSummary:
          text ||
          'Arquivo anexado (não foi possível extrair texto automaticamente — se preferir, cole um resumo acima).',
      });
    }
    onUpdate({ attachments: added });
    setReadingFiles(false);
  };

  // TELA 0A: "Onde este treinamento se encaixa?" (layout limpo aprovado pela VIVA)
  if (subScreen === 'fit') {
    const activeDuration = draft.customDurationMinutes || 60;
    const activeModality = draft.customModality || 'Online ao vivo';
    const activeDeliverables =
      draft.customDeliverables && draft.customDeliverables.length > 0
        ? draft.customDeliverables
        : ['Apresentação (PPT)', 'Roteiro'];

    return (
      <div className="mx-auto max-w-3xl py-8">
        <div className="text-xs font-bold text-[#C84500]">Novo treinamento</div>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1A1A1A]">
          Onde este treinamento se encaixa?
        </h1>
        <p className="mt-1.5 text-sm text-[#66676B]">
          Isso define o método, a duração e o formato que a IA vai seguir.
        </p>

        {/* 2 cartões principais */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleSelectLinked('program')}
            className={`cursor-pointer rounded-2xl border-2 p-5 text-left transition ${
              linkChoice === 'program'
                ? 'border-[#C84500] bg-[#FFF5EC]'
                : 'border-black/10 bg-white hover:border-black/25'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="font-display text-base font-extrabold text-[#1A1A1A]">
                Dentro de um programa da VIVA
              </span>
              {linkChoice === 'program' && (
                <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-[#C84500]" />
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#66676B]">
              Segue o método, a duração e o formato do programa.
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleSelectLinked('standalone')}
            className={`cursor-pointer rounded-2xl border-2 p-5 text-left transition ${
              linkChoice === 'standalone'
                ? 'border-[#C84500] bg-[#FFF5EC]'
                : 'border-black/10 bg-white hover:border-black/25'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="font-display text-base font-extrabold text-[#1A1A1A]">
                Conteúdo avulso
              </span>
              {linkChoice === 'standalone' && (
                <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-[#C84500]" />
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#66676B]">
              Fora de um programa. Você define tempo e entregáveis.
            </p>
          </button>
        </div>

        {/* RAMO 1: Dentro de um programa da VIVA */}
        {linkChoice === 'program' && (
          <div className="mt-7">
            <div className="text-xs font-bold text-[#1A1A1A]">Escolha o programa</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {fixedPrograms.map((p) => {
                const active = draft.projectId === p.id;
                const subtitle =
                  PROGRAM_SUBTITLES[p.id] ||
                  `${p.durationMinutes} min · ${p.modality.split('(')[0].trim()}`;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={p.pendingDefinition}
                    onClick={() =>
                      onUpdate({
                        projectId: p.id,
                        timelineBlocks: [],
                      })
                    }
                    className={`flex min-h-[104px] cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                      p.pendingDefinition
                        ? 'cursor-not-allowed border-dashed border-black/15 bg-[#F2EFEA]/70 opacity-65'
                        : active
                          ? 'border-2 border-[#C84500] bg-[#FFF5EC]'
                          : 'border-black/10 bg-white hover:border-black/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-extrabold leading-snug text-[#1A1A1A]">
                        {p.pendingDefinition ? `${p.shortName} (Pendente)` : p.shortName}
                      </span>
                      {!p.pendingDefinition && active && (
                        <span className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full bg-[#C84500]" />
                      )}
                    </div>
                    <div className="mt-2 text-[11px] leading-relaxed text-[#66676B]">
                      {subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {draft.projectId === 'tnf' && (
              <div className="mt-5">
                <div className="text-xs font-semibold text-[#66676B]">
                  Duração desta aula do TNF
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {[60, 90, 120, 180].map((mins) => {
                    const active = (draft.customDurationMinutes || 120) === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => onUpdate({ customDurationMinutes: mins })}
                        className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                            : 'border-black/10 bg-white text-[#1A1A1A] hover:border-black/25'
                        }`}
                      >
                        {mins} min
                      </button>
                    );
                  })}
                  <input
                    type="number"
                    min={15}
                    max={480}
                    value={draft.customDurationMinutes || 120}
                    onChange={(e) =>
                      onUpdate({
                        customDurationMinutes: Math.max(15, Number(e.target.value) || 60),
                      })
                    }
                    className="w-20 rounded-full border border-black/10 bg-white px-3 py-1.5 text-center text-xs font-bold text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* RAMO 2: Conteúdo avulso */}
        {linkChoice === 'standalone' && (
          <div className="mt-7 space-y-5">
            <div className="text-xs font-bold text-[#1A1A1A]">
              Defina o tempo e os entregáveis
            </div>

            {/* Duração */}
            <div>
              <div className="text-xs font-medium text-[#66676B]">Duração</div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {[20, 30, 60, 90].map((mins) => {
                  const active = !customDurationOpen && activeDuration === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => {
                        setCustomDurationOpen(false);
                        onUpdate({ customDurationMinutes: mins });
                      }}
                      className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-black/10 bg-white text-[#1A1A1A] hover:border-black/25'
                      }`}
                    >
                      {mins} min
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setCustomDurationOpen(true)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    customDurationOpen
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                      : 'border-black/10 bg-white text-[#1A1A1A] hover:border-black/25'
                  }`}
                >
                  Outra
                </button>
                {customDurationOpen && (
                  <div className="inline-flex items-center gap-1.5">
                    <input
                      type="number"
                      min={10}
                      max={480}
                      value={activeDuration}
                      onChange={(e) =>
                        onUpdate({
                          customDurationMinutes: Math.max(10, Number(e.target.value) || 60),
                        })
                      }
                      className="w-20 rounded-full border border-[#C84500] bg-white px-3 py-1.5 text-center text-xs font-bold text-[#1A1A1A] focus:outline-none"
                      autoFocus
                    />
                    <span className="text-xs text-[#66676B]">min</span>
                  </div>
                )}
              </div>
            </div>

            {/* Formato */}
            <div>
              <div className="text-xs font-medium text-[#66676B]">Formato</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    { label: 'Presencial', value: 'Presencial' },
                    { label: 'Online ao vivo', value: 'Online ao vivo' },
                    { label: 'Híbrida', value: 'Híbrido' },
                  ] as const
                ).map((fmt) => {
                  const active = activeModality === fmt.value;
                  return (
                    <button
                      key={fmt.value}
                      type="button"
                      onClick={() => onUpdate({ customModality: fmt.value })}
                      className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-black/10 bg-white text-[#1A1A1A] hover:border-black/25'
                      }`}
                    >
                      {fmt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Entregáveis */}
            <div>
              <div className="text-xs font-medium text-[#66676B]">
                <strong className="font-bold text-[#1A1A1A]">Entregáveis</strong>{' '}
                <span>(escolha um ou mais)</span>
              </div>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {STANDALONE_DELIVERABLES.map((item) => {
                  const selected = activeDeliverables.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        const next = selected
                          ? activeDeliverables.filter((x) => x !== item.id)
                          : [...activeDeliverables, item.id];
                        onUpdate({ customDeliverables: next });
                        setValidationError(null);
                      }}
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition ${
                        selected
                          ? 'border-2 border-[#C84500] bg-[#FFF5EC]'
                          : 'border-black/10 bg-white hover:border-black/25'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                          selected
                            ? 'bg-[#C84500] text-white'
                            : 'border border-black/25 bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[#1A1A1A]">{item.title}</div>
                        <div className="mt-0.5 text-[11px] text-[#66676B]">{item.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {validationError && (
          <div className="mt-5 rounded-xl bg-[#FDECEA] px-4 py-2.5 text-xs font-semibold text-[#C62828]">
            {validationError}
          </div>
        )}

        {/* Rodapé limpo */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onBackToOverview?.()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-black/10 bg-white px-5 py-2.5 text-xs font-semibold text-[#1A1A1A] transition hover:border-black/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para a visão geral
          </button>

          <button
            type="button"
            disabled={!linkChoice}
            onClick={handleContinueFromFit}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C84500] px-6 py-2.5 font-display text-xs font-extrabold text-white transition hover:bg-[#A83900] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continuar <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  // TELA 0B: Área, Tema, Nível, Foco e Contexto / Materiais
  return (
    <div className="mx-auto max-w-4xl py-4">
      <div className="overflow-hidden rounded-3xl border border-black/8 bg-white shadow-sm">
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSubScreen('fit')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#4A4A4F] transition hover:border-[#C84500] hover:text-[#C84500]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Trocar programa ou formato
            </button>
            <span className="rounded-full bg-[#FFF0E6] px-3 py-1 text-[11px] font-bold text-[#C84500]">
              {isLinkedToProgram
                ? `${project.shortName} · ${
                    draft.projectId === 'tnf'
                      ? `${draft.customDurationMinutes || 120} min`
                      : `${project.durationMinutes} min`
                  }`
                : `Conteúdo avulso · ${draft.customDurationMinutes || 60} min · ${
                    draft.customModality || 'Online ao vivo'
                  }`}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#1A1A1A]">
            Sobre o que é este treinamento?
          </h1>
          <p className="mt-1 text-sm text-[#66676B]">
            Informe o tema, o nível da turma e suba ou conte o material que você já tem.
          </p>

          <div className="mt-5">
            {/* 2. Menu visual melhorado de Área / Disciplina + Tema específico */}
            <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <label className="text-xs font-bold text-[#1A1A1A]">
                Área / Disciplina <span className="text-[#C84500]">*</span>
              </label>

              {customAreaMode ? (
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={draft.area}
                    onChange={(e) => {
                      onUpdate({ area: e.target.value });
                      setValidationError(null);
                    }}
                    placeholder="Digite o nome da área..."
                    className="flex-1 rounded-xl border border-[#C84500] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1A1A1A] focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setCustomAreaMode(false)}
                    className="cursor-pointer rounded-xl border border-black/10 bg-[#FAF8F5] px-3 text-xs font-semibold text-[#66676B] hover:text-[#1A1A1A]"
                  >
                    Lista
                  </button>
                </div>
              ) : (
                <div className="relative mt-1.5">
                  <button
                    type="button"
                    onClick={() => setAreaMenuOpen((v) => !v)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-black/15 bg-[#FAF8F5] px-3.5 py-2.5 text-left text-sm font-medium text-[#1A1A1A] transition hover:border-black/30 focus:border-[#C84500] focus:bg-white focus:outline-none"
                  >
                    <span className={draft.area ? 'text-[#1A1A1A]' : 'text-[#75767A]'}>
                      {draft.area || 'Selecione uma área...'}
                    </span>
                    <ChevronDown className="h-4 w-4 text-[#66676B]" />
                  </button>

                  {areaMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setAreaMenuOpen(false)}
                      />
                      <div className="absolute left-0 right-0 z-20 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border border-black/10 bg-white p-1.5 shadow-xl">
                        {project.areas.map((a) => (
                          <button
                            key={a}
                            type="button"
                            onClick={() => {
                              onUpdate({ area: a });
                              setAreaMenuOpen(false);
                              setValidationError(null);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                              draft.area === a
                                ? 'bg-[#FFF1E8] text-[#C84500]'
                                : 'text-[#1A1A1A] hover:bg-[#FAF8F5]'
                            }`}
                          >
                            <span>{a}</span>
                            {draft.area === a && <Check className="h-3.5 w-3.5" />}
                          </button>
                        ))}
                        <div className="my-1 border-t border-black/8" />
                        <button
                          type="button"
                          onClick={() => {
                            setAreaMenuOpen(false);
                            setCustomAreaMode(true);
                            onUpdate({ area: '' });
                          }}
                          className="flex w-full cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#C84500] hover:bg-[#FFF8F3]"
                        >
                          <Plus className="h-3.5 w-3.5" /> Outra área
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#1A1A1A]">
                  Tema específico <span className="text-[#C84500]">*</span>
                </label>
                <VoiceMicButton
                  compact
                  onTranscript={(txt) =>
                    onUpdate({ topic: (draft.topic ? draft.topic + ' ' : '') + txt })
                  }
                />
              </div>
              <input
                type="text"
                value={draft.topic}
                onChange={(e) => {
                  onUpdate({ topic: e.target.value });
                  setValidationError(null);
                }}
                placeholder="Assunto principal da aula..."
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {isLinkedToProgram && project.academyAvoidOverlap && (
            <div className="mt-4">
              <label className="text-xs font-bold text-[#66676B]">
                Já existe no VIVA Academy? (opcional — evita repetir ao vivo)
              </label>
              <input
                type="text"
                value={draft.academyPreStudy}
                onChange={(e) => onUpdate({ academyPreStudy: e.target.value })}
                placeholder="Informe se já existe conteúdo prévio no VIVA Academy..."
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
              />
            </div>
          )}

          {/* 3 ajustes rápidos de profundidade */}
          <div className="mt-5 grid gap-4 rounded-2xl border border-black/8 bg-[#FAF8F5] p-4 sm:grid-cols-2">
            <div>
              <div className="text-xs font-bold text-[#1A1A1A]">
                Nível da turma neste assunto <span className="text-[#C84500]">*</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(['Iniciante', 'Intermediário', 'Avançado'] as const).map((lvl) => {
                  const active = (draft.audienceLevel || 'Intermediário') === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => onUpdate({ audienceLevel: lvl })}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-black/10 bg-white text-[#1A1A1A] hover:border-black/25'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-[#1A1A1A]">
                Foco principal do encontro <span className="text-[#C84500]">*</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(
                  [
                    'Técnico / passo a passo',
                    'Comportamental / prática',
                    'Alinhamento / sensibilização',
                  ] as const
                ).map((foc) => {
                  const active = (draft.trainingFocus || 'Comportamental / prática') === foc;
                  return (
                    <button
                      key={foc}
                      type="button"
                      onClick={() => onUpdate({ trainingFocus: foc })}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? 'border-[#C84500] bg-[#C84500] text-white'
                          : 'border-black/10 bg-white text-[#1A1A1A] hover:border-black/25'
                      }`}
                    >
                      {foc}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <label className="text-xs font-bold text-[#1A1A1A]">
                    Alguma regra ou detalhe técnico da VIVA que não pode faltar? (opcional)
                  </label>
                  <HelpTip
                    label="Ver exemplos"
                    title="O que entra aqui?"
                    description="Qualquer padrão interno, etapa obrigatória de sistema, política da franqueadora ou regra de negócio que a IA precisa respeitar nos slides e atividades."
                    example="“Todo contrato acima de R$ 80 mil precisa de aprovação da diretoria antes de ir para a comissão” ou “O fechamento de caixa segue sempre a aba Fluxo no sistema X”."
                  />
                </div>
                <VoiceMicButton
                  compact
                  onTranscript={(txt) =>
                    onUpdate({
                      vivaTechnicalRule:
                        (draft.vivaTechnicalRule ? draft.vivaTechnicalRule + ' ' : '') + txt,
                    })
                  }
                />
              </div>
              <input
                type="text"
                value={draft.vivaTechnicalRule || ''}
                onChange={(e) => onUpdate({ vivaTechnicalRule: e.target.value })}
                placeholder="Digite se houver alguma regra ou critério obrigatório..."
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
              />
            </div>
          </div>

          {/* 3. Contexto ou material de apoio + Áudio + Upload real */}
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <label className="text-xs font-bold text-[#1A1A1A]">
                  Contexto ou material de apoio <span className="text-[#C84500]">*</span>
                </label>
                <HelpTip
                  label="O que colocar aqui?"
                  title="Como dar o melhor contexto para a IA"
                  description="Conte em poucas palavras (ou por áudio) o objetivo do encontro, a estrutura que você imaginou e o que não pode ficar de fora. Você também pode subir um PPT antigo, PDF ou manual — a IA lê tudo por dentro."
                  example="“Quero apresentar a nova ferramenta de IA para os líderes da franqueadora, testar na prática durante o encontro e colher feedback de bugs e melhorias.”"
                />
              </div>
              <div className="flex items-center gap-2">
                <VoiceMicButton
                  label="Falar"
                  onTranscript={(txt) =>
                    onUpdate({
                      audioTranscript:
                        (draft.audioTranscript ? draft.audioTranscript + '\n' : '') + txt,
                    })
                  }
                />
                <button
                  type="button"
                  disabled={readingFiles}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF8F5] px-3 py-1 text-[11px] font-bold text-[#1A1A1A] transition hover:border-[#C84500] hover:text-[#C84500] disabled:opacity-50"
                >
                  <Upload className="h-3 w-3" />
                  {readingFiles ? 'Lendo arquivo...' : 'Subir arquivo (PDF, Word, PPT)'}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.pptx,.txt,.md,.csv,audio/*,image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>

            <textarea
              rows={4}
              value={draft.audioTranscript}
              onChange={(e) => {
                onUpdate({ audioTranscript: e.target.value });
                setValidationError(null);
              }}
              placeholder="Explique livremente tudo o que você imagina para esta aula: contexto, como quer conduzir, estrutura desejada ou pontos que precisam aparecer..."
              className="mt-1.5 w-full rounded-xl border border-black/12 bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
            />

            {draft.audioTranscript.trim() && (
              <button
                type="button"
                onClick={() => {
                  onUpdate(extractContextFromAudioOrText(draft.audioTranscript, draft));
                  setExtracted(true);
                  setTimeout(() => setExtracted(false), 3000);
                }}
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1A1A1A] px-3.5 py-2 text-xs font-bold text-white hover:bg-black/85"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FF9E66]" />
                {extracted ? '✓ Sugestões extraídas!' : 'Aproveitar anotações nas próximas etapas'}
              </button>
            )}

            {draft.attachments.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {draft.attachments.map((a) => {
                  const hasRealContent =
                    a.extractedSummary.length > 60 &&
                    !a.extractedSummary.startsWith('Arquivo anexado (não foi possível');
                  return (
                    <span
                      key={a.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF8F5] px-3 py-1 text-xs font-medium"
                    >
                      <FileText className="h-3 w-3 text-[#C84500]" />
                      <span>{a.name}</span>
                      {hasRealContent && (
                        <span className="rounded-full bg-[#E8F5E9] px-1.5 py-0.5 text-[10px] font-bold text-[#2E7D32]">
                          ✓ Lido pela IA
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate({ attachments: draft.attachments.filter((x) => x.id !== a.id) })
                        }
                        className="cursor-pointer text-black/40 hover:text-[#C62828]"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
          </div>
        </div>

        {validationError && (
          <div className="border-t border-[#C62828]/20 bg-[#FDECEA] px-6 py-3 text-xs font-semibold text-[#C62828] sm:px-8">
            {validationError}
          </div>
        )}
        <div className="flex items-center justify-between border-t border-black/8 bg-[#FFF6EE] px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => setSubScreen('fit')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition hover:border-black/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Voltar
          </button>
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C84500] px-6 py-2.5 font-display text-xs font-extrabold text-white shadow-xs transition hover:bg-[#A83900]"
          >
            Continuar <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
