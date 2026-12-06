import React, { useEffect, useMemo, useState } from 'react';
import {
  Volume2,
  RotateCw,
  CheckCircle2,
  XCircle,
  Clock,
  Shuffle,
  Layers,
  Sparkles,
} from 'lucide-react';
import { DisplayMode, ModuleId, VocabItem } from '../types';
import { ALL_LESSONS, ALL_VOCAB } from '../data';
import { speakJp } from '../utils/speech';

interface FlashcardsProps {
  displayMode: DisplayMode;
  speechRate: number;
  masteredVocabIds: string[];
  onMarkMastered: (id: string) => void;
  onAddXp: (amount: number) => void;
}

export const Flashcards: React.FC<FlashcardsProps> = ({
  displayMode,
  speechRate,
  masteredVocabIds,
  onMarkMastered,
  onAddXp,
}) => {
  const [filterModule, setFilterModule] = useState<ModuleId | 'all'>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [reverseMode, setReverseMode] = useState(false); // PT -> JP active recall!
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [queue, setQueue] = useState<VocabItem[]>([]);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const baseCards = useMemo(() => {
    return ALL_VOCAB.filter((v) => {
      if (filterModule !== 'all' && v.moduleId !== filterModule) return false;
      if (onlyUnmastered && masteredVocabIds.includes(v.id)) return false;
      return true;
    });
  }, [filterModule, onlyUnmastered, masteredVocabIds]);

  const rebuildQueue = (shuffleCards = false) => {
    const list = [...baseCards];
    if (shuffleCards) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    setQueue(list);
    setFlipped(false);
  };

  useEffect(() => {
    rebuildQueue(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterModule, onlyUnmastered]);

  const currentCard = queue[0];

  useEffect(() => {
    if (currentCard && autoSpeak && !reverseMode && !flipped) {
      speakJp(currentCard.kana, { rate: speechRate });
    }
  }, [currentCard?.id, autoSpeak, reverseMode, flipped, speechRate]);

  const handleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    if (next && currentCard && autoSpeak) {
      speakJp(currentCard.kana, { rate: speechRate });
    }
  };

  const handleRate = (rating: 'again' | 'hard' | 'good') => {
    if (!currentCard) return;
    setSessionReviewed((n) => n + 1);
    const rest = queue.slice(1);
    if (rating === 'again') {
      const insertAt = Math.min(2, rest.length);
      rest.splice(insertAt, 0, currentCard);
      setQueue(rest);
    } else if (rating === 'hard') {
      const insertAt = Math.min(6, rest.length);
      rest.splice(insertAt, 0, currentCard);
      setQueue(rest);
      onAddXp(2);
    } else {
      onMarkMastered(currentCard.id);
      onAddXp(5);
      setQueue(rest);
    }
    setFlipped(false);
  };

  const masteredCount = ALL_VOCAB.filter((v) => masteredVocabIds.includes(v.id)).length;

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Header & Controls */}
      <div className="rounded-3xl bg-white border border-[#E8DFD3] p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309] uppercase tracking-wider">
              <Layers className="w-4 h-4" /> Repetição Espaçada p/ 1 Dia
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E1B18] mt-0.5">
              Flashcards Inteligentes ({ALL_VOCAB.length} termos)
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-full bg-[#EDF7F1] text-[#2F6F4E]">
              Dominados: {masteredCount}/{ALL_VOCAB.length}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#FAF7F2] text-[#5C534B] border border-[#E8DFD3]">
              Sessão: {sessionReviewed}
            </span>
          </div>
        </div>

        {/* Module filters */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilterModule('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              filterModule === 'all'
                ? 'bg-[#231F1D] text-white border-[#231F1D]'
                : 'bg-[#FAF7F2] text-[#4A433D] border-[#E8DFD3]'
            }`}
          >
            Todos ({ALL_VOCAB.length})
          </button>
          {ALL_LESSONS.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => setFilterModule(mod.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                filterModule === mod.id
                  ? 'text-white border-transparent'
                  : 'bg-[#FAF7F2] text-[#4A433D] border-[#E8DFD3]'
              }`}
              style={filterModule === mod.id ? { backgroundColor: mod.color } : undefined}
            >
              {mod.shortLabel}
            </button>
          ))}
        </div>

        {/* Mode toggles */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#F0EAE1]">
          <button
            type="button"
            onClick={() => {
              setReverseMode((v) => !v);
              setFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              reverseMode
                ? 'bg-[#C84B31] text-white border-[#C84B31]'
                : 'bg-white text-[#4A433D] border-[#DFD5C8]'
            }`}
          >
            {reverseMode ? 'Modo: PT → Japonês (Produção!)' : 'Modo: Japonês → PT (Leitura)'}
          </button>
          <button
            type="button"
            onClick={() => setOnlyUnmastered((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              onlyUnmastered
                ? 'bg-[#2F6F4E] text-white border-[#2F6F4E]'
                : 'bg-white text-[#4A433D] border-[#DFD5C8]'
            }`}
          >
            {onlyUnmastered ? 'Mostrando: Só não dominados' : 'Filtrar só não dominados'}
          </button>
          <button
            type="button"
            onClick={() => setAutoSpeak((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              autoSpeak
                ? 'bg-[#EEF4FA] text-[#2B5B84] border-[#BBD4EC]'
                : 'bg-white text-[#6E6259] border-[#DFD5C8]'
            }`}
          >
            🔊 Áudio auto: {autoSpeak ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => rebuildQueue(true)}
            className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FAF7F2] border border-[#DFD5C8] hover:border-[#C84B31] cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Embaralhar
          </button>
        </div>
      </div>

      {/* Flashcard Stage */}
      {currentCard ? (
        <div className="space-y-4">
          <div
            onClick={handleFlip}
            className="min-h-[300px] sm:min-h-[330px] rounded-3xl bg-white border-2 border-[#E8DFD3] hover:border-[#C84B31]/60 shadow-sm p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all select-none"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[#6E6259] border border-[#E8DFD3]">
                  {currentCard.category}
                </span>
                {currentCard.irregular && (
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FDF1EE] text-[#C84B31]">
                    ⚠️ Leitura Especial
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold text-[#8C7E72]">
                Restam {queue.length} na fila
              </span>
            </div>

            <div className="my-auto py-6 text-center space-y-3">
              {!flipped ? (
                reverseMode ? (
                  <>
                    <p className="text-xs uppercase tracking-wider font-bold text-[#8C7E72]">
                      Como se diz em japonês?
                    </p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#1E1B18]">
                      {currentCard.pt}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-jp text-3xl sm:text-4xl font-extrabold text-[#1E1B18]">
                      {currentCard.jp}
                    </p>
                    {displayMode !== 'kanji-only' && currentCard.kana !== currentCard.jp && (
                      <p className="font-jp text-base sm:text-lg text-[#6E6259]">
                        {currentCard.kana}
                      </p>
                    )}
                    {displayMode === 'furigana-romaji' && (
                      <p className="text-sm text-[#8C7E72] italic">{currentCard.romaji}</p>
                    )}
                  </>
                )
              ) : (
                <div className="space-y-3">
                  <p className="font-jp text-3xl sm:text-4xl font-extrabold text-[#C84B31]">
                    {currentCard.jp}
                  </p>
                  <p className="font-jp text-lg font-semibold text-[#4A433D]">
                    {currentCard.kana}
                  </p>
                  <p className="text-sm text-[#8C7E72] italic">{currentCard.romaji}</p>
                  <div className="pt-2 border-t border-[#F0EAE1] max-w-md mx-auto">
                    <p className="text-lg sm:text-xl font-bold text-[#1E1B18]">
                      {currentCard.pt}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakJp(currentCard.kana, { rate: speechRate });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDF1EE] text-[#C84B31] hover:bg-[#C84B31] hover:text-white text-xs font-bold transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Ouvir Japonês
              </button>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C7E72]">
                <RotateCw className="w-3.5 h-3.5" />
                {flipped ? 'Avalie abaixo' : 'Clique no cartão para virar'}
              </span>
            </div>
          </div>

          {flipped ? (
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleRate('again')}
                className="flex flex-col items-center gap-1 p-3.5 rounded-2xl bg-[#FDF1EE] hover:bg-[#FADFD8] border border-[#EAB8AC] text-[#9A2D15] font-bold transition cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
                <span className="text-xs sm:text-sm">Errei (Rever já!)</span>
              </button>
              <button
                type="button"
                onClick={() => handleRate('hard')}
                className="flex flex-col items-center gap-1 p-3.5 rounded-2xl bg-[#FEF6EB] hover:bg-[#FDE8CA] border border-[#F5CBA7] text-[#9A3412] font-bold transition cursor-pointer"
              >
                <Clock className="w-5 h-5" />
                <span className="text-xs sm:text-sm">Quase (Em breve)</span>
              </button>
              <button
                type="button"
                onClick={() => handleRate('good')}
                className="flex flex-col items-center gap-1 p-3.5 rounded-2xl bg-[#EDF7F1] hover:bg-[#D5EEDF] border border-[#A3D2B6] text-[#2F6F4E] font-bold transition cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-xs sm:text-sm">Dominei! (+5 XP)</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleFlip}
              className="w-full py-3.5 rounded-2xl bg-[#231F1D] hover:bg-[#3A332F] text-white font-bold text-sm transition cursor-pointer"
            >
              Revelar Resposta
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#E8DFD3] p-10 text-center space-y-3">
          <Sparkles className="w-10 h-10 text-[#2F6F4E] mx-auto" />
          <h2 className="text-xl font-extrabold text-[#1E1B18]">
            Parabéns! Você concluiu esta fila de flashcards!
          </h2>
          <p className="text-sm text-[#6E6259]">
            Experimente ativar o modo <strong>PT → Japonês</strong> para testar se você consegue falar cada termo sem olhar!
          </p>
          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered(false);
              rebuildQueue(true);
            }}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C84B31] text-white text-sm font-bold cursor-pointer"
          >
            Recomeçar Embaralhado
          </button>
        </div>
      )}
    </div>
  );
};
