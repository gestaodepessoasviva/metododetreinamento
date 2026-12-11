import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Scissors,
  TrendingUp,
  CheckCircle2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  GeneratedBlueprint,
  ImprovementSuggestion,
  LessonDraft,
  LivingMemoryState,
} from '../types/viva';
import { analyzePhase4PostLesson } from '../engine/pedagogicalEngine';

interface Phase4StepsProps {
  step: 9 | 10;
  draft: LessonDraft;
  blueprint: GeneratedBlueprint;
  memory: LivingMemoryState;
  onUpdate: (patch: Partial<LessonDraft>) => void;
  onApplyImprovement: (imp: ImprovementSuggestion) => void;
  onDismissImprovement: (impId: string) => void;
  onApproveQuarantine: (impId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Phase4Steps: React.FC<Phase4StepsProps> = ({
  step,
  draft,
  blueprint,
  memory,
  onUpdate,
  onApplyImprovement,
  onDismissImprovement,
  onApproveQuarantine,
  onPrev,
  onNext,
}) => {
  const handleAnalyze = () => {
    const { cuts, improvements } = analyzePhase4PostLesson(draft, blueprint);
    onUpdate({
      phase4Analyzed: true,
      academyCuts: cuts,
      improvements,
    });
  };

  if (step === 9) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 py-4">
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
            09 · Pós-Aula (Retroalimentação)
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
            Como foi a aula na prática?
          </h1>
          <p className="mt-1 text-sm text-[#75767A]">
            Cole a gravação, o NPS e as dúvidas — a IA aprende com o real e já gera os cortes pro Academy.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-bold text-[#1A1A1A]">
                Gravação / Transcrição da aula
              </label>
              <textarea
                rows={3}
                value={draft.postLessonTranscript}
                onChange={(e) => onUpdate({ postLessonTranscript: e.target.value })}
                className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] p-3 text-xs focus:border-[#2E7D32] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-[#1A1A1A]">Satisfação (NPS)</label>
                <input
                  type="text"
                  value={draft.postLessonNps}
                  onChange={(e) => onUpdate({ postLessonNps: e.target.value })}
                  className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] px-3.5 py-2.5 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#1A1A1A]">KPI / Resultado</label>
                <input
                  type="text"
                  value={draft.postLessonKpiNote}
                  onChange={(e) => onUpdate({ postLessonKpiNote: e.target.value })}
                  className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] px-3.5 py-2.5 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#1A1A1A]">Dúvidas que surgiram no chat</label>
              <textarea
                rows={2}
                value={draft.postLessonChatQuestions}
                onChange={(e) => onUpdate({ postLessonChatQuestions: e.target.value })}
                className="mt-1.5 w-full rounded-2xl border border-black/10 bg-[#FAF8F5] p-3 text-xs focus:border-[#2E7D32] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#75767A] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </button>
            <button
              onClick={handleAnalyze}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#2E7D32] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#1B5E20]"
            >
              <Sparkles className="h-4 w-4" />
              Analisar e gerar Cortes Academy
            </button>
          </div>
        </div>

        {draft.phase4Analyzed && draft.academyCuts.length > 0 && (
          <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scissors className="h-4 w-4 text-[#FC5B00]" />
                <h2 className="font-display text-base font-extrabold text-[#1A1A1A]">
                  Cortes sugeridos para o VIVA Academy
                </h2>
              </div>
              <button
                onClick={onNext}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32] px-4 py-1.5 text-xs font-bold text-white"
              >
                Ir p/ Melhorias <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {draft.academyCuts.map((cut) => (
                <div key={cut.id} className="rounded-2xl bg-[#FAF8F5] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#1A1A1A] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      {cut.startTime}–{cut.endTime}
                    </span>
                    <span className="text-[10px] font-bold text-[#FC5B00]">{cut.format}</span>
                  </div>
                  <div className="mt-2 text-xs font-bold text-[#1A1A1A]">{cut.title}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Step 10: Melhorias + Quarentena T&D
  return (
    <div className="mx-auto max-w-3xl space-y-5 py-4">
      <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
            10 · Melhorias Contínuas
          </span>
          <span className="rounded-full bg-[#1A1A1A] px-3 py-1 font-display text-xs font-bold text-white">
            Memória Viva v{memory.version}
          </span>
        </div>

        <h1 className="mt-2 font-display text-2xl font-extrabold text-[#1A1A1A]">
          O que a IA deve aprender com esta aula?
        </h1>
        <p className="mt-1 text-sm text-[#75767A]">
          Escolha em 1 clique o que atualiza a próxima turma e o que vai para curadoria da rede.
        </p>

        {draft.improvements.length === 0 ? (
          <div className="mt-5 text-center">
            <button
              onClick={handleAnalyze}
              className="rounded-2xl bg-[#2E7D32] px-5 py-2.5 text-xs font-bold text-white"
            >
              Gerar recomendações do pós-aula
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {draft.improvements.map((imp) => (
              <div
                key={imp.id}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
                  imp.status === 'aplicado'
                    ? 'border-[#2E7D32]/30 bg-[#E8F5E9]/50'
                    : 'border-black/8 bg-[#FAF8F5]'
                }`}
              >
                <div className="max-w-lg">
                  <div className="text-xs font-bold text-[#1A1A1A]">{imp.title}</div>
                  <div className="mt-0.5 text-[11px] text-[#75767A]">{imp.detail}</div>
                </div>
                {imp.status === 'pendente' ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onApplyImprovement(imp)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#2E7D32] px-3.5 py-1.5 text-xs font-bold text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {imp.targetScope === 'quarentena_base_viva' ? 'Quarentena' : 'Aplicar'}
                    </button>
                    <button
                      onClick={() => onDismissImprovement(imp.id)}
                      className="rounded-full p-1.5 text-[#75767A] hover:text-[#C62828]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <span className="text-xs font-bold text-[#2E7D32]">✓ Feito</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Curadoria T&D compacta */}
      <div className="rounded-3xl border-2 border-[#FC5B00]/25 bg-[#FFF8F3] p-6">
        <div className="flex items-center gap-2 font-display text-sm font-extrabold text-[#1A1A1A]">
          <ShieldCheck className="h-4 w-4 text-[#FC5B00]" />
          Quarentena T&D · Base Oficial da Rede
        </div>
        {memory.quarantineQueue.length === 0 ? (
          <p className="mt-2 text-xs text-[#75767A]">
            Envie um item acima para a Quarentena e promova aqui para ver a Memória Viva evoluir.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {memory.quarantineQueue.map((q) => (
              <div
                key={q.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white p-3.5"
              >
                <span className="text-xs font-bold text-[#1A1A1A]">{q.title}</span>
                <button
                  onClick={() => onApproveQuarantine(q.id)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#FC5B00] px-3.5 py-1.5 text-xs font-bold text-white"
                >
                  <TrendingUp className="h-3.5 w-3.5" /> Promover p/ v{memory.version + 1}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#75767A] hover:text-[#1A1A1A]"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar
        </button>
        <button
          onClick={onNext}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#FC5B00] px-6 py-3 font-display text-sm font-bold text-white"
        >
          Iniciar nova aula <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
