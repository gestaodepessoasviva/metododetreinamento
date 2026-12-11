import React from 'react';
import {
  X,
  Compass,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Brain,
  ChevronRight,
} from 'lucide-react';
import { GeneratedBlueprint, LessonDraft, LivingMemoryState } from '../types/viva';
import { getProjectConfig } from '../engine/pedagogicalEngine';

interface RomaDrawerProps {
  open: boolean;
  onClose: () => void;
  draft: LessonDraft;
  blueprint: GeneratedBlueprint;
  memory: LivingMemoryState;
  onJumpToBox: (box: number) => void;
}

export const RomaDrawer: React.FC<RomaDrawerProps> = ({
  open,
  onClose,
  draft,
  blueprint,
  memory,
  onJumpToBox,
}) => {
  if (!open) return null;
  const project = getProjectConfig(draft.projectId);
  const { readiness } = blueprint;

  const jump = (box: number) => {
    onJumpToBox(box);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/35 backdrop-blur-[1px]" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#FC5B00]" />
            <h2 className="font-display text-sm font-extrabold text-[#1A1A1A]">
              Painel da Aula
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-[#75767A] hover:bg-black/5 hover:text-[#1A1A1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          {/* ROMA */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FC5B00]">
                ROMA Viva
              </span>
              <button
                onClick={() => jump(1)}
                className="text-[11px] font-semibold text-[#75767A] hover:text-[#FC5B00]"
              >
                Editar →
              </button>
            </div>
            <p className="mt-1.5 rounded-xl bg-[#FAF8F5] p-3 text-xs font-medium leading-relaxed text-[#1A1A1A]">
              {blueprint.refinedRoma}
            </p>
          </div>

          {/* Minutagem */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold text-[#1A1A1A]">
                <Clock className="h-3.5 w-3.5 text-[#FC5B00]" /> {project.shortName}
              </span>
              <span className="font-display font-bold">
                {blueprint.totalMinutes}/{project.durationMinutes} min
              </span>
            </div>
            <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-black/5">
              {blueprint.timeline.map((b) => {
                const pct = Math.max(6, Math.round((b.minutes / Math.max(blueprint.totalMinutes, 1)) * 100));
                const color =
                  b.blockType === 'atividade'
                    ? 'bg-[#FC5B00]'
                    : b.blockType === 'fechamento'
                      ? 'bg-[#2E7D32]'
                      : 'bg-[#1A1A1A]';
                return <div key={b.id} style={{ width: `${pct}%` }} className={color} />;
              })}
            </div>
          </div>

          {/* Semáforo */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A]">
                Semáforo de Qualidade
              </span>
              <span className="text-xs font-bold text-[#FC5B00]">{readiness.score}%</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {readiness.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => jump(item.boxTarget)}
                  className="flex w-full items-center gap-2 rounded-xl border border-black/5 bg-[#FAF8F5] px-3 py-2 text-left text-xs hover:border-[#FC5B00]/40"
                >
                  {item.level === 'ok' ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2E7D32]" />
                  ) : item.level === 'warning' ? (
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#FC5B00]" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 shrink-0 text-[#C62828]" />
                  )}
                  <span className="flex-1 truncate font-medium text-[#1A1A1A]">{item.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-black/30" />
                </button>
              ))}
            </div>
          </div>

          {/* Memória Viva */}
          <div className="rounded-xl bg-[#1A1A1A] p-3.5 text-white">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold">
                <Brain className="h-3.5 w-3.5 text-[#FC5B00]" /> Memória Viva v{memory.version}
              </span>
              <button
                onClick={() => jump(9)}
                className="text-[11px] font-semibold text-[#FC5B00] hover:underline"
              >
                Abrir Fase 4 →
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-white/75">
              {memory.appliedLessonsCount} aulas aplicadas · {memory.validatedObjectionsBank.length} objeções reais no banco.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};
