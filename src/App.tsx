import React, { useEffect, useMemo, useState } from 'react';
import { X, KeyRound, CheckCircle2 } from 'lucide-react';
import { ImprovementSuggestion, LessonDraft, LivingMemoryState } from './types/viva';
import {
  createCleanLessonDraft,
  INITIAL_LIVING_MEMORY,
} from './data/demoLesson';
import {
  generateDeepLessonContentWithGeminiApi,
  generateSlidesWithGeminiApi,
  refineAllMaterialsWithPromptGeminiApi,
  generatePedagogicalBlueprint,
} from './engine/pedagogicalEngine';
import { AppHeader } from './components/AppHeader';
import { ADMIN_EMAILS, LoginScreen, UserSession } from './components/LoginScreen';
import { ProjectsScreen } from './components/ProjectsScreen';
import {
  CloudTrainingRecord,
  isSupabaseConfigured,
  listUserTrainings,
  supabase,
  upsertUserTraining,
} from './lib/supabase';
import { OverviewScreen } from './components/OverviewScreen';
import { StepWorkspace } from './components/StepWorkspace';
import { RomaDrawer } from './components/RomaDrawer';
import { StepPreSetup } from './components/StepPreSetup';
import { Phase1Steps } from './components/Phase1Steps';
import { Phase2Steps } from './components/Phase2Steps';
import { Phase3Steps } from './components/Phase3Steps';
import { Phase4Steps } from './components/Phase4Steps';

const STORAGE_SESSION_KEY = 'viva_ia_user_session_v1';
const STORAGE_DRAFT_PREFIX = 'viva_ia_prototype_draft_v5_';
const STORAGE_MEM_KEY = 'viva_ia_prototype_memory_v5';

function loadDraftForEmail(email: string): LessonDraft {
  try {
    const saved = localStorage.getItem(`${STORAGE_DRAFT_PREFIX}${email}`);
    if (saved) return JSON.parse(saved);
  } catch {
    // ignore
  }
  return createCleanLessonDraft();
}

