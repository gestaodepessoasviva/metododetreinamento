import React, { useState } from 'react';
import { RotateCcw, KeyRound, Eye, ChevronDown, LogOut } from 'lucide-react';
import { GeneratedBlueprint } from '../types/viva';
import { UserSession } from './LoginScreen';

interface AppHeaderProps {
  screen: 'projects' | 'overview' | 'step';
  user: UserSession;
  onLogout: () => void;
  onGoProjects: () => void;
  blueprint: GeneratedBlueprint;
  isSimulationMode: boolean;
  onOpenDrawer: () => void;
  onLoadClean: () => void;
  hasApiKey: boolean;
  onOpenApiModal: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  screen,
  user,
  onLogout,
  onGoProjects,
  blueprint,
  isSimulationMode,
  onOpenDrawer,
  onLoadClean,
  hasApiKey,
  onOpenApiModal,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const initials =
    user.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || 'US';

  return (
    <header className="sticky top-0 z-30 border-b border-black/6 bg-[#FAF8F5]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-4 sm:px-10">
        {/* Marca VIVA */}
        <button
          type="button"
          onClick={onGoProjects}
          className="flex cursor-pointer items-center gap-3 text-left transition hover:opacity-85"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1A1A1A] font-display text-sm font-black text-[#FC5B00] shadow-xs">
            V
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-extrabold tracking-tight text-[#1A1A1A]">
              VIVA Eventos
            </div>
            <div className="text-[11px] font-medium text-[#75767A]">
              Plataforma de Treinamentos
            </div>
          </div>
        </button>

        {/* Lado direito limpo */}
        <div className="flex items-center gap-2.5">
          {screen !== 'projects' && (
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] shadow-2xs transition hover:border-[#C84500] hover:text-[#C84500]"
            >
              <Eye className="h-3.5 w-3.5 text-[#C84500]" />
              <span className="hidden sm:inline">Resumo ·</span>
              <span className="font-bold text-[#C84500]">{blueprint.readiness.score}%</span>
            </button>
          )}

          {/* Menu discreto do perfil/opções (sem repetir o nome da marca) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu de opções e conta"
              className="flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-2 pr-1.5 text-xs font-medium text-[#75767A] shadow-2xs transition hover:border-black/25"
            >
              {user.isAdmin && (
                <span className="hidden rounded-full bg-[#1A1A1A] px-2 py-0.5 text-[10px] font-bold text-white sm:inline">
                  Admin
                </span>
              )}
              {isSimulationMode && (
                <span className="hidden rounded-full bg-[#FFF1E8] px-2 py-0.5 text-[11px] font-bold text-[#C84500] sm:inline">
                  Simulação
                </span>
              )}
              <ChevronDown className="h-3.5 w-3.5 text-[#75767A]" />
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFF1E8] font-display text-xs font-extrabold text-[#C84500]">
                {initials}
              </span>
            </button>

            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 z-20 mt-2 w-64 rounded-2xl border border-black/10 bg-white p-2 shadow-xl">
                  <div className="rounded-xl bg-[#FAF8F5] px-3 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-[#1A1A1A]">{user.name}</span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          user.isAdmin ? 'bg-[#1A1A1A] text-white' : 'bg-[#FFF1E8] text-[#C84500]'
                        }`}
                      >
                        {user.isAdmin ? 'Admin' : 'Professor'}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-[#66676B]">{user.email}</div>
                  </div>
                  <div className="my-1 border-t border-black/6" />
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onLoadClean();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[#1A1A1A] hover:bg-[#FAF8F5]"
                  >
                    <RotateCcw className="h-4 w-4 text-[#75767A]" />
                    Zerar e começar do zero
                  </button>
                  {user.isAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenApiModal();
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[#1A1A1A] hover:bg-[#FAF8F5]"
                    >
                      <span className="flex items-center gap-2.5">
                        <KeyRound className="h-4 w-4 text-[#75767A]" />
                        IA Gemini
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          hasApiKey ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FAF8F5] text-[#75767A]'
                        }`}
                      >
                        {hasApiKey ? 'Ativa' : 'Local'}
                      </span>
                    </button>
                  )}
                  <div className="my-1 border-t border-black/6" />
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-[#C62828] hover:bg-[#FDECEA]"
                  >
                    <LogOut className="h-4 w-4" />
                    Sair da conta
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
