import React, { useEffect, useState } from 'react';
import {
  Coffee,
  Volume2,
  Eye,
  EyeOff,
  RotateCcw,
  Award,
  Mic,
  MicOff,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { DisplayMode, SimulatorOption, SimulatorScenario } from '../types';
import {
  CAFE_GUESTS,
  SIMULATOR_SCENARIOS,
  SPEAKING_INTERVIEW_CARDS,
} from '../data/simulator';
import {
  createJapaneseRecognition,
  isRecognitionSupported,
  speakJp,
  stopSpeaking,
} from '../utils/speech';
import { JapaneseText } from './JapaneseText';

interface CafeSimulatorProps {
  displayMode: DisplayMode;
  speechRate: number;
  userNameKatakana: string;
  completedScenarios: Record<string, number>;
  onFinishScenario: (scenarioId: string, scorePct: number) => void;
  onAddXp: (amount: number) => void;
}

interface ChatLogEntry {
  speaker: 'kenta' | 'misaki' | 'user';
  jp: string;
  kana: string;
  romaji: string;
  pt: string;
  quality?: 'best' | 'ok' | 'wrong';
  feedback?: string;
}

export const CafeSimulator: React.FC<CafeSimulatorProps> = ({
  displayMode,
  speechRate,
  userNameKatakana,
  completedScenarios,
  onFinishScenario,
  onAddXp,
}) => {
  const [mode, setMode] = useState<'roleplay' | 'interview'>('roleplay');

  // --- ROLEPLAY STATE ---
  const [activeScenario, setActiveScenario] = useState<SimulatorScenario | null>(null);
  const [turnIdx, setTurnIdx] = useState(0);
  const [chatLog, setChatLog] = useState<ChatLogEntry[]>([]);
  const [turnAnswered, setTurnAnswered] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [maxPoints, setMaxPoints] = useState(0);
  const [finished, setFinished] = useState(false);
  const [listeningOnly, setListeningOnly] = useState(false);
  const [autoAudio, setAutoAudio] = useState(true);

  // --- INTERVIEW (SPEAK OUT LOUD) STATE ---
  const [cardIdx, setCardIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [hideQuestionText, setHideQuestionText] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micTranscript, setMicTranscript] = useState('');
  const [micError, setMicError] = useState('');

  const displayUserName = userNameKatakana.trim() || 'ルーカス';
  const replaceName = (str: string) => str.replace(/\[Nome\]/g, displayUserName);

  const startScenario = (scenario: SimulatorScenario) => {
    stopSpeaking();
    setActiveScenario(scenario);
    setTurnIdx(0);
    setTurnAnswered(false);
    setEarnedPoints(0);
    setMaxPoints(scenario.turns.length * 2);
    setFinished(false);

    const first = scenario.turns[0];
    setChatLog([
      {
        speaker: first.speaker,
        jp: replaceName(first.jp),
        kana: replaceName(first.kana),
        romaji: replaceName(first.romaji),
        pt: replaceName(first.pt),
      },
    ]);
    if (autoAudio) {
      speakJp(replaceName(first.kana), { rate: speechRate });
    }
  };

  const handleChooseOption = (opt: SimulatorOption) => {
    if (turnAnswered || !activeScenario) return;
    setTurnAnswered(true);

    const pts = opt.quality === 'best' ? 2 : opt.quality === 'ok' ? 1 : 0;
    const nextEarned = earnedPoints + pts;
    setEarnedPoints(nextEarned);

    const userEntry: ChatLogEntry = {
      speaker: 'user',
      jp: replaceName(opt.jp),
      kana: replaceName(opt.kana),
      romaji: replaceName(opt.romaji),
      pt: replaceName(opt.pt),
      quality: opt.quality,
      feedback: opt.feedback,
    };

    const nextEntries: ChatLogEntry[] = [userEntry];
    if (opt.guestFollowUp) {
      nextEntries.push({
        speaker: opt.guestFollowUp.speaker,
        jp: replaceName(opt.guestFollowUp.jp),
        kana: replaceName(opt.guestFollowUp.kana),
        romaji: replaceName(opt.guestFollowUp.romaji),
        pt: replaceName(opt.guestFollowUp.pt),
      });
      if (autoAudio) {
        speakJp(replaceName(opt.guestFollowUp.kana), { rate: speechRate });
      }
    }

    setChatLog((prev) => [...prev, ...nextEntries]);
  };

  const handleAdvanceTurn = () => {
    if (!activeScenario) return;
    if (turnIdx + 1 >= activeScenario.turns.length) {
      const pct = Math.round((earnedPoints / Math.max(1, maxPoints)) * 100);
      setFinished(true);
      onFinishScenario(activeScenario.id, pct);
      return;
    }
    const nextIdx = turnIdx + 1;
    const nextTurn = activeScenario.turns[nextIdx];
    setTurnIdx(nextIdx);
    setTurnAnswered(false);
    setChatLog((prev) => [
      ...prev,
      {
        speaker: nextTurn.speaker,
        jp: replaceName(nextTurn.jp),
        kana: replaceName(nextTurn.kana),
        romaji: replaceName(nextTurn.romaji),
        pt: replaceName(nextTurn.pt),
      },
    ]);
    if (autoAudio) {
      speakJp(replaceName(nextTurn.kana), { rate: speechRate });
    }
  };

  // --- INTERVIEW CARD LOGIC ---
  const currentCard = SPEAKING_INTERVIEW_CARDS[cardIdx] ?? SPEAKING_INTERVIEW_CARDS[0];
  const currentGuest = CAFE_GUESTS[currentCard.guest];

  useEffect(() => {
    setShowHint(false);
    setShowModel(false);
    setMicTranscript('');
    setMicError('');
  }, [cardIdx]);

  const handleStartMic = () => {
    setMicError('');
    setMicTranscript('');
    const rec = createJapaneseRecognition(
      (text) => {
        setMicTranscript(text);
        onAddXp(8);
      },
      (err) => {
        setMicError(
          err === 'not-allowed'
            ? 'Permissão do microfone negada no navegador.'
            : 'Não consegui captar voz em japonês. Tente falar mais perto do microfone!'
        );
      },
      () => setIsListeningMic(false)
    );
    if (!rec) {
      setMicError('Seu navegador não suporta reconhecimento de voz em japonês (use Chrome ou Edge).');
      return;
    }
    setIsListeningMic(true);
    rec.start();
  };

  return (
    <div className="space-y-5">
      {/* Header & Mode Switch */}
      <div className="rounded-3xl bg-gradient-to-r from-[#231F1D] to-[#3B2620] text-white p-5 sm:p-6 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F8A58E] uppercase tracking-wider">
              <Coffee className="w-4 h-4" /> Simulação da Prova Final — Nihongo Café
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold mt-1">
              Converse com 健太さん (Kenta) e 美咲さん (Misaki)
            </h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Os 2 convidados japoneses vão conversar com você sobre todos os temas da prova. Treine escolher respostas naturais E falar em voz alta!
            </p>
          </div>
        </div>

        {/* Guest Mini Profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.values(CAFE_GUESTS).map((g) => (
            <div
              key={g.id}
              className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex items-center gap-3"
            >
              <div
                className={`w-11 h-11 rounded-full ${g.avatarBg} text-white font-jp font-extrabold text-lg flex items-center justify-center shrink-0 border-2 border-white/30`}
              >
                {g.initials}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm">
                  <span className="font-jp">{g.nameJp}</span> ({g.namePt}) •{' '}
                  <span className="text-[#F8A58E] font-normal text-xs">{g.age}</span>
                </p>
                <p className="text-xs text-white/75 leading-snug mt-0.5">{g.bio}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mode Toggle Buttons */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setMode('roleplay')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              mode === 'roleplay'
                ? 'bg-[#C84B31] text-white'
                : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            1. Conversa Interativa (Simulados)
          </button>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setMode('interview');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              mode === 'interview'
                ? 'bg-[#C84B31] text-white'
                : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            <Mic className="w-4 h-4" />
            2. Entrevista Livre — Fale em Voz Alta ({SPEAKING_INTERVIEW_CARDS.length})
          </button>
        </div>
      </div>

      {/* ================= MODE 1: INTERACTIVE ROLEPLAY ================= */}
      {mode === 'roleplay' && (
        <>
          {!activeScenario ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SIMULATOR_SCENARIOS.map((sc) => {
                const best = completedScenarios[sc.id];
                return (
                  <div
                    key={sc.id}
                    className={`rounded-3xl bg-white border-2 p-5 flex flex-col justify-between gap-4 transition ${
                      sc.id === 'sim-full'
                        ? 'border-[#C84B31] shadow-sm md:col-span-2 bg-gradient-to-br from-white to-[#FDF7F5]'
                        : 'border-[#E8DFD3]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E8DFD3] text-[#C84B31]">
                          {sc.badge}
                        </span>
                        {best !== undefined && (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2F6F4E] bg-[#EDF7F1] px-2.5 py-1 rounded-full">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Melhor nota: {best}%
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-extrabold text-[#1E1B18]">{sc.title}</h2>
                      <p className="text-xs sm:text-sm text-[#5C534B] leading-relaxed">
                        {sc.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startScenario(sc)}
                      className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#B23E26] text-white text-sm font-bold transition cursor-pointer"
                    >
                      Sentar à Mesa e Começar <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-4">
              {/* Top Bar inside Roleplay */}
              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-extrabold text-sm text-[#1E1B18]">{activeScenario.title}</p>
                  <p className="text-xs text-[#6E6259]">
                    Turno {turnIdx + 1} de {activeScenario.turns.length} • Pontos: {earnedPoints}/
                    {maxPoints}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setListeningOnly((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      listeningOnly
                        ? 'bg-[#2B5B84] text-white border-[#2B5B84]'
                        : 'bg-[#FAF7F2] text-[#4A433D] border-[#DFD5C8]'
                    }`}
                  >
                    {listeningOnly ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {listeningOnly ? 'Escuta Pura' : 'Mostrar Texto'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setActiveScenario(null);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FAF7F2] border border-[#DFD5C8] hover:border-[#C84B31] cursor-pointer"
                  >
                    Trocar Mesa
                  </button>
                </div>
              </div>

              {/* Chat Thread */}
              <div className="rounded-3xl bg-white border border-[#E8DFD3] p-4 sm:p-5 space-y-4">
                {chatLog.map((msg, i) => {
                  const isUser = msg.speaker === 'user';
                  const isLatestGuest =
                    !isUser && i === chatLog.length - 1 && !turnAnswered && listeningOnly;
                  const guest = msg.speaker !== 'user' ? CAFE_GUESTS[msg.speaker] : null;

                  return (
                    <div
                      key={i}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-3.5 sm:p-4 border ${
                          isUser
                            ? msg.quality === 'best'
                              ? 'bg-[#EDF7F1] border-[#A3D2B6]'
                              : msg.quality === 'ok'
                              ? 'bg-[#FEF6EB] border-[#F5CBA7]'
                              : 'bg-[#FDF1EE] border-[#EAB8AC]'
                            : 'bg-[#FAF7F2] border-[#E8DFD3]'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          {guest && (
                            <span
                              className={`w-6 h-6 rounded-full ${guest.avatarBg} text-white font-jp text-xs font-bold flex items-center justify-center`}
                            >
                              {guest.initials}
                            </span>
                          )}
                          <span className="text-xs font-extrabold text-[#4A433D]">
                            {isUser ? `Você (${displayUserName})` : `${guest?.nameJp} (${guest?.namePt})`}
                          </span>
                          {msg.quality && (
                            <span
                              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                                msg.quality === 'best'
                                  ? 'bg-[#2F6F4E] text-white'
                                  : msg.quality === 'ok'
                                  ? 'bg-[#B45309] text-white'
                                  : 'bg-[#C84B31] text-white'
                              }`}
                            >
                              {msg.quality === 'best'
                                ? '⭐ PERFEITO (+2)'
                                : msg.quality === 'ok'
                                ? '👍 BOM (+1)'
                                : '⚠️ PEGADINHA (+0)'}
                            </span>
                          )}
                        </div>

                        {isLatestGuest ? (
                          <div className="flex items-center gap-3 py-1">
                            <button
                              type="button"
                              onClick={() => speakJp(msg.kana, { rate: speechRate })}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C84B31] text-white text-xs font-bold cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" /> Ouvir fala do convidado
                            </button>
                            <span className="text-xs text-[#6E6259]">
                              (Texto oculto no modo Escuta Pura)
                            </span>
                          </div>
                        ) : (
                          <JapaneseText
                            jp={msg.jp}
                            kana={msg.kana}
                            romaji={msg.romaji}
                            pt={msg.pt}
                            displayMode={displayMode}
                            speechRate={speechRate}
                            size="sm"
                          />
                        )}

                        {msg.feedback && (
                          <p className="mt-2.5 pt-2.5 border-t border-black/10 text-xs text-[#2E2925] leading-relaxed">
                            💡 <strong>Feedback:</strong> {msg.feedback}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Response Options or Next / Finish */}
              {!finished ? (
                !turnAnswered ? (
                  <div className="rounded-3xl bg-white border border-[#E8DFD3] p-4 sm:p-5 space-y-3">
                    {activeScenario.turns[turnIdx].situationNote && (
                      <p className="text-xs font-bold text-[#B45309] bg-[#FEF6EB] px-3 py-1.5 rounded-xl border border-[#F5CBA7]">
                        📌 {activeScenario.turns[turnIdx].situationNote}
                      </p>
                    )}
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#6E6259]">
                      Escolha como responder (e fale em voz alta antes de clicar!):
                    </p>
                    <div className="space-y-2.5">
                      {activeScenario.turns[turnIdx].options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleChooseOption(opt)}
                          className="w-full text-left p-3.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#FDF1EE] border-2 border-[#E8DFD3] hover:border-[#C84B31] transition cursor-pointer"
                        >
                          <p className="font-jp font-bold text-sm text-[#1E1B18]">
                            {replaceName(opt.jp)}
                          </p>
                          {displayMode !== 'kanji-only' && (
                            <p className="font-jp text-xs text-[#6E6259] mt-0.5">
                              {replaceName(opt.kana)}
                            </p>
                          )}
                          {displayMode === 'furigana-romaji' && (
                            <p className="text-xs italic text-[#8C7E72]">
                              {replaceName(opt.romaji)}
                            </p>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleAdvanceTurn}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C84B31] hover:bg-[#B23E26] text-white text-sm font-extrabold shadow-sm cursor-pointer"
                    >
                      {turnIdx + 1 >= activeScenario.turns.length
                        ? 'Ver Minha Nota Final 🏆'
                        : 'Continuar Conversa'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )
              ) : (
                <div className="rounded-3xl bg-[#231F1D] text-white p-6 text-center space-y-4">
                  <Award className="w-12 h-12 text-[#FBBF24] mx-auto" />
                  <h2 className="text-2xl font-extrabold">
                    Nota no Nihongo Café: {Math.round((earnedPoints / Math.max(1, maxPoints)) * 100)}%
                  </h2>
                  <p className="text-sm text-white/80 max-w-md mx-auto">
                    {earnedPoints / maxPoints >= 0.85
                      ? 'Espetacular! Você respondeu com polidez, evitou as pegadinhas e devolveu perguntas como um aluno exemplar!'
                      : 'Ótimo treino! Revise os feedbacks acima e refaça a mesa para chegar a 100% antes de amanhã!'}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => startScenario(activeScenario)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C84B31] text-white text-sm font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" /> Refazer Esta Mesa
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScenario(null)}
                      className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold cursor-pointer"
                    >
                      Escolher Outra Mesa
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* ================= MODE 2: SPEAK OUT LOUD INTERVIEW ================= */}
      {mode === 'interview' && (
        <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E8DFD3] text-[#C84B31]">
              🎙️ Pergunta {cardIdx + 1} / {SPEAKING_INTERVIEW_CARDS.length}
            </span>
            <button
              type="button"
              onClick={() => setHideQuestionText((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#EEF4FA] text-[#2B5B84] cursor-pointer"
            >
              {hideQuestionText ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideQuestionText ? 'Mostrar Pergunta' : 'Ocultar Texto (Só Áudio)'}
            </button>
          </div>

          {/* Guest Asking Question */}
          <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-full ${currentGuest.avatarBg} text-white font-jp font-extrabold flex items-center justify-center`}
              >
                {currentGuest.initials}
              </div>
              <div>
                <p className="font-bold text-sm text-[#1E1B18]">
                  {currentGuest.nameJp} ({currentGuest.namePt}) pergunta:
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakJp(currentCard.questionKana, { rate: speechRate })}
                className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C84B31] hover:bg-[#B23E26] text-white text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Ouvir Pergunta
              </button>
            </div>

            {!hideQuestionText ? (
              <JapaneseText
                jp={currentCard.questionJp}
                kana={currentCard.questionKana}
                romaji={currentCard.questionRomaji}
                pt={currentCard.questionPt}
                displayMode={displayMode}
                speechRate={speechRate}
                showAudio={false}
              />
            ) : (
              <p className="text-xs text-[#6E6259] italic">
                Clique em "Ouvir Pergunta" e tente entender só ouvindo, como na prova de amanhã!
              </p>
            )}
          </div>

          {/* Speak Out Loud + Optional Mic */}
          <div className="rounded-2xl bg-[#EDF7F1]/70 border border-[#C7E4D2] p-4 space-y-3">
            <p className="text-xs font-extrabold text-[#2F6F4E] uppercase tracking-wider">
              Sua vez! Responda em voz alta em japonês:
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {isRecognitionSupported() && (
                <button
                  type="button"
                  onClick={handleStartMic}
                  disabled={isListeningMic}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                    isListeningMic
                      ? 'bg-[#C84B31] text-white animate-pulse'
                      : 'bg-[#2F6F4E] hover:bg-[#24593E] text-white'
                  }`}
                >
                  {isListeningMic ? (
                    <>
                      <MicOff className="w-4 h-4" /> Ouvindo japonês... Fale agora!
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" /> Testar Minha Fala no Microfone
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-[#C7E4D2] text-xs font-bold text-[#2F6F4E] cursor-pointer"
              >
                {showHint ? 'Ocultar Estrutura' : 'Ver Estrutura (Dica)'}
              </button>
              <button
                type="button"
                onClick={() => setShowModel((v) => !v)}
                className="px-3.5 py-2.5 rounded-xl bg-[#231F1D] text-white text-xs font-bold cursor-pointer"
              >
                {showModel ? 'Ocultar Respostas Modelo' : 'Ver Resposta Modelo + Pergunta de Volta'}
              </button>
            </div>

            {micTranscript && (
              <div className="rounded-xl bg-white p-3 border border-[#A3D2B6]">
                <p className="text-[11px] font-bold text-[#2F6F4E]">
                  🎤 O navegador reconheceu sua fala em japonês (+8 XP!):
                </p>
                <p className="font-jp text-base font-bold text-[#1E1B18] mt-0.5">
                  「{micTranscript}」
                </p>
              </div>
            )}
            {micError && <p className="text-xs text-[#C84B31] font-semibold">{micError}</p>}
            {showHint && (
              <p className="font-jp text-xs sm:text-sm bg-white p-3 rounded-xl border border-[#DFD5C8] text-[#4A433D]">
                🧩 <strong>Esqueleto:</strong> {currentCard.structureHint}
              </p>
            )}
          </div>

          {/* Model Answers & Counter Question */}
          {showModel && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase text-[#5C534B] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C84B31]" /> Respostas Modelo (Ouça e Repita):
                </p>
                {currentCard.modelAnswers.map((ans, i) => (
                  <div key={i} className="rounded-xl bg-white p-3 border border-[#EDE5DA]">
                    <JapaneseText
                      jp={replaceName(ans.jp)}
                      kana={replaceName(ans.kana)}
                      romaji={replaceName(ans.romaji)}
                      pt={replaceName(ans.pt)}
                      displayMode={displayMode}
                      speechRate={speechRate}
                      size="sm"
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#EEF4FA] border border-[#CFE0F0] p-4 space-y-2">
                <p className="text-xs font-extrabold uppercase text-[#2B5B84]">
                  🔁 Devolva a Pergunta para {currentGuest.namePt}:
                </p>
                <JapaneseText
                  jp={currentCard.askBackSuggestion.jp}
                  kana={currentCard.askBackSuggestion.kana}
                  romaji={currentCard.askBackSuggestion.romaji}
                  pt={currentCard.askBackSuggestion.pt}
                  displayMode={displayMode}
                  speechRate={speechRate}
                  size="sm"
                />
              </div>
            </div>
          )}

          {/* Prev / Next */}
          <div className="flex items-center justify-between pt-2 border-t border-[#F0EAE1]">
            <button
              type="button"
              onClick={() =>
                setCardIdx((i) => (i > 0 ? i - 1 : SPEAKING_INTERVIEW_CARDS.length - 1))
              }
              className="px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#DFD5C8] text-xs font-bold cursor-pointer"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={() => {
                onAddXp(5);
                setCardIdx((i) => (i + 1 < SPEAKING_INTERVIEW_CARDS.length ? i + 1 : 0));
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#B23E26] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              Próxima Pergunta <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