export default function App() {
  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SESSION_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [screen, setScreen] = useState<'projects' | 'overview' | 'step'>('projects');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const isAdmin = Boolean(user?.isAdmin);

  const [savedTrainings, setSavedTrainings] = useState<CloudTrainingRecord[]>([]);
  const [activeTrainingId, setActiveTrainingId] = useState<string>(() => {
    try {
      return localStorage.getItem('viva_active_training_id') || crypto.randomUUID();
    } catch {
      return crypto.randomUUID();
    }
  });

  const [draft, setDraft] = useState<LessonDraft>(() =>
    user ? loadDraftForEmail(user.email) : createCleanLessonDraft()
  );

  const [memory, setMemory] = useState<LivingMemoryState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MEM_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_LIVING_MEMORY;
  });

  const [apiKey, setApiKey] = useState<string>(() => {
    try {
      return (
        localStorage.getItem('viva_gemini_api_key') ||
        (import.meta.env.VITE_GEMINI_API_KEY as string) ||
        ''
      );
    } catch {
      return (import.meta.env.VITE_GEMINI_API_KEY as string) || '';
    }
  });
  const [showApiModal, setShowApiModal] = useState(false);
  const [isPolishing, setIsPolishing] = useState(false);
  const [geminiMessage, setGeminiMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Restaura sessão ativa do Supabase automaticamente ao abrir
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      if (u && u.email) {
        const email = u.email.toLowerCase();
        const session: UserSession = {
          id: u.id,
          email,
          name: (u.user_metadata?.full_name as string) || email.split('@')[0],
          isAdmin: ADMIN_EMAILS.includes(email),
        };
        setUser(session);
        try {
          localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
        } catch {
          // ignore
        }
      }
    });
  }, []);

  // Carrega treinamentos da conta na nuvem (Supabase)
  useEffect(() => {
    if (!user || !isSupabaseConfigured) return;
    listUserTrainings(user.id).then((records) => {
      setSavedTrainings(records);
      if (records.length > 0 && !draft.topic.trim() && !draft.area.trim()) {
        setActiveTrainingId(records[0].id);
        setDraft(records[0].draft);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // Salva no localStorage + auto-save na nuvem (Supabase) com debounce suave
  useEffect(() => {
    if (!user) return;
    try {
      localStorage.setItem(`${STORAGE_DRAFT_PREFIX}${user.email}`, JSON.stringify(draft));
      localStorage.setItem('viva_active_training_id', activeTrainingId);
    } catch {
      // ignore
    }
    if (!isSupabaseConfigured) return;
    const hasContent = Boolean(draft.topic.trim() || draft.area.trim() || draft.romaInitialIntent.trim());
    if (!hasContent) return;

    const timer = setTimeout(() => {
      upsertUserTraining({
        id: activeTrainingId,
        userId: user.id,
        userEmail: user.email,
        draft,
      }).then((ok) => {
        if (ok) {
          listUserTrainings(user.id).then(setSavedTrainings);
        }
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [draft, user, activeTrainingId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MEM_KEY, JSON.stringify(memory));
    } catch {
      // ignore
    }
  }, [memory]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const updateDraft = (patch: Partial<LessonDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const blueprint = useMemo(
    () => generatePedagogicalBlueprint(draft, memory),
    [draft, memory]
  );

  const goToStep = (step: number) => {
    const maxStep = isAdmin ? 10 : 8;
    setCurrentStep(Math.max(0, Math.min(maxStep, step)));
    setScreen('step');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadClean = () => {
    const newId = crypto.randomUUID();
    setActiveTrainingId(newId);
    setDraft(createCleanLessonDraft());
    setMemory({ ...INITIAL_LIVING_MEMORY, quarantineQueue: [] });
    goToStep(0);
    showToast('Novo treinamento criado — pronto para começar do zero.');
  };

  const handleSelectTraining = (rec: CloudTrainingRecord) => {
    setActiveTrainingId(rec.id);
    setDraft(rec.draft);
    setScreen('overview');
  };

  const handleApplyImprovement = (imp: ImprovementSuggestion) => {
    updateDraft({
      improvements: draft.improvements.map((i) =>
        i.id === imp.id ? { ...i, status: 'aplicado' } : i
      ),
    });

    if (imp.targetScope === 'quarentena_base_viva') {
      setMemory((prev) => ({
        ...prev,
        quarantineQueue: prev.quarantineQueue.some((q) => q.id === imp.id)
          ? prev.quarantineQueue
          : [...prev.quarantineQueue, { ...imp, status: 'pendente' }],
      }));
      showToast('Enviado para a Quarentena T&D.');
    } else {
      showToast('Melhoria aplicada para a próxima turma!');
    }
  };

  const handleDismissImprovement = (impId: string) => {
    updateDraft({
      improvements: draft.improvements.map((i) =>
        i.id === impId ? { ...i, status: 'descartado' } : i
      ),
    });
  };

  const handleApproveQuarantine = (impId: string) => {
    const item = memory.quarantineQueue.find((q) => q.id === impId);
    if (!item) return;

    setMemory((prev) => {
      const nextScores = { ...prev.mechanicScores };
      let nextObjections = [...prev.validatedObjectionsBank];

      if (item.category === 'metodologia') {
        const mecId = blueprint.primaryMechanic.id;
        const curr = nextScores[mecId] || { score: 85, status: 'aplicado', applications: 1 };
        nextScores[mecId] = {
          score: Math.min(98, curr.score + 5),
          status: 'validado',
          applications: curr.applications + 1,
        };
      }

      if (item.category === 'objecao') {
        nextObjections = [
          ...nextObjections,
          {
            objection: item.detail.slice(0, 110),
            situation: 'Capturada ao vivo na Fase 4.',
            source: 'Fase 4 · Base Oficial',
          },
        ];
      }

      return {
        ...prev,
        version: prev.version + 1,
        appliedLessonsCount: prev.appliedLessonsCount + 1,
        mechanicScores: nextScores,
        validatedObjectionsBank: nextObjections,
        quarantineQueue: prev.quarantineQueue.filter((q) => q.id !== impId),
      };
    });

    showToast('Base Oficial atualizada!');
  };

  const handleRunGeminiPolish = async () => {
    if (!apiKey.trim()) {
      setShowApiModal(true);
      return;
    }
    setIsPolishing(true);
    setGeminiMessage(null);
    try {
      const result = await generateSlidesWithGeminiApi(apiKey, draft, blueprint);
      if (result && result.slides.length > 0) {
        updateDraft({
          aiGeneratedSlides: result.slides,
          ...(result.lessonContent ? { aiLessonContent: result.lessonContent } : {}),
          aiGeneratedActivity: result.activity,
          aiGeneratedTimeline: result.timeline,
          aiGeneratedFirstAction: result.firstPracticalAction,
        });
        setGeminiMessage(
          result.executiveSuggestion ||
            `${result.slides.length} slides, Plano de Aula, Atividade sob medida e Roteiro sincronizados com IA!`
        );
        showToast('PPT, Plano de Aula, Atividade e Roteiro gerados com IA!');
      } else {
        setGeminiMessage('A IA não retornou slides válidos. Tente novamente.');
      }
    } catch {
      setGeminiMessage('Não foi possível conectar na API do Gemini. Confira sua chave e tente novamente.');
    } finally {
      setIsPolishing(false);
    }
  };

  const handleGenerateDeepContent = async (guidance?: string) => {
    if (!apiKey.trim()) {
      setShowApiModal(true);
      return;
    }
    setIsPolishing(true);
    setGeminiMessage(null);
    try {
      const content = await generateDeepLessonContentWithGeminiApi(
        apiKey,
        draft,
        blueprint,
        guidance
      );
      if (content) {
        updateDraft({ aiLessonContent: content });
        setGeminiMessage(
          'Conteúdo aprofundado da aula pronto! Revise abaixo e, quando aprovar, clique em "Transformar em Slides".'
        );
        showToast('Conteúdo aprofundado da aula gerado!');
      } else {
        setGeminiMessage('Não foi possível gerar o conteúdo agora. Tente novamente.');
      }
    } catch {
      setGeminiMessage('Erro ao conectar na IA agora. Tente novamente em alguns segundos.');
    } finally {
      setIsPolishing(false);
    }
  };

  const handleRefineSlidesWithPrompt = async (
    instruction: string,
    target: 'all' | 'slides' | 'plan' | 'script' = 'all'
  ) => {
    if (!apiKey.trim()) {
      setShowApiModal(true);
      return;
    }
    setIsPolishing(true);
    setGeminiMessage(null);
    try {
      const currentSlides =
        draft.aiGeneratedSlides && draft.aiGeneratedSlides.length > 0
          ? draft.aiGeneratedSlides
          : blueprint.slides;
      const currentTimeline =
        draft.aiGeneratedTimeline && draft.aiGeneratedTimeline.length > 0
          ? draft.aiGeneratedTimeline
          : blueprint.timeline;
      const result = await refineAllMaterialsWithPromptGeminiApi(
        apiKey,
        draft,
        currentSlides,
        currentTimeline,
        instruction,
        target
      );
      if (result && result.slides.length > 0) {
        updateDraft({
          aiGeneratedSlides: result.slides,
          ...(result.timeline && result.timeline.length > 0
            ? { aiGeneratedTimeline: result.timeline }
            : {}),
        });
        setGeminiMessage(result.summary || 'Ajustes aplicados com sucesso!');
        showToast('Materiais atualizados com seu pedido!');
      } else {
        setGeminiMessage('Não foi possível aplicar o ajuste. Tente reformular em 1 frase.');
      }
    } catch {
      setGeminiMessage('Erro ao conectar na IA agora. Tente novamente em alguns segundos.');
    } finally {
      setIsPolishing(false);
    }
  };

  const handleLogin = (session: UserSession) => {
    try {
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
    } catch {
      // ignore
    }
    setUser(session);
    setDraft(loadDraftForEmail(session.email));
    setScreen('projects');
    setCurrentStep(1);
    showToast(
      session.isAdmin
        ? `Bem-vinda, ${session.name}! Acesso Admin (Fases 1 a 4) ativo.`
        : `Bem-vindo(a), ${session.name}!`
    );
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    try {
      localStorage.removeItem(STORAGE_SESSION_KEY);
    } catch {
      // ignore
    }
    setUser(null);
    setSavedTrainings([]);
    setScreen('projects');
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1A1A]">
      <AppHeader
        screen={screen}
        user={user}
        onLogout={handleLogout}
        onGoProjects={() => setScreen('projects')}
        blueprint={blueprint}
        isSimulationMode={draft.isSimulationMode}
        onOpenDrawer={() => setDrawerOpen(true)}
        onLoadClean={handleLoadClean}
        hasApiKey={Boolean(apiKey.trim())}
        onOpenApiModal={() => setShowApiModal(true)}
      />

      {/* Gaveta lateral sob demanda (Progressive Disclosure!) */}
      <RomaDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        draft={draft}
        blueprint={blueprint}
        memory={memory}
        onJumpToBox={goToStep}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#1A1A1A] px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#FC5B00]" />
          {toast}
        </div>
      )}

      {/* TELA 1 · MEUS TREINAMENTOS */}
      {screen === 'projects' && (
        <ProjectsScreen
          draft={draft}
          savedTrainings={savedTrainings}
          activeTrainingId={activeTrainingId}
          isAdmin={isAdmin}
          onOpenCurrent={() => setScreen('overview')}
          onSelectTraining={handleSelectTraining}
          onContinueStep={goToStep}
          onCreateNew={handleLoadClean}
        />
      )}

      {/* TELA 2 · VISÃO DO TREINAMENTO */}
      {screen === 'overview' && (
        <OverviewScreen
          draft={draft}
          isAdmin={isAdmin}
          onBack={() => setScreen('projects')}
          onOpenStep={goToStep}
        />
      )}

      {/* TELA 3 · WORKSPACE DA ETAPA (SIDEBAR + CONTEÚDO) */}
      {screen === 'step' && (
        <StepWorkspace
          currentStep={currentStep}
          draft={draft}
          isAdmin={isAdmin}
          onSelectStep={goToStep}
          onBackToOverview={() => setScreen('overview')}
          onSaveDraft={() => showToast('Rascunho salvo automaticamente!')}
        >
          {currentStep === 0 && (
            <StepPreSetup
              draft={draft}
              apiKey={apiKey}
              onUpdate={updateDraft}
              onBackToOverview={() => setScreen('projects')}
              onNext={() => goToStep(1)}
            />
          )}

          {(currentStep === 1 || currentStep === 2 || currentStep === 3) && (
            <Phase1Steps
              step={currentStep}
              draft={draft}
              blueprint={blueprint}
              memory={memory}
              apiKey={apiKey}
              onUpdate={updateDraft}
              onPrev={() => goToStep(currentStep - 1)}
              onNext={() => goToStep(currentStep + 1)}
            />
          )}

          {(currentStep === 4 || currentStep === 5 || currentStep === 6) && (
            <Phase2Steps
              step={currentStep}
              draft={draft}
              blueprint={blueprint}
              apiKey={apiKey}
              onUpdate={updateDraft}
              onPrev={() => goToStep(currentStep - 1)}
              onNext={() => goToStep(currentStep + 1)}
            />
          )}

          {(currentStep === 7 || currentStep === 8) && (
            <Phase3Steps
              step={currentStep}
              draft={draft}
              blueprint={blueprint}
              isAdmin={isAdmin}
              onUpdate={updateDraft}
              onPrev={() => goToStep(currentStep - 1)}
              onNext={() => {
                if (currentStep === 7) {
                  goToStep(8);
                  if (apiKey.trim()) {
                    void handleRunGeminiPolish();
                  }
                } else if (currentStep === 8 && !isAdmin) {
                  setScreen('overview');
                } else {
                  goToStep(currentStep + 1);
                }
              }}
              onRunGeminiPolish={handleRunGeminiPolish}
              onGenerateDeepContent={handleGenerateDeepContent}
              onRefineWithPrompt={handleRefineSlidesWithPrompt}
              isPolishing={isPolishing}
              geminiMessage={geminiMessage}
            />
          )}

          {(currentStep === 9 || currentStep === 10) && (
            <Phase4Steps
              step={currentStep}
              draft={draft}
              blueprint={blueprint}
              memory={memory}
              onUpdate={updateDraft}
              onApplyImprovement={handleApplyImprovement}
              onDismissImprovement={handleDismissImprovement}
              onApproveQuarantine={handleApproveQuarantine}
              onPrev={() => goToStep(currentStep - 1)}
              onNext={() => setScreen('overview')}
            />
          )}
        </StepWorkspace>
      )}

      {showApiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-display text-sm font-extrabold">
                <KeyRound className="h-4 w-4 text-[#FC5B00]" />
                Conectar IA Gemini (Opcional)
              </div>
              <button onClick={() => setShowApiModal(false)} className="text-[#75767A]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#66676B]">
              Conecte uma chave gratuita do Google Gemini para a IA redigir slides completos e apresentáveis além do que você digitou.{' '}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#C84500] underline"
              >
                Pegar chave gratuita no Google AI Studio →
              </a>
            </p>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Cole sua chave (AIza...)"
              className="mt-3 w-full rounded-2xl border border-black/15 bg-[#FAF8F5] px-3.5 py-2.5 text-xs focus:border-[#C84500] focus:outline-none"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setApiKey('');
                  try {
                    localStorage.removeItem('viva_gemini_api_key');
                  } catch {
                    // ignore
                  }
                  setShowApiModal(false);
                }}
                className="cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold text-[#66676B]"
              >
                Usar modo local
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.setItem('viva_gemini_api_key', apiKey.trim());
                  } catch {
                    // ignore
                  }
                  setShowApiModal(false);
                  if (apiKey.trim()) showToast('Chave conectada! Agora clique em "Gerar slides com IA".');
                }}
                className="cursor-pointer rounded-xl bg-[#C84500] px-4 py-2 text-xs font-bold text-white hover:bg-[#A83900]"
              >
                Salvar chave
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
