import React, { useMemo, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  Shuffle,
  Puzzle,
  HelpCircle,
  Headphones,
  FileSearch,
  Sparkles,
  ArrowRight,
  Flame,
  Eye,
  EyeOff,
} from 'lucide-react';
import { DisplayMode, ModuleId, UserProgress } from '../types';
import { ALL_LESSONS } from '../data';
import {
  QUESTION_DRILLS,
  QUIZ_QUESTIONS,
  READING_CASES,
  SENTENCE_BUILDERS,
} from '../data/exercises';
import {
  DrillCategory,
  GeneratedDrill,
  generateNumberDrill,
} from '../utils/japaneseHelpers';
import { speakJp } from '../utils/speech';
import { JapaneseText } from './JapaneseText';

interface ExerciseCenterProps {
  displayMode: DisplayMode;
  speechRate: number;
  progress: UserProgress;
  onRecordQuizResult: (questionId: string, correct: boolean) => void;
  onCompleteBuilder: (id: string) => void;
  onCompleteQuestionDrill: (id: string) => void;
  onAddXp: (amount: number) => void;
}

type ExerciseTab = 'quiz' | 'builder' | 'ask-back' | 'numbers' | 'reading';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const ExerciseCenter: React.FC<ExerciseCenterProps> = ({
  displayMode,
  speechRate,
  progress,
  onRecordQuizResult,
  onCompleteBuilder,
  onCompleteQuestionDrill,
  onAddXp,
}) => {
  const [activeTab, setActiveTab] = useState<ExerciseTab>('quiz');

  // --- QUIZ STATE ---
  const [quizModule, setQuizModule] = useState<ModuleId | 'all' | 'wrong'>('all');
  const [quizOrder, setQuizOrder] = useState<string[]>(() => QUIZ_QUESTIONS.map((q) => q.id));
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const filteredQuizzes = useMemo(() => {
    const byId = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));
    const ordered = quizOrder.map((id) => byId.get(id)!).filter(Boolean);
    if (quizModule === 'all') return ordered;
    if (quizModule === 'wrong') {
      return ordered.filter((q) => progress.wrongQuizIds.includes(q.id));
    }
    return ordered.filter((q) => q.moduleId === quizModule);
  }, [quizModule, quizOrder, progress.wrongQuizIds]);

  const currentQuiz = filteredQuizzes[quizIdx] ?? filteredQuizzes[0];

  const handleSelectQuizOption = (idx: number) => {
    if (selectedOpt !== null || !currentQuiz) return;
    setSelectedOpt(idx);
    const isCorrect = idx === currentQuiz.correctIndex;
    onRecordQuizResult(currentQuiz.id, isCorrect);
  };

  const handleNextQuiz = () => {
    setSelectedOpt(null);
    setQuizIdx((prev) => (prev + 1 < filteredQuizzes.length ? prev + 1 : 0));
  };

  const handleShuffleQuiz = () => {
    setQuizOrder(shuffleArray(QUIZ_QUESTIONS.map((q) => q.id)));
    setQuizIdx(0);
    setSelectedOpt(null);
  };

  // --- SENTENCE BUILDER STATE ---
  const [builderModule, setBuilderModule] = useState<ModuleId | 'all'>('all');
  const [builderIdx, setBuilderIdx] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [builderChecked, setBuilderChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showBuilderHint, setShowBuilderHint] = useState(false);

  const filteredBuilders = useMemo(
    () =>
      builderModule === 'all'
        ? SENTENCE_BUILDERS
        : SENTENCE_BUILDERS.filter((b) => b.moduleId === builderModule),
    [builderModule]
  );

  const currentBuilder = filteredBuilders[builderIdx] ?? filteredBuilders[0];

  const scrambledChunks = useMemo(() => {
    if (!currentBuilder) return [];
    // deterministic-ish shuffle per builder id
    const indexed = currentBuilder.chunks.map((text, idx) => ({ text, origIdx: idx }));
    // simple seeded swap so it doesn't match original order
    const copy = [...indexed];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (currentBuilder.id.charCodeAt(i % currentBuilder.id.length) + i * 7) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.every((c, i) => c.origIdx === i) && copy.length > 1) {
      [copy[0], copy[1]] = [copy[1], copy[0]];
    }
    return copy;
  }, [currentBuilder]);

  const handleToggleChunk = (scrambledIdx: number) => {
    if (builderChecked === 'correct') return;
    setBuilderChecked('idle');
    if (pickedIndices.includes(scrambledIdx)) {
      setPickedIndices((prev) => prev.filter((i) => i !== scrambledIdx));
    } else {
      setPickedIndices((prev) => [...prev, scrambledIdx]);
    }
  };

  const handleCheckBuilder = () => {
    if (!currentBuilder) return;
    const built = pickedIndices.map((si) => scrambledChunks[si].text).join('');
    const target = currentBuilder.chunks.join('');
    if (built === target) {
      setBuilderChecked('correct');
      onCompleteBuilder(currentBuilder.id);
      speakJp(currentBuilder.fullKana, { rate: speechRate });
    } else {
      setBuilderChecked('wrong');
    }
  };

  const handleResetBuilder = (nextIdx?: number) => {
    setPickedIndices([]);
    setBuilderChecked('idle');
    setShowBuilderHint(false);
    if (typeof nextIdx === 'number') setBuilderIdx(nextIdx);
  };

  // --- ASK BACK (QUESTION DRILL) STATE ---
  const [qdIdx, setQdIdx] = useState(0);
  const [qdSelected, setQdSelected] = useState<number | null>(null);
  const currentQd = QUESTION_DRILLS[qdIdx] ?? QUESTION_DRILLS[0];

  // --- INFINITE NUMBERS & LISTENING DRILL STATE ---
  const [drillCat, setDrillCat] = useState<DrillCategory>('misto');
  const [listenOnly, setListenOnly] = useState(true);
  const [drill, setDrill] = useState<GeneratedDrill>(() => generateNumberDrill('misto'));
  const [drillSelected, setDrillSelected] = useState<number | null>(null);
  const [drillStreak, setDrillStreak] = useState(0);

  const loadNewDrill = (cat: DrillCategory = drillCat) => {
    const next = generateNumberDrill(cat);
    setDrill(next);
    setDrillSelected(null);
    speakJp(next.audioText, { rate: speechRate });
  };

  const handleAnswerDrill = (idx: number) => {
    if (drillSelected !== null) return;
    setDrillSelected(idx);
    if (idx === drill.correctIndex) {
      setDrillStreak((s) => s + 1);
      onAddXp(6);
    } else {
      setDrillStreak(0);
    }
  };

  // --- READING CASES STATE ---
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});

  return (
    <div className="space-y-5">
      {/* Header & Exercise Mode Tabs */}
      <div className="rounded-3xl bg-white border border-[#E8DFD3] p-5 shadow-xs space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2F6F4E] uppercase tracking-wider">
            <Brain className="w-4 h-4" /> Arena de Treino Intensivo
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E1B18] mt-0.5">
            Central de Exercícios ({QUIZ_QUESTIONS.length + SENTENCE_BUILDERS.length + QUESTION_DRILLS.length}+ questões + Drills Infinitos)
          </h1>
          <p className="text-xs sm:text-sm text-[#6E6259] mt-1">
            Alterne entre os 5 modos abaixo para treinar gramática, partículas, montagem de frases, <strong>fazer perguntas</strong>, escuta de números e leitura real!
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'quiz' as ExerciseTab, label: `Quiz (${QUIZ_QUESTIONS.length})`, icon: Brain },
            {
              id: 'builder' as ExerciseTab,
              label: `Monte a Frase (${SENTENCE_BUILDERS.length})`,
              icon: Puzzle,
            },
            {
              id: 'ask-back' as ExerciseTab,
              label: `Pergunte de Volta! (${QUESTION_DRILLS.length})`,
              icon: HelpCircle,
            },
            {
              id: 'numbers' as ExerciseTab,
              label: 'Escuta & Números ∞',
              icon: Headphones,
            },
            {
              id: 'reading' as ExerciseTab,
              label: `Leitura Real (${READING_CASES.length})`,
              icon: FileSearch,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#231F1D] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#4A433D] hover:bg-[#EFE7DC]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= MODE 1: QUIZ ================= */}
      {activeTab === 'quiz' && (
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setQuizModule('all');
                setQuizIdx(0);
                setSelectedOpt(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                quizModule === 'all'
                  ? 'bg-[#231F1D] text-white border-[#231F1D]'
                  : 'bg-white text-[#4A433D] border-[#E8DFD3]'
              }`}
            >
              Todas ({QUIZ_QUESTIONS.length})
            </button>
            {ALL_LESSONS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setQuizModule(m.id);
                  setQuizIdx(0);
                  setSelectedOpt(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  quizModule === m.id
                    ? 'text-white border-transparent'
                    : 'bg-white text-[#4A433D] border-[#E8DFD3]'
                }`}
                style={quizModule === m.id ? { backgroundColor: m.color } : undefined}
              >
                {m.shortLabel}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setQuizModule('wrong');
                setQuizIdx(0);
                setSelectedOpt(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                quizModule === 'wrong'
                  ? 'bg-[#C84B31] text-white border-[#C84B31]'
                  : 'bg-[#FDF1EE] text-[#C84B31] border-[#F2C3B8]'
              }`}
            >
              Revisar Erros ({progress.wrongQuizIds.length})
            </button>
            <button
              type="button"
              onClick={handleShuffleQuiz}
              className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#E8DFD3] hover:border-[#C84B31] cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" /> Embaralhar
            </button>
          </div>

          {currentQuiz ? (
            <div className="rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E8DFD3] text-[#5C534B] uppercase">
                  {currentQuiz.category} • Questão {quizIdx + 1} / {filteredQuizzes.length}
                </span>
                <span className="font-bold text-[#2F6F4E]">
                  Acertadas: {progress.correctQuizIds.length}/{QUIZ_QUESTIONS.length}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="text-base sm:text-lg font-extrabold text-[#1E1B18] leading-snug">
                  {currentQuiz.prompt}
                </h2>
                {currentQuiz.jpContext && (
                  <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-jp text-lg font-bold text-[#1E1B18]">
                        {currentQuiz.jpContext}
                      </p>
                      {displayMode !== 'kanji-only' && currentQuiz.kanaContext && (
                        <p className="font-jp text-xs text-[#6E6259] mt-0.5">
                          {currentQuiz.kanaContext}
                        </p>
                      )}
                    </div>
                    {currentQuiz.audioText && (
                      <button
                        type="button"
                        onClick={() => speakJp(currentQuiz.audioText!, { rate: speechRate })}
                        className="shrink-0 w-10 h-10 rounded-full bg-[#C84B31] hover:bg-[#B23E26] text-white flex items-center justify-center cursor-pointer"
                        title="Ouvir frase"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                {currentQuiz.options.map((opt, idx) => {
                  const answered = selectedOpt !== null;
                  const isCorrect = idx === currentQuiz.correctIndex;
                  const isPicked = idx === selectedOpt;

                  let style =
                    'bg-[#FAF7F2] border-[#E8DFD3] hover:border-[#C84B31] text-[#1E1B18]';
                  if (answered) {
                    if (isCorrect) {
                      style = 'bg-[#EDF7F1] border-[#2F6F4E] text-[#14532D] ring-1 ring-[#2F6F4E]';
                    } else if (isPicked && !isCorrect) {
                      style = 'bg-[#FDF1EE] border-[#C84B31] text-[#7F1D1D]';
                    } else {
                      style = 'bg-[#FAF7F2] border-[#E8DFD3] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <div>
                        <p className="font-jp font-bold text-sm sm:text-base">{opt.label}</p>
                        {displayMode !== 'kanji-only' && opt.kana && (
                          <p className="font-jp text-xs opacity-80 mt-0.5">{opt.kana}</p>
                        )}
                        {displayMode === 'furigana-romaji' && opt.romaji && (
                          <p className="text-xs italic opacity-75">{opt.romaji}</p>
                        )}
                        {answered && opt.pt && (
                          <p className="text-xs font-medium mt-1 opacity-90">{opt.pt}</p>
                        )}
                      </div>
                      {answered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-[#2F6F4E] shrink-0" />
                      )}
                      {answered && isPicked && !isCorrect && (
                        <XCircle className="w-5 h-5 text-[#C84B31] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div
                  className={`rounded-2xl p-4 border space-y-3 ${
                    selectedOpt === currentQuiz.correctIndex
                      ? 'bg-[#EDF7F1] border-[#A3D2B6]'
                      : 'bg-[#FEF6EB] border-[#F5CBA7]'
                  }`}
                >
                  <p className="text-sm font-extrabold text-[#1E1B18]">
                    {selectedOpt === currentQuiz.correctIndex
                      ? '✅ Exato! (+10 XP)'
                      : '💡 Quase! Guarde essa regra:'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#3A342E] leading-relaxed">
                    {currentQuiz.explanation}
                  </p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextQuiz}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#231F1D] hover:bg-[#3A332F] text-white text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      Próxima Questão <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl bg-white border border-[#E8DFD3] p-8 text-center space-y-2">
              <Sparkles className="w-9 h-9 text-[#2F6F4E] mx-auto" />
              <p className="font-extrabold text-lg">Nenhum erro pendente para revisar!</p>
              <p className="text-sm text-[#6E6259]">
                Você zerou sua lista de revisão. Volte para "Todas" para continuar praticando!
              </p>
            </div>
          )}
        </div>
      )}

      {/* ================= MODE 2: SENTENCE BUILDER ================= */}
      {activeTab === 'builder' && currentBuilder && (
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setBuilderModule('all');
                handleResetBuilder(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                builderModule === 'all'
                  ? 'bg-[#231F1D] text-white border-[#231F1D]'
                  : 'bg-white text-[#4A433D] border-[#E8DFD3]'
              }`}
            >
              Todas ({SENTENCE_BUILDERS.length})
            </button>
            {ALL_LESSONS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setBuilderModule(m.id);
                  handleResetBuilder(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  builderModule === m.id
                    ? 'text-white border-transparent'
                    : 'bg-white text-[#4A433D] border-[#E8DFD3]'
                }`}
                style={builderModule === m.id ? { backgroundColor: m.color } : undefined}
              >
                {m.shortLabel}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                  currentBuilder.direction === 'perguntar'
                    ? 'bg-[#EEF4FA] text-[#2B5B84]'
                    : 'bg-[#EDF7F1] text-[#2F6F4E]'
                }`}
              >
                {currentBuilder.direction === 'perguntar'
                  ? '❓ Treino de PERGUNTAR'
                  : '💬 Treino de RESPONDER'}
              </span>
              <span className="text-xs font-bold text-[#6E6259]">
                Frase {builderIdx + 1} / {filteredBuilders.length}
              </span>
            </div>

            <div>
              <p className="text-xs uppercase font-bold tracking-wider text-[#8C7E72]">
                Monte em japonês:
              </p>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1E1B18] mt-1">
                “{currentBuilder.promptPt}”
              </h2>
            </div>

            {/* Answer Zone */}
            <div className="min-h-[76px] rounded-2xl bg-[#FAF7F2] border-2 border-dashed border-[#D8CFC3] p-3.5 flex flex-wrap items-center gap-2">
              {pickedIndices.length === 0 ? (
                <span className="text-xs text-[#8C7E72]">
                  Clique nos blocos abaixo na ordem correta...
                </span>
              ) : (
                pickedIndices.map((si) => (
                  <button
                    key={si}
                    type="button"
                    onClick={() => handleToggleChunk(si)}
                    className="font-jp px-3.5 py-2 rounded-xl bg-[#231F1D] text-white text-sm sm:text-base font-bold shadow-xs hover:bg-[#C84B31] transition cursor-pointer"
                  >
                    {scrambledChunks[si].text}
                  </button>
                ))
              )}
            </div>

            {/* Bank of Scrambled Chunks */}
            <div className="flex flex-wrap gap-2">
              {scrambledChunks.map((chunk, idx) => {
                const used = pickedIndices.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={used}
                    onClick={() => handleToggleChunk(idx)}
                    className={`font-jp px-3.5 py-2.5 rounded-xl border-2 text-sm sm:text-base font-bold transition cursor-pointer ${
                      used
                        ? 'bg-[#F0EAE1] border-transparent text-transparent select-none cursor-default'
                        : 'bg-white border-[#DFD5C8] hover:border-[#C84B31] text-[#1E1B18] shadow-xs'
                    }`}
                  >
                    {chunk.text}
                  </button>
                );
              })}
            </div>

            {showBuilderHint && (
              <p className="text-xs text-[#B45309] bg-[#FEF6EB] border border-[#F5CBA7] rounded-xl p-3">
                💡 <strong>Dica:</strong> {currentBuilder.hint}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                disabled={pickedIndices.length !== scrambledChunks.length}
                onClick={handleCheckBuilder}
                className="px-5 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#B23E26] disabled:opacity-40 text-white text-sm font-bold transition cursor-pointer disabled:cursor-not-allowed"
              >
                Verificar Frase
              </button>
              <button
                type="button"
                onClick={() => handleResetBuilder()}
                className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#DFD5C8] text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Limpar
              </button>
              <button
                type="button"
                onClick={() => setShowBuilderHint((v) => !v)}
                className="px-3.5 py-2.5 rounded-xl bg-[#FEF6EB] text-[#B45309] text-xs font-bold cursor-pointer"
              >
                {showBuilderHint ? 'Ocultar Dica' : 'Ver Dica'}
              </button>
            </div>

            {builderChecked === 'wrong' && (
              <div className="rounded-2xl bg-[#FDF1EE] border border-[#F2C3B8] p-4 text-xs sm:text-sm text-[#8F2D18]">
                ❌ Quase! Clique nos blocos acima para remover e tentar outra ordem. Lembre: o verbo ou 「ですか？」 vai sempre no final!
              </div>
            )}

            {builderChecked === 'correct' && (
              <div className="rounded-2xl bg-[#EDF7F1] border border-[#A3D2B6] p-4 space-y-3">
                <p className="text-sm font-extrabold text-[#2F6F4E]">
                  ✅ Frase perfeita! (+15 XP) — Repita em voz alta!
                </p>
                <JapaneseText
                  jp={currentBuilder.chunks.join('')}
                  kana={currentBuilder.fullKana}
                  romaji={currentBuilder.fullRomaji}
                  pt={currentBuilder.explanation}
                  displayMode={displayMode}
                  speechRate={speechRate}
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      handleResetBuilder(
                        builderIdx + 1 < filteredBuilders.length ? builderIdx + 1 : 0
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#231F1D] text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    Próxima Frase <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= MODE 3: ASK BACK (PERGUNTE DE VOLTA!) ================= */}
      {activeTab === 'ask-back' && currentQd && (
        <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#EEF4FA] text-[#2B5B84]">
              ❓ Vire o Jogo! • Cenário {qdIdx + 1} / {QUESTION_DRILLS.length}
            </span>
            <span className="text-xs font-bold text-[#6E6259]">
              Dominados: {progress.completedQuestionDrillIds.length}/{QUESTION_DRILLS.length}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-4 space-y-1.5">
            <p className="text-xs font-bold uppercase text-[#8C7E72]">Situação no Nihongo Café:</p>
            <p className="text-sm text-[#4A433D]">{currentQd.situationPt}</p>
            <p className="text-base sm:text-lg font-extrabold text-[#C84B31] pt-1">
              🎯 Sua missão: {currentQd.goalPt}
            </p>
          </div>

          <div className="space-y-2.5">
            {currentQd.options.map((opt, idx) => {
              const answered = qdSelected !== null;
              const isCorrect = idx === currentQd.correctIndex;
              const isPicked = idx === qdSelected;

              let style = 'bg-[#FAF7F2] border-[#E8DFD3] hover:border-[#2B5B84]';
              if (answered) {
                if (isCorrect) style = 'bg-[#EDF7F1] border-[#2F6F4E] ring-1 ring-[#2F6F4E]';
                else if (isPicked) style = 'bg-[#FDF1EE] border-[#C84B31]';
                else style = 'bg-[#FAF7F2] border-[#E8DFD3] opacity-55';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    setQdSelected(idx);
                    if (isCorrect) {
                      onCompleteQuestionDrill(currentQd.id);
                      speakJp(opt.kana, { rate: speechRate });
                    }
                  }}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition cursor-pointer disabled:cursor-default ${style}`}
                >
                  <p className="font-jp font-bold text-sm sm:text-base text-[#1E1B18]">{opt.jp}</p>
                  {displayMode !== 'kanji-only' && (
                    <p className="font-jp text-xs text-[#6E6259] mt-0.5">{opt.kana}</p>
                  )}
                  {displayMode === 'furigana-romaji' && (
                    <p className="text-xs italic text-[#8C7E72]">{opt.romaji}</p>
                  )}
                </button>
              );
            })}
          </div>

          {qdSelected !== null && (
            <div className="rounded-2xl bg-[#EEF4FA] border border-[#CFE0F0] p-4 space-y-3">
              <p className="text-sm font-extrabold text-[#1E1B18]">
                {qdSelected === currentQd.correctIndex
                  ? '✅ Excelente pergunta! (+12 XP)'
                  : '💡 Veja a pergunta natural correta acima!'}
              </p>
              <p className="text-xs sm:text-sm text-[#3A342E]">{currentQd.explanation}</p>
              <div className="rounded-xl bg-white p-3 border border-[#D8E7F5]">
                <p className="text-[11px] font-bold uppercase text-[#2B5B84] mb-1.5">
                  💬 Como o convidado japonês responderia:
                </p>
                <JapaneseText
                  jp={currentQd.expectedReply.jp}
                  kana={currentQd.expectedReply.kana}
                  romaji={currentQd.expectedReply.romaji}
                  pt={currentQd.expectedReply.pt}
                  displayMode={displayMode}
                  speechRate={speechRate}
                  size="sm"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setQdSelected(null);
                    setQdIdx((prev) => (prev + 1 < QUESTION_DRILLS.length ? prev + 1 : 0));
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#231F1D] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Próximo Cenário <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= MODE 4: INFINITE NUMBERS & LISTENING DRILL ================= */}
      {activeTab === 'numbers' && (
        <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-[#1E1B18]">
                🎧 Treino Infinito: Horas, Datas, Dias da Semana & Idades
              </h2>
              <p className="text-xs text-[#6E6259]">
                Treina intensamente as leituras irregulares (よじ・しちじ・くじ・ついたち・はつか・はたち)!
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF6EB] border border-[#F5CBA7] text-[#B45309] text-xs font-extrabold">
              <Flame className="w-3.5 h-3.5" /> Sequência: {drillStreak}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'misto', label: 'Misto ∞' },
                { id: 'horas', label: 'Horas 12h/24h' },
                { id: 'datas', label: 'Meses & Dias 1–31' },
                { id: 'semana', label: 'Dias da Semana' },
                { id: 'idades', label: 'Idades (〜歳)' },
              ] as { id: DrillCategory; label: string }[]
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setDrillCat(c.id);
                  loadNewDrill(c.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  drillCat === c.id
                    ? 'bg-[#C84B31] text-white border-[#C84B31]'
                    : 'bg-[#FAF7F2] text-[#4A433D] border-[#E8DFD3]'
                }`}
              >
                {c.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setListenOnly((v) => !v)}
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#EEF4FA] text-[#2B5B84] cursor-pointer"
            >
              {listenOnly ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {listenOnly ? 'Escuta Pura (Sem Texto)' : 'Com Texto Visível'}
            </button>
          </div>

          {/* Listening Box */}
          <div className="rounded-2xl bg-[#231F1D] text-white p-6 text-center space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F8A58E]">
              {drill.category}
            </span>
            {!listenOnly || drillSelected !== null ? (
              <div>
                <p className="font-jp text-3xl sm:text-4xl font-extrabold">{drill.questionDisplay}</p>
                {drillSelected !== null && (
                  <p className="font-jp text-sm text-[#F8A58E] mt-1">
                    {drill.correctKana} ({drill.correctRomaji})
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-white/80 py-2">
                Clique abaixo para ouvir em japonês e identifique o valor correto!
              </p>
            )}
            <div className="flex justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => speakJp(drill.audioText, { rate: speechRate })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#B23E26] text-white text-sm font-bold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Ouvir
              </button>
              <button
                type="button"
                onClick={() => speakJp(drill.audioText, { rate: 0.7 })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
              >
                🐢 Bem Devagar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {drill.options.map((opt, idx) => {
              const answered = drillSelected !== null;
              const isCorrect = idx === drill.correctIndex;
              const isPicked = idx === drillSelected;
              let style = 'bg-[#FAF7F2] border-[#E8DFD3] hover:border-[#C84B31]';
              if (answered) {
                if (isCorrect) style = 'bg-[#EDF7F1] border-[#2F6F4E] text-[#14532D]';
                else if (isPicked) style = 'bg-[#FDF1EE] border-[#C84B31] text-[#7F1D1D]';
                else style = 'bg-[#FAF7F2] border-[#E8DFD3] opacity-50';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleAnswerDrill(idx)}
                  className={`p-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition cursor-pointer disabled:cursor-default ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {drillSelected !== null && (
            <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#3A342E]">
                {drillSelected === drill.correctIndex ? '✅ Acertou! ' : '❌ Ops! '}
                <strong>{drill.tip}</strong>
              </p>
              <button
                type="button"
                onClick={() => loadNewDrill()}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#231F1D] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                Próximo <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================= MODE 5: READING REAL MATERIALS FROM PDFs ================= */}
      {activeTab === 'reading' && (
        <div className="space-y-5 max-w-3xl mx-auto">
          {READING_CASES.map((rc) => (
            <div
              key={rc.id}
              className="rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-jp font-extrabold text-base sm:text-lg text-[#1E1B18]">
                    {rc.title}
                  </h2>
                  <p className="text-xs text-[#6E6259]">{rc.subtitle}</p>
                </div>
                {rc.badge && (
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E8DFD3] text-[#C84B31]">
                    {rc.badge}
                  </span>
                )}
              </div>

              <div className="rounded-2xl bg-[#FAF7F2] border border-[#DFD5C8] p-4 space-y-2 font-jp text-sm text-[#1E1B18]">
                {rc.contentLines.map((line, i) => (
                  <div key={i} className="flex items-start justify-between gap-2">
                    <p className="leading-relaxed">{line}</p>
                    <button
                      type="button"
                      onClick={() => speakJp(line, { rate: speechRate })}
                      className="shrink-0 p-1.5 rounded-lg text-[#C84B31] hover:bg-white cursor-pointer"
                      title="Ouvir linha"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {rc.questions.map((q, qIdx) => {
                  const key = `${rc.id}-${qIdx}`;
                  const picked = readingAnswers[key];
                  const answered = picked !== undefined;
                  return (
                    <div key={key} className="space-y-2">
                      <p className="text-sm font-bold text-[#1E1B18]">{q.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const isCorrect = oIdx === q.correctIndex;
                          const isSelected = oIdx === picked;
                          let style =
                            'bg-[#FAF7F2] border-[#E8DFD3] hover:border-[#C84B31] text-[#2E2925]';
                          if (answered) {
                            if (isCorrect) style = 'bg-[#EDF7F1] border-[#2F6F4E] text-[#14532D]';
                            else if (isSelected) style = 'bg-[#FDF1EE] border-[#C84B31] text-[#7F1D1D]';
                            else style = 'bg-[#FAF7F2] border-[#E8DFD3] opacity-55';
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={answered}
                              onClick={() => {
                                setReadingAnswers((prev) => ({ ...prev, [key]: oIdx }));
                                if (isCorrect) onAddXp(10);
                              }}
                              className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-medium transition cursor-pointer disabled:cursor-default ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p className="text-xs text-[#2F6F4E] bg-[#EDF7F1]/70 rounded-xl p-2.5">
                          {picked === q.correctIndex ? '✅ Correto! ' : '💡 Atenção: '}
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
