import React from 'react';
import { Check, Settings2 } from 'lucide-react';
import { LessonDraft } from '../types/viva';
import { VIVA_PHASES, computeStepStatuses } from './ProjectsScreen';

interface StepWorkspaceProps {
  currentStep: number;
  draft: LessonDraft;
  isAdmin: boolean;
  onSelectStep: (stepNum: number) => void;
  onBackToOverview: () => void;
  onSaveDraft: () => void;
  children: React.ReactNode;
}

export const StepWorkspace: React.FC<StepWorkspaceProps> = ({
  currentStep,
  draft,
  isAdmin,
  onSelectStep,
  onBackToOverview,
  onSaveDraft,
  children,
}) => {
  const statuses = computeStepStatuses(draft);
  const visiblePhases = isAdmin ? VIVA_PHASES : VIVA_PHASES.filter((p) => p.id !== 4);

  return (
    <div className="mx-auto flex max-w-[1320px] flex-col items-start lg:flex-row">
      {/* Navegação lateral limpa das 4 fases / 10 etapas (inspirada no StepForm.jsx) */}
      <aside
        aria-label="Etapas do treinamento"
        className="w-full shrink-0 border-b border-black/6 bg-[#FAF8F5] px-5 py-4 lg:sticky lg:top-[73px] lg:max-h-[calc(100vh-73px)] lg:w-[272px] lg:overflow-y-auto lg:border-r lg:border-b-0 lg:px-5 lg:py-6"
      >
        {/* Botão voltar */}
        <button
          type="button"
          onClick={onBackToOverview}
          className="mb-4 text-xs font-bold text-[#FC5B00] hover:underline"
        >
          ← Voltar para a visão geral
        </button>

        {/* Atalho Contexto Inicial (Etapa 0) */}
        <button
          type="button"
          onClick={() => onSelectStep(0)}
          className={`mb-4 flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
            currentStep === 0
              ? 'border-[#FC5B00] bg-white text-[#1A1A1A] shadow-2xs'
              : 'border-transparent text-[#75767A] hover:bg-white/60 hover:text-[#1A1A1A]'
          }`}
        >
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
              currentStep === 0 ? 'bg-[#FC5B00] text-white' : 'bg-black/6 text-[#75767A]'
            }`}
          >
            <Settings2 className="h-3.5 w-3.5" />
          </span>
          Contexto inicial
        </button>

        {/* Lista das Fases */}
        <div className="flex gap-4 overflow-x-auto pb-1 lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-0">
          {visiblePhases.map((phase) => (
            <div key={phase.id} className="min-w-[200px] lg:min-w-0">
              <h3 className="mb-1.5 flex items-center gap-1.5 px-1 text-[11px] font-extrabold uppercase tracking-wider text-[#75767A]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: phase.color }}
                />
                Fase {phase.id} · {phase.name}
              </h3>
              <div className="space-y-1">
                {phase.steps.map((s) => {
                  const st = statuses[s.n];
                  const isActive = currentStep === s.n;
                  const isDone = st === 'done';
                  return (
                    <button
                      key={s.n}
                      type="button"
                      onClick={() => onSelectStep(s.n)}
                      className={`flex min-h-[40px] w-full items-center gap-2.5 rounded-xl border px-2.5 py-1.5 text-left text-sm transition ${
                        isActive
                          ? 'border-[#FC5B00] bg-white font-bold text-[#1A1A1A] shadow-2xs'
                          : 'border-transparent font-medium text-[#1A1A1A]/80 hover:bg-white/70'
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                          isActive
                            ? 'bg-[#FC5B00] text-white'
                            : isDone
                              ? 'bg-[#2E7D32] text-white'
                              : 'bg-black/6 text-[#75767A]'
                        }`}
                      >
                        {isDone && !isActive ? <Check className="h-3.5 w-3.5" /> : s.n}
                      </span>
                      <span className="truncate">{s.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Área principal da etapa */}
      <main className="w-full flex-1 px-4 py-6 sm:px-8">
        {children}

        {/* Barra inferior de ação discreta (Salvar rascunho / Voltar visão geral) */}
        <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-5">
          <button
            type="button"
            onClick={onBackToOverview}
            className="rounded-xl border border-black/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#1A1A1A] transition hover:border-black/25"
          >
            ← Voltar para a visão geral
          </button>
          <button
            type="button"
            onClick={onSaveDraft}
            className="rounded-xl border border-black/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#1A1A1A] transition hover:border-[#FC5B00] hover:text-[#FC5B00]"
          >
            Salvar rascunho
          </button>
        </div>
      </main>
    </div>
  );
};
