import React, { useEffect, useRef, useState } from 'react';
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
import { VoiceMicButton } from './VoiceMicButton';

interface Phase3StepsProps {
  step: 7 | 8;
  draft: LessonDraft;
  blueprint: GeneratedBlueprint;
  isAdmin?: boolean;
  onUpdate: (patch: Partial<LessonDraft>) => void;
  onPrev: () => void;
  onNext: () => void;
  onRunGeminiPolish?: () => Promise<void>;
  onGenerateDeepContent?: (guidance?: string) => Promise<void>;
  onRefineWithPrompt?: (
    instruction: string,
    target?: 'all' | 'slides' | 'plan' | 'script'
  ) => Promise<void>;
  isPolishing?: boolean;
  geminiMessage?: string | null;
}

function capitalizeFirst(txt: string): string {
  const clean = txt.trim();
  if (!clean) return '';
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function getOfficialVivaTemplateBg(slide: SlideSpec, itemCount: number): string {
  switch (slide.layout) {
    case 'cover':
    case 'action_close':
      return '/slide-templates/fundo-laranja.jpg';
    case 'activity':
    case 'room_question':
      return '/slide-templates/fundo-preto.jpg';
    case 'cards_3':
      // Usa o fundo de 4 cartões somente quando há 4 itens; para 2 ou 3 itens adapta sobre fundo branco oficial!
      return itemCount === 4
        ? '/slide-templates/quatro-cartoes.jpg'
        : '/slide-templates/fundo-branco.jpg';
    case 'story_photo':
      // Alterna entre 1 foto limpa sobre fundo branco oficial e composição dupla na moldura oficial
      return slide.number % 2 === 0
        ? '/slide-templates/imagem-e-texto.jpg'
        : '/slide-templates/fundo-branco.jpg';
    case 'case_or_dilemma':
    case 'roma':
      return '/slide-templates/faixa-laranja.jpg';
    case 'steps':
      // Usa a linha do tempo fixa de 4 pontos somente quando há 4 passos; caso contrário adapta!
      return itemCount === 4
        ? '/slide-templates/linha-do-tempo.jpg'
        : '/slide-templates/fundo-branco.jpg';
    default:
      return '/slide-templates/fundo-branco.jpg';
  }
}

const VIVA_CARD_COLORS = ['#1E1E1E', '#FC6B08', '#7D8085', '#1E1E1E'];

const SlideVisualCard: React.FC<{
  slide: SlideSpec;
  total: number;
  useJornadaTemplate?: boolean;
}> = ({ slide, total, useJornadaTemplate = false }) => {
  const cardItems = (
    slide.steps || (slide.bullets || []).map((b, i) => ({ num: `0${i + 1}`, title: b, desc: '' }))
  ).slice(0, 4);
  const itemCount = cardItems.length;
  const bgUrl = useJornadaTemplate ? getOfficialVivaTemplateBg(slide, itemCount) : null;
  const safeSlideImageUrl = slide.imageUrl?.includes('photo-1573497019940')
    ? 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80'
    : slide.imageUrl;
  const isOrangeBg = slide.layout === 'cover' || slide.layout === 'action_close';
  const isDarkBg = slide.layout === 'activity' || slide.layout === 'room_question';
  const isFaixaLaranja = useJornadaTemplate && (slide.layout === 'case_or_dilemma' || slide.layout === 'roma');
  const isTimelineBg = useJornadaTemplate && slide.layout === 'steps' && itemCount === 4;
  const isFourCardsBg = slide.layout === 'cards_3';
  const isImageTextBg =
    useJornadaTemplate && slide.layout === 'story_photo' && slide.number % 2 === 0;
  const isBigQuote = slide.layout === 'big_quote';

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 shadow-md ${
        isOrangeBg
          ? 'bg-[#FC5B00] text-white'
          : isDarkBg
            ? 'bg-[#1A1A1A] text-white'
            : 'bg-white text-[#1A1A1A]'
      }`}
      style={
        bgUrl
          ? {
              backgroundImage: `url(${bgUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      {/* Cabeçalho: quando NÃO é template Jornada, mostra marca VIVA discreta à direita */}
      {!useJornadaTemplate && (
        <div className="absolute right-6 top-5 z-10 text-right leading-none sm:right-8 sm:top-6">
          <div
            className={`font-display text-sm font-extrabold ${
              isOrangeBg || isDarkBg ? 'text-white' : 'text-[#FC5B00]'
            }`}
          >
            VIVA
          </div>
          <div
            className={`text-[7px] font-bold tracking-[0.2em] ${
              isOrangeBg || isDarkBg ? 'text-white/70' : 'text-[#75767A]'
            }`}
          >
            TREINAMENTOS
          </div>
        </div>
      )}
      {/* Badge discreto no canto superior esquerdo (logo VIVA eventos já está no fundo oficial à direita!) */}
      <div className="absolute left-6 top-5 z-10 sm:left-8 sm:top-6">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
            isOrangeBg || isFaixaLaranja
              ? 'bg-black/25 text-white backdrop-blur-xs'
              : isDarkBg
                ? 'bg-[#FC5B00] text-white'
                : 'bg-[#FFF1E8] text-[#C84500]'
          }`}
        >
          {slide.kicker}
        </span>
      </div>

      {/* 1. FAIXA LARANJA (metade superior laranja com título, metade inferior cinza claro com conteúdo) */}
      {isFaixaLaranja ? (
        <div className="flex h-full flex-col">
          <div className="flex h-[54%] flex-col justify-end px-6 pb-5 pt-12 text-white sm:px-10 sm:pb-6">
            <h3 className="max-w-2xl font-display text-lg font-extrabold leading-tight sm:text-3xl">
              {slide.title}
            </h3>
          </div>
          <div className="flex h-[46%] flex-col justify-center px-6 py-4 text-[#1A1A1A] sm:px-10">
            {slide.subtitle && (
              <p className="max-w-3xl text-xs leading-relaxed text-[#2C2C2E] sm:text-sm">
                {slide.subtitle}
              </p>
            )}
            {slide.bullets && slide.bullets.length > 0 && (
              <ul className="mt-2 space-y-1 text-xs font-medium text-[#2C2C2E] sm:text-sm">
                {slide.bullets.slice(0, 3).map((b, idx) => (
                  <li key={idx}>• {b}</li>
                ))}
              </ul>
            )}
            {slide.highlightBox && (
              <p className="mt-2 text-xs font-bold text-[#C84500] sm:text-sm">
                {slide.highlightBox}
              </p>
            )}
          </div>
        </div>
      ) : isTimelineBg ? (
        /* 2. LINHA DO TEMPO (topo branco com título + base escura alinhada com os 4 pontos laranjas) */
        <div className="flex h-full flex-col">
          <div className="flex h-[54%] flex-col justify-end px-8 pb-5 pt-12 sm:px-12">
            <h3 className="max-w-2xl font-display text-lg font-extrabold leading-tight text-[#1A1A1A] sm:text-3xl">
              {slide.title}
            </h3>
            {slide.subtitle && (
              <p className="mt-2 max-w-2xl text-xs text-[#4A4A4F] sm:text-sm">{slide.subtitle}</p>
            )}
          </div>
          <div className="grid h-[46%] grid-cols-4 items-end gap-3 px-6 pb-8 pt-12 text-center text-white sm:px-10 sm:pb-10">
            {(slide.steps || (slide.bullets || []).map((b, i) => ({ num: `0${i + 1}`, title: b, desc: '' })))
              .slice(0, 4)
              .map((st, idx) => (
                <div key={idx} className="px-1">
                  <div className="font-display text-[11px] font-extrabold leading-snug text-white sm:text-xs">
                    {st.title}
                  </div>
                  {st.desc && (
                    <div className="mt-1 line-clamp-2 text-[10px] leading-snug text-white/75">
                      {st.desc}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      ) : isFourCardsBg ? (
        /* 3. CARTÕES ADAPTATIVOS (se tiver 4 itens usa o fundo de 4 cartões; se tiver 2 ou 3, desenha exatamente 2 ou 3 cartões no padrão VIVA — nunca deixa cartão vazio!) */
        <div className="flex h-full flex-col px-5 pb-8 pt-10 sm:px-9 sm:pb-12 sm:pt-12">
          <h3 className="mb-3 max-w-2xl font-display text-base font-extrabold leading-tight text-[#1A1A1A] sm:mb-5 sm:text-2xl">
            {slide.title}
          </h3>
          <div
            className={`grid flex-1 gap-3 pt-2 sm:gap-4 sm:pt-4 ${
              itemCount <= 2
                ? 'grid-cols-2'
                : itemCount === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-4'
            }`}
          >
            {cardItems.map((st, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-center rounded-2xl px-3.5 py-4 text-white sm:px-5"
                style={
                  useJornadaTemplate && itemCount === 4
                    ? undefined
                    : { backgroundColor: VIVA_CARD_COLORS[idx % VIVA_CARD_COLORS.length] }
                }
              >
                <span className="font-display text-sm font-extrabold opacity-80 sm:text-lg">
                  {st.num || `0${idx + 1}`}
                </span>
                <div className="mt-1.5 font-display text-[11px] font-extrabold leading-snug sm:text-xs">
                  {st.title}
                </div>
                {st.desc && (
                  <div className="mt-1.5 line-clamp-4 text-[10px] leading-relaxed text-white/85 sm:text-[11px]">
                    {st.desc}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : isImageTextBg ? (
        /* 4. IMAGEM E TEXTO (encaixado milimetricamente nas 2 molduras oficiais + título acima da linha + texto à direita) */
        <div className="relative h-full w-full">
          {/* Foto 1: retângulo vertical esquerdo (exatamente sobre o bloco preto do fundo) */}
          {safeSlideImageUrl && (
            <img
              src={safeSlideImageUrl}
              alt={slide.title}
              className="absolute rounded-[10px] object-cover shadow-xs"
              style={{ left: '6.9%', top: '16.4%', width: '23.1%', height: '66.5%' }}
            />
          )}

          {/* Foto 2: quadrado central-inferior (exatamente sobre o bloco cinza claro do fundo) */}
          <img
            src={
              safeSlideImageUrl?.includes('photo-1552664730')
                ? 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80'
                : 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80'
            }
            alt=""
            className="absolute rounded-[10px] object-cover shadow-xs"
            style={{ left: '31.8%', top: '37.9%', width: '22.7%', height: '45.0%' }}
          />

          {/* Título limpo ACIMA da linha horizontal (nunca corta o texto!) */}
          <div
            className="absolute flex flex-col justify-end"
            style={{ left: '31.8%', top: '7%', width: '48%', height: '21.5%' }}
          >
            <h3 className="font-display text-base font-extrabold leading-tight text-[#1A1A1A] sm:text-2xl">
              {slide.title}
            </h3>
          </div>

          {/* Texto editorial à direita do quadrado cinza (zero sobreposição!) */}
          <div
            className="absolute flex flex-col justify-start overflow-y-auto pr-2"
            style={{ left: '57.2%', top: '38.5%', width: '38.5%', height: '47%' }}
          >
            {slide.subtitle && (
              <p className="text-[11px] leading-relaxed text-[#3A3A3C] sm:text-xs">
                {slide.subtitle}
              </p>
            )}
            {slide.bullets && slide.bullets.length > 0 && (
              <ul className="mt-2 space-y-1 text-[11px] text-[#3A3A3C]">
                {slide.bullets.slice(0, 3).map((b, idx) => (
                  <li key={idx}>• {b}</li>
                ))}
              </ul>
            )}
            {slide.highlightBox && (
              <p className="mt-2.5 text-[11px] font-bold text-[#C84500] sm:text-xs">
                {slide.highlightBox}
              </p>
            )}
          </div>
        </div>
      ) : isBigQuote || slide.layout === 'room_question' ? (
        /* 5. GRANDE REFLEXÃO / PERGUNTA PARA A SALA (centralizado sobre fundo branco ou preto oficial) */
        <div className="flex h-full flex-col items-center justify-center px-10 text-center sm:px-16">
          <h3
            className={`font-display text-xl font-extrabold leading-tight sm:text-3xl ${
              isDarkBg ? 'text-white' : 'text-[#1A1A1A]'
            }`}
          >
            {isBigQuote ? `“${slide.title}”` : slide.title}
          </h3>
          {slide.subtitle && (
            <p
              className={`mt-3 max-w-xl text-xs leading-relaxed sm:text-sm ${
                isDarkBg ? 'text-white/80' : 'text-[#4A4A4F]'
              }`}
            >
              {slide.subtitle}
            </p>
          )}
        </div>
      ) : (
        /* 6. CAPA (fundo laranja), ATIVIDADE (fundo preto) e CONTEÚDO PADRÃO (fundo branco) */
        <div className="flex h-full flex-col justify-center px-8 pb-10 pt-14 sm:px-14">
          <div className={slide.imageUrl ? 'grid items-center gap-6 sm:grid-cols-12' : 'max-w-3xl'}>
            <div className={slide.imageUrl ? 'sm:col-span-7' : ''}>
              <h3
                className={`font-display font-extrabold leading-tight ${
                  isOrangeBg ? 'text-2xl sm:text-4xl' : 'text-lg sm:text-3xl'
                }`}
              >
                {slide.title}
              </h3>

              {slide.subtitle && (
                <p
                  className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                    isOrangeBg ? 'text-white/90' : isDarkBg ? 'text-white/80' : 'text-[#4A4A4F]'
                  }`}
                >
                  {slide.subtitle}
                </p>
              )}

              {slide.steps && slide.steps.length > 0 && (
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {slide.steps.slice(0, 4).map((st) => (
                    <div
                      key={st.num}
                      className={`rounded-xl border p-3 ${
                        isDarkBg || isOrangeBg
                          ? 'border-white/15 bg-black/25 text-white'
                          : 'border-black/10 bg-white/90 text-[#1A1A1A]'
                      }`}
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FC5B00] font-display text-[10px] font-extrabold text-white">
                        {st.num}
                      </span>
                      <div className="mt-1.5 text-xs font-bold leading-snug">{st.title}</div>
                      <div
                        className={`mt-1 text-[11px] leading-snug ${
                          isDarkBg || isOrangeBg ? 'text-white/80' : 'text-[#66676B]'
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
                  {slide.bullets.slice(0, 4).map((b, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start gap-2.5 rounded-xl px-3.5 py-2 text-xs ${
                        isDarkBg || isOrangeBg ? 'bg-black/20 text-white' : 'bg-black/5 text-[#1A1A1A]'
                      }`}
                    >
                      <span className="font-display font-extrabold text-[#FC5B00]">0{idx + 1}</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}

              {slide.highlightBox && (
                <div
                  className={`mt-4 inline-block rounded-xl px-4 py-2 text-xs font-semibold ${
                    isDarkBg || isOrangeBg
                      ? 'bg-[#FC5B00] text-white'
                      : 'bg-[#1A1A1A] text-white'
                  }`}
                >
                  {slide.highlightBox}
                </div>
              )}
            </div>

            {safeSlideImageUrl && (
              <div className="sm:col-span-5">
                <img
                  src={safeSlideImageUrl}
                  alt={slide.title}
                  className="h-44 w-full rounded-2xl object-cover shadow-md sm:h-56"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Rodapé discreto */}
      <div
        className={`absolute bottom-3 left-6 right-6 flex items-center justify-between text-[10px] font-semibold opacity-75 sm:left-8 sm:right-8 ${
          isOrangeBg || isDarkBg || isTimelineBg ? 'text-white' : 'text-[#4A4A4F]'
        }`}
      >
        <span>{slide.visualBadge}</span>
        <span className="font-display font-bold">
          {slide.number} / {total}
        </span>
      </div>
    </div>
  );
};

/**
 * Miniatura proporcional nítida do SlideVisualCard (escala o slide real de 800x450 para
 * caber certinho na coluna do Roteiro sem cortar nem estourar o texto).
 */
const SlideMiniature: React.FC<{
  slide: SlideSpec;
  total: number;
  useJornadaTemplate?: boolean;
}> = ({ slide, total, useJornadaTemplate }) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.4);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 800);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none relative aspect-[16/9] w-full select-none overflow-hidden rounded-xl border border-black/10 shadow-xs"
    >
      <div
        style={{
          width: 800,
          height: 450,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <SlideVisualCard
          slide={slide}
          total={total}
          useJornadaTemplate={useJornadaTemplate}
        />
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
  onGenerateDeepContent,
  onRefineWithPrompt,
  isPolishing,
  geminiMessage,
}) => {
  const project = getProjectConfig(draft.projectId);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [viewAllSlides, setViewAllSlides] = useState(false);
  const [previewTab, setPreviewTab] = useState<'conteudo' | 'slides' | 'plano' | 'roteiro'>('slides');
  const [showExtraFields, setShowExtraFields] = useState(false);
  const [downloadingPptx, setDownloadingPptx] = useState(false);
  const [step7Error, setStep7Error] = useState<string | null>(null);
  const [editingSlide, setEditingSlide] = useState(false);
  const [editingPlan, setEditingPlan] = useState(false);
  const [editingScript, setEditingScript] = useState(false);
  const [editingContent, setEditingContent] = useState(false);
  const [showAiAdjust, setShowAiAdjust] = useState(false);
  const [promptInput, setPromptInput] = useState('');

  const updateTimelineBlock = (blockId: string, patch: Partial<TimelineBlock>) => {
    const base =
      draft.aiGeneratedTimeline && draft.aiGeneratedTimeline.length > 0
        ? draft.aiGeneratedTimeline
        : blueprint.timeline;
    onUpdate({
      aiGeneratedTimeline: base.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    });
  };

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
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-[#1A1A1A]">
                      Alguma orientação especial de condução?
                    </label>
                    <VoiceMicButton
                      compact
                      onTranscript={(txt) =>
                        onUpdate({
                          conductionGuidance:
                            (draft.conductionGuidance ? draft.conductionGuidance + ' ' : '') + txt,
                        })
                      }
                    />
                  </div>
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
      {/* Cabeçalho limpo da etapa final (sem faixa preta redundante) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#C84500]">
            08 · Revisão e Downloads · {project.shortName}
          </span>
          <h1 className="mt-0.5 font-display text-2xl font-extrabold text-[#1A1A1A]">
            {capitalizeFirst(draft.topic) || 'Materiais do Treinamento'}
          </h1>
        </div>
        {geminiMessage && (
          <div className="rounded-xl bg-[#FFF0E6] px-3.5 py-2 text-xs font-semibold text-[#C84500]">
            {geminiMessage}
          </div>
        )}
      </div>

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
        <div className="mb-5 space-y-2.5">
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-black/8 bg-[#F3EFEA] p-1.5 sm:grid-cols-4">
            {(
              [
                ['conteudo', 'Conteúdo da Aula', Sparkles],
                ['plano', 'Plano de Aula', Download],
                ['roteiro', 'Roteiro', FileText],
                ['slides', `Slides (${blueprint.slides.length})`, Presentation],
              ] as const
            ).map(([tabId, label, Icon]) => {
              const active = previewTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setPreviewTab(tabId)}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 font-display text-xs font-extrabold transition ${
                    active
                      ? 'bg-white text-[#C84500] shadow-xs ring-1 ring-black/8'
                      : 'text-[#4A4A4F] hover:bg-white/60 hover:text-[#1A1A1A]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            {onRefineWithPrompt ? (
              <button
                type="button"
                onClick={() => setShowAiAdjust((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                  showAiAdjust
                    ? 'border-[#C84500] bg-[#FFF0E6] text-[#C84500]'
                    : 'border-black/10 bg-white text-[#4A4A4F] hover:border-[#C84500] hover:text-[#C84500]'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                {showAiAdjust ? 'Fechar ajuste com IA' : 'Ajustar com IA'}
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={() => setShowExtraFields((v) => !v)}
              className="cursor-pointer text-[11px] font-semibold text-[#75767A] hover:text-[#C84500]"
            >
              {showExtraFields ? 'Ocultar materiais complementares' : '+ Materiais complementares'}
            </button>
          </div>

          {showAiAdjust && onRefineWithPrompt && (
            <div className="rounded-2xl border border-[#C84500]/25 bg-[#FFF8F3] p-3.5">
              <div className="flex flex-col gap-2 sm:flex-row">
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
                      if (previewTab === 'conteudo' && onGenerateDeepContent) {
                        void onGenerateDeepContent(msg);
                      } else {
                        const target =
                          previewTab === 'plano'
                            ? 'plan'
                            : previewTab === 'roteiro'
                              ? 'script'
                              : 'slides';
                        void onRefineWithPrompt(msg, target);
                      }
                    }
                  }}
                  placeholder="Diga o que você quer ajustar nesta aba (ex.: 'enxuga o bloco 2', 'troca o exemplo do slide 4')..."
                  className="flex-1 rounded-xl border border-black/12 bg-white px-3.5 py-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:outline-none disabled:opacity-50"
                  autoFocus
                />
                <VoiceMicButton
                  label="Falar"
                  onTranscript={(txt) =>
                    setPromptInput((prev) => (prev ? prev + ' ' : '') + txt)
                  }
                />
                <button
                  type="button"
                  disabled={isPolishing || !promptInput.trim()}
                  onClick={() => {
                    const msg = promptInput.trim();
                    if (!msg) return;
                    setPromptInput('');
                    if (previewTab === 'conteudo' && onGenerateDeepContent) {
                      void onGenerateDeepContent(msg);
                    } else {
                      const target =
                        previewTab === 'plano'
                          ? 'plan'
                          : previewTab === 'roteiro'
                            ? 'script'
                            : 'slides';
                      void onRefineWithPrompt(msg, target);
                    }
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1A1A1A] px-4 py-2 text-xs font-bold text-white transition hover:bg-black/85 disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5 text-[#FF9E66]" />
                  {isPolishing ? 'Ajustando...' : 'Aplicar'}
                </button>
              </div>
            </div>
          )}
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

        {previewTab === 'conteudo' && (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C84500]/20 bg-[#FFF8F3] p-4">
              <div className="max-w-xl">
                <div className="font-display text-sm font-extrabold text-[#1A1A1A]">
                  Revise este conteúdo antes de gerar os materiais
                </div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#66676B]">
                  Este texto é a base oficial do seu <strong>Plano de Aula, Roteiro e Slides</strong>. Leia, edite o que quiser e, no final da página, clique para transformar em slides.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {draft.aiLessonContent && (
                  <button
                    type="button"
                    onClick={() => setEditingContent((v) => !v)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      editingContent
                        ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                        : 'border-black/15 bg-white text-[#1A1A1A] hover:border-[#C84500] hover:text-[#C84500]'
                    }`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {editingContent ? 'Concluir edição' : 'Editar conteúdo'}
                  </button>
                )}
                {onGenerateDeepContent && (
                  <button
                    type="button"
                    disabled={isPolishing}
                    onClick={() => void onGenerateDeepContent()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1A1A1A] px-3.5 py-2 text-xs font-bold text-white hover:bg-black/85 disabled:opacity-40"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#FF9E66]" />
                    {draft.aiLessonContent ? 'Regerar com IA' : 'Gerar conteúdo da aula'}
                  </button>
                )}
              </div>
            </div>

            {draft.aiLessonContent ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#FAF8F5] p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C84500]">
                    Tese central da aula
                  </div>
                  {editingContent ? (
                    <textarea
                      rows={3}
                      value={draft.aiLessonContent.summary}
                      onChange={(e) =>
                        onUpdate({
                          aiLessonContent: {
                            ...draft.aiLessonContent!,
                            summary: e.target.value,
                          },
                        })
                      }
                      className="mt-2 w-full rounded-xl border border-black/15 bg-white p-3 text-sm font-semibold leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-semibold leading-relaxed text-[#1A1A1A]">
                      {draft.aiLessonContent.summary}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-black/8 bg-white p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C84500]">
                    O que é, origem e contexto
                  </div>
                  {editingContent ? (
                    <textarea
                      rows={4}
                      value={draft.aiLessonContent.originAndContext}
                      onChange={(e) =>
                        onUpdate({
                          aiLessonContent: {
                            ...draft.aiLessonContent!,
                            originAndContext: e.target.value,
                          },
                        })
                      }
                      className="mt-2 w-full rounded-xl border border-black/15 bg-[#FAF8F5] p-3 text-xs leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                    />
                  ) : (
                    <p className="mt-1.5 leading-relaxed text-[#4A4A4F]">
                      {draft.aiLessonContent.originAndContext}
                    </p>
                  )}
                </div>

                {draft.aiLessonContent.pillars.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#66676B]">
                      Pilares aprofundados da aula
                    </div>
                    {draft.aiLessonContent.pillars.map((pil, idx) => (
                      <div key={idx} className="rounded-2xl border border-black/8 bg-white p-4">
                        {editingContent ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={pil.heading}
                              onChange={(e) => {
                                const nextPillars = draft.aiLessonContent!.pillars.map((p, pi) =>
                                  pi === idx ? { ...p, heading: e.target.value } : p
                                );
                                onUpdate({
                                  aiLessonContent: {
                                    ...draft.aiLessonContent!,
                                    pillars: nextPillars,
                                  },
                                });
                              }}
                              className="w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-3 py-2 font-display text-sm font-extrabold text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                            />
                            <textarea
                              rows={3}
                              value={pil.explanation}
                              onChange={(e) => {
                                const nextPillars = draft.aiLessonContent!.pillars.map((p, pi) =>
                                  pi === idx ? { ...p, explanation: e.target.value } : p
                                );
                                onUpdate({
                                  aiLessonContent: {
                                    ...draft.aiLessonContent!,
                                    pillars: nextPillars,
                                  },
                                });
                              }}
                              className="w-full rounded-xl border border-black/15 bg-[#FAF8F5] p-2.5 text-xs leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                            />
                            <input
                              type="text"
                              value={pil.example}
                              onChange={(e) => {
                                const nextPillars = draft.aiLessonContent!.pillars.map((p, pi) =>
                                  pi === idx ? { ...p, example: e.target.value } : p
                                );
                                onUpdate({
                                  aiLessonContent: {
                                    ...draft.aiLessonContent!,
                                    pillars: nextPillars,
                                  },
                                });
                              }}
                              placeholder="Exemplo prático..."
                              className="w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-3 py-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                            />
                          </div>
                        ) : (
                          <>
                            <div className="font-display text-sm font-extrabold text-[#1A1A1A]">
                              {idx + 1}. {pil.heading}
                            </div>
                            <p className="mt-1.5 leading-relaxed text-[#4A4A4F]">
                              {pil.explanation}
                            </p>
                            {pil.example && (
                              <div className="mt-2.5 rounded-xl bg-[#FAF8F5] px-3 py-2 text-[11px] text-[#4A4A4F]">
                                <strong className="text-[#C84500]">Na prática: </strong>
                                {pil.example}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {draft.aiLessonContent.keyReflections.length > 0 && (
                  <div className="rounded-2xl bg-[#1A1A1A] p-4 text-white">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF9E66]">
                      Reflexões e perguntas para a turma
                    </div>
                    {editingContent ? (
                      <textarea
                        rows={4}
                        value={draft.aiLessonContent.keyReflections.join('\n')}
                        onChange={(e) =>
                          onUpdate({
                            aiLessonContent: {
                              ...draft.aiLessonContent!,
                              keyReflections: e.target.value
                                .split('\n')
                                .filter((l) => l.trim().length > 0),
                            },
                          })
                        }
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 p-3 text-xs text-white focus:border-[#FF9E66] focus:outline-none"
                      />
                    ) : (
                      <ul className="mt-2 space-y-1.5 text-xs text-white/90">
                        {draft.aiLessonContent.keyReflections.map((ref, idx) => (
                          <li key={idx}>• {ref}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Botão principal no FINAL da leitura, após revisar o conteúdo */}
                {onRunGeminiPolish && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C84500]/25 bg-[#FFF8F3] p-4">
                    <div className="text-xs text-[#4A4A4F]">
                      <strong className="text-[#1A1A1A]">Tudo revisado?</strong> Agora a IA transforma este conteúdo aprovado em Slides, Plano de Aula e Roteiro.
                    </div>
                    <button
                      type="button"
                      disabled={isPolishing}
                      onClick={() => {
                        setEditingContent(false);
                        setPreviewTab('slides');
                        void onRunGeminiPolish();
                      }}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C84500] px-5 py-2.5 font-display text-xs font-extrabold text-white shadow-xs transition hover:bg-[#A83900] disabled:opacity-40"
                    >
                      Gerar Slides, Plano e Roteiro <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-black/15 bg-[#FAF8F5] p-8 text-center text-[#66676B]">
                Clique em <strong>“Gerar conteúdo da aula”</strong> acima para a IA desenvolver o conteúdo aprofundado completo antes de criar os slides.
              </div>
            )}
          </div>
        )}

        {previewTab === 'slides' && slide && (
          <div className="space-y-4">
            {/* Barra de navegação clara no TOPO para ficar óbvio que há todos os slides */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/8 bg-[#FAF8F5] px-4 py-2.5">
              <div className="flex items-center gap-2">
                {!viewAllSlides && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))}
                      disabled={activeSlideIdx === 0}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black/15 bg-white px-3 py-1 text-xs font-bold text-[#1A1A1A] transition hover:border-[#C84500] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" /> Anterior
                    </button>
                    <span className="text-xs font-extrabold text-[#1A1A1A]">
                      Slide {activeSlideIdx + 1} de {blueprint.slides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIdx((i) => Math.min(blueprint.slides.length - 1, i + 1))
                      }
                      disabled={activeSlideIdx === blueprint.slides.length - 1}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black/15 bg-white px-3 py-1 text-xs font-bold text-[#1A1A1A] transition hover:border-[#C84500] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      Próximo <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
                {viewAllSlides && (
                  <span className="text-xs font-extrabold text-[#1A1A1A]">
                    Exibindo todos os {blueprint.slides.length} slides
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewAllSlides((v) => !v)}
                  className="cursor-pointer rounded-full border border-black/15 bg-white px-3 py-1 text-[11px] font-bold text-[#1A1A1A] transition hover:border-[#C84500] hover:text-[#C84500]"
                >
                  {viewAllSlides
                    ? 'Ver 1 slide por vez'
                    : `Ver todos os ${blueprint.slides.length} slides`}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPptx}
                  disabled={downloadingPptx}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#C84500] px-3.5 py-1.5 text-[11px] font-extrabold text-white transition hover:bg-[#A83900] disabled:opacity-40"
                >
                  <Presentation className="h-3.5 w-3.5" />
                  {downloadingPptx ? 'Gerando...' : 'Baixar PPT (.pptx)'}
                </button>
              </div>
            </div>

            {viewAllSlides ? (
              <div className="space-y-6">
                {blueprint.slides.map((s, idx) => (
                  <div key={s.number} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#66676B]">
                      <span>
                        Slide {s.number} de {blueprint.slides.length} · {s.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSlideIdx(idx);
                          setViewAllSlides(false);
                          setEditingSlide(true);
                        }}
                        className="cursor-pointer text-[#C84500] hover:underline"
                      >
                        Editar este slide
                      </button>
                    </div>
                    <SlideVisualCard
                      slide={s}
                      total={blueprint.slides.length}
                      useJornadaTemplate={draft.projectId === 'jornada'}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <SlideVisualCard
                  slide={slide}
                  total={blueprint.slides.length}
                  useJornadaTemplate={draft.projectId === 'jornada'}
                />

                {/* Faixa numerada clicável de TODOS os slides */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {blueprint.slides.map((s, idx) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => setActiveSlideIdx(idx)}
                      className={`flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-full px-2 text-xs font-bold transition ${
                        idx === activeSlideIdx
                          ? 'bg-[#C84500] text-white'
                          : 'border border-black/10 bg-[#FAF8F5] text-[#4A4A4F] hover:border-[#C84500]'
                      }`}
                    >
                      {s.number}
                    </button>
                  ))}
                </div>

                {/* Controle limpo de texto e imagem do slide atual */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/8 bg-[#FAF8F5] px-4 py-2.5 text-xs">
                  <div className="min-w-0 flex-1 text-[#66676B]">
                    {slide.imageUrl ? (
                      <span className="font-semibold text-[#2E7D32]">
                        ✓ Imagem aplicada neste slide
                      </span>
                    ) : (
                      <span>Slide sem imagem (opcional)</span>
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

                {/* Editor direto do slide atual */}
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
                        onChange={(e) =>
                          updateCurrentSlide(slide.number, { subtitle: e.target.value })
                        }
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
                              bullets: e.target.value
                                .split('\n')
                                .filter((l) => l.trim().length > 0),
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

                <div className="rounded-2xl bg-[#FAF8F5] px-4 py-3 text-xs text-[#4A4A4F]">
                  <span className="font-bold text-[#FC5B00]">
                    Fala-guia (Notas do Slide #{slide.number}):{' '}
                  </span>
                  {slide.speakerNotes}
                </div>
              </>
            )}
          </div>
        )}

        {previewTab === 'plano' && (() => {
          let runningMin = 0;
          const totalMins = blueprint.timeline.reduce((acc, b) => acc + b.minutes, 0) || blueprint.totalMinutes;
          const effectiveModality =
            draft.projectId === 'outro' && draft.customModality
              ? draft.customModality
              : project.modality.split('(')[0].trim();
          const blockColors: Record<string, string> = {
            abertura: 'border-l-[#FC5B00]',
            conteudo: 'border-l-[#1A1A1A]',
            atividade: 'border-l-[#2E7D32]',
            fechamento: 'border-l-[#6B6BB0]',
          };

          return (
            <div className="overflow-hidden rounded-2xl border border-black/12 bg-white shadow-sm">
              {/* Faixa superior oficial VIVA */}
              <div className="h-1.5 w-full bg-[#FC5B00]" />

              <div className="space-y-6 p-6 sm:p-8">
                {/* Cabeçalho de documento oficial */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/8 pb-5">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C84500]">
                      VIVA Eventos · Plano de Aula Oficial
                    </div>
                    <h2 className="mt-1 font-display text-xl font-extrabold text-[#1A1A1A] sm:text-2xl">
                      {capitalizeFirst(draft.topic) || 'Treinamento VIVA'}
                    </h2>
                    <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-semibold text-[#4A4A4F]">
                      <span className="rounded-full bg-[#FAF8F5] px-3 py-1">
                        {project.shortName}
                      </span>
                      <span className="rounded-full bg-[#FAF8F5] px-3 py-1">
                        {totalMins} min · {effectiveModality}
                      </span>
                      {draft.area && (
                        <span className="rounded-full bg-[#FAF8F5] px-3 py-1">
                          Área: {draft.area}
                        </span>
                      )}
                      {draft.facilitators[0]?.name && (
                        <span className="rounded-full bg-[#FAF8F5] px-3 py-1">
                          Facilitador: {draft.facilitators.map((f) => f.name).join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingPlan((v) => !v)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition ${
                        editingPlan
                          ? 'bg-[#2E7D32] hover:bg-[#1B5E20]'
                          : 'bg-[#1A1A1A] hover:bg-black/85'
                      }`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      {editingPlan ? '✓ Concluir edição' : 'Editar Plano'}
                    </button>
                    <button
                      type="button"
                      onClick={() => exportPlanoDeAulaDoc(draft, blueprint)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#C84500] px-4 py-2.5 font-display text-xs font-extrabold text-white shadow-xs transition hover:bg-[#A83900]"
                    >
                      <Download className="h-3.5 w-3.5" /> Baixar Word
                    </button>
                  </div>
                </div>

                {/* Público + Destino da aula */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#C84500]/20 bg-[#FFF8F3] p-4">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#C84500]">
                      Destino da aula (ROMA)
                    </div>
                    {editingPlan ? (
                      <textarea
                        rows={2}
                        value={draft.romaRefined || blueprint.refinedRoma}
                        onChange={(e) =>
                          onUpdate({
                            romaRefined: e.target.value,
                            romaAcceptedRefinement: true,
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#C84500]/30 bg-white p-2.5 text-sm font-bold text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
                      />
                    ) : (
                      <div className="mt-1 text-sm font-bold leading-snug text-[#1A1A1A]">
                        {blueprint.refinedRoma}
                      </div>
                    )}
                  </div>
                  <div className="rounded-2xl border border-black/8 bg-[#FAF8F5] p-4">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#66676B]">
                      Público participante
                    </div>
                    {editingPlan ? (
                      <textarea
                        rows={2}
                        value={draft.avatarDemographics}
                        onChange={(e) => onUpdate({ avatarDemographics: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white p-2.5 text-xs font-medium text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
                      />
                    ) : (
                      <div className="mt-1 text-xs font-medium leading-relaxed text-[#1A1A1A]">
                        {draft.avatarDemographics || 'Participantes da rede VIVA'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Linha do tempo com relógio corrido */}
                <div>
                  <div className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#66676B]">
                    Linha do Tempo Cronometrada ({totalMins} min)
                  </div>
                  <div className="space-y-2.5">
                    {blueprint.timeline.map((t) => {
                      const start = runningMin;
                      runningMin += t.minutes;
                      const range = `${String(start).padStart(2, '0')}–${String(runningMin).padStart(2, '0')} min`;
                      return (
                        <div
                          key={t.id}
                          className={`flex flex-col gap-2 rounded-xl border border-black/8 border-l-4 bg-white p-3.5 sm:flex-row sm:items-start sm:justify-between ${
                            blockColors[t.blockType] || 'border-l-[#1A1A1A]'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-[#FAF8F5] px-2 py-0.5 font-display text-[11px] font-extrabold text-[#C84500]">
                                {range}
                              </span>
                              {editingPlan ? (
                                <input
                                  type="text"
                                  value={t.title}
                                  onChange={(e) =>
                                    updateTimelineBlock(t.id, { title: e.target.value })
                                  }
                                  className="min-w-[180px] flex-1 rounded-lg border border-black/15 bg-[#FAF8F5] px-2.5 py-1 font-display text-xs font-extrabold text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                                />
                              ) : (
                                <span className="font-display text-xs font-extrabold text-[#1A1A1A]">
                                  {t.title}
                                </span>
                              )}
                            </div>
                            {editingPlan ? (
                              <textarea
                                rows={2}
                                value={t.keyAction}
                                onChange={(e) =>
                                  updateTimelineBlock(t.id, { keyAction: e.target.value })
                                }
                                className="mt-2 w-full rounded-lg border border-black/15 bg-[#FAF8F5] p-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                              />
                            ) : (
                              t.keyAction && (
                                <p className="mt-1 text-xs leading-relaxed text-[#4A4A4F]">
                                  {t.keyAction}
                                </p>
                              )
                            )}
                          </div>
                          {editingPlan ? (
                            <div className="flex shrink-0 items-center gap-1 rounded-lg border border-black/15 bg-[#FAF8F5] px-2 py-1 text-xs font-bold">
                              <input
                                type="number"
                                min={5}
                                max={240}
                                value={t.minutes}
                                onChange={(e) =>
                                  updateTimelineBlock(t.id, {
                                    minutes: Math.max(5, Number(e.target.value) || 5),
                                  })
                                }
                                className="w-10 bg-transparent text-center focus:outline-none"
                              />
                              <span>min</span>
                            </div>
                          ) : (
                            <span className="shrink-0 text-[11px] font-bold text-[#75767A]">
                              {t.minutes} min
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quadro Completo da Atividade Prática */}
                <div className="space-y-3 rounded-2xl border border-black/10 bg-[#FAF8F5] p-5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C84500]">
                      Guia da Atividade Prática
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1A1A1A]">
                      {draft.aiGeneratedActivity?.durationMinutes ||
                        blueprint.primaryMechanic.durationMinutes}{' '}
                      min
                    </span>
                  </div>
                  <div className="font-display text-base font-extrabold text-[#1A1A1A]">
                    {blueprint.primaryMechanic.name}
                  </div>
                  <p className="leading-relaxed text-[#4A4A4F]">
                    {blueprint.primaryMechanic.vivaTranslation}
                  </p>

                  {draft.aiGeneratedActivity?.preparation && (
                    <div className="rounded-xl bg-white p-3">
                      <strong className="text-[#1A1A1A]">Preparação antes da aula: </strong>
                      <span className="text-[#4A4A4F]">{draft.aiGeneratedActivity.preparation}</span>
                    </div>
                  )}

                  {draft.aiGeneratedActivity?.participantCommand && (
                    <div className="rounded-xl border border-[#C84500]/20 bg-[#FFF8F3] p-3">
                      <strong className="text-[#C84500]">Comando pronto para a turma: </strong>
                      <span className="text-[#1A1A1A]">
                        “{draft.aiGeneratedActivity.participantCommand}”
                      </span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {blueprint.primaryMechanic.steps.map((st, idx) => (
                      <div key={idx} className="rounded-xl bg-white px-3.5 py-2 text-[#1A1A1A]">
                        {st}
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#1A1A1A] px-4 py-2.5 text-white">
                    <strong>Ao final da prática: </strong>
                    {draft.aiGeneratedActivity?.deliverable ||
                      blueprint.primaryMechanic.evidenceProduced ||
                      draft.learningEvidence}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {previewTab === 'roteiro' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FAF8F5] px-4 py-3 text-xs">
              <div>
                <strong className="text-[#1A1A1A]">Modo Apresentador</strong>{' '}
                <span className="text-[#66676B]">
                  · {blueprint.slides.length} slides sincronizados com suas falas-guia
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingScript((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white shadow-xs transition ${
                    editingScript
                      ? 'bg-[#2E7D32] hover:bg-[#1B5E20]'
                      : 'bg-[#1A1A1A] hover:bg-black/85'
                  }`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  {editingScript ? '✓ Concluir edição' : 'Editar falas'}
                </button>
                <button
                  type="button"
                  onClick={() => exportRoteiroFacilitadorDoc(draft, blueprint)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C84500] px-4 py-2 font-display text-xs font-extrabold text-white shadow-xs transition hover:bg-[#A83900]"
                >
                  <FileText className="h-3.5 w-3.5" /> Baixar Word
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {blueprint.slides.map((s) => {
                const cue =
                  s.layout === 'cover'
                    ? 'Abertura e conexão com a turma'
                    : s.layout === 'room_question'
                      ? 'Pausa: abra para a turma responder'
                      : s.layout === 'activity'
                        ? 'Conduzir atividade mão na massa'
                        : s.layout === 'action_close'
                          ? 'Fechamento e próximo passo'
                          : null;

                return (
                  <div
                    key={s.number}
                    className="grid gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-2xs sm:grid-cols-12 sm:items-start"
                  >
                    {/* Miniatura real proporcional do slide à esquerda */}
                    <div className="sm:col-span-5">
                      <SlideMiniature
                        slide={s}
                        total={blueprint.slides.length}
                        useJornadaTemplate={draft.projectId === 'jornada'}
                      />
                    </div>

                    {/* Fala-guia confortável de ler à direita */}
                    <div className="flex flex-col justify-between sm:col-span-7 sm:pl-2">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display text-xs font-extrabold text-[#C84500]">
                            SLIDE {s.number} · {s.title}
                          </span>
                          <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-bold text-[#66676B]">
                            ~{s.minutes || 5} min
                          </span>
                        </div>

                        {cue && (
                          <div className="mt-2 inline-flex rounded-full bg-[#FFF0E6] px-2.5 py-0.5 text-[10px] font-bold text-[#C84500]">
                            {cue}
                          </div>
                        )}

                        {editingScript ? (
                          <textarea
                            rows={4}
                            value={s.speakerNotes}
                            onChange={(e) =>
                              updateCurrentSlide(s.number, { speakerNotes: e.target.value })
                            }
                            className="mt-3 w-full rounded-xl border border-black/15 bg-[#FAF8F5] p-3 text-sm leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                          />
                        ) : (
                          <p className="mt-3 text-sm leading-relaxed text-[#2C2C2E]">
                            {s.speakerNotes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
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
