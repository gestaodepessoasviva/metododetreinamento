import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Plus,
  Trash2,
  Check,
  Sparkles,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import {
  AvatarDimension,
  AvatarPostIt,
  GeneratedBlueprint,
  LessonDraft,
  LivingMemoryState,
} from '../types/viva';
import { evaluateRomaDSA, generateRomaCandidates } from '../data/formulaLancamentoIntelligence';
import { generateRomaWithGeminiApi } from '../engine/pedagogicalEngine';
import {
  CLIENT_OBJECTIONS_VIVA,
  SELLER_OBJECTIONS_VIVA,
  UNIVERSAL_OBJECTIONS_VIVA,
  ExtractedObjectionCandidate,
  extractObjectionsFromText,
} from '../data/objectionsBankViva';
import { VIVA_PERSONAS_MAP, VivaAudienceId, VivaPersonaProfile } from '../data/avataresRedeViva';

interface Phase1StepsProps {
  step: 1 | 2 | 3;
  draft: LessonDraft;
  blueprint: GeneratedBlueprint;
  memory: LivingMemoryState;
  apiKey?: string;
  onUpdate: (patch: Partial<LessonDraft>) => void;
  onPrev: () => void;
  onNext: () => void;
}

const DIMENSIONS: AvatarDimension[] = [
  'pessoal',
  'profissional',
  'fisica',
  'emocional',
  'relacionamentos',
];

function createEmptyAvatarPostIts(): AvatarPostIt[] {
  return DIMENSIONS.flatMap((dim, di) => [
    { id: `c_d_${di}_1`, dimension: dim, kind: 'dor', text: '', origin: 'real', focus: false },
    { id: `c_d_${di}_2`, dimension: dim, kind: 'dor', text: '', origin: 'real', focus: false },
    { id: `c_a_${di}_1`, dimension: dim, kind: 'aspiracao', text: '', origin: 'real', focus: false },
    { id: `c_a_${di}_2`, dimension: dim, kind: 'aspiracao', text: '', origin: 'real', focus: false },
  ]);
}

