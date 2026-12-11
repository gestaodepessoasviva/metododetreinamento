import React, { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export const ADMIN_EMAILS = ['gestaodepessoas@vivaeventos.com.br'];

export interface UserSession {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

interface LoginScreenProps {
  onLogin: (session: UserSession) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (mode === 'signup' && !cleanName) {
      setError('Informe seu nome para criar a conta.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Informe um e-mail válido.');
      return;
    }
    if (isSupabaseConfigured && password.length < 6) {
      setError('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    setError(null);
    setInfo(null);

    // Fallback local caso Supabase não esteja configurado
    if (!isSupabaseConfigured || !supabase) {
      onLogin({
        id: cleanEmail,
        name: cleanName || cleanEmail.split('@')[0],
        email: cleanEmail,
        isAdmin: ADMIN_EMAILS.includes(cleanEmail),
      });
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: { full_name: cleanName },
          },
        });
        if (signUpError) {
          setError(
            signUpError.message.toLowerCase().includes('already registered')
              ? 'Este e-mail já tem cadastro. Clique em "Entrar" acima.'
              : `Não foi possível criar a conta: ${signUpError.message}`
          );
          return;
        }
        if (data.session && data.user) {
          onLogin({
            id: data.user.id,
            name: cleanName,
            email: cleanEmail,
            isAdmin: ADMIN_EMAILS.includes(cleanEmail),
          });
        } else {
          setInfo(
            'Conta criada! Verifique seu e-mail para confirmar o cadastro e depois clique em "Entrar".'
          );
          setMode('login');
        }
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (signInError || !data.user) {
          setError('E-mail ou senha incorretos. Se ainda não tem conta, clique em "Criar conta".');
          return;
        }
        const metaName =
          (data.user.user_metadata?.full_name as string) ||
          cleanName ||
          cleanEmail.split('@')[0];
        onLogin({
          id: data.user.id,
          name: metaName,
          email: cleanEmail,
          isAdmin: ADMIN_EMAILS.includes(cleanEmail),
        });
      }
    } finally {
      setLoading(false);
    }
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

        {/* Alternador limpo Entrar | Criar conta */}
        {isSupabaseConfigured && (
          <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-[#FAF8F5] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition ${
                mode === 'login' ? 'bg-[#1A1A1A] text-white shadow-2xs' : 'text-[#66676B]'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition ${
                mode === 'signup' ? 'bg-[#1A1A1A] text-white shadow-2xs' : 'text-[#66676B]'
              }`}
            >
              Criar conta
            </button>
          </div>
        )}

        <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#1A1A1A]">
          {mode === 'signup' ? 'Criar sua conta' : 'Entrar na plataforma'}
        </h1>
        <p className="mt-1 text-sm text-[#66676B]">
          {mode === 'signup'
            ? 'Seus treinamentos ficam salvos com segurança na sua conta.'
            : 'Acesse seus treinamentos salvos de qualquer computador.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {(mode === 'signup' || !isSupabaseConfigured) && (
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
          )}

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

          {isSupabaseConfigured && (
            <div>
              <label className="text-xs font-bold text-[#1A1A1A]">
                Senha <span className="text-[#C84500]">*</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="Mínimo 6 caracteres"
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#1A1A1A] focus:border-[#C84500] focus:bg-white focus:outline-none"
              />
            </div>
          )}

          {info && (
            <div className="rounded-xl bg-[#E8F5E9] px-3.5 py-2.5 text-xs font-semibold text-[#2E7D32]">
              {info}
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-[#FDECEA] px-3.5 py-2.5 text-xs font-semibold text-[#C62828]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#C84500] px-6 font-display text-sm font-bold text-white shadow-sm transition hover:bg-[#A83900] disabled:opacity-50"
          >
            {loading
              ? 'Conectando...'
              : mode === 'signup'
                ? 'Criar conta e entrar'
                : 'Entrar'}{' '}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex items-start gap-2 rounded-2xl bg-[#FAF8F5] p-3.5 text-[11px] leading-relaxed text-[#66676B]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C84500]" />
          <span>
            O acesso de <strong>Professor</strong> libera as Fases 1 a 3. A área de{' '}
            <strong>Retroalimentação (Fase 4)</strong> é exclusiva do administrador.
          </span>
        </div>
      </div>
    </div>
  );
};
