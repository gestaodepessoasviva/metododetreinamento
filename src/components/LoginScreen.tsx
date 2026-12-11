import React, { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const ADMIN_EMAILS = ['gestaodepessoas@vivaeventos.com.br'];

export interface UserSession {
  name: string;
  email: string;
  isAdmin: boolean;
}

interface LoginScreenProps {
  onLogin: (session: UserSession) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanName) {
      setError('Informe seu nome para continuar.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Informe um e-mail válido.');
      return;
    }

    const isAdmin = ADMIN_EMAILS.includes(cleanEmail);
    setError(null);
    onLogin({
      name: cleanName,
      email: cleanEmail,
      isAdmin,
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-5 py-10">
      <div className="w-full max-w-md rounded-3xl border border-black/8 bg-white p-7 shadow-sm sm:p-9">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1A1A1A] font-display text-base font-black text-[#FC5B00] shadow-xs">
            V
          </span>
          <div className="leading-tight">
            <div className="font-display text-base font-extrabold tracking-tight text-[#1A1A1A]">
              VIVA Eventos
            </div>
            <div className="text-xs font-medium text-[#66676B]">
              Plataforma de Treinamentos
            </div>
          </div>
        </div>

        <h1 className="mt-7 font-display text-2xl font-extrabold tracking-tight text-[#1A1A1A]">
          Entrar na plataforma
        </h1>
        <p className="mt-1 text-sm text-[#66676B]">
          Use seu nome e e-mail para criar e testar seus treinamentos.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-[#1A1A1A]">
              Seu nome <span className="text-[#C84500]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              placeholder="Digite seu nome"
              className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#1A1A1A]">
              Seu e-mail <span className="text-[#C84500]">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              placeholder="nome@vivaeventos.com.br"
              className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#C84500] px-6 font-display text-sm font-bold text-white shadow-sm transition hover:bg-[#A83900]"
          >
            Entrar <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex items-start gap-2 rounded-2xl bg-[#FAF8F5] p-3.5 text-[11px] leading-relaxed text-[#66676B]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C84500]" />
          <span>
            O acesso de <strong>Professor</strong> libera as Fases 1 a 3 (do contexto aos materiais prontos). A área de <strong>Retroalimentação (Fase 4)</strong> é exclusiva do administrador.
          </span>
        </div>
      </div>
    </div>
  );
};