export const Phase1Steps: React.FC<Phase1StepsProps> = ({
  step,
  draft,
  apiKey,
  onUpdate,
  onPrev,
  onNext,
}) => {
  const [showTip, setShowTip] = useState(false);
  const [romaOptions, setRomaOptions] = useState<{ label: string; angle: string; text: string }[]>([]);
  const [loadingRoma, setLoadingRoma] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [newObjText, setNewObjText] = useState('');
  const [newObjSit, setNewObjSit] = useState('');
  const [selectedAudienceId, setSelectedAudienceId] = useState<VivaAudienceId>('lideres');
  const [appliedAudienceId, setAppliedAudienceId] = useState<VivaAudienceId | null>(null);
  const [showExtractor, setShowExtractor] = useState(false);
  const [rawScanText, setRawScanText] = useState('');
  const [extractedCandidates, setExtractedCandidates] = useState<ExtractedObjectionCandidate[]>([]);

  // CAIXINHA 01 · ROMA (Gerada com IA Gemini real + obrigatória)
  if (step === 1) {
    const hasInput = Boolean(
      draft.romaInitialIntent.trim() ||
        (draft.romaFromState || '').trim() ||
        (draft.romaToState || '').trim()
    );
    const currentRoma = draft.romaRefined || '';
    const dsa = currentRoma.trim() ? evaluateRomaDSA(currentRoma) : null;

    const handleGenerateRoma = async () => {
      if (!hasInput) return;
      setLoadingRoma(true);
      setStepError(null);
      try {
        if (apiKey && apiKey.trim()) {
          const aiOpts = await generateRomaWithGeminiApi(apiKey, draft);
          if (aiOpts && aiOpts.length > 0) {
            setRomaOptions(aiOpts);
            setLoadingRoma(false);
            return;
          }
        }
      } catch {
        // fallback local se a API falhar
      }
      setRomaOptions(
        generateRomaCandidates({
          fromState: draft.romaFromState,
          toState: draft.romaToState,
          rawIntent: draft.romaInitialIntent,
        })
      );
      setLoadingRoma(false);
    };

    const handleNextStep1 = () => {
      if (!draft.romaInitialIntent.trim()) {
        setStepError('Preencha a transformação desejada antes de continuar.');
        return;
      }
      if (!currentRoma.trim()) {
        setStepError('Defina ou escolha a frase final da ROMA antes de avançar.');
        return;
      }
      setStepError(null);
      onNext();
    };

    return (
      <div className="mx-auto max-w-2xl py-4">
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C84500]">
              01 · ROMA (Destino do Treinamento)
            </span>
            <button
              type="button"
              onClick={() => setShowTip((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#66676B] hover:text-[#1A1A1A]"
            >
              <HelpCircle className="h-3.5 w-3.5" /> O que é ROMA?
            </button>
          </div>

          <h1 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#1A1A1A]">
            Qual transformação prática você quer provocar nos participantes?
          </h1>
          <p className="mt-1 text-sm text-[#66676B]">
            Se eles saírem aplicando apenas uma coisa diferente amanhã, qual seria?
          </p>

          {showTip && (
            <div className="mt-3 space-y-1 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 text-xs text-[#66676B]">
              <p>
                <strong>ROMA é o destino, não o meio.</strong> Evite citar o curso, ferramenta, slides ou tempo (ex.: "em 90 min").
              </p>
              <p>
                Ex.: em vez de <em>"aprender a meditar"</em> (meio), a ROMA é{' '}
                <strong>"ter mais serenidade no dia a dia"</strong> (destino).
              </p>
            </div>
          )}

          {/* Pergunta principal obrigatória */}
          <div className="mt-5">
            <label className="text-xs font-bold text-[#1A1A1A]">
              Transformação desejada <span className="text-[#C84500]">*</span>
            </label>
            <textarea
              rows={3}
              value={draft.romaInitialIntent}
              onChange={(e) => {
                onUpdate({ romaInitialIntent: e.target.value });
                setStepError(null);
              }}
              placeholder="Descreva o resultado concreto que você quer ver nos participantes após este treinamento..."
              className="mt-1.5 w-full rounded-2xl border border-black/15 bg-[#FAF8F5] p-3.5 text-sm leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#FAF8F5] p-3.5">
              <label className="text-[11px] font-bold text-[#66676B]">
                De onde eles estão saindo?
              </label>
              <input
                type="text"
                value={draft.romaFromState || ''}
                onChange={(e) => onUpdate({ romaFromState: e.target.value })}
                placeholder="Situação ou trava atual..."
                className="mt-1 w-full bg-transparent text-xs font-medium text-[#1A1A1A] focus:outline-none"
              />
            </div>
            <div className="rounded-2xl bg-[#FAF8F5] p-3.5">
              <label className="text-[11px] font-bold text-[#66676B]">
                Para onde vão chegar?
              </label>
              <input
                type="text"
                value={draft.romaToState || ''}
                onChange={(e) => onUpdate({ romaToState: e.target.value })}
                placeholder="Novo comportamento ou resultado..."
                className="mt-1 w-full bg-transparent text-xs font-medium text-[#1A1A1A] focus:outline-none"
              />
            </div>
          </div>

          {/* Botão claro que chama a IA real para redigir 3 ROMAs impecáveis */}
          <div className="mt-4">
            <button
              type="button"
              disabled={!hasInput || loadingRoma}
              onClick={handleGenerateRoma}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1A1A1A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF9E66]" />
              {loadingRoma
                ? 'A IA está lapidando 3 opções de ROMA...'
                : 'Gerar sugestões de ROMA com IA'}
            </button>
          </div>

          {romaOptions.length > 0 && (
            <div className="mt-4 space-y-2 rounded-2xl border border-black/10 bg-[#FAF8F5] p-4">
              <div className="text-xs font-bold text-[#1A1A1A]">
                Escolha uma sugestão para usar como base (você pode ajustar o texto abaixo):
              </div>
              {romaOptions.map((cand) => (
                <button
                  key={cand.label}
                  type="button"
                  onClick={() => {
                    onUpdate({ romaRefined: cand.text, romaAcceptedRefinement: true });
                    setStepError(null);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-black/8 bg-white p-3.5 text-left transition hover:border-[#C84500] hover:bg-[#FFF8F3]"
                >
                  <div>
                    <div className="text-[11px] font-bold text-[#C84500]">{cand.label}</div>
                    <div className="mt-0.5 text-xs font-semibold leading-relaxed text-[#1A1A1A]">
                      {cand.text}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-[11px] font-bold text-[#1A1A1A]">
                    Usar
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* ROMA final editável e obrigatória */}
          <div className="mt-5 rounded-2xl border border-black/10 bg-[#FFF8F3] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-[#1A1A1A]">
                Frase final da ROMA <span className="text-[#C84500]">*</span>
              </label>
              {dsa && (
                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      dsa.isDestination ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FDECEA] text-[#C62828]'
                    }`}
                  >
                    {dsa.isDestination ? '✓ Destino' : '✕ Contém meio/veículo'}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      dsa.isSimple ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF3CD] text-[#856404]'
                    }`}
                  >
                    {dsa.isSimple ? '✓ Simples' : '· Simplificar'}
                  </span>
                </div>
              )}
            </div>
            <textarea
              rows={2}
              value={currentRoma}
              onChange={(e) => {
                onUpdate({
                  romaRefined: e.target.value,
                  romaAcceptedRefinement: Boolean(e.target.value.trim()),
                });
                setStepError(null);
              }}
              placeholder="Clique em 'Gerar sugestões de ROMA com IA' acima ou escreva sua frase final aqui..."
              className="mt-2 w-full rounded-xl border border-black/10 bg-white p-3 text-sm font-semibold text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
            />
            {dsa && (
              <p
                className={`mt-2 text-[11px] font-medium ${
                  dsa.score === 3
                    ? 'text-[#2E7D32]'
                    : !dsa.isDestination
                      ? 'text-[#C62828]'
                      : 'text-[#856404]'
                }`}
              >
                {dsa.feedback}
              </p>
            )}
          </div>

          {stepError && (
            <div className="mt-4 rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
              {stepError}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#66676B] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </button>
            <button
              type="button"
              onClick={handleNextStep1}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#A83900]"
            >
              Próxima: Avatar <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CAIXINHA 02 · AVATAR (Direto ao ponto: 10 Dores × 10 Aspirações sem abas; IA classifica as 5 dimensões nos bastidores)
  if (step === 2) {
    const allDores = draft.avatarPostIts.filter((p) => p.kind === 'dor');
    const allAsps = draft.avatarPostIts.filter((p) => p.kind === 'aspiracao');
    const filledDores = allDores.filter((p) => p.text.trim()).length;
    const filledAsp = allAsps.filter((p) => p.text.trim()).length;

    const updatePostIt = (id: string, patch: Partial<AvatarPostIt>) => {
      onUpdate({
        avatarPostIts: draft.avatarPostIts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      });
      setStepError(null);
    };

    const addPostIt = (kind: 'dor' | 'aspiracao') => {
      const count = kind === 'dor' ? allDores.length : allAsps.length;
      const nextDim = DIMENSIONS[count % DIMENSIONS.length];
      onUpdate({
        avatarPostIts: [
          ...draft.avatarPostIts,
          {
            id: `av_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            dimension: nextDim,
            kind,
            text: '',
            origin: 'real',
            focus: false,
          },
        ],
      });
    };

    const hasAppliedBase =
      appliedAudienceId !== null || draft.avatarPostIts.some((p) => p.origin === 'base_viva');

    const clearAppliedBase = () => {
      setAppliedAudienceId(null);
      onUpdate({
        avatarPostIts: createEmptyAvatarPostIts(),
        avatarMainComplaint: '',
      });
    };

    const handleNextStep2 = () => {
      const missing: string[] = [];
      if (!draft.avatarDemographics.trim() && !hasAppliedBase) {
        missing.push('descrição do público');
      }
      if (!draft.avatarMainComplaint.trim()) {
        missing.push('principal reclamação');
      }
      if (filledDores < 10) {
        missing.push(`faltam ${10 - filledDores} dor(es) para completar 10`);
      }
      if (filledAsp < 10) {
        missing.push(`faltam ${10 - filledAsp} aspiração(ões) para completar 10`);
      }
      if (missing.length > 0) {
        setStepError(`Complete os campos obrigatórios antes de avançar: ${missing.join(' · ')}.`);
        return;
      }
      setStepError(null);
      onNext();
    };

    return (
      <div className="mx-auto max-w-4xl py-4">
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C84500]">
                02 · Público / Avatar
              </span>
              <h1 className="mt-1 font-display text-2xl font-extrabold text-[#1A1A1A]">
                Quem é o público deste treinamento?
              </h1>
              <p className="mt-0.5 text-xs text-[#66676B]">
                Liste 10 dores e 10 aspirações reais — a IA organiza as dimensões automaticamente nos bastidores.
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                filledDores >= 10 && filledAsp >= 10
                  ? 'bg-[#E8F5E9] text-[#2E7D32]'
                  : 'bg-[#FFF1E8] text-[#C84500]'
              }`}
            >
              {filledDores}/10 dores · {filledAsp}/10 aspirações
            </span>
          </div>

          {/* Seletor dos 9 Públicos Oficiais da VIVA + campo livre obrigatório */}
          <div className="mt-5 rounded-2xl border border-black/8 bg-[#FAF8F5] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A1A1A]">
                Base de públicos VIVA (opcional — você pode aplicar ou descrever abaixo)
              </span>
              {hasAppliedBase && (
                <button
                  type="button"
                  onClick={clearAppliedBase}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#C62828] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" /> Desaplicar base carregada
                </button>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {VIVA_PERSONAS_MAP.map((persona) => (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => setSelectedAudienceId(persona.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    selectedAudienceId === persona.id
                      ? 'bg-[#C84500] text-white'
                      : 'border border-black/10 bg-white text-[#1A1A1A] hover:border-[#C84500]'
                  }`}
                >
                  {persona.name}
                </button>
              ))}
            </div>

            {(() => {
              const p: VivaPersonaProfile | undefined = VIVA_PERSONAS_MAP.find(
                (x) => x.id === selectedAudienceId
              );
              if (!p) return null;

              const isThisApplied = appliedAudienceId === p.id;

              const toggleApplyPersona = () => {
                if (isThisApplied) {
                  clearAppliedBase();
                  return;
                }
                const newItems: AvatarPostIt[] = [];
                for (let i = 0; i < Math.max(10, p.observedPains.length); i++) {
                  newItems.push({
                    id: `av_p_${p.id}_d_${i}`,
                    dimension: DIMENSIONS[i % DIMENSIONS.length],
                    kind: 'dor',
                    text: p.observedPains[i] || '',
                    origin: p.observedPains[i] ? 'base_viva' : 'real',
                    focus: i < 2,
                  });
                }
                for (let i = 0; i < Math.max(10, p.observedAspirations.length); i++) {
                  newItems.push({
                    id: `av_p_${p.id}_a_${i}`,
                    dimension: DIMENSIONS[i % DIMENSIONS.length],
                    kind: 'aspiracao',
                    text: p.observedAspirations[i] || '',
                    origin: p.observedAspirations[i] ? 'base_viva' : 'real',
                    focus: i < 2,
                  });
                }
                setAppliedAudienceId(p.id);
                onUpdate({
                  avatarDemographics: draft.avatarDemographics.trim() || p.name,
                  avatarMainComplaint: p.observedPains[0] || draft.avatarMainComplaint,
                  avatarPostIts: newItems,
                });
              };

              return (
                <div className="mt-3 space-y-3 rounded-xl bg-white p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1A1A1A]">{p.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          p.maturityPercent >= 75
                            ? 'bg-[#E8F5E9] text-[#2E7D32]'
                            : 'bg-[#FFF3CD] text-[#856404]'
                        }`}
                      >
                        Base {p.maturityPercent}%
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={toggleApplyPersona}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                        isThisApplied
                          ? 'border border-[#C62828]/30 bg-[#FDECEA] text-[#C62828] hover:bg-[#FDECEA]/80'
                          : 'bg-[#1A1A1A] text-white hover:bg-[#C84500]'
                      }`}
                    >
                      {isThisApplied ? 'Desaplicar base deste público' : 'Aplicar base deste público'}
                    </button>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#1A1A1A]">
                      Quem exatamente é o público deste treinamento? <span className="text-[#C84500]">*</span>
                    </label>
                    <textarea
                      rows={2}
                      value={draft.avatarDemographics}
                      onChange={(e) => {
                        onUpdate({ avatarDemographics: e.target.value });
                        setStepError(null);
                      }}
                      placeholder="Ex.: Líderes da franqueadora que vão testar e validar a nova ferramenta de criação de treinamentos..."
                      className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#FAF8F5] p-2.5 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Principal reclamação obrigatória */}
          <div className="mt-5 rounded-2xl bg-[#FFF8F3] p-3.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#C84500]">
              Principal reclamação ou dor do público (com as palavras deles) *
            </label>
            <input
              type="text"
              value={draft.avatarMainComplaint}
              onChange={(e) => {
                onUpdate({ avatarMainComplaint: e.target.value });
                setStepError(null);
              }}
              placeholder="Escreva a frase que esse público costuma falar no dia a dia..."
              className="mt-1 w-full bg-transparent text-sm font-medium text-[#1A1A1A] focus:outline-none"
            />
          </div>

          {/* 2 colunas diretas: 10 Dores × 10 Aspirações (sem 5 abas!) */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {/* 10 Dores */}
            <div className="rounded-2xl bg-[#FAF8F5] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#C62828]">
                  Dores ({filledDores}/10) *
                </span>
                <button
                  type="button"
                  onClick={() => addPostIt('dor')}
                  className="inline-flex cursor-pointer items-center gap-0.5 text-xs font-bold text-[#C84500] hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" /> Mais
                </button>
              </div>
              <div className="space-y-2">
                {allDores.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 transition ${
                      item.focus ? 'border-[#C84500] bg-white shadow-2xs' : 'border-black/8 bg-white'
                    }`}
                  >
                    <span className="w-5 shrink-0 font-display text-[11px] font-bold text-[#C62828]/70">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      value={item.text}
                      onChange={(e) => updatePostIt(item.id, { text: e.target.value })}
                      placeholder={`Dor real #${idx + 1}...`}
                      className="flex-1 bg-transparent text-xs text-[#1A1A1A] focus:outline-none"
                    />
                    <button
                      type="button"
                      title="Marcar como foco principal"
                      onClick={() => updatePostIt(item.id, { focus: !item.focus })}
                      className={`cursor-pointer p-1 ${
                        item.focus ? 'text-[#C84500]' : 'text-black/20 hover:text-[#C84500]'
                      }`}
                    >
                      <Star className="h-3.5 w-3.5 fill-current" />
                    </button>
                    {allDores.length > 10 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate({
                            avatarPostIts: draft.avatarPostIts.filter((p) => p.id !== item.id),
                          })
                        }
                        className="cursor-pointer text-black/25 hover:text-[#C62828]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 10 Aspirações */}
            <div className="rounded-2xl bg-[#FAF8F5] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#2E7D32]">
                  Aspirações ({filledAsp}/10) *
                </span>
                <button
                  type="button"
                  onClick={() => addPostIt('aspiracao')}
                  className="inline-flex cursor-pointer items-center gap-0.5 text-xs font-bold text-[#C84500] hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" /> Mais
                </button>
              </div>
              <div className="space-y-2">
                {allAsps.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 transition ${
                      item.focus ? 'border-[#2E7D32] bg-white shadow-2xs' : 'border-black/8 bg-white'
                    }`}
                  >
                    <span className="w-5 shrink-0 font-display text-[11px] font-bold text-[#2E7D32]/70">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      value={item.text}
                      onChange={(e) => updatePostIt(item.id, { text: e.target.value })}
                      placeholder={`Aspiração real #${idx + 1}...`}
                      className="flex-1 bg-transparent text-xs text-[#1A1A1A] focus:outline-none"
                    />
                    <button
                      type="button"
                      title="Marcar como foco principal"
                      onClick={() => updatePostIt(item.id, { focus: !item.focus })}
                      className={`cursor-pointer p-1 ${
                        item.focus ? 'text-[#2E7D32]' : 'text-black/20 hover:text-[#2E7D32]'
                      }`}
                    >
                      <Star className="h-3.5 w-3.5 fill-current" />
                    </button>
                    {allAsps.length > 10 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate({
                            avatarPostIts: draft.avatarPostIts.filter((p) => p.id !== item.id),
                          })
                        }
                        className="cursor-pointer text-black/25 hover:text-[#C62828]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {stepError && (
            <div className="mt-4 rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
              {stepError}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#66676B] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </button>

            <button
              type="button"
              onClick={handleNextStep2}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#A83900]"
            >
              Próxima: Objeções <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CAIXINHA 03 · OBJEÇÕES (Tudo junto + obrigatória)
  const addObjection = () => {
    if (!newObjText.trim()) return;
    onUpdate({
      objections: [
        ...draft.objections,
        {
          id: `obj_${Date.now()}`,
          objection: newObjText.trim(),
          situation: newObjSit.trim() || 'Observada na rotina prática.',
          origin: 'real',
        },
      ],
    });
    setNewObjText('');
    setNewObjSit('');
    setStepError(null);
  };

  const allBankObjections = [
    ...UNIVERSAL_OBJECTIONS_VIVA.map((item) => ({ ...item, groupLabel: 'Universal' })),
    ...SELLER_OBJECTIONS_VIVA.map((item) => ({ ...item, groupLabel: 'Comercial' })),
    ...CLIENT_OBJECTIONS_VIVA.map((item) => ({ ...item, groupLabel: 'Clientes · Medicina' })),
  ];

  const handleNextStep3 = () => {
    if (draft.objections.length === 0) {
      setStepError('Inclua pelo menos 1 objeção real (escrevendo acima ou escolhendo da base abaixo) antes de continuar.');
      return;
    }
    setStepError(null);
    onUpdate({ validation1Approved: true });
    onNext();
  };

  return (
    <div className="mx-auto max-w-3xl py-4">
      <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C84500]">
              03 · Objeções Reais *
            </span>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#1A1A1A]">
              Quais resistências o público costuma trazer?
            </h1>
            <p className="mt-1 text-sm text-[#66676B]">
              Escreva as objeções deste tema ou selecione as que já existem na base.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowExtractor((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              showExtractor
                ? 'bg-[#1A1A1A] text-white'
                : 'border border-[#C84500]/30 bg-[#FFF8F3] text-[#C84500] hover:bg-[#C84500] hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {showExtractor ? 'Fechar leitor de texto' : 'Extrair de texto/diagnóstico'}
          </button>
        </div>

        {showExtractor && (
          <div className="mt-4 rounded-2xl border border-[#C84500]/25 bg-[#FFF8F3] p-4">
            <p className="text-xs font-bold text-[#1A1A1A]">
              Cole respostas de pesquisa, diagnóstico ou transcrição — a IA capta as objeções reais sem inventar nada:
            </p>
            <textarea
              rows={3}
              value={rawScanText}
              onChange={(e) => setRawScanText(e.target.value)}
              placeholder="Cole aqui o texto ou respostas de pesquisa..."
              className="mt-2 w-full rounded-xl border border-black/10 bg-white p-3 text-xs leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
            />
            <div className="mt-2 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setExtractedCandidates(extractObjectionsFromText(rawScanText))}
                className="cursor-pointer rounded-xl bg-[#C84500] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#A83900]"
              >
                Captar objeções
              </button>
            </div>

            {extractedCandidates.length > 0 && (
              <div className="mt-3 space-y-2 border-t border-[#C84500]/15 pt-3">
                <div className="text-[11px] font-bold text-[#2E7D32]">
                  {extractedCandidates.length} objeção(ões) identificada(s):
                </div>
                {extractedCandidates.map((cand) => {
                  const alreadyAdded = draft.objections.some((o) => o.objection === cand.objection);
                  return (
                    <div
                      key={cand.id}
                      className="flex items-start justify-between gap-3 rounded-xl bg-white p-3 text-xs shadow-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#1A1A1A]">{cand.objection}</p>
                        <p className="mt-0.5 text-[11px] text-[#66676B]">Trecho: “{cand.rawSymptom}”</p>
                      </div>
                      <button
                        type="button"
                        disabled={alreadyAdded}
                        onClick={() => {
                          onUpdate({
                            objections: [
                              ...draft.objections,
                              {
                                id: `obj_ext_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
                                rawSymptom: cand.rawSymptom,
                                objection: cand.objection,
                                situation: cand.situation,
                                timing: cand.timing,
                                origin: 'real',
                              },
                            ],
                          });
                          setStepError(null);
                        }}
                        className={`shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          alreadyAdded
                            ? 'bg-[#E8F5E9] text-[#2E7D32]'
                            : 'bg-[#1A1A1A] text-white hover:bg-[#C84500]'
                        }`}
                      >
                        {alreadyAdded ? '✓ Adicionada' : '+ Usar'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-dashed border-black/20 bg-[#FAF8F5] p-3.5 sm:flex-row">
          <input
            type="text"
            value={newObjText}
            onChange={(e) => setNewObjText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addObjection();
              }
            }}
            placeholder='Escreva uma nova objeção (ex.: "Não tenho tempo para usar isso")'
            className="flex-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs focus:border-[#C84500] focus:outline-none"
          />
          <input
            type="text"
            value={newObjSit}
            onChange={(e) => setNewObjSit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addObjection();
              }
            }}
            placeholder="Quando isso acontece?"
            className="flex-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs focus:border-[#C84500] focus:outline-none"
          />
          <button
            type="button"
            onClick={addObjection}
            disabled={!newObjText.trim()}
            className="cursor-pointer rounded-xl bg-[#1A1A1A] px-4 py-2 text-xs font-bold text-white hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-35"
          >
            + Adicionar
          </button>
        </div>

        {draft.objections.length > 0 && (
          <div className="mt-5 space-y-2.5">
            <div className="text-xs font-bold text-[#1A1A1A]">
              Objeções incluídas neste treinamento ({draft.objections.length})
            </div>
            {draft.objections.map((obj) => (
              <div
                key={obj.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-white p-3.5"
              >
                <div className="flex-1 space-y-1">
                  <input
                    type="text"
                    value={obj.objection}
                    onChange={(e) =>
                      onUpdate({
                        objections: draft.objections.map((o) =>
                          o.id === obj.id ? { ...o, objection: e.target.value } : o
                        ),
                      })
                    }
                    className="w-full bg-transparent text-xs font-bold text-[#1A1A1A] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={obj.situation}
                    onChange={(e) =>
                      onUpdate({
                        objections: draft.objections.map((o) =>
                          o.id === obj.id ? { ...o, situation: e.target.value } : o
                        ),
                      })
                    }
                    placeholder="Quando acontece na prática..."
                    className="w-full bg-transparent text-[11px] text-[#66676B] focus:text-[#1A1A1A] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdate({ objections: draft.objections.filter((o) => o.id !== obj.id) })
                  }
                  aria-label="Remover objeção"
                  className="cursor-pointer text-black/30 hover:text-[#C62828]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-black/8 bg-[#FAF8F5] p-4">
          <div className="text-xs font-bold text-[#1A1A1A]">
            Ou clique para incluir objeções já mapeadas na VIVA:
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {allBankObjections.map((item) => {
              const exists = draft.objections.some((o) => o.objection === item.objection);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setStepError(null);
                    if (exists) {
                      onUpdate({
                        objections: draft.objections.filter((o) => o.objection !== item.objection),
                      });
                    } else {
                      onUpdate({
                        objections: [
                          ...draft.objections,
                          {
                            id: `obj_viva_${Date.now()}_${item.id}`,
                            rawSymptom: item.rawSymptom,
                            objection: item.objection,
                            situation: `${item.situation} (${item.source})`,
                            timing: item.timing,
                            origin: 'base_viva',
                          },
                        ],
                      });
                    }
                  }}
                  title={item.objection}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-left text-xs font-medium transition ${
                    exists
                      ? 'border-[#2E7D32]/40 bg-[#E8F5E9] text-[#2E7D32]'
                      : 'border-black/10 bg-white text-[#1A1A1A] hover:border-[#C84500]'
                  }`}
                >
                  {exists ? <Check className="h-3 w-3 shrink-0" /> : <Plus className="h-3 w-3 shrink-0" />}
                  <span>{item.category}</span>
                  <span className="text-[10px] opacity-60">· {item.groupLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {stepError && (
          <div className="mt-4 rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
            {stepError}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#66676B] hover:text-[#1A1A1A]"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar
          </button>
          <button
            type="button"
            onClick={handleNextStep3}
            className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#A83900]"
          >
            Aprovar Fase 1 e continuar <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
