import React, { useState } from 'react';
import {
  MoreHorizontal,
  Sparkles,
  RotateCcw,
  KeyRound,
  Compass,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { GeneratedBlueprint } from '../types/viva';

export interface PhaseInfo {
  phase: 0 | 1 | 2 | 3 | 4;
  label: string;
  firstStep: number;
  steps: number[];
}

export const PHASES: PhaseInfo[] = [
  { phase: 0, label: 'Início', firstStep: 0, steps: [0] },
  { phase: 1, label: '1 · Destino', firstStep: 1, steps: [1, 2, 3] },
  { phase: 2, label: '2 · Caminho', firstStep: 4, steps: [4, 5, 6] },
  { phase: 3, label: '3 · Entrega', firstStep: 7, steps: [7, 8] },
  { phase: 4, label: '4 · Evolução', firstStep: 9, steps: [9, 10] },
];

export const STEP_TITLES: Record<number, { phase: 0 | 1 | 2 | 3 | 4; name: string }> = {
  0: { phase: 0, name: 'Projeto e Contexto' },
  1: { phase: 1, name: '01 · ROMA' },
  2: { phase: 1, name: '02 · Avatar' },
  3: { phase: 1, name: '03 · Objeções' },
  4: { phase: 2, name: '04 · Conteúdo' },
  5: { phase: 2, name: '05 · Narrativa' },
  6: { phase: 2, name: '06 · Prática Ativa' },
  7: { phase: 3, name: '07 · Roteiro' },
  8: { phase: 3, name: '08 · Materiais' },
  9: { phase: 4, name: '09 · Pós-Aula' },
  10: { phase: 4, name: '10 · Melhorias' },
};

interface TopBarProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  blueprint: GeneratedBlueprint;
  isSimulationMode: boolean;
  onOpenDrawer: () => void;
  onLoadDemo: () => void;
  onLoadClean: () => void;
  hasApiKey: boolean;
  onOpenApiModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentStep,
  onSelectStep,
  blueprint,
  isSimulationMode,
  onOpenDrawer,
  onLoadDemo,
  onLoadClean,
  hasApiKey,
  onOpenApiModal,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const activePhase = STEP_TITLES[currentStep]?.phase ?? 0;
  const progressPct = Math.round((currentStep / 10) * 100);
  const { readiness } = blueprint;

  return (
    <header className="sticky top-0 z-30 border-b border-black/8 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Esquerda: Marca VIVA limpa */}
        <button
          onClick={() => onSelectStep(0)}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold tracking-tight text-[#FC5B00]">
              VIVA
            </span>
            <span className="mt-0.5 text-[8px] font-bold tracking-[0.22em] text-[#75767A]">
              UNIVERSIDADE
            </span>
          </div>
          {isSimulationMode && (
            <span className="hidden rounded-full bg-[#FFF1E8] px-2 py-0.5 text-[10px] font-bold text-[#C84500] sm:inline-block">
              Simulação
            </span>
          )}
        </button>

        {/* Centro: Apenas as 4 Fases (sem poluir com 11 botões) */}
        <nav className="hidden items-center gap-1 rounded-full bg-[#FAF8F5] p-1 md:flex">
          {PHASES.map((p) => {
            const isActive = activePhase === p.phase;
            const isPast = activePhase > p.phase;
            return (
              <button
                key={p.phase}
                onClick={() => onSelectStep(p.firstStep)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#1A1A1A] text-white shadow-xs'
                    : isPast
                      ? 'text-[#1A1A1A] hover:bg-white'
                      : 'text-[#75767A] hover:bg-white hover:text-[#1A1A1A]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </nav>

        {/* Direita: Pílula ROMA/Semáforo + Menu discreto */}
        <div className="relative flex items-center gap-2">
          <button
            onClick={onOpenDrawer}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#1A1A1A] transition hover:border-[#FC5B00]"
            title="Ver ROMA Viva, Semáforo de Qualidade e Memória"
          >
            <Compass className="h-3.5 w-3.5 text-[#FC5B00]" />
            <span className="hidden sm:inline">Painel</span>
            {readiness.status === 'pronto' ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D32]" />
            ) : readiness.status === 'atencao' ? (
              <AlertTriangle className="h-3.5 w-3.5 text-[#FC5B00]" />
            ) : (
              <XCircle className="h-3.5 w-3.5 text-[#C62828]" />
            )}
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white text-[#75767A] hover:border-black/30 hover:text-[#1A1A1A]"
            title="Opções da simulação"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>

          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 top-10 z-50 w-60 rounded-2xl border border-black/10 bg-white p-2 shadow-xl">
                <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#75767A]">
                  Modo de teste
                </div>
                <button
                  onClick={() => {
                    onLoadDemo();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[#1A1A1A] hover:bg-[#FAF8F5]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#FC5B00]" />
                  Carregar Aula-Teste (Prática Ativa)
                </button>
                <button
                  onClick={() => {
                    onLoadClean();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[#1A1A1A] hover:bg-[#FAF8F5]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#75767A]" />
                  Limpar Base (Novo Professor · Regis)
                </button>
                <div className="my-1 border-t border-black/5" />
                <button
                  onClick={() => {
                    onOpenApiModal();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[#1A1A1A] hover:bg-[#FAF8F5]"
                >
                  <KeyRound className="h-3.5 w-3.5 text-[#75767A]" />
                  {hasApiKey ? 'IA Gemini Conectada ✓' : 'Conectar IA (Opcional)'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Sub-barra ultra-limpa: Caixinhas da fase atual + progresso fino */}
      <div className="border-t border-black/5 bg-[#FAF8F5]/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(PHASES.find((p) => p.phase === activePhase)?.steps || [0]).map((st) => (
              <button
                key={st}
                onClick={() => onSelectStep(st)}
                className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  currentStep === st
                    ? 'bg-[#FC5B00] text-white'
                    : 'text-[#75767A] hover:bg-white hover:text-[#1A1A1A]'
                }`}
              >
                {STEP_TITLES[st].name}
              </button>
            ))}
          </div>
          <span className="shrink-0 text-[11px] font-semibold text-[#75767A]">
            {progressPct}%
          </span>
        </div>
        <div className="h-[3px] w-full bg-black/5">
          <div
            className="h-full bg-[#FC5B00] transition-all duration-300"
            style={{ width: `${Math.max(5, progressPct)}%` }}
          />
        </div>
      </div>
    </header>
  );
};
