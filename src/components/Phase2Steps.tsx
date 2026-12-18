import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Trash2,
  Sparkles,
  Shuffle,
  ShieldAlert,
} from 'lucide-react';
import { GeneratedBlueprint, LessonDraft } from '../types/viva';
import {
  EXPERIENCE_OPTIONS,
  FEELING_OPTIONS,
  INTERACTION_OPTIONS,
} from '../data/projects';
import { recommendActivityWithGeminiApi } from '../engine/pedagogicalEngine';
import { VoiceMicButton } from './VoiceMicButton';

interface Phase2StepsProps {
  step: 4 | 5 | 6;
  draft: LessonDraft;
  blueprint: GeneratedBlueprint;
  apiKey?: string;
  onUpdate: (patch: Partial<LessonDraft>) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Phase2Steps: React.FC<Phase2StepsProps> = ({
  step,
  draft,
  blueprint,
  apiKey,
  onUpdate,
  onPrev,
  onNext,
}) => {
  const [sub4, setSub4] = useState<1 | 2 | 3>(1);
  const [sub5, setSub5] = useState<1 | 2>(1);
  const [sub6, setSub6] = useState<1 | 2>(1);

  const [newStepTitle, setNewStepTitle] = useState('');
  const [newStepDetail, setNewStepDetail] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newMistake, setNewMistake] = useState('');
  const [stepError, setStepError] = useState<string | null>(null);
  const [loadingActivity, setLoadingActivity] = useState(false);
  const [seenActivities, setSeenActivities] = useState<string[]>([]);
  const [customActivityPrompt, setCustomActivityPrompt] = useState('');

  const handleRecommendActivityAI = async (excludeCurrent = false, customReq?: string) => {
    if (!apiKey || !apiKey.trim()) {
      if (excludeCurrent) {
        onUpdate({
          selectedMechanicAltIndex: (draft.selectedMechanicAltIndex + 1) % 5,
          timelineBlocks: [],
        });
      }
      return;
    }
    setLoadingActivity(true);
    setStepError(null);
    const exclude = excludeCurrent
      ? Array.from(new Set([...seenActivities, draft.aiGeneratedActivity?.name || ''].filter(Boolean)))
      : [];
    try {
      const rec = await recommendActivityWithGeminiApi(apiKey, draft, exclude, customReq);
      if (rec) {
        setSeenActivities((prev) => Array.from(new Set([...prev, rec.name])));
        onUpdate({
          aiGeneratedActivity: rec,
          learningEvidence: rec.deliverable || draft.learningEvidence,
          timelineBlocks: [],
        });
      }
    } catch {
      // mantém fallback atual se houver erro momentâneo
    } finally {
      setLoadingActivity(false);
    }
  };

