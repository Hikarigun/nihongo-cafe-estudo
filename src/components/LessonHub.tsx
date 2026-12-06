import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Sparkles,
  Volume2,
  Square,
  Search,
  Globe2,
  GitBranch,
  Lightbulb,
} from 'lucide-react';
import { DisplayMode, ModuleId } from '../types';
import { ALL_LESSONS } from '../data';
import {
  DAYS_OF_MONTH_LIST,
  HOURS_MAP,
  MONTHS_LIST,
  WEEKDAYS_LIST,
  ageToJapanese,
} from '../utils/japaneseHelpers';
import {
  FREQUENCY_LADDER,
  NAN_VS_NANI_RULE,
  PLACE_NI_VS_DE,
  WASEI_EIGO_LIST,
} from '../data/referenceTables';
import { speakJp, speakSequence, stopSpeaking } from '../utils/speech';
import { JapaneseText } from './JapaneseText';

interface LessonHubProps {
  selectedModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  displayMode: DisplayMode;
  speechRate: number;
  masteredVocabIds: string[];
  onToggleMasteredVocab: (vocabId: string) => void;
}

type LessonSubTab = 'grammar' | 'vocab' | 'dialogues' | 'kanji-culture';

export const LessonHub: React.FC<LessonHubProps> = ({
  selectedModule,
  onSelectModule,
  displayMode,
  speechRate,
  masteredVocabIds,
  onToggleMasteredVocab,
}) => {
  const [subTab, setSubTab] = useState<LessonSubTab>('grammar');
  const [vocabSearch, setVocabSearch] = useState('');
  const [hidePtDialogue, setHidePtDialogue] = useState(false);
  const [playingDialogueId, setPlayingDialogueId] = useState<string | null>(null);
  const [playingLineIdx, setPlayingLineIdx] = useState<number>(-1);

  const lesson = useMemo(
    () => ALL_LESSONS.find((l) => l.id === selectedModule) ?? ALL_LESSONS[0],
    [selectedModule]
  );

  const vocabByCategory = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    const filtered = lesson.vocab.filter(
      (v) =>
        !q ||
        v.jp.toLowerCase().includes(q) ||
        v.kana.toLowerCase().includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.pt.toLowerCase().includes(q)
    );
    const map = new Map<string, typeof lesson.vocab>();
    for (const item of filtered) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [lesson, vocabSearch]);

  const handlePlayDialogue = (dialogueId: string, lines: { kana: string }[]) => {
    if (playingDialogueId === dialogueId) {
      stopSpeaking();
      setPlayingDialogueId(null);
      setPlayingLineIdx(-1);
      return;
    }
    setPlayingDialogueId(dialogueId);
    speakSequence(
      lines.map((l) => l.kana),
      speechRate,
      (idx) => setPlayingLineIdx(idx),
      () => {
        setPlayingDialogueId(null);
        setPlayingLineIdx(-1);
      },
      700
    );
  };

  return (
    <div className="space-y-5">
      {/* Module Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {ALL_LESSONS.map((mod) => {
          const active = mod.id === selectedModule;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                stopSpeaking();
                setPlayingDialogueId(null);
                onSelectModule(mod.id);
              }}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                active
                  ? 'text-white shadow-sm border-transparent'
                  : 'bg-white text-[#4A433D] border-[#E8DFD3] hover:border-[#C84B31]/50'
              }`}
              style={active ? { backgroundColor: mod.color } : undefined}
            >
              {mod.shortLabel}
              <span className="hidden sm:inline font-normal opacity-90">
                {' '}
                • {mod.titlePt.split(',')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lesson Header Card */}
      <div className="rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: lesson.color }}
              >
                {lesson.numberLabel}
              </span>
              <span className="text-xs font-semibold text-[#6E6259]">{lesson.topicPt}</span>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => speakJp(lesson.titleKana, { rate: speechRate })}
                className="w-9 h-9 rounded-full bg-[#FAF7F2] border border-[#E8DFD3] text-[#C84B31] hover:bg-[#C84B31] hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
                title="Ouvir título da lição"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <div>
                <h1 className="font-jp text-xl sm:text-2xl font-extrabold text-[#1E1B18]">
                  {lesson.titleJp}
                </h1>
                <p className="text-xs sm:text-sm text-[#5C534B] font-medium">
                  {lesson.titleKana} — <strong>{lesson.titlePt}</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-3.5 md:max-w-sm">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#2F6F4E] mb-1.5">
              Objetivos Can-do desta unidade
            </p>
            <ul className="space-y-1">
              {lesson.canDos.map((cd) => (
                <li key={cd} className="text-xs text-[#4A433D] flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2F6F4E] shrink-0 mt-0.5" />
                  <span>{cd}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Exam Tips Box */}
        <div className="mt-4 rounded-2xl bg-[#FEF6EB] border border-[#F5CBA7] p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#B45309] flex items-center gap-1.5 mb-2">
            <Lightbulb className="w-4 h-4" /> Dicas de Ouro para a Prova de Amanhã
          </p>
          <ul className="space-y-1.5">
            {lesson.examTips.map((tip) => (
              <li key={tip} className="text-xs sm:text-sm text-[#7C2D12] leading-snug">
                • {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#F0EAE1] pt-4">
          {[
            { id: 'grammar' as LessonSubTab, label: 'Explicação & Gramática', icon: BookOpen },
            {
              id: 'vocab' as LessonSubTab,
              label: `Vocabulário (${lesson.vocab.length})`,
              icon: Sparkles,
            },
            {
              id: 'dialogues' as LessonSubTab,
              label: 'Fluxogramas & Diálogos',
              icon: MessageSquare,
            },
            {
              id: 'kanji-culture' as LessonSubTab,
              label: 'Kanji & Ganchos Culturais',
              icon: Globe2,
            },
          ].map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#231F1D] text-white'
                    : 'bg-[#FAF7F2] text-[#4A433D] hover:bg-[#EFE7DC]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 1: GRAMMAR & SPECIAL TABLES ================= */}
      {subTab === 'grammar' && (
        <div className="space-y-4">
          {lesson.grammar.map((g) => (
            <div
              key={g.id}
              className="rounded-2xl bg-white border border-[#E8DFD3] p-5 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="text-sm font-extrabold"
                      style={{ color: lesson.color }}
                    >
                      {g.number}
                    </span>
                    <span className="font-jp text-base sm:text-lg font-extrabold text-[#1E1B18] bg-[#FAF7F2] px-3 py-1 rounded-xl border border-[#E8DFD3]">
                      {g.pattern}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#5C534B] mt-2">{g.titlePt}</h3>
                </div>
              </div>

              <ul className="space-y-1.5">
                {g.explanation.map((line) => (
                  <li key={line} className="text-xs sm:text-sm text-[#3A342E] leading-relaxed">
                    • {line}
                  </li>
                ))}
              </ul>

              {g.trapWarning && (
                <div className="rounded-xl bg-[#FDF1EE] border border-[#F2C3B8] p-3 flex items-start gap-2 text-xs sm:text-sm text-[#8F2D18]">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#C84B31]" />
                  <span>
                    <strong>Pegadinha de Prova:</strong> {g.trapWarning}
                  </span>
                </div>
              )}

              <div className="space-y-2.5 pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C7E72]">
                  Exemplos Reais (clique no áudio para repetir)
                </p>
                {g.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#FAF7F2] border border-[#EDE5DA] p-3"
                  >
                    {ex.speaker && (
                      <span className="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#E8DFD3] text-[#4A433D] mb-1.5">
                        {ex.speaker}
                      </span>
                    )}
                    <JapaneseText
                      jp={ex.jp}
                      kana={ex.kana}
                      romaji={ex.romaji}
                      pt={ex.pt}
                      displayMode={displayMode}
                      speechRate={speechRate}
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* SPECIAL EMBEDDED REFERENCE TABLES PER MODULE */}
          {selectedModule === 'm0' && (
            <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
              <h3 className="font-extrabold text-base text-[#1E1B18]">
                🎂 Tabela Interativa de Idades (clique para ouvir!)
              </h3>
              <p className="text-xs text-[#6E6259]">
                Em vermelho estão as idades com leitura especial/dobrada (1, 8, 10 e especialmente{' '}
                <strong>20歳 = はたち</strong>!).
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {[18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 35, 38, 40, 50].map(
                  (age) => {
                    const info = ageToJapanese(age);
                    return (
                      <button
                        key={age}
                        type="button"
                        onClick={() => speakJp(info.kana, { rate: speechRate })}
                        className={`p-2.5 rounded-xl border text-left transition cursor-pointer hover:scale-[1.02] ${
                          info.irregular
                            ? 'bg-[#FDF1EE] border-[#EAB8AC] text-[#9A2D15]'
                            : 'bg-[#FAF7F2] border-[#E8DFD3] text-[#1E1B18]'
                        }`}
                      >
                        <div className="font-jp font-extrabold text-sm flex items-center justify-between">
                          <span>{info.jp}</span>
                          <Volume2 className="w-3 h-3 opacity-60" />
                        </div>
                        <div className="font-jp text-xs mt-0.5">{info.kana}</div>
                        <div className="text-[10px] opacity-75">{info.romaji}</div>
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          )}

          {selectedModule === 'l09' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  🕐 Horas (1:00 – 12:00) • Clique para ouvir
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => {
                    const info = HOURS_MAP[h];
                    return (
                      <button
                        key={h}
                        type="button"
                        onClick={() => speakJp(info.kana, { rate: speechRate })}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer ${
                          info.irregular
                            ? 'bg-[#FDF1EE] border-[#EAB8AC] text-[#9A2D15]'
                            : 'bg-[#FAF7F2] border-[#E8DFD3] text-[#1E1B18]'
                        }`}
                      >
                        <div className="font-bold text-xs">{h}:00 ({h}時)</div>
                        <div className="font-jp text-xs font-semibold">{info.kana}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  📅 Dias da Semana (曜日) • Clique para ouvir
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {WEEKDAYS_LIST.map((d) => (
                    <button
                      key={d.jp}
                      type="button"
                      onClick={() => speakJp(d.kana, { rate: speechRate })}
                      className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] hover:border-[#2B5B84] text-left transition cursor-pointer flex items-center justify-between"
                    >
                      <div>
                        <div className="font-jp font-bold text-sm text-[#1E1B18]">{d.jp}</div>
                        <div className="text-xs text-[#6E6259]">
                          {d.kana} • {d.pt}
                        </div>
                      </div>
                      <Volume2 className="w-3.5 h-3.5 text-[#2B5B84]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedModule === 'l10' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  🕓 Sistema de 24 Horas (Irregulares em vermelho!)
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {[13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0].map((h) => {
                    const info = HOURS_MAP[h];
                    return (
                      <button
                        key={h}
                        type="button"
                        onClick={() => speakJp(info.kana, { rate: speechRate })}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer ${
                          info.irregular
                            ? 'bg-[#FDF1EE] border-[#EAB8AC] text-[#9A2D15]'
                            : 'bg-[#FAF7F2] border-[#E8DFD3] text-[#1E1B18]'
                        }`}
                      >
                        <div className="font-bold text-xs">{h}:00</div>
                        <div className="font-jp text-xs font-semibold">{info.kana}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  ⚡ 和製英語 (Wasei-eigo da Lição 10)
                </h3>
                <div className="space-y-2">
                  {WASEI_EIGO_LIST.map((w) => (
                    <button
                      key={w.jp}
                      type="button"
                      onClick={() => speakJp(w.jp, { rate: speechRate })}
                      className="w-full p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] hover:border-[#6B4E71] text-left flex items-center justify-between cursor-pointer"
                    >
                      <div>
                        <span className="font-jp font-bold text-sm">{w.jp}</span>{' '}
                        <span className="text-xs text-[#6E6259]">— {w.pt}</span>
                      </div>
                      <Volume2 className="w-3.5 h-3.5 text-[#6B4E71] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedModule === 'l11' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  📊 Escala de Frequência (100% → 0%)
                </h3>
                <div className="space-y-2.5">
                  {FREQUENCY_LADDER.map((f) => (
                    <button
                      key={f.jp}
                      type="button"
                      onClick={() => speakJp(f.jp, { rate: speechRate })}
                      className="w-full text-left p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] hover:border-[#2F6F4E] cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-jp font-extrabold text-sm text-[#1E1B18]">
                          {f.jp}{' '}
                          <span className="font-sans font-normal text-[#6E6259]">({f.pt})</span>
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            f.level <= 15
                              ? 'bg-[#FDF1EE] text-[#C84B31]'
                              : 'bg-[#EDF7F1] text-[#2F6F4E]'
                          }`}
                        >
                          {f.polarity}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-[#E8DFD3] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${f.level}%`,
                            backgroundColor: f.level <= 15 ? '#C84B31' : '#2F6F4E',
                          }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  🎯 Regra de Ouro: 何 = なん vs なに
                </h3>
                <div className="rounded-xl bg-[#EEF4FA] p-3 space-y-1">
                  <p className="font-bold text-xs text-[#2B5B84]">{NAN_VS_NANI_RULE.nan.label}</p>
                  <p className="text-xs text-[#4A433D]">{NAN_VS_NANI_RULE.nan.when}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {NAN_VS_NANI_RULE.nan.examples.map((ex) => (
                      <span key={ex} className="text-[11px] bg-white px-2 py-0.5 rounded border border-[#D4E3F0]">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl bg-[#EDF7F1] p-3 space-y-1">
                  <p className="font-bold text-xs text-[#2F6F4E]">{NAN_VS_NANI_RULE.nani.label}</p>
                  <p className="text-xs text-[#4A433D]">{NAN_VS_NANI_RULE.nani.when}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {NAN_VS_NANI_RULE.nani.examples.map((ex) => (
                      <span key={ex} className="text-[11px] bg-white px-2 py-0.5 rounded border border-[#CBE6D6]">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedModule === 'l12' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  📍 Contraste Crucial: Lugar com に vs で (L12 p. 19)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PLACE_NI_VS_DE.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => speakJp(item.kana, { rate: speechRate })}
                      className="text-left p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] hover:border-[#B45309] cursor-pointer"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`font-jp font-extrabold text-xs px-2 py-0.5 rounded-full text-white ${
                            item.particle === 'に' ? 'bg-[#2B5B84]' : 'bg-[#C84B31]'
                          }`}
                        >
                          {item.particle}
                        </span>
                        <span className="text-xs font-bold text-[#4A433D]">{item.use}</span>
                      </div>
                      <p className="font-jp font-bold text-sm text-[#1E1B18]">{item.jp}</p>
                      <p className="text-xs text-[#6E6259]">{item.pt}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <h3 className="font-extrabold text-sm text-[#1E1B18]">
                  📆 Meses (1月〜12月) — Irregulares em vermelho!
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {MONTHS_LIST.map((m) => (
                    <button
                      key={m.jp}
                      type="button"
                      onClick={() => speakJp(m.kana, { rate: speechRate })}
                      className={`p-2 rounded-xl border text-left cursor-pointer ${
                        m.irregular
                          ? 'bg-[#FDF1EE] border-[#EAB8AC] text-[#9A2D15]'
                          : 'bg-[#FAF7F2] border-[#E8DFD3]'
                      }`}
                    >
                      <div className="font-jp font-bold text-sm">{m.jp}</div>
                      <div className="font-jp text-xs">{m.kana}</div>
                      <div className="text-[10px] opacity-75">{m.pt}</div>
                    </button>
                  ))}
                </div>

                <h3 className="font-extrabold text-sm text-[#1E1B18] pt-3">
                  🗓️ Dias do Mês (1日〜31日) — Atenção máxima aos 16 dias em vermelho!
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-1.5">
                  {DAYS_OF_MONTH_LIST.map((d) => (
                    <button
                      key={d.jp}
                      type="button"
                      onClick={() => speakJp(d.kana, { rate: speechRate })}
                      className={`p-2 rounded-xl border text-left cursor-pointer ${
                        d.irregular
                          ? 'bg-[#FDF1EE] border-[#EAB8AC] text-[#9A2D15]'
                          : 'bg-[#FAF7F2] border-[#E8DFD3]'
                      }`}
                    >
                      <div className="font-jp font-bold text-xs">{d.jp}</div>
                      <div className="font-jp text-[11px] leading-tight">{d.kana}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: VOCABULARY ================= */}
      {subTab === 'vocab' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8C7E72] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={vocabSearch}
              onChange={(e) => setVocabSearch(e.target.value)}
              placeholder="Filtrar vocabulário desta lição (japonês, kana, romaji ou português)..."
              className="w-full rounded-2xl bg-white border border-[#E8DFD3] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#C84B31]"
            />
          </div>

          {vocabByCategory.map(([category, items]) => (
            <div key={category} className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6E6259] px-1">
                {category} ({items.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {items.map((item) => {
                  const mastered = masteredVocabIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border p-3.5 transition flex items-start justify-between gap-2 ${
                        mastered
                          ? 'bg-[#EDF7F1]/70 border-[#A3D2B6]'
                          : item.irregular
                          ? 'bg-[#FDF1EE]/70 border-[#F2C3B8]'
                          : 'bg-white border-[#E8DFD3]'
                      }`}
                    >
                      <JapaneseText
                        jp={item.jp}
                        kana={item.kana}
                        romaji={item.romaji}
                        pt={item.pt}
                        displayMode={displayMode}
                        speechRate={speechRate}
                        size="sm"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleMasteredVocab(item.id)}
                        title={mastered ? 'Dominado!' : 'Marcar como dominado'}
                        className={`shrink-0 px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                          mastered
                            ? 'bg-[#2F6F4E] text-white border-[#2F6F4E]'
                            : 'bg-[#FAF7F2] text-[#6E6259] border-[#DFD5C8] hover:border-[#2F6F4E]'
                        }`}
                      >
                        {mastered ? '✓ Sei' : 'Sei'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= TAB 3: FLOWCHARTS & DIALOGUES ================= */}
      {subTab === 'dialogues' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#1E1B18] flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#C84B31]" />
              Fluxogramas de Fala (Modelos da Prova)
            </h2>
            <button
              type="button"
              onClick={() => setHidePtDialogue((v) => !v)}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-[#E8DFD3] text-[#4A433D] hover:border-[#C84B31] cursor-pointer"
            >
              {hidePtDialogue ? 'Mostrar Tradução PT' : 'Ocultar PT (Testar)'}
            </button>
          </div>

          {lesson.flowcharts.map((fc) => (
            <div key={fc.id} className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-4">
              <div>
                <h3 className="font-extrabold text-base text-[#1E1B18]">{fc.title}</h3>
                <p className="text-xs text-[#6E6259] mt-0.5">{fc.goal}</p>
              </div>
              <div className="space-y-2.5">
                {fc.opening.map((line, i) => (
                  <div key={i} className="rounded-xl bg-[#FAF7F2] border border-[#EDE5DA] p-3">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#231F1D] text-white mb-1.5 inline-block">
                      {line.speaker}
                    </span>
                    <JapaneseText
                      jp={line.jp}
                      kana={line.kana}
                      romaji={line.romaji}
                      pt={line.pt}
                      displayMode={displayMode}
                      speechRate={speechRate}
                      showPt={!hidePtDialogue}
                      size="sm"
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {fc.branches.map((br) => (
                  <div
                    key={br.label}
                    className="rounded-xl bg-[#EEF4FA]/60 border border-[#CFE0F0] p-3.5 space-y-2.5"
                  >
                    <p className="text-xs font-extrabold text-[#2B5B84]">↳ {br.label}</p>
                    {br.lines.map((line, i) => (
                      <div key={i} className="rounded-lg bg-white p-2.5 border border-[#E1ECF7]">
                        <span className="text-[10px] font-extrabold text-[#6E6259] block mb-1">
                          {line.speaker}
                        </span>
                        <JapaneseText
                          jp={line.jp}
                          kana={line.kana}
                          romaji={line.romaji}
                          pt={line.pt}
                          displayMode={displayMode}
                          speechRate={speechRate}
                          showPt={!hidePtDialogue}
                          size="sm"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <h2 className="text-base font-extrabold text-[#1E1B18] flex items-center gap-2 pt-2">
            <MessageSquare className="w-4 h-4 text-[#C84B31]" />
            Diálogos Reais do Irodori (Treino de Shadowing)
          </h2>

          {lesson.dialogues.map((dlg) => {
            const isPlayingThis = playingDialogueId === dlg.id;
            return (
              <div key={dlg.id} className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-[#1E1B18]">
                      {dlg.title}
                    </h3>
                    <p className="text-xs text-[#6E6259]">{dlg.context}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlayDialogue(dlg.id, dlg.lines)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      isPlayingThis
                        ? 'bg-[#1E1B18] text-white'
                        : 'bg-[#C84B31] hover:bg-[#B23E26] text-white'
                    }`}
                  >
                    {isPlayingThis ? (
                      <>
                        <Square className="w-3.5 h-3.5" /> Parar
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" /> Ouvir Diálogo Inteiro
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-2.5 pt-1">
                  {dlg.lines.map((line, i) => (
                    <div
                      key={i}
                      className={`rounded-xl border p-3 transition-all ${
                        isPlayingThis && playingLineIdx === i
                          ? 'bg-[#FDF1EE] border-[#C84B31] shadow-xs'
                          : 'bg-[#FAF7F2] border-[#EDE5DA]'
                      }`}
                    >
                      <span className="text-[11px] font-extrabold text-[#C84B31] block mb-1">
                        {line.speaker}
                      </span>
                      <JapaneseText
                        jp={line.jp}
                        kana={line.kana}
                        romaji={line.romaji}
                        pt={line.pt}
                        displayMode={displayMode}
                        speechRate={speechRate}
                        showPt={!hidePtDialogue}
                        size="sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= TAB 4: KANJI & CULTURE ================= */}
      {subTab === 'kanji-culture' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-base font-extrabold text-[#1E1B18]">
              ✍️ Kanji desta Unidade (漢字のことば)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {lesson.kanji.map((k) => (
                <div
                  key={k.kanji}
                  className="rounded-2xl bg-white border border-[#E8DFD3] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-jp text-2xl font-extrabold text-[#1E1B18] bg-[#FAF7F2] border border-[#E8DFD3] px-3 py-1.5 rounded-xl">
                        {k.kanji}
                      </span>
                      <div>
                        <p className="font-jp text-sm font-bold text-[#C84B31]">{k.kana}</p>
                        <p className="text-xs text-[#6E6259]">
                          {k.romaji} — <strong>{k.pt}</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FAF7F2] p-3 border border-[#EDE5DA]">
                    <JapaneseText
                      jp={k.example.jp}
                      kana={k.example.kana}
                      romaji={k.example.romaji}
                      pt={k.example.pt}
                      displayMode={displayMode}
                      speechRate={speechRate}
                      size="sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-extrabold text-[#1E1B18]">
              🇯🇵 Cultura & Ganchos para Puxar Assunto com os 2 Japoneses!
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {lesson.culture.map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-extrabold text-base text-[#1E1B18]">{c.title}</h3>
                    <span className="font-jp text-xs font-bold px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E8DFD3] text-[#C84B31]">
                      {c.jpTerm}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A433D] leading-relaxed">{c.summary}</p>
                  <div className="rounded-xl bg-[#EDF7F1] border border-[#C7E4D2] p-3.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#2F6F4E] mb-2">
                      💬 Frase pronta para puxar esse assunto amanhã:
                    </p>
                    <JapaneseText
                      jp={c.conversationHook.jp}
                      kana={c.conversationHook.kana}
                      romaji={c.conversationHook.romaji}
                      pt={c.conversationHook.pt}
                      displayMode={displayMode}
                      speechRate={speechRate}
                      size="sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
