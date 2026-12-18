import React, { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';

interface HelpTipProps {
  label?: string;
  title: string;
  description: string;
  example?: string;
}

/**
 * Botão discreto de ajuda contextual ("?"). Mantém a tela limpa e abre uma caixinha
 * clara com explicação + exemplo prático apenas quando o professor clicar.
 */
export const HelpTip: React.FC<HelpTipProps> = ({
  label = 'Entender melhor',
  title,
  description,
  example,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition ${
          open
            ? 'bg-[#FFF0E6] text-[#C84500]'
            : 'text-[#66676B] hover:bg-black/5 hover:text-[#1A1A1A]'
        }`}
      >
        <HelpCircle className="h-3.5 w-3.5" />
        <span>{label}</span>
      </button>

      {open && (
        <div className="mt-2 rounded-2xl border border-[#C84500]/20 bg-[#FFF8F3] p-3.5 text-xs leading-relaxed text-[#4A4A4F] shadow-xs">
          <div className="flex items-start justify-between gap-2">
            <strong className="text-[#1A1A1A]">{title}</strong>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-md p-0.5 text-[#75767A] hover:bg-black/5 hover:text-[#1A1A1A]"
              aria-label="Fechar dica"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1">{description}</p>
          {example && (
            <div className="mt-2 rounded-xl bg-white/80 px-3 py-2 text-[11px] text-[#4A4A4F]">
              <strong className="text-[#C84500]">Exemplo: </strong>
              {example}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