  const toggleMulti = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  // CAIXINHA 04 · CONTEÚDO (Dividida em 3 micro-telas limpas!)
  if (step === 4) {
    const moveStep = (index: number, dir: -1 | 1) => {
      const target = index + dir;
      if (target < 0 || target >= draft.stepsToRoma.length) return;
      const copy = [...draft.stepsToRoma];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      onUpdate({ stepsToRoma: copy });
    };

    return (
      <div className="mx-auto max-w-2xl py-4">
        <div className="mb-4 flex items-center justify-center gap-2">
          {[
            { n: 1 as const, lbl: 'Tópicos' },
            { n: 2 as const, lbl: 'Erros a evitar' },
            { n: 3 as const, lbl: 'Passos (opcional)' },
          ].map((t) => (
            <button
              key={t.n}
              type="button"
              onClick={() => setSub4(t.n)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                sub4 === t.n ? 'bg-[#1A1A1A] text-white' : 'bg-white text-[#66676B]'
              }`}
            >
              {t.n}. {t.lbl}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C84500]">
            04 · Conteúdo ({sub4} de 3)
          </span>

          {sub4 === 1 && (
            <>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
                Quais assuntos essenciais precisam entrar?
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#66676B]">
                Conceitos, critérios ou regras técnicas que o participante precisa entender para aplicar.{' '}
                <span className="text-[#4A4A4F]">Ex.: os 3 pilares do atendimento VIVA.</span>
              </p>

              <div className="mt-5 space-y-2">
                {draft.knowledgeTopics.map((k, idx) => (
                  <div key={idx} className="flex items-center gap-2 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5">
                    <input
                      type="text"
                      value={k}
                      onChange={(e) => {
                        const next = [...draft.knowledgeTopics];
                        next[idx] = e.target.value;
                        onUpdate({ knowledgeTopics: next });
                      }}
                      className="flex-1 bg-transparent text-xs font-medium text-[#1A1A1A] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          knowledgeTopics: draft.knowledgeTopics.filter((_, i) => i !== idx),
                        })
                      }
                      className="cursor-pointer text-black/30 hover:text-[#C62828]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newTopic.trim()) {
                        e.preventDefault();
                        onUpdate({ knowledgeTopics: [...draft.knowledgeTopics, newTopic.trim()] });
                        setNewTopic('');
                      }
                    }}
                    placeholder="+ Novo conhecimento-chave..."
                    className="min-w-[200px] flex-1 rounded-xl border border-dashed border-black/15 px-3 py-2 text-xs focus:border-[#C84500] focus:outline-none"
                  />
                  <VoiceMicButton
                    compact
                    onTranscript={(txt) => setNewTopic((prev) => (prev ? prev + ' ' : '') + txt)}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newTopic.trim()) return;
                      onUpdate({ knowledgeTopics: [...draft.knowledgeTopics, newTopic.trim()] });
                      setNewTopic('');
                    }}
                    className="cursor-pointer rounded-xl bg-[#1A1A1A] px-4 py-2 text-xs font-bold text-white"
                  >
                    Adicionar
                  </button>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-black/8 bg-[#FAF8F5] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-[#1A1A1A]">
                    Quais exemplos, casos reais ou evidências você pode compartilhar para demonstrar como isso funciona na prática?
                  </label>
                  <div className="flex items-center gap-2">
                    {!draft.noEvidenceAvailable && (
                      <VoiceMicButton
                        compact
                        onTranscript={(txt) =>
                          onUpdate({
                            contentContext:
                              (draft.contentContext ? draft.contentContext + ' ' : '') + txt,
                          })
                        }
                      />
                    )}
                    <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C84500]">
                      <input
                        type="checkbox"
                        checked={draft.noEvidenceAvailable}
                        onChange={(e) => onUpdate({ noEvidenceAvailable: e.target.checked })}
                        className="accent-[#C84500]"
                      />
                      Não tenho
                    </label>
                  </div>
                </div>
                {!draft.noEvidenceAvailable && (
                  <textarea
                    rows={3}
                    value={draft.contentContext || ''}
                    onChange={(e) => onUpdate({ contentContext: e.target.value })}
                    placeholder="Compartilhe exemplos práticos, casos reais, anotações ou contexto extra para a IA montar slides completos..."
                    className="mt-2 w-full rounded-xl border border-black/10 bg-white p-3 text-xs leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
                  />
                )}
              </div>
            </>
          )}

          {sub4 === 2 && (
            <>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
                Quais erros mais comuns eles devem evitar?
              </h1>

              <div className="mt-5 space-y-2">
                {draft.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-xl bg-[#FDECEA]/55 px-3.5 py-2.5"
                  >
                    <input
                      type="text"
                      value={m}
                      onChange={(e) => {
                        const next = [...draft.commonMistakes];
                        next[idx] = e.target.value;
                        onUpdate({ commonMistakes: next });
                      }}
                      className="flex-1 bg-transparent text-xs font-medium text-[#1A1A1A] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          commonMistakes: draft.commonMistakes.filter((_, i) => i !== idx),
                        })
                      }
                      className="cursor-pointer text-black/30 hover:text-[#C62828]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={newMistake}
                    onChange={(e) => setNewMistake(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newMistake.trim()) {
                        e.preventDefault();
                        onUpdate({ commonMistakes: [...draft.commonMistakes, newMistake.trim()] });
                        setNewMistake('');
                      }
                    }}
                    placeholder="+ Novo erro comum..."
                    className="flex-1 rounded-xl border border-dashed border-black/15 px-3 py-2 text-xs focus:border-[#C84500] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newMistake.trim()) return;
                      onUpdate({ commonMistakes: [...draft.commonMistakes, newMistake.trim()] });
                      setNewMistake('');
                    }}
                    className="cursor-pointer rounded-xl bg-[#1A1A1A] px-4 py-2 text-xs font-bold text-white"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </>
          )}

          {sub4 === 3 && (
            <>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
                Existe um passo a passo na rotina do participante? (opcional)
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#66676B]">
                A ordem prática que ele executa no trabalho.{' '}
                <span className="text-[#4A4A4F]">
                  Ex.: 1º diagnóstico → 2º proposta → 3º negociação.
                </span>{' '}
                Se deixar em branco, a IA monta o caminho.
              </p>

              <div className="mt-5 space-y-2.5">
                {draft.stepsToRoma.map((st, idx) => (
                  <div
                    key={st.id}
                    className="flex items-start gap-3 rounded-2xl border border-black/10 bg-[#FAF8F5] p-3.5"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C84500] font-display text-xs font-extrabold text-white">
                        0{idx + 1}
                      </span>
                      <div className="flex">
                        <button
                          type="button"
                          onClick={() => moveStep(idx, -1)}
                          disabled={idx === 0}
                          className="cursor-pointer p-0.5 text-[#75767A] disabled:opacity-25"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveStep(idx, 1)}
                          disabled={idx === draft.stepsToRoma.length - 1}
                          className="cursor-pointer p-0.5 text-[#75767A] disabled:opacity-25"
                        >
                          <ArrowDown className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={st.title}
                        onChange={(e) =>
                          onUpdate({
                            stepsToRoma: draft.stepsToRoma.map((s) =>
                              s.id === st.id ? { ...s, title: e.target.value } : s
                            ),
                          })
                        }
                        className="w-full bg-transparent text-sm font-bold text-[#1A1A1A] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={st.detail}
                        onChange={(e) =>
                          onUpdate({
                            stepsToRoma: draft.stepsToRoma.map((s) =>
                              s.id === st.id ? { ...s, detail: e.target.value } : s
                            ),
                          })
                        }
                        className="w-full bg-transparent text-xs text-[#66676B] focus:text-[#1A1A1A] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({ stepsToRoma: draft.stepsToRoma.filter((s) => s.id !== st.id) })
                      }
                      className="cursor-pointer text-black/30 hover:text-[#C62828]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}

                <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-black/15 p-3 sm:flex-row">
                  <input
                    type="text"
                    value={newStepTitle}
                    onChange={(e) => setNewStepTitle(e.target.value)}
                    placeholder="Novo passo (opcional)..."
                    className="flex-1 rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newStepDetail}
                    onChange={(e) => setNewStepDetail(e.target.value)}
                    placeholder="Resumo prático..."
                    className="flex-1 rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newStepTitle.trim()) return;
                      onUpdate({
                        stepsToRoma: [
                          ...draft.stepsToRoma,
                          {
                            id: `st_${Date.now()}`,
                            title: newStepTitle.trim(),
                            detail: newStepDetail.trim() || 'Aplicação prática.',
                          },
                        ],
                      });
                      setNewStepTitle('');
                      setNewStepDetail('');
                    }}
                    className="cursor-pointer rounded-xl bg-[#1A1A1A] px-4 py-2 text-xs font-bold text-white"
                  >
                    + Passo
                  </button>
                </div>
              </div>
            </>
          )}

          {stepError && (
            <div className="mt-4 rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
              {stepError}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setStepError(null);
                if (sub4 > 1) setSub4((sub4 - 1) as 1 | 2);
                else onPrev();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#75767A] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </button>
            <button
              type="button"
              onClick={() => {
                if (sub4 === 1) {
                  if (draft.knowledgeTopics.length === 0) {
                    setStepError('Adicione pelo menos 1 conhecimento-chave antes de continuar.');
                    return;
                  }
                  if (!draft.noEvidenceAvailable && !(draft.contentContext || '').trim()) {
                    setStepError('Compartilhe um exemplo/evidência ou marque "Não tenho" para continuar.');
                    return;
                  }
                  setStepError(null);
                  setSub4(2);
                } else if (sub4 === 2) {
                  if (draft.commonMistakes.length === 0) {
                    setStepError('Adicione pelo menos 1 erro comum que eles devem evitar.');
                    return;
                  }
                  setStepError(null);
                  setSub4(3);
                } else {
                  setStepError(null);
                  onNext();
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#A83900]"
            >
              {sub4 < 3 ? 'Continuar' : 'Próxima: Narrativa'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CAIXINHA 05 · GATILHOS E NARRATIVA (2 micro-telas limpas)
  if (step === 5) {
    return (
      <div className="mx-auto max-w-2xl py-4">
        <div className="mb-4 flex items-center justify-center gap-2">
          {[
            { n: 1 as const, lbl: 'Provas e História' },
            { n: 2 as const, lbl: 'Virada de Chave' },
          ].map((t) => (
            <button
              key={t.n}
              onClick={() => setSub5(t.n)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                sub5 === t.n ? 'bg-[#1A1A1A] text-white' : 'bg-white text-[#75767A]'
              }`}
            >
              {t.n}. {t.lbl}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FC5B00]">
            05 · Gatilhos e Narrativa ({sub5} de 2)
          </span>

          {sub5 === 1 ? (
            <>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
                Você tem dados ou história real para sustentar o tema?
              </h1>
              <p className="mt-1 text-sm text-[#75767A]">
                Se não tiver, marque "Não tenho" — a IA nunca inventa provas.
              </p>

              <div className="mt-5 space-y-4">
                <div className="rounded-2xl bg-[#FAF8F5] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-bold text-[#1A1A1A]">
                      Resultados ou dados reais
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C84500]">
                      <input
                        type="checkbox"
                        checked={draft.noProofData}
                        onChange={(e) => onUpdate({ noProofData: e.target.checked })}
                        className="accent-[#FC5B00]"
                      />
                      Não tenho
                    </label>
                  </div>
                  {!draft.noProofData && (
                    <textarea
                      rows={2}
                      value={draft.proofsData}
                      onChange={(e) => onUpdate({ proofsData: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-black/8 bg-white p-3 text-xs focus:border-[#FC5B00] focus:outline-none"
                    />
                  )}
                </div>

                <div className="rounded-2xl bg-[#FAF8F5] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-bold text-[#1A1A1A]">
                      História ou caso real vivido
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C84500]">
                      <input
                        type="checkbox"
                        checked={draft.noRealStory}
                        onChange={(e) => onUpdate({ noRealStory: e.target.checked })}
                        className="accent-[#FC5B00]"
                      />
                      Não tenho
                    </label>
                  </div>
                  {!draft.noRealStory && (
                    <textarea
                      rows={2}
                      value={draft.realStory}
                      onChange={(e) => onUpdate({ realStory: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-black/8 bg-white p-3 text-xs focus:border-[#FC5B00] focus:outline-none"
                    />
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#1A1A1A]">
                      Por que esse conteúdo é importante para os participantes neste momento? *
                    </label>
                    <VoiceMicButton
                      compact
                      onTranscript={(txt) =>
                        onUpdate({ whyNow: (draft.whyNow ? draft.whyNow + ' ' : '') + txt })
                      }
                    />
                  </div>
                  <input
                    type="text"
                    value={draft.whyNow}
                    onChange={(e) => onUpdate({ whyNow: e.target.value })}
                    placeholder="Ex.: Porque eles vão usar isso já nas próximas semanas..."
                    className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] px-4 py-2.5 text-xs focus:border-[#C84500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#1A1A1A]">
                      O que dá credibilidade a este conteúdo? *
                    </label>
                    <VoiceMicButton
                      compact
                      onTranscript={(txt) =>
                        onUpdate({
                          credibilitySource:
                            (draft.credibilitySource ? draft.credibilitySource + ' ' : '') + txt,
                        })
                      }
                    />
                  </div>
                  <p className="mt-1 text-xs text-[#66676B]">
                    Ex.: vivência na área, resultados na rede ou manual oficial da VIVA.
                  </p>
                  <input
                    type="text"
                    value={draft.credibilitySource}
                    onChange={(e) => onUpdate({ credibilitySource: e.target.value })}
                    placeholder="Conte de onde vem a força e a confiabilidade deste conteúdo..."
                    className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] px-4 py-2.5 text-xs focus:border-[#C84500] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <h1 className="font-display text-2xl font-extrabold text-[#1A1A1A]">
                  Qual é a grande virada de chave da aula?
                </h1>
                <VoiceMicButton
                  label="Falar"
                  onTranscript={(txt) =>
                    onUpdate({ keyShift: (draft.keyShift ? draft.keyShift + ' ' : '') + txt })
                  }
                />
              </div>
              <p className="mt-1 text-xs text-[#66676B]">
                Aquela 1 frase que faz o público pensar “eu estava olhando isso do jeito errado até hoje”.
              </p>

              <div className="mt-5 space-y-5">
                <textarea
                  rows={2}
                  value={draft.keyShift}
                  onChange={(e) => onUpdate({ keyShift: e.target.value })}
                  placeholder="Frase forte que resume a mudança de mentalidade..."
                  className="w-full rounded-2xl border-2 border-[#FC5B00]/30 bg-[#FFF8F3] p-4 text-sm font-semibold text-[#1A1A1A] focus:border-[#FC5B00] focus:bg-white focus:outline-none"
                />

                <div>
                  <label className="text-xs font-bold text-[#1A1A1A]">
                    O que você quer que os alunos sintam?
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {FEELING_OPTIONS.map((f) => {
                      const active = draft.desiredFeelings.includes(f);
                      return (
                        <button
                          key={f}
                          onClick={() =>
                            onUpdate({ desiredFeelings: toggleMulti(draft.desiredFeelings, f) })
                          }
                          className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                            active
                              ? 'border-[#FC5B00] bg-[#FC5B00] text-white'
                              : 'border-black/10 bg-[#FAF8F5] text-[#1A1A1A]'
                          }`}
                        >
                          {f}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Recursos narrativos escolhidos pela IA com explicação clara */}
                <div className="rounded-2xl bg-[#1A1A1A] p-4 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF9E66]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Recursos de comunicação ativados pela IA ({blueprint.selectedTriggers.length})
                  </div>
                  <p className="mt-1 text-xs text-white/70">
                    Com base no que você preencheu, a IA vai usar estes recursos no roteiro e nos slides para aumentar o engajamento sem inventar nada:
                  </p>
                  {blueprint.selectedTriggers.length === 0 ? (
                    <p className="mt-2.5 text-xs text-white/60">
                      Preencha o motivo de isso importar agora, dados ou uma história real na etapa anterior para ativar recursos extras.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {blueprint.selectedTriggers.map((t) => (
                        <div
                          key={t.name}
                          className="rounded-xl bg-white/8 px-3 py-2 text-xs"
                        >
                          <div className="font-bold text-white">✓ {t.name}</div>
                          <div className="mt-0.5 text-[11px] text-white/75">{t.justification}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {stepError && (
            <div className="mt-4 rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
              {stepError}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setStepError(null);
                if (sub5 === 2) setSub5(1);
                else onPrev();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#75767A] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </button>
            <button
              type="button"
              onClick={() => {
                if (sub5 === 1) {
                  const missing: string[] = [];
                  if (!draft.noProofData && !draft.proofsData.trim()) missing.push('dados reais (ou marque "Não tenho")');
                  if (!draft.noRealStory && !draft.realStory.trim()) missing.push('história real (ou marque "Não tenho")');
                  if (!draft.whyNow.trim()) missing.push('por que isso importa agora');
                  if (!draft.credibilitySource.trim()) missing.push('o que dá credibilidade às práticas');
                  if (missing.length > 0) {
                    setStepError(`Preencha antes de continuar: ${missing.join(', ')}.`);
                    return;
                  }
                  setStepError(null);
                  setSub5(2);
                } else {
                  if (!draft.keyShift.trim() || draft.desiredFeelings.length === 0) {
                    setStepError('Preencha a virada de chave e selecione pelo menos 1 sentimento desejado.');
                    return;
                  }
                  setStepError(null);
                  onNext();
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#A83900]"
            >
              {sub5 === 1 ? 'Continuar' : 'Próxima: Prática Ativa'}{' '}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CAIXINHA 06 · PLANO DE AULA PRELIMINAR + ATIVIDADE PRÁTICA (sem perguntas ambíguas!)
  const mec = blueprint.primaryMechanic;

  return (
    <div className="mx-auto max-w-2xl py-4">
      <div className="mb-4 flex items-center justify-center gap-2">
        {[
          { n: 1 as const, lbl: 'Plano de Aula e Formato' },
          { n: 2 as const, lbl: 'Atividade Prática' },
        ].map((t) => (
          <button
            key={t.n}
            type="button"
            onClick={() => setSub6(t.n)}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
              sub6 === t.n ? 'bg-[#1A1A1A] text-white' : 'bg-white text-[#75767A]'
            }`}
          >
            {t.n}. {t.lbl}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[#C84500]">
          06 · Plano de Aula e Prática ({sub6} de 2)
        </span>

        {sub6 === 1 ? (
          <>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
              Revise o Plano de Aula antes de escolher a dinâmica
            </h1>
            <p className="mt-1 text-xs text-[#66676B]">
              Confira o resumo do que você estruturou até aqui e escolha como o grupo vai praticar esse conteúdo.
            </p>

            {/* Prévia do Plano de Aula antes da dinâmica */}
            <div className="mt-4 rounded-2xl border border-[#C84500]/20 bg-[#FFF8F3] p-4 text-xs space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#C84500]">
                Prévia do Plano de Aula (em construção)
              </div>
              <div>
                <strong>Objetivo / Destino:</strong> {blueprint.refinedRoma}
              </div>
              {draft.knowledgeTopics.length > 0 && (
                <div>
                  <strong>Conhecimentos-chave:</strong> {draft.knowledgeTopics.join(' · ')}
                </div>
              )}
              <div>
                <strong>Duração prevista:</strong> {blueprint.totalMinutes} min
              </div>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#1A1A1A]">
                    Em quais situações reais do trabalho eles vão aplicar esse conteúdo? *
                  </label>
                  <VoiceMicButton
                    compact
                    onTranscript={(txt) =>
                      onUpdate({
                        realApplicationSituations:
                          (draft.realApplicationSituations
                            ? draft.realApplicationSituations + ' '
                            : '') + txt,
                      })
                    }
                  />
                </div>
                <input
                  type="text"
                  value={draft.realApplicationSituations}
                  onChange={(e) => onUpdate({ realApplicationSituations: e.target.value })}
                  placeholder="Ex.: Ao preparar o próximo treinamento da sua área, ao conduzir uma reunião com o time..."
                  className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] px-4 py-2.5 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-[#1A1A1A]">
                  Qual tipo de vivência prática combina melhor com esse conteúdo? *
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {EXPERIENCE_OPTIONS.map((opt) => {
                    const active = draft.practicalExperiences.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          onUpdate({
                            practicalExperiences: toggleMulti(draft.practicalExperiences, opt),
                            selectedMechanicAltIndex: 0,
                            timelineBlocks: [],
                          })
                        }
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[#C84500] bg-[#C84500] text-white'
                            : 'border-black/10 bg-[#FAF8F5] text-[#1A1A1A]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-[#1A1A1A]">
                  Como você prefere que os participantes interajam? *
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {INTERACTION_OPTIONS.map((opt) => {
                    const active = draft.interactionModes.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          onUpdate({
                            interactionModes: toggleMulti(draft.interactionModes, opt),
                          })
                        }
                        className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                          active
                            ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                            : 'border-black/10 bg-white text-[#66676B] hover:border-black/25'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
              Prática ativa recomendada pela IA
            </h1>

            {loadingActivity ? (
              <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-[#C84500]/25 bg-[#FFF8F3] px-5 py-10 text-center">
                <Sparkles className="h-6 w-6 animate-pulse text-[#C84500]" />
                <div className="mt-2 font-display text-sm font-bold text-[#1A1A1A]">
                  Buscando a melhor atividade no Banco Oficial VIVA (42 opções)...
                </div>
                <p className="mt-1 text-xs text-[#66676B]">
                  Adaptando ao tema, público e modalidade deste treinamento.
                </p>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border-2 border-[#C84500] bg-[#FFF8F3] p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-[#C84500] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      {mec.durationMinutes} min · {draft.aiGeneratedActivity ? 'Sob medida (Banco VIVA)' : 'Sugestão inicial'}
                    </span>
                    <h2 className="mt-2 font-display text-lg font-extrabold text-[#1A1A1A]">
                      {mec.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleRecommendActivityAI(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1A1A1A] px-3.5 py-2 text-xs font-bold text-white hover:bg-black/80"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-[#FF9E66]" />
                    Ver outra opção
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]">{mec.vivaTranslation}</p>

                {draft.aiGeneratedActivity?.participantCommand && (
                  <div className="mt-3 rounded-xl border border-black/8 bg-white p-3 text-xs text-[#1A1A1A]">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#C84500]">
                      Comando pronto para falar / projetar
                    </div>
                    <p className="mt-1 leading-relaxed">
                      “{draft.aiGeneratedActivity.participantCommand}”
                    </p>
                  </div>
                )}

                {draft.aiGeneratedActivity?.readyMaterial && (
                  <div className="mt-2.5 rounded-xl border border-black/8 bg-white p-3 text-xs text-[#1A1A1A]">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1A1A1A]">
                      Material / Perguntas / Cenário pronto da atividade
                    </div>
                    <p className="mt-1 whitespace-pre-line leading-relaxed text-[#4A4A4F]">
                      {draft.aiGeneratedActivity.readyMaterial}
                    </p>
                  </div>
                )}

                {mec.steps && mec.steps.length > 0 && (
                  <div className="mt-3">
                    <div className="text-[11px] font-bold text-[#1A1A1A]">Passo a passo cronometrado:</div>
                    <ol className="mt-1 list-decimal space-y-1 pl-4 text-xs text-[#4A4A4F]">
                      {mec.steps.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-[#1A1A1A]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C84500]" />
                  <div>
                    <strong>Cuidado na condução e Plano B:</strong> {mec.antiPassiveWarning}
                  </div>
                </div>
              </div>
            )}

            {/* Pedido livre à IA para ajustar ou sugerir exatamente a atividade desejada */}
            <div className="mt-4 rounded-2xl border border-black/8 bg-[#FAF8F5] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#1A1A1A]">
                  Quer ajustar esta atividade ou pedir uma específica para a IA montar tudo pronto?
                </label>
                <VoiceMicButton
                  compact
                  onTranscript={(txt) =>
                    setCustomActivityPrompt((prev) => (prev ? prev + ' ' : '') + txt)
                  }
                />
              </div>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={customActivityPrompt}
                  onChange={(e) => setCustomActivityPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && customActivityPrompt.trim()) {
                      e.preventDefault();
                      void handleRecommendActivityAI(false, customActivityPrompt);
                    }
                  }}
                  placeholder='Ex.: "Quero fazer World Café presencial com 3 mesas" ou "Troca para teste prático na ferramenta em duplas"...'
                  className="flex-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={loadingActivity || !customActivityPrompt.trim()}
                  onClick={() => void handleRecommendActivityAI(false, customActivityPrompt)}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1A1A1A] px-4 py-2 text-xs font-bold text-white hover:bg-black/85 disabled:opacity-40"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#FF9E66]" />
                  Gerar com IA
                </button>
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-bold text-[#1A1A1A]">
                O que o participante precisa ter feito, testado ou decidido ao final da prática? *
              </label>
              <input
                type="text"
                value={draft.learningEvidence}
                onChange={(e) => onUpdate({ learningEvidence: e.target.value })}
                placeholder="Ex.: Testar uma etapa real na ferramenta e registrar 2 sugestões de melhoria..."
                className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] px-4 py-3 text-xs font-medium text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
              />
            </div>
          </>
        )}

        {stepError && (
          <div className="mt-4 rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
            {stepError}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setStepError(null);
              if (sub6 === 2) setSub6(1);
              else onPrev();
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#75767A] hover:text-[#1A1A1A]"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar
          </button>
          <button
            type="button"
            onClick={() => {
              if (sub6 === 1) {
                const missing: string[] = [];
                if (!draft.realApplicationSituations.trim()) missing.push('situações reais de aplicação');
                if (draft.practicalExperiences.length === 0) missing.push('vivência prática');
                if (draft.interactionModes.length === 0) missing.push('como vão interagir');
                if (missing.length > 0) {
                  setStepError(`Complete antes de continuar: ${missing.join(', ')}.`);
                  return;
                }
                setStepError(null);
                setSub6(2);
                if (!draft.aiGeneratedActivity && apiKey?.trim()) {
                  void handleRecommendActivityAI(false);
                }
              } else {
                if (!draft.learningEvidence.trim()) {
                  setStepError('Informe o que o participante precisa ter feito, testado ou decidido ao final da prática.');
                  return;
                }
                setStepError(null);
                onUpdate({ validation2Approved: true });
                onNext();
              }
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#C84500] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#A83900]"
          >
            {sub6 === 1 ? 'Ver recomendação da IA' : 'Aprovar e montar Roteiro'}{' '}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
