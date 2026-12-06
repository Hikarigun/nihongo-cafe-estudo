import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  UserCheck,
  BookOpen,
  Brain,
  Layers,
  Coffee,
  FileText,
  Gauge,
  Languages,
  Flame,
} from 'lucide-react';
import { DisplayMode, ModuleId, NavTab, SelfIntroProfile, UserProgress } from './types';
import { Dashboard } from './components/Dashboard';
import { SelfIntroBuilder } from './components/SelfIntroBuilder';
import { LessonHub } from './components/LessonHub';
import { ExerciseCenter } from './components/ExerciseCenter';
import { Flashcards } from './components/Flashcards';
import { CafeSimulator } from './components/CafeSimulator';
import { CheatSheet } from './components/CheatSheet';
import { stopSpeaking } from './utils/speech';

const STORAGE_PROGRESS_KEY = 'nihongo_cafe_progress_v1';
const STORAGE_PROFILE_KEY = 'nihongo_cafe_profile_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedChecklistIds: [],
  masteredVocabIds: [],
  correctQuizIds: [],
  wrongQuizIds: [],
  completedBuilderIds: [],
  completedQuestionDrillIds: [],
  completedScenarios: {},
  xp: 0,
};

const DEFAULT_PROFILE: SelfIntroProfile = {
  nameRomaji: 'Lucas',
  nameKatakana: 'ルーカス',
  age: 20,
  city: 'サンパウロ',
  occupationType: 'student',
  majorOrJobJp: 'コンピュータ科学',
  majorOrJobKana: 'コンピュータかがく',
  majorOrJobPt: 'Ciência da Computação',
  favJpFood: 'ラーメン',
  dislikeJpFood: '納豆',
  favDrink: 'コーヒー',
  breakfastHabit: 'bread',
  wakeTime: '7',
  sleepTime: '23',
  mainHobby: 'アニメとマンガ',
  specificHobby: 'ワンピース',
  dayOffActivity: 'うちでゆっくりします',
  dayOffFrequency: 'たいてい',
  inviteActivity: 'ブラジル料理を食べに行きませんか？',
};

