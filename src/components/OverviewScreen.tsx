import React, { useState } from 'react';
import { ArrowRight, Settings2 } from 'lucide-react';
import { LessonDraft } from '../types/viva';
import { VIVA_PHASES, computeStepStatuses } from './ProjectsScreen';

const STATUS_LABEL = {
  done: 'Concluído',
  current: 'Em andamento',
  todo: 'Pendente',
} as const;

interface OverviewScreenProps {
  draft: LessonDraft;
  isAdmin: boolean;
  onBack: () => void;
  onOpenStep: (stepNum: number) => void;
}

export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  draft,
  isAdmin,
  onBack,
  onOpenStep,
}) => {
  const visiblePhases = isAdmin ? VIVA_PHASES : VIVA_PHASES.filter((p) => p.id !== 4);
  const statuses = computeStepStatuses(draft);
  const allSteps = visiblePhases.flatMap((p) => p.steps);
  const totalSteps = allSteps.length;
  const doneCount = allSteps.filter((s) => statuses[s.n] === 'done').length;
  const currentStep =
    allSteps.find((s) => statuses[s.n] === 'current') || allSteps[allSteps.length - 1];
  const currentPhase =
    visiblePhases.find((p) => p.steps.some((s) => s.n === currentStep.n)) || visiblePhases[0];

  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(currentPhase.id);
  const activePhase = visiblePhases.find((p) => p.id === selectedPhaseId) || currentPhase;

  const C = 2 * Math.PI * 52;

  return (
    <main className="mx-auto max-w-[1120px] px-5 py-6 sm:px-10 sm:py-8">
      {/* Saudação e volta */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer text-sm font-bold text-[#C84500] hover:underline"
          >
            ← Meus treinamentos
          </button>
          <button
            type="button"
            onClick={() => onOpenStep(0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#75767A] transition hover:border-[#C84500] hover:text-[#1A1A1A]"
          >
            <Settings2 className="h-3.5 w-3.5 text-[#C84500]" />
            Contexto inicial (Programa · Tema · Áudio)
          </button>
        </div>

        <p className="mt-3 text-sm font-medium text-[#75767A]">
          {draft.topic.trim() || draft.area.trim() || 'Novo treinamento'}
        </p>
        <h1 className="mt-0.5 font-display text-3xl font-extrabold tracking-tight text-[#1A1A1A]">
          {doneCount === 0
            ? 'Vamos começar o seu treinamento?'
            : doneCount === totalSteps
              ? 'Treinamento pronto para entrega!'
              : 'Vamos continuar de onde você parou?'}
        </h1>
      </div>

      {/* Hero Card com Anel de Progresso */}
      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[26px] bg-gradient-to-br from-[#1A1A1A] via-[#261E1B] to-[#3B2114] p-7 text-white shadow-md sm:p-10">
        <div className="max-w-xl">
          <small className="text-xs font-bold uppercase tracking-widest text-[#FF9E66]">
            Próxima etapa · {currentPhase.name}
          </small>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            {currentStep.n}. {currentStep.name}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/80">{currentStep.hint}</p>
          <button
            type="button"
            onClick={() => onOpenStep(currentStep.n)}
            className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-2xl bg-[#C84500] px-6 font-display text-sm font-bold text-white shadow-sm transition hover:bg-[#A83900]"
          >
            {doneCount === 0 ? 'Começar' : doneCount === totalSteps ? 'Abrir' : 'Continuar'}{' '}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Anel circular SVG */}
        <div
          className="relative h-[120px] w-[120px] shrink-0"
          role="img"
          aria-label={`${doneCount} de ${totalSteps} etapas concluídas`}
        >
          <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#FC5B00"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(C * doneCount) / totalSteps} ${C}`}
              transform="rotate(-90 60 60)"
            />
          </svg>
          <b className="absolute inset-0 grid place-items-center font-display text-2xl font-extrabold">
            {doneCount}/{totalSteps}
          </b>
        </div>
      </section>

      {/* Suas fases */}
      <div className="mt-10 mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-lg font-bold text-[#1A1A1A]">Suas fases</h3>
        <span className="text-xs text-[#75767A]">Toque em uma fase para ver as etapas</span>
      </div>

      <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${isAdmin ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {visiblePhases.map((p) => {
          const d = p.steps.filter((s) => statuses[s.n] === 'done').length;
          const isSelected = p.id === activePhase.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setSelectedPhaseId(p.id)}
                className={`flex h-full min-h-[136px] w-full flex-col items-start gap-1.5 rounded-[20px] border-2 bg-white p-5 text-left shadow-xs transition ${
                  isSelected
                    ? 'border-[#FC5B00] shadow-sm'
                    : 'border-transparent hover:border-black/10'
                }`}
              >
                <small className="flex items-center gap-2 text-xs font-bold text-[#75767A]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: p.color }}
                  />
                  Fase {p.id}
                </small>
                <h4 className="font-display text-base font-bold leading-snug text-[#1A1A1A]">
                  {p.name}
                </h4>
                <div className="mt-auto h-1.5 w-full overflow-hidden rounded-full bg-black/6">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(d / p.steps.length) * 100}%`,
                      background: p.color,
                    }}
                  />
                </div>
                <p className="text-xs font-medium text-[#75767A]">
                  {d} de {p.steps.length} etapas
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Etapas da fase selecionada */}
      <div className="mt-10 mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-lg font-bold text-[#1A1A1A]">
          Etapas da Fase {activePhase.id}
        </h3>
        <span className="text-xs font-semibold text-[#75767A]">{activePhase.name}</span>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activePhase.steps.map((s) => {
          const st = statuses[s.n];
          return (
            <li key={s.n}>
              <button
                type="button"
                onClick={() => onOpenStep(s.n)}
                className={`flex h-full min-h-[132px] w-full flex-col items-start gap-2 rounded-[20px] border-2 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-sm ${
                  st === 'current'
                    ? 'border-[#FC5B00]'
                    : 'border-transparent hover:border-black/10'
                }`}
              >
                <span className="text-xs font-bold text-[#75767A]">Etapa {s.n}</span>
                <h4 className="font-display text-base font-bold text-[#1A1A1A]">{s.name}</h4>
                <span
                  className={`mt-auto rounded-full px-3 py-1 text-[11px] font-bold ${
                    st === 'done'
                      ? 'bg-[#E8F5E9] text-[#2E7D32]'
                      : st === 'current'
                        ? 'bg-[#FFF1E8] text-[#C84500]'
                        : 'bg-[#FAF8F5] text-[#75767A]'
                  }`}
                >
                  {STATUS_LABEL[st]}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
};
