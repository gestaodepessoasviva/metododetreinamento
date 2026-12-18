import React, { useRef, useState } from 'react';
import { Mic, Square } from 'lucide-react';

interface VoiceMicButtonProps {
  onTranscript: (text: string) => void;
  label?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Botão reutilizável de ditado por voz (pt-BR) para qualquer campo de texto da plataforma.
 */
export const VoiceMicButton: React.FC<VoiceMicButtonProps> = ({
  onTranscript,
  label = 'Falar',
  compact = false,
  className = '',
}) => {
  const [recording, setRecording] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recRef = useRef<any>(null);

  const toggle = () => {
    if (recording) {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
      setRecording(false);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setUnsupported(true);
      setTimeout(() => setUnsupported(false), 3500);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'pt-BR';
    rec.continuous = true;
    rec.interimResults = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (ev: any) => {
      const piece = ev.results[ev.results.length - 1]?.[0]?.transcript;
      if (piece) onTranscript(String(piece).trim());
    };
    rec.onerror = () => setRecording(false);
    rec.onend = () => setRecording(false);
    recRef.current = rec;
    rec.start();
    setRecording(true);
  };

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={toggle}
        title={recording ? 'Parar gravação de voz' : 'Ditar resposta por áudio'}
        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border font-bold transition ${
          compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1 text-[11px]'
        } ${
          recording
            ? 'animate-pulse border-[#C62828] bg-[#FDECEA] text-[#C62828]'
            : 'border-black/10 bg-[#FAF8F5] text-[#1A1A1A] hover:border-[#C84500] hover:text-[#C84500]'
        }`}
      >
        {recording ? <Square className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
        <span>{recording ? 'Parar' : label}</span>
      </button>
      {unsupported && (
        <span className="text-[10px] font-medium text-[#C62828]">
          Use Chrome/Edge para áudio
        </span>
      )}
    </span>
  );
};