const NAV_ITEMS: { id: NavTab; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Plano 1 Dia', shortLabel: 'Início', icon: LayoutDashboard },
  { id: 'self-intro', label: 'Minha Apresentação', shortLabel: 'Eu', icon: UserCheck },
  { id: 'lessons', label: 'Lições (0, 5, 9–12)', shortLabel: 'Lições', icon: BookOpen },
  { id: 'exercises', label: 'Exercícios', shortLabel: 'Treino', icon: Brain },
  { id: 'simulator', label: 'Nihongo Café', shortLabel: 'Café', icon: Coffee },
  { id: 'flashcards', label: 'Flashcards', shortLabel: 'Cards', icon: Layers },
  { id: 'cheatsheet', label: 'Cola de Bolso', shortLabel: 'Cola', icon: FileText },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedModule, setSelectedModule] = useState<ModuleId>('m0');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('furigana-romaji');
  const [speechRate, setSpeechRate] = useState<number>(0.92);

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROGRESS_KEY);
      return saved ? { ...DEFAULT_PROGRESS, ...JSON.parse(saved) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const [profile, setProfile] = useState<SelfIntroProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROFILE_KEY);
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  const handleNavigate = (tab: NavTab, moduleId?: ModuleId) => {
    stopSpeaking();
    setActiveTab(tab);
    if (moduleId) setSelectedModule(moduleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleChecklist = (taskId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChecklistIds.includes(taskId);
      return {
        ...prev,
        completedChecklistIds: exists
          ? prev.completedChecklistIds.filter((id) => id !== taskId)
          : [...prev.completedChecklistIds, taskId],
        xp: exists ? prev.xp : prev.xp + 15,
      };
    });
  };

  const handleToggleMasteredVocab = (vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredVocabIds.includes(vocabId);
      return {
        ...prev,
        masteredVocabIds: exists
          ? prev.masteredVocabIds.filter((id) => id !== vocabId)
          : [...prev.masteredVocabIds, vocabId],
        xp: exists ? prev.xp : prev.xp + 5,
      };
    });
  };

  const handleMarkMasteredVocab = (vocabId: string) => {
    setProgress((prev) => {
      if (prev.masteredVocabIds.includes(vocabId)) return prev;
      return {
        ...prev,
        masteredVocabIds: [...prev.masteredVocabIds, vocabId],
      };
    });
  };

  const handleRecordQuizResult = (questionId: string, correct: boolean) => {
    setProgress((prev) => {
      const nextCorrect = correct
        ? Array.from(new Set([...prev.correctQuizIds, questionId]))
        : prev.correctQuizIds;
      const nextWrong = correct
        ? prev.wrongQuizIds.filter((id) => id !== questionId)
        : Array.from(new Set([...prev.wrongQuizIds, questionId]));
      return {
        ...prev,
        correctQuizIds: nextCorrect,
        wrongQuizIds: nextWrong,
        xp: prev.xp + (correct ? 10 : 2),
      };
    });
  };

  const handleCompleteBuilder = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      completedBuilderIds: Array.from(new Set([...prev.completedBuilderIds, id])),
      xp: prev.xp + 15,
    }));
  };

  const handleCompleteQuestionDrill = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      completedQuestionDrillIds: Array.from(new Set([...prev.completedQuestionDrillIds, id])),
      xp: prev.xp + 12,
    }));
  };

  const handleFinishScenario = (scenarioId: string, scorePct: number) => {
    setProgress((prev) => ({
      ...prev,
      completedScenarios: {
        ...prev.completedScenarios,
        [scenarioId]: Math.max(prev.completedScenarios[scenarioId] ?? 0, scorePct),
      },
      xp: prev.xp + 35,
    }));
  };

  const handleAddXp = (amount: number) => {
    setProgress((prev) => ({ ...prev, xp: prev.xp + amount }));
  };

  const cycleDisplayMode = () => {
    setDisplayMode((m) =>
      m === 'furigana-romaji' ? 'furigana' : m === 'furigana' ? 'kanji-only' : 'furigana-romaji'
    );
  };

  const displayModeLabel =
    displayMode === 'furigana-romaji'
      ? 'Kana + Rōmaji'
      : displayMode === 'furigana'
      ? 'Só Kana'
      : 'Desafio Kanji';

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1B18] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-[#E8DFD3] px-4 py-5 justify-between z-30">
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-3 px-2 text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#C84B31] text-white font-jp font-extrabold text-xl flex items-center justify-center shadow-xs">
              茶
            </div>
            <div>
              <p className="font-extrabold text-sm leading-tight text-[#1E1B18]">Nihongo Café</p>
              <p className="text-[11px] font-semibold text-[#6E6259]">Estudo Definitivo IsF</p>
            </div>
          </button>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#231F1D] text-white shadow-xs'
                      : 'text-[#4A433D] hover:bg-[#FAF7F2] hover:text-[#C84B31]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="text-[#5C534B]">Seu Progresso</span>
            <span className="inline-flex items-center gap-1 text-[#C84B31]">
              <Flame className="w-3.5 h-3.5" /> {progress.xp} XP
            </span>
          </div>
          <p className="text-[11px] text-[#6E6259] leading-snug">
            Dica: fale TODAS as frases em voz alta hoje para destravar amanhã com os 2 japoneses!
          </p>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-8">
        {/* Sticky Top Utility Bar */}
        <header className="no-print sticky top-0 z-20 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8DFD3] px-4 sm:px-6 py-3">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 lg:hidden">
              <div className="w-8 h-8 rounded-xl bg-[#C84B31] text-white font-jp font-extrabold text-sm flex items-center justify-center">
                茶
              </div>
              <span className="font-extrabold text-sm text-[#1E1B18]">Nihongo Café</span>
            </div>

            <div className="hidden lg:block text-xs font-semibold text-[#6E6259]">
              Irodori 入門 (Lições 05, 09, 10, 11, 12) + Autoapresentação & Sobrevivência
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cycleDisplayMode}
                title="Alternar exibição de leitura (Kana + Rōmaji / Só Kana / Desafio Kanji)"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-[#E8DFD3] hover:border-[#C84B31] text-xs font-bold text-[#4A433D] transition cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-[#C84B31]" />
                <span>{displayModeLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setSpeechRate((r) => (r < 0.85 ? 0.95 : 0.72))}
                title="Alternar velocidade do áudio japonês"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-[#E8DFD3] hover:border-[#C84B31] text-xs font-bold text-[#4A433D] transition cursor-pointer"
              >
                <Gauge className="w-3.5 h-3.5 text-[#2B5B84]" />
                <span>{speechRate < 0.85 ? '0.7x Lento' : '1.0x Normal'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
          <div className="max-w-5xl mx-auto">
            {activeTab === 'dashboard' && (
              <Dashboard
                progress={progress}
                onToggleChecklist={handleToggleChecklist}
                onNavigate={handleNavigate}
              />
            )}
            {activeTab === 'self-intro' && (
              <SelfIntroBuilder
                profile={profile}
                onChange={setProfile}
                displayMode={displayMode}
                speechRate={speechRate}
              />
            )}
            {activeTab === 'lessons' && (
              <LessonHub
                selectedModule={selectedModule}
                onSelectModule={setSelectedModule}
                displayMode={displayMode}
                speechRate={speechRate}
                masteredVocabIds={progress.masteredVocabIds}
                onToggleMasteredVocab={handleToggleMasteredVocab}
              />
            )}
            {activeTab === 'exercises' && (
              <ExerciseCenter
                displayMode={displayMode}
                speechRate={speechRate}
                progress={progress}
                onRecordQuizResult={handleRecordQuizResult}
                onCompleteBuilder={handleCompleteBuilder}
                onCompleteQuestionDrill={handleCompleteQuestionDrill}
                onAddXp={handleAddXp}
              />
            )}
            {activeTab === 'simulator' && (
              <CafeSimulator
                displayMode={displayMode}
                speechRate={speechRate}
                userNameKatakana={profile.nameKatakana}
                completedScenarios={progress.completedScenarios}
                onFinishScenario={handleFinishScenario}
                onAddXp={handleAddXp}
              />
            )}
            {activeTab === 'flashcards' && (
              <Flashcards
                displayMode={displayMode}
                speechRate={speechRate}
                masteredVocabIds={progress.masteredVocabIds}
                onMarkMastered={handleMarkMasteredVocab}
                onAddXp={handleAddXp}
              />
            )}
            {activeTab === 'cheatsheet' && (
              <CheatSheet displayMode={displayMode} speechRate={speechRate} />
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E8DFD3] px-1 py-1.5">
        <div className="grid grid-cols-7 gap-0.5 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold transition cursor-pointer ${
                  active ? 'text-[#C84B31] bg-[#FDF1EE]' : 'text-[#6E6259]'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
