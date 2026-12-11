import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  Presentation,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Minus,
  Plus,
  SlidersHorizontal,
  ImagePlus,
  Trash2,
  Pencil,
  Send,
} from 'lucide-react';
import { GeneratedBlueprint, LessonDraft, SlideSpec, TimelineBlock } from '../types/viva';
import { COMPLEMENTARY_OPTIONS } from '../data/projects';
import { getProjectConfig } from '../engine/pedagogicalEngine';
import {
  exportPlanoDeAulaDoc,
  exportPptxViva,
  exportRoteiroFacilitadorDoc,
} from '../engine/exporters';

interface Phase3StepsProps {
  step: 7 | 8;
  draft: LessonDraft;
  blueprint: GeneratedBlueprint;
  isAdmin?: boolean;
  onUpdate: (patch: Partial<LessonDraft>) => void;
  onPrev: () => void;
  onNext: () => void;
  onRunGeminiPolish?: () => Promise<void>;
  onRefineWithPrompt?: (instruction: string) => Promise<void>;
  isPolishing?: boolean;
  geminiMessage?: string | null;
}

const SlideVisualCard: React.FC<{ slide: SlideSpec; total: number }> = ({ slide, total }) => {
  const isCover = slide.layout === 'cover';
  const isDark = slide.layout === 'activity';

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 p-5 shadow-md sm:p-8 ${
        isCover
          ? 'bg-[#FC5B00] text-white'
          : isDark
            ? 'bg-[#1A1A1A] text-white'
            : slide.layout === 'roma' || slide.layout === 'steps' || slide.layout === 'action_close'
              ? 'bg-[#FAF8F5] text-[#1A1A1A]'
              : 'bg-white text-[#1A1A1A]'
      }`}
    >
      <div className="flex items-center justify-between border-b border-current/10 pb-2.5">
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-sm font-extrabold ${
              isCover || isDark ? 'text-white' : 'text-[#FC5B00]'
            }`}
          >
            VIVA
          </span>
          <span
            className={`text-[7px] font-bold tracking-[0.2em] ${
              isCover ? 'text-white/80' : isDark ? 'text-white/60' : 'text-[#75767A]'
            }`}
          >
            TREINAMENTOS
          </span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
            isCover
              ? 'bg-[#1A1A1A] text-white'
              : isDark
                ? 'bg-[#FC5B00] text-white'
                : 'bg-[#FFF1E8] text-[#C84500]'
          }`}
        >
          {slide.kicker}
        </span>
      </div>

      <div className="mt-4 flex h-[calc(100%-5.2rem)] flex-col justify-between overflow-y-auto">
        <div className={slide.imageUrl ? 'grid h-full items-center gap-4 sm:grid-cols-12' : ''}>
          <div className={slide.imageUrl ? 'sm:col-span-7' : ''}>
          <h3
            className={`font-display font-extrabold leading-tight ${
              isCover ? 'text-xl sm:text-3xl' : 'text-base sm:text-2xl'
            }`}
          >
            {slide.title}
          </h3>

          {slide.subtitle && (
            <p
              className={`mt-2.5 text-xs leading-relaxed sm:text-sm ${
                isCover ? 'text-white/90' : isDark ? 'text-white/80' : 'text-[#4A4A4F]'
              }`}
            >
              {slide.subtitle}
            </p>
          )}

          {slide.leftColumn && slide.rightColumn && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#F2C6C2] bg-[#FDECEA] p-3.5 text-[#1A1A1A]">
                <div className="font-display text-xs font-extrabold text-[#C62828]">
                  {slide.leftColumn.heading}
                </div>
                <ul className="mt-2 space-y-1 text-xs">
                  {slide.leftColumn.items.map((it, idx) => (
                    <li key={idx}>✕ {it}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#B9E2BE] bg-[#E8F5E9] p-3.5 text-[#1A1A1A]">
                <div className="font-display text-xs font-extrabold text-[#2E7D32]">
                  {slide.rightColumn.heading}
                </div>
                <ul className="mt-2 space-y-1 text-xs font-medium">
                  {slide.rightColumn.items.map((it, idx) => (
                    <li key={idx}>✓ {it}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {slide.steps && slide.steps.length > 0 && (
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {slide.steps.slice(0, 4).map((st) => (
                <div
                  key={st.num}
                  className={`rounded-xl border p-3 ${
                    isDark
                      ? 'border-white/10 bg-white/10 text-white'
                      : 'border-black/10 bg-white text-[#1A1A1A]'
                  }`}
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FC5B00] font-display text-[10px] font-extrabold text-white">
                    {st.num}
                  </span>
                  <div className="mt-2 text-xs font-bold leading-snug">{st.title}</div>
                  <div
                    className={`mt-1 text-[11px] leading-snug ${
                      isDark ? 'text-white/75' : 'text-[#75767A]'
                    }`}
                  >
                    {st.desc}
                  </div>
                </div>
              ))}
            </div>
          )}

          {slide.bullets && slide.bullets.length > 0 && (
            <div className="mt-4 space-y-2">
              {slide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl bg-black/5 px-3.5 py-2 text-xs"
                >
                  <span className="font-display font-extrabold text-[#FC5B00]">0{idx + 1}</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          )}
          </div>
          {slide.imageUrl && (
            <div className="flex h-full items-center justify-center sm:col-span-5">
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className="max-h-56 w-full rounded-xl object-contain shadow-sm"
              />
            </div>
          )}
        </div>

        {slide.highlightBox && (
          <div
            className={`mt-3 rounded-xl px-4 py-2.5 text-xs font-semibold ${
              isDark ? 'bg-[#FC5B00] text-white' : 'bg-[#1A1A1A] text-white'
            }`}
          >
            {slide.highlightBox}
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-current/10 pt-2 text-[10px] opacity-75">
        <span>{slide.visualBadge}</span>
        <span className="font-display font-bold">
          {slide.number} / {total}
        </span>
      </div>
    </div>
  );
};

export const Phase3Steps: React.FC<Phase3StepsProps> = ({
  step,
  draft,
  blueprint,
  isAdmin,
  onUpdate,
  onPrev,
  onNext,
  onRunGeminiPolish,
  onRefineWithPrompt,
  isPolishing,
  geminiMessage,
}) => {
  const project = getProjectConfig(draft.projectId);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [previewTab, setPreviewTab] = useState<'slides' | 'plano' | 'roteiro'>('slides');
  const [showExtraFields, setShowExtraFields] = useState(true);
  const [downloadingPptx, setDownloadingPptx] = useState(false);
  const [step7Error, setStep7Error] = useState<string | null>(null);
  const [promptInput, setPromptInput] = useState('');
  const [editingSlide, setEditingSlide] = useState(false);

  const updateCurrentSlide = (slideNumber: number, patch: Partial<SlideSpec>) => {
    const baseSlides =
      draft.aiGeneratedSlides && draft.aiGeneratedSlides.length > 0
        ? draft.aiGeneratedSlides
        : blueprint.slides;
    onUpdate({
      aiGeneratedSlides: baseSlides.map((s) =>
        s.number === slideNumber ? { ...s, ...patch } : s
      ),
    });
  };

  const handleSlideImageUpload = (slideNumber: number, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      const baseSlides =
        draft.aiGeneratedSlides && draft.aiGeneratedSlides.length > 0
          ? draft.aiGeneratedSlides
          : blueprint.slides;
      onUpdate({
        aiGeneratedSlides: baseSlides.map((s) =>
          s.number === slideNumber ? { ...s, imageUrl: dataUrl } : s
        ),
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveSlideImage = (slideNumber: number) => {
    const baseSlides =
      draft.aiGeneratedSlides && draft.aiGeneratedSlides.length > 0
        ? draft.aiGeneratedSlides
        : blueprint.slides;
    onUpdate({
      aiGeneratedSlides: baseSlides.map((s) =>
        s.number === slideNumber ? { ...s, imageUrl: undefined } : s
      ),
    });
  };

  // CAIXINHA 07 · ROTEIRO (Visual e limpo, sem travas indevidas!)
  if (step === 7) {
    const timeline = blueprint.timeline;
    const isFlexibleTime = project.id === 'outro';
    const overTime = !isFlexibleTime && blueprint.totalMinutes > project.durationMinutes + 5;
    const warnings = blueprint.readiness.items.filter((i) => i.level !== 'ok' && i.id !== 'chk_gate');

    const adjustMinutes = (id: string, delta: number) => {
      const next: TimelineBlock[] = timeline.map((b) =>
        b.id === id ? { ...b, minutes: Math.max(5, b.minutes + delta) } : b
      );
      onUpdate({ timelineBlocks: next });
    };

    return (
      <div className="mx-auto max-w-3xl py-4">
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FC5B00]">
                07 · Roteiro
              </span>
              <h1 className="mt-1 font-display text-2xl font-extrabold text-[#1A1A1A]">
                Valide a linha do tempo da aula
              </h1>
            </div>
            <span
              className={`rounded-full px-3.5 py-1.5 font-display text-xs font-extrabold ${
                overTime
                  ? 'bg-[#FDECEA] text-[#C62828]'
                  : 'bg-[#E8F5E9] text-[#2E7D32]'
              }`}
            >
              {isFlexibleTime
                ? `${blueprint.totalMinutes} min totais`
                : `${blueprint.totalMinutes} / ${project.durationMinutes} min`}
            </span>
          </div>

          {/* Barra visual de distribuição */}
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-black/5">
            {timeline.map((b) => {
              const pct = Math.max(6, Math.round((b.minutes / Math.max(blueprint.totalMinutes, 1)) * 100));
              const color =
                b.blockType === 'atividade'
                  ? 'bg-[#FC5B00]'
                  : b.blockType === 'fechamento'
                    ? 'bg-[#2E7D32]'
                    : b.blockType === 'abertura'
                      ? 'bg-[#75767A]'
                      : 'bg-[#1A1A1A]';
              return <div key={b.id} style={{ width: `${pct}%` }} className={color} />;
            })}
          </div>

          {/* 4 Blocos Limpos */}
          <div className="mt-5 space-y-2.5">
            {timeline.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/8 bg-[#FAF8F5] px-4 py-3.5"
              >
                <div className="min-w-[200px] flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        b.blockType === 'atividade'
                          ? 'bg-[#FC5B00]'
                          : b.blockType === 'fechamento'
                            ? 'bg-[#2E7D32]'
                            : 'bg-[#1A1A1A]'
                      }`}
                    />
                    <span className="text-sm font-bold text-[#1A1A1A]">{b.title}</span>
                  </div>
                  <p className="mt-1 pl-4 text-xs text-[#75767A]">{b.keyAction}</p>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-white px-2 py-1 shadow-2xs">
                  <button
                    onClick={() => adjustMinutes(b.id, -5)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-[#75767A] hover:bg-black/5"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-12 text-center font-display text-xs font-extrabold">
                    {b.minutes} min
                  </span>
                  <button
                    onClick={() => adjustMinutes(b.id, 5)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-[#75767A] hover:bg-black/5"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Facilitadores, sequência e orientações — visível e evidente */}
          <div className="mt-5 rounded-2xl border border-[#C84500]/20 bg-[#FFF8F3]/60 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#C84500]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Facilitadores, sequência e orientações do encontro
              </div>
              <button
                type="button"
                onClick={() => setShowExtraFields((v) => !v)}
                className="cursor-pointer text-[11px] font-semibold text-[#66676B] hover:text-[#1A1A1A]"
              >
                {showExtraFields ? 'Recolher' : 'Expandir'}
              </button>
            </div>

            {showExtraFields && (
              <div className="mt-3 grid gap-3 rounded-2xl bg-[#FAF8F5] p-4 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-bold text-[#1A1A1A]">
                    Existe alguma sequência ou momento obrigatório?
                  </label>
                  <input
                    type="text"
                    value={draft.mandatorySequence}
                    onChange={(e) => onUpdate({ mandatorySequence: e.target.value })}
                    placeholder="Opcional — ou deixe em branco se não houver"
                    className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#1A1A1A]">
                    Algum momento tem horário ou duração fixa?
                  </label>
                  <input
                    type="text"
                    value={draft.fixedTimings}
                    onChange={(e) => onUpdate({ fixedTimings: e.target.value })}
                    placeholder="Ex.: Intervalo às 10h30, dinâmica de 20 min..."
                    className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#1A1A1A]">
                    Quem vai facilitar e qual o papel de cada pessoa?
                  </label>
                  <input
                    type="text"
                    value={draft.facilitators[0]?.name || ''}
                    onChange={(e) =>
                      onUpdate({
                        facilitators: [
                          {
                            id: draft.facilitators[0]?.id || 'fac_1',
                            name: e.target.value,
                            role: draft.facilitators[0]?.role || 'Facilitador principal',
                          },
                          ...draft.facilitators.slice(1),
                        ],
                      })
                    }
                    placeholder="Nome e papel na condução..."
                    className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#1A1A1A]">
                    Alguma orientação especial de condução?
                  </label>
                  <input
                    type="text"
                    value={draft.conductionGuidance}
                    onChange={(e) => onUpdate({ conductionGuidance: e.target.value })}
                    placeholder="Opcional — tom, dinâmica ou cuidado específico"
                    className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Alertas informativos (nunca travam o botão!) */}
          {warnings.length > 0 && (
            <div className="mt-5 rounded-2xl border border-amber-300/60 bg-amber-50/70 p-3.5 text-xs text-amber-900">
              <div className="font-bold">Pontos de atenção opcionais antes de gerar:</div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {warnings.map((w) => (
                  <li key={w.id}>{w.label}</li>
                ))}
              </ul>
            </div>
          )}

          {step7Error && (
            <div className="mt-4 rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
              {step7Error}
            </div>
          )}

          {/* Ação principal única e clara */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-5">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#66676B] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </button>

            <button
              type="button"
              onClick={() => {
                if (!(draft.facilitators[0]?.name || '').trim()) {
                  setStep7Error('Informe quem vai facilitar o treinamento antes de gerar os materiais.');
                  setShowExtraFields(true);
                  return;
                }
                setStep7Error(null);
                onUpdate({ validation3Approved: true });
                onNext();
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 py-3.5 font-display text-sm font-extrabold text-white shadow-sm transition hover:bg-[#A83900]"
            >
              <CheckCircle2 className="h-4 w-4" />
              Aprovar Roteiro e Gerar Materiais Prontos
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CAIXINHA 08 · MATERIAIS PRONTOS (Foco visual total!)
  const slide = blueprint.slides[Math.min(activeSlideIdx, blueprint.slides.length - 1)];

  const handleDownloadPptx = async () => {
    setDownloadingPptx(true);
    try {
      await exportPptxViva(draft, blueprint);
    } finally {
      setDownloadingPptx(false);
    }
  };

  if (!draft.validation3Approved) {
    return (
      <div className="mx-auto max-w-xl py-8">
        <div className="rounded-3xl border-2 border-dashed border-[#FC5B00] bg-white p-8 text-center">
          <Lock className="mx-auto h-8 w-8 text-[#FC5B00]" />
          <h2 className="mt-3 font-display text-xl font-extrabold text-[#1A1A1A]">
            Aprove o Roteiro primeiro
          </h2>
          <p className="mt-1.5 text-sm text-[#75767A]">
            O PPT e os documentos só são liberados após validar a linha do tempo.
          </p>
          <button
            onClick={onPrev}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#FC5B00] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#C84500]"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar ao Roteiro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5 py-4">
      {/* Barra de Downloads Prontos */}
      <div className="rounded-3xl bg-[#1A1A1A] p-5 text-white shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FC5B00]">
              08 · Materiais Prontos · {project.shortName}
            </span>
            <h1 className="mt-1 font-display text-xl font-extrabold">
              Tudo pronto para baixar e dar aula
            </h1>
          </div>

          {onRunGeminiPolish && (
            <button
              type="button"
              onClick={onRunGeminiPolish}
              disabled={isPolishing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1A1A1A] shadow-xs transition hover:bg-[#FAF8F5] disabled:opacity-50"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C84500]" />
              {isPolishing
                ? 'Gerando slides apresentáveis...'
                : draft.aiGeneratedSlides && draft.aiGeneratedSlides.length > 0
                  ? '✓ Gerado com IA · Regerar slides'
                  : 'Gerar slides apresentáveis com IA'}
            </button>
          )}
        </div>

        {!draft.aiGeneratedSlides?.length && !geminiMessage && (
          <div className="mt-3 rounded-xl bg-white/8 px-3.5 py-2 text-xs text-white/75">
            Prévia atual gerada no modo local. Clique em <strong>"Gerar slides apresentáveis com IA"</strong> para a IA desenvolver o conteúdo completo de palco além do que você digitou.
          </div>
        )}

        {geminiMessage && (
          <div className="mt-3 rounded-xl bg-[#FC5B00]/20 px-3.5 py-2 text-xs text-[#FFE5D6]">
            {geminiMessage}
          </div>
        )}

        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          <button
            type="button"
            onClick={handleDownloadPptx}
            disabled={downloadingPptx}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#C84500] px-4 py-3 font-display text-xs font-extrabold text-white transition hover:bg-[#A83900]"
          >
            <Presentation className="h-4 w-4" />
            {downloadingPptx ? 'Gerando...' : 'Baixar PPT (.pptx)'}
          </button>
          <button
            type="button"
            onClick={() => exportPlanoDeAulaDoc(draft, blueprint)}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-bold text-[#1A1A1A] hover:bg-[#FAF8F5]"
          >
            <Download className="h-4 w-4 text-[#C84500]" />
            Plano de Aula (com Atividade)
          </button>
          <button
            type="button"
            onClick={() => exportRoteiroFacilitadorDoc(draft, blueprint)}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-bold text-[#1A1A1A] hover:bg-[#FAF8F5]"
          >
            <FileText className="h-4 w-4 text-[#C84500]" />
            Roteiro do Facilitador
          </button>
        </div>
      </div>

      {/* Caixinha de Prompt para pedir alterações diretas à IA */}
      {onRefineWithPrompt && (
        <div className="rounded-3xl border border-[#C84500]/25 bg-[#FFF8F3] p-4 shadow-2xs sm:p-5">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#1A1A1A]">
            <Sparkles className="h-4 w-4 text-[#C84500]" />
            Quer ajustar algum detalhe? Peça aqui para a IA alterar os slides e falas
          </div>
          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={promptInput}
              disabled={isPolishing}
              onChange={(e) => setPromptInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && promptInput.trim() && !isPolishing) {
                  e.preventDefault();
                  const msg = promptInput.trim();
                  setPromptInput('');
                  void onRefineWithPrompt(msg);
                }
              }}
              placeholder='Ex.: "Deixa o slide 3 mais leve", "Tira o slide 5 e coloca um exemplo real", "Enxuga os textos dos slides"...'
              className="flex-1 rounded-xl border border-black/12 bg-white px-3.5 py-2.5 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:outline-none disabled:opacity-50"
            />
            <button
              type="button"
              disabled={isPolishing || !promptInput.trim()}
              onClick={() => {
                const msg = promptInput.trim();
                if (!msg) return;
                setPromptInput('');
                void onRefineWithPrompt(msg);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1A1A1A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5 text-[#FF9E66]" />
              {isPolishing ? 'Ajustando...' : 'Aplicar com IA'}
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              'Deixar o tom ainda mais leve e descontraído',
              'Enxugar os textos dos slides para ficarem mais visuais',
              'Trazer exemplos mais concretos do dia a dia',
            ].map((sug) => (
              <button
                key={sug}
                type="button"
                disabled={isPolishing}
                onClick={() => void onRefineWithPrompt(sug)}
                className="cursor-pointer rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#66676B] transition hover:border-[#C84500] hover:text-[#C84500] disabled:opacity-40"
              >
                ✨ {sug}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Prévia visual limpa */}
      {isPolishing ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-black/8 bg-white px-6 py-16 text-center shadow-sm">
          <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-[#FFF1E8] text-[#C84500]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-lg font-extrabold text-[#1A1A1A]">
            A IA está criando sua apresentação completa...
          </h2>
          <p className="mt-1 max-w-md text-xs text-[#66676B]">
            Desenvolvendo o conteúdo de cada slide para a plateia, exemplos práticos e as notas de fala do facilitador. Isso leva cerca de 10 a 15 segundos.
          </p>
        </div>
      ) : (
      <div className="rounded-3xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['slides', `Slides (${blueprint.slides.length})`],
                ['plano', 'Plano de Aula e Atividade'],
                ['roteiro', 'Roteiro'],
              ] as const
            ).map(([tabId, label]) => (
              <button
                key={tabId}
                onClick={() => setPreviewTab(tabId)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  previewTab === tabId
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-[#FAF8F5] text-[#75767A] hover:text-[#1A1A1A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowExtraFields((v) => !v)}
            className="text-xs font-semibold text-[#75767A] hover:text-[#FC5B00]"
          >
            {showExtraFields ? 'Ocultar complementos' : '+ Materiais complementares'}
          </button>
        </div>

        {showExtraFields && (
          <div className="mb-4 space-y-3 rounded-2xl bg-[#FAF8F5] p-4">
            <div>
              <div className="text-[11px] font-bold text-[#1A1A1A]">
                Os participantes precisam de algum material complementar durante ou depois?
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {COMPLEMENTARY_OPTIONS.map((opt) => {
                  const active = draft.complementaryMaterials.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        onUpdate({
                          complementaryMaterials: active
                            ? draft.complementaryMaterials.filter((x) => x !== opt)
                            : [...draft.complementaryMaterials, opt],
                        })
                      }
                      className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold ${
                        active
                          ? 'border-[#C84500] bg-[#FFF1E8] text-[#C84500]'
                          : 'border-black/10 bg-white text-[#66676B]'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-bold text-[#1A1A1A]">
                  Quais informações, imagens ou gráficos precisam aparecer obrigatoriamente?
                </label>
                <input
                  type="text"
                  value={draft.mandatoryElementsNote}
                  onChange={(e) => onUpdate({ mandatoryElementsNote: e.target.value })}
                  placeholder="Ex.: Print da tela inicial, gráfico de metas, logo..."
                  className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#1A1A1A]">
                  Existe alguma restrição ou orientação específica para os materiais?
                </label>
                <input
                  type="text"
                  value={draft.materialRestrictions}
                  onChange={(e) => onUpdate({ materialRestrictions: e.target.value })}
                  placeholder="Ex.: Evitar texto longo, manter linguagem simples..."
                  className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {previewTab === 'slides' && slide && (
          <div className="space-y-4">
            <SlideVisualCard slide={slide} total={blueprint.slides.length} />

            {/* Controle de imagem opcional por slide (aparece no preview e vai no .pptx!) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/8 bg-[#FAF8F5] px-4 py-2.5 text-xs">
              <div className="min-w-0 flex-1 text-[#66676B]">
                {slide.imageUrl ? (
                  <span className="font-semibold text-[#2E7D32]">
                    ✓ Imagem adicionada neste slide (vai junto no arquivo .pptx)
                  </span>
                ) : slide.imageSuggestion ? (
                  <span>
                    <strong className="text-[#1A1A1A]">Sugestão visual:</strong> {slide.imageSuggestion}
                  </span>
                ) : (
                  <span>Quer ilustrar este slide com uma foto, print ou gráfico?</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSlide((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    editingSlide
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                      : 'border-black/15 bg-white text-[#1A1A1A] hover:border-[#C84500] hover:text-[#C84500]'
                  }`}
                >
                  <Pencil className="h-3 w-3" />
                  {editingSlide ? 'Fechar edição' : 'Editar texto'}
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1 text-[11px] font-bold text-[#1A1A1A] transition hover:border-[#C84500] hover:text-[#C84500]">
                  <ImagePlus className="h-3.5 w-3.5" />
                  {slide.imageUrl ? 'Trocar imagem' : 'Adicionar imagem'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleSlideImageUpload(slide.number, f);
                      e.target.value = '';
                    }}
                  />
                </label>
                {slide.imageUrl && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSlideImage(slide.number)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[#C62828] hover:bg-[#FDECEA]"
                  >
                    <Trash2 className="h-3 w-3" /> Remover
                  </button>
                )}
              </div>
            </div>

            {/* Editor direto do slide atual (salva na hora no preview, no PPTX e no Roteiro) */}
            {editingSlide && (
              <div className="space-y-3 rounded-2xl border border-[#C84500]/25 bg-white p-4 text-xs shadow-xs">
                <div className="font-bold text-[#C84500]">
                  Editando Slide #{slide.number} (salva automaticamente no PPT e no Roteiro)
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#1A1A1A]">Título do slide</label>
                  <input
                    type="text"
                    value={slide.title}
                    onChange={(e) => updateCurrentSlide(slide.number, { title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#1A1A1A]">Subtítulo</label>
                  <input
                    type="text"
                    value={slide.subtitle || ''}
                    onChange={(e) => updateCurrentSlide(slide.number, { subtitle: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                  />
                </div>
                {slide.bullets && slide.bullets.length > 0 && (
                  <div>
                    <label className="text-[11px] font-bold text-[#1A1A1A]">
                      Tópicos do slide (1 por linha)
                    </label>
                    <textarea
                      rows={3}
                      value={slide.bullets.join('\n')}
                      onChange={(e) =>
                        updateCurrentSlide(slide.number, {
                          bullets: e.target.value.split('\n').filter((l) => l.trim().length > 0),
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-black/10 bg-[#FAF8F5] p-2.5 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}
                <div>
                  <label className="text-[11px] font-bold text-[#1A1A1A]">
                    Fala-guia do facilitador (Notas deste slide)
                  </label>
                  <textarea
                    rows={3}
                    value={slide.speakerNotes}
                    onChange={(e) =>
                      updateCurrentSlide(slide.number, { speakerNotes: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-black/10 bg-[#FAF8F5] p-2.5 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <button
                onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))}
                disabled={activeSlideIdx === 0}
                className="inline-flex items-center gap-1 rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-semibold disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" /> Anterior
              </button>
              <div className="flex gap-1">
                {blueprint.slides.map((s, idx) => (
                  <button
                    key={s.number}
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeSlideIdx ? 'w-6 bg-[#FC5B00]' : 'w-2 bg-black/15'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() =>
                  setActiveSlideIdx((i) => Math.min(blueprint.slides.length - 1, i + 1))
                }
                disabled={activeSlideIdx === blueprint.slides.length - 1}
                className="inline-flex items-center gap-1 rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-semibold disabled:opacity-30"
              >
                Próximo <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] px-4 py-3 text-xs text-[#4A4A4F]">
              <span className="font-bold text-[#FC5B00]">Fala-guia (Notas do Slide #{slide.number}): </span>
              {slide.speakerNotes}
            </div>
          </div>
        )}

        {previewTab === 'plano' && (
          <div className="space-y-3 text-xs">
            <div className="rounded-2xl bg-[#FAF8F5] p-4">
              <div className="font-bold text-[#FC5B00]">ROMA</div>
              <div className="mt-1 text-sm font-bold text-[#1A1A1A]">{blueprint.refinedRoma}</div>
            </div>
            {blueprint.timeline.map((t) => (
              <div
                key={t.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-black/8 p-3.5"
              >
                <div>
                  <div className="font-bold text-[#1A1A1A]">{t.title}</div>
                  <div className="mt-0.5 text-[#75767A]">{t.keyAction}</div>
                </div>
                <span className="shrink-0 rounded-full bg-[#FAF8F5] px-2.5 py-1 font-display font-bold">
                  {t.minutes} min
                </span>
              </div>
            ))}

            {/* Guia da Atividade integrado dentro do Plano de Aula */}
            <div className="mt-4 space-y-2.5 rounded-2xl border border-black/10 bg-[#FAF8F5] p-4">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#C84500]">
                Guia da Atividade Prática
              </div>
              <div className="font-display text-sm font-extrabold text-[#1A1A1A]">
                {blueprint.primaryMechanic.name}
              </div>
              <p className="text-[#4A4A4F]">{blueprint.primaryMechanic.vivaTranslation}</p>
              <div className="space-y-1.5 pt-1">
                {blueprint.primaryMechanic.steps.map((st, idx) => (
                  <div key={idx} className="rounded-xl bg-white px-3 py-2 text-[#1A1A1A]">
                    {st}
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-[#FFF8F3] px-3 py-2 text-[#1A1A1A]">
                <strong>Ao final da prática:</strong>{' '}
                {draft.aiGeneratedActivity?.deliverable ||
                  blueprint.primaryMechanic.evidenceProduced ||
                  draft.learningEvidence}
              </div>
            </div>
          </div>
        )}

        {previewTab === 'roteiro' && (
          <div className="space-y-2.5 text-xs">
            {blueprint.slides.map((s) => (
              <div key={s.number} className="rounded-2xl bg-[#FAF8F5] p-3.5">
                <div className="font-bold text-[#1A1A1A]">
                  Slide #{s.number} · {s.title}
                </div>
                <p className="mt-1 text-[#4A4A4F]">{s.speakerNotes}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#75767A] hover:text-[#1A1A1A]"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#2E7D32] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#1B5E20]"
        >
          {isAdmin ? 'Ver Fase 4 · Retroalimentação' : 'Concluir treinamento'}{' '}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
