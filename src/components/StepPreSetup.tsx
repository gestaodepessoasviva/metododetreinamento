import React, { useRef, useState } from 'react';
import {
  Mic,
  Square,
  Upload,
  Sparkles,
  ArrowRight,
  Check,
  Lock,
  FileText,
  Trash2,
  Plus,
} from 'lucide-react';
import { LessonDraft } from '../types/viva';
import { PROJECTS_CATALOG } from '../data/projects';
import { extractContextFromAudioOrText, getProjectConfig } from '../engine/pedagogicalEngine';
import { extractTextFromUploadedFile } from '../engine/fileReader';

interface StepPreSetupProps {
  draft: LessonDraft;
  apiKey?: string;
  onUpdate: (patch: Partial<LessonDraft>) => void;
  onNext: () => void;
}

export const StepPreSetup: React.FC<StepPreSetupProps> = ({ draft, apiKey, onUpdate, onNext }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [voiceUnsupported, setVoiceUnsupported] = useState(false);
  const [extracted, setExtracted] = useState(false);
  const [readingFiles, setReadingFiles] = useState(false);
  const [newDeliverable, setNewDeliverable] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleContinue = () => {
    const missing: string[] = [];
    if (!draft.projectId) missing.push('Programa');
    if (draft.projectId === 'outro' && (draft.customDeliverables || []).length === 0) {
      missing.push('pelo menos 1 entregável em Outros');
    }
    if (!draft.area.trim()) missing.push('Área / Disciplina');
    if (!draft.topic.trim()) missing.push('Tema específico');
    if (!draft.audioTranscript.trim() && draft.attachments.length === 0) {
      missing.push('Contexto ou material de apoio (texto, áudio ou arquivo)');
    }
    if (missing.length > 0) {
      setValidationError(`Preencha os campos obrigatórios antes de continuar: ${missing.join(', ')}.`);
      return;
    }
    setValidationError(null);
    onNext();
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  const project = getProjectConfig(draft.projectId);

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsRecording(false);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRec) {
      const rec = new SpeechRec();
      rec.lang = 'pt-BR';
      rec.continuous = true;
      rec.interimResults = false;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rec.onresult = (ev: any) => {
        const last = ev.results[ev.results.length - 1][0].transcript;
        onUpdate({
          audioTranscript: (draft.audioTranscript ? draft.audioTranscript + '\n' : '') + last,
        });
      };
      rec.onerror = () => setIsRecording(false);
      rec.onend = () => setIsRecording(false);
      recognitionRef.current = rec;
      rec.start();
      setIsRecording(true);
    } else {
      setVoiceUnsupported(true);
    }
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

  return (
    <div className="mx-auto max-w-4xl py-4">
      <div className="overflow-hidden rounded-3xl border border-black/8 bg-white shadow-sm">
        <div className="p-6 sm:p-8">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#1A1A1A]">
            Contexto inicial do treinamento
          </h1>
          <p className="mt-1 text-sm text-[#66676B]">
            Escolha o programa, informe o tema e traga o contexto inicial para a IA trabalhar.
          </p>

          {/* 1. Programa em grade limpa de 3 colunas */}
          <div className="mt-6">
            <label className="text-xs font-bold text-[#1A1A1A]">Programa</label>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS_CATALOG.map((p) => {
                const active = draft.projectId === p.id;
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
                    className={`flex cursor-pointer flex-col justify-between rounded-2xl border-2 p-3.5 text-left transition ${
                      p.pendingDefinition
                        ? 'cursor-not-allowed border-dashed border-black/10 bg-[#FAF8F5] opacity-55'
                        : active
                          ? 'border-[#C84500] bg-[#FFF8F3]'
                          : 'border-black/8 bg-white hover:border-black/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-[#1A1A1A]">
                        {p.shortName}
                      </span>
                      {p.pendingDefinition ? (
                        <Lock className="h-3.5 w-3.5 text-[#75767A]" />
                      ) : active ? (
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#C84500] text-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1 text-[11px] text-[#66676B]">
                      {p.id === 'outro'
                        ? 'Tempo e entregáveis flexíveis'
                        : p.id === 'tnf'
                          ? 'Presencial · Duração personalizável'
                          : `${p.durationMinutes} min · ${p.modality.split('(')[0].trim()}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duração personalizável quando "TNF Presencial" estiver selecionado */}
          {draft.projectId === 'tnf' && (
            <div className="mt-4 rounded-2xl border border-black/8 bg-[#FAF8F5] p-4">
              <label className="text-xs font-bold text-[#1A1A1A]">
                Duração prevista para esta aula do TNF (minutos) <span className="text-[#C84500]">*</span>
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {[60, 90, 120, 180].map((mins) => {
                  const active = (draft.customDurationMinutes || 120) === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => onUpdate({ customDurationMinutes: mins })}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-black/10 bg-white text-[#1A1A1A]'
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
                    onUpdate({ customDurationMinutes: Math.max(15, Number(e.target.value) || 60) })
                  }
                  className="w-20 rounded-xl border border-black/10 bg-white px-2.5 py-1 text-xs font-bold text-[#1A1A1A]"
                />
              </div>
            </div>
          )}

          {/* Configuração completa quando "Outros" estiver selecionado */}
          {draft.projectId === 'outro' && (
            <div className="mt-4 space-y-4 rounded-2xl border border-black/8 bg-[#FAF8F5] p-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-bold text-[#1A1A1A]">
                    Formato / Modalidade <span className="text-[#C84500]">*</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(['Presencial', 'Online ao vivo', 'Híbrido'] as const).map((mod) => {
                      const active = (draft.customModality || 'Presencial') === mod;
                      return (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => onUpdate({ customModality: mod })}
                          className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                            active
                              ? 'border-[#C84500] bg-[#C84500] text-white'
                              : 'border-black/10 bg-white text-[#1A1A1A] hover:border-black/25'
                          }`}
                        >
                          {mod}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#1A1A1A]">
                    Duração total prevista (minutos) <span className="text-[#C84500]">*</span>
                  </label>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {[60, 90, 120, 180].map((mins) => {
                      const active = (draft.customDurationMinutes || 90) === mins;
                      return (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => onUpdate({ customDurationMinutes: mins })}
                          className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                            active
                              ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                              : 'border-black/10 bg-white text-[#1A1A1A]'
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
                      value={draft.customDurationMinutes || 90}
                      onChange={(e) =>
                        onUpdate({ customDurationMinutes: Math.max(15, Number(e.target.value) || 60) })
                      }
                      className="w-20 rounded-xl border border-black/10 bg-white px-2.5 py-1 text-xs font-bold text-[#1A1A1A]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-[#1A1A1A]">
                  Quais entregáveis você precisa para este treinamento? <span className="text-[#C84500]">*</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {Array.from(
                    new Set([...project.deliverables, ...(draft.customDeliverables || [])])
                  ).map((deliv) => {
                    const selected = (draft.customDeliverables || []).includes(deliv);
                    return (
                      <button
                        key={deliv}
                        type="button"
                        onClick={() => {
                          const curr = draft.customDeliverables || [];
                          const next = selected
                            ? curr.filter((x) => x !== deliv)
                            : [...curr, deliv];
                          onUpdate({ customDeliverables: next });
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                          selected
                            ? 'border-[#C84500] bg-[#FFF1E8] text-[#C84500]'
                            : 'border-black/10 bg-white text-[#66676B] hover:border-black/25 hover:text-[#1A1A1A]'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" />}
                        {deliv}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex gap-2">
                  <input
                    type="text"
                    value={newDeliverable}
                    onChange={(e) => setNewDeliverable(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newDeliverable.trim()) {
                        e.preventDefault();
                        const val = newDeliverable.trim();
                        const curr = draft.customDeliverables || [];
                        if (!curr.includes(val)) {
                          onUpdate({ customDeliverables: [...curr, val] });
                        }
                        setNewDeliverable('');
                      }
                    }}
                    placeholder="Adicionar outro entregável personalizado..."
                    className="flex-1 rounded-xl border border-black/10 bg-white px-3 py-1.5 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = newDeliverable.trim();
                      if (!val) return;
                      const curr = draft.customDeliverables || [];
                      if (!curr.includes(val)) {
                        onUpdate({ customDeliverables: [...curr, val] });
                      }
                      setNewDeliverable('');
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#1A1A1A] px-3 py-1.5 text-xs font-bold text-white hover:bg-black/85"
                  >
                    <Plus className="h-3 w-3" /> Adicionar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. Área / Disciplina + Tema específico lado a lado */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#1A1A1A]">
                Área / Disciplina <span className="text-[#C84500]">*</span>
              </label>
              <input
                type="text"
                list="viva-areas-list"
                value={draft.area}
                onChange={(e) => onUpdate({ area: e.target.value })}
                placeholder="Ex.: Treinamento e Desenvolvimento, Vendas..."
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-medium text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
              />
              <datalist id="viva-areas-list">
                {project.areas.map((a) => (
                  <option key={a} value={a} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="text-xs font-bold text-[#1A1A1A]">
                Tema específico <span className="text-[#C84500]">*</span>
              </label>
              <input
                type="text"
                value={draft.topic}
                onChange={(e) => onUpdate({ topic: e.target.value })}
                placeholder="Assunto principal do treinamento..."
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {project.academyAvoidOverlap && (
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

          {/* 3 ajustes rápidos de profundidade (1 clique — deixa a IA muito mais assertiva) */}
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
              <label className="text-xs font-bold text-[#1A1A1A]">
                Alguma regra, processo ou detalhe técnico da VIVA que não pode faltar? (opcional)
              </label>
              <input
                type="text"
                value={draft.vivaTechnicalRule || ''}
                onChange={(e) => onUpdate({ vivaTechnicalRule: e.target.value })}
                placeholder="Ex.: Critério obrigatório, etapa de sistema, padrão interno ou ponto técnico que a IA não pode deixar de fora..."
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs text-[#1A1A1A] focus:border-[#C84500] focus:outline-none"
              />
            </div>
          </div>

          {/* 3. Contexto ou material de apoio (opcional) + atalhos discretos de Áudio e Anexo */}
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-[#1A1A1A]">
                Contexto ou material de apoio <span className="text-[#C84500]">*</span>
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                    isRecording
                      ? 'animate-pulse border-[#C62828] bg-[#FDECEA] text-[#C62828]'
                      : 'border-black/10 bg-[#FAF8F5] text-[#1A1A1A] hover:border-[#C84500] hover:text-[#C84500]'
                  }`}
                >
                  {isRecording ? <Square className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                  {isRecording ? 'Parar gravação' : 'Falar por áudio'}
                </button>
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
              rows={5}
              value={draft.audioTranscript}
              onChange={(e) => onUpdate({ audioTranscript: e.target.value })}
              placeholder="Explique livremente tudo o que você imagina para este treinamento: contexto, como quer conduzir, estrutura desejada, atividades ou pontos que precisam aparecer..."
              className="mt-1.5 w-full rounded-xl border border-black/12 bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
            />

            {voiceUnsupported && (
              <p className="mt-2 rounded-xl bg-[#FAF8F5] px-3 py-2 text-[11px] text-[#66676B]">
                Seu navegador não suporta gravação de voz direta. Você pode colar suas anotações acima ou subir um arquivo.
              </p>
            )}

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

        {/* Aviso de campos obrigatórios + Rodapé suave */}
        {validationError && (
          <div className="border-t border-[#C62828]/20 bg-[#FDECEA] px-6 py-3 text-xs font-semibold text-[#C62828] sm:px-8">
            {validationError}
          </div>
        )}
        <div className="flex items-center justify-end border-t border-black/8 bg-[#FFF6EE] px-6 py-4 sm:px-8">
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
