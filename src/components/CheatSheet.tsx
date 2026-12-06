import React from 'react';
import { Printer, Volume2, ShieldAlert, MessageCircle, Sparkles, AlertTriangle } from 'lucide-react';
import { DisplayMode } from '../types';
import {
  AIZUCHI_REACTIONS,
  ESSENTIAL_PARTICLES,
  FREQUENCY_LADDER,
  GOLDEN_QUESTIONS_FOR_NATIVES,
  NAN_VS_NANI_RULE,
  PLACE_NI_VS_DE,
  SOS_PHRASES,
} from '../data/referenceTables';
import { speakJp } from '../utils/speech';
import { JapaneseText } from './JapaneseText';

interface CheatSheetProps {
  displayMode: DisplayMode;
  speechRate: number;
}

export const CheatSheet: React.FC<CheatSheetProps> = ({ displayMode, speechRate }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-[#231F1D] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print-card">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#F8A58E]">
            Revisão Relâmpago • 5 Minutos Antes do Nihongo Café
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold mt-1">
            Cola de Bolso Definitiva — Prova de Conversação
          </h1>
          <p className="text-xs sm:text-sm text-white/75 mt-1">
            Tudo que salva sua conversa em 1 tela: S.O.S., reações, 15 perguntas de ouro, partículas e todas as pegadinhas irregulares!
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#B23E26] text-white text-sm font-bold cursor-pointer"
        >
          <Printer className="w-4 h-4" /> Imprimir / Salvar PDF
        </button>
      </div>

      {/* 1. SOS & AIZUCHI */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3 print-card">
          <h2 className="font-extrabold text-base text-[#C84B31] flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" /> 8 Frases S.O.S. (Nunca Trave!)
          </h2>
          <div className="space-y-2.5">
            {SOS_PHRASES.map((p) => (
              <div key={p.jp} className="rounded-xl bg-[#FAF7F2] border border-[#EDE5DA] p-3">
                <p className="text-[11px] font-bold uppercase text-[#B45309] mb-1">{p.when}</p>
                <JapaneseText
                  jp={p.jp}
                  kana={p.kana}
                  romaji={p.romaji}
                  pt={p.pt}
                  displayMode={displayMode}
                  speechRate={speechRate}
                  size="sm"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3 print-card">
          <h2 className="font-extrabold text-base text-[#2F6F4E] flex items-center gap-2">
            <Sparkles className="w-5 h-5" /> 12 Reações Naturais (相槌)
          </h2>
          <p className="text-xs text-[#6E6259]">
            Use enquanto os 2 japoneses falam — você vai parecer muito mais natural e atento!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {AIZUCHI_REACTIONS.map((r) => (
              <button
                key={r.jp}
                type="button"
                onClick={() => speakJp(r.kana, { rate: speechRate })}
                className="text-left p-2.5 rounded-xl bg-[#EDF7F1]/60 hover:bg-[#EDF7F1] border border-[#CFE6D8] flex items-center justify-between gap-2 cursor-pointer"
              >
                <div>
                  <span className="font-jp font-bold text-sm text-[#1E1B18]">{r.jp}</span>
                  <span className="text-xs text-[#4A433D] block">{r.pt}</span>
                </div>
                <Volume2 className="w-3.5 h-3.5 text-[#2F6F4E] shrink-0 no-print" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. ALL IRREGULAR READINGS ALERT CARD */}
      <div className="rounded-2xl bg-[#FDF1EE] border border-[#EAB8AC] p-5 space-y-4 print-card">
        <h2 className="font-extrabold text-base text-[#9A2D15] flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" /> Mapa Vermelho — Todas as Leituras Irregulares da Prova!
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="bg-white rounded-xl p-3.5 border border-[#F2C3B8] space-y-1">
            <p className="font-extrabold text-[#C84B31] uppercase">Horas (12h & 24h)</p>
            <p><strong>4時</strong> = よじ (yoji)</p>
            <p><strong>7時</strong> = しちじ (shichiji)</p>
            <p><strong>9時</strong> = くじ (kuji)</p>
            <p><strong>14時</strong> = じゅうよじ</p>
            <p><strong>17時</strong> = じゅうしちじ</p>
            <p><strong>19時</strong> = じゅうくじ</p>
            <p><strong>0時</strong> = れいじ (reiji)</p>
          </div>
          <div className="bg-white rounded-xl p-3.5 border border-[#F2C3B8] space-y-1">
            <p className="font-extrabold text-[#C84B31] uppercase">Meses & Idades</p>
            <p><strong>4月</strong> = しがつ (Abril)</p>
            <p><strong>7月</strong> = しちがつ (Julho)</p>
            <p><strong>9月</strong> = くがつ (Setembro)</p>
            <hr className="my-1.5 border-[#F0EAE1]" />
            <p><strong>20歳</strong> = はたち (20 anos!)</p>
            <p><strong>1/8/10歳</strong> = いっさい / はっさい / じゅっさい</p>
            <p><strong>18歳 / 21歳</strong> = じゅうはっさい / にじゅういっさい</p>
          </div>
          <div className="bg-white rounded-xl p-3.5 border border-[#F2C3B8] space-y-1">
            <p className="font-extrabold text-[#C84B31] uppercase">Dias 1–10 + Especiais</p>
            <p><strong>1日</strong> ついたち • <strong>2日</strong> ふつか</p>
            <p><strong>3日</strong> みっか • <strong>4日</strong> よっか</p>
            <p><strong>5日</strong> いつか • <strong>6日</strong> むいか</p>
            <p><strong>7日</strong> なのか • <strong>8日</strong> ようか</p>
            <p><strong>9日</strong> ここのか • <strong>10日</strong> とおか</p>
            <p><strong>14日</strong> じゅうよっか • <strong>20日</strong> はつか</p>
            <p><strong>24日</strong> にじゅうよっか</p>
          </div>
          <div className="bg-white rounded-xl p-3.5 border border-[#F2C3B8] space-y-1">
            <p className="font-extrabold text-[#C84B31] uppercase">Pegadinhas de Gramática</p>
            <p><strong>何ですか？</strong> = なん | <strong>何が/何を</strong> = なに</p>
            <p><strong>あまり / ぜんぜん</strong> = SÓ NEGATIVA!</p>
            <p><strong>貸してください</strong> (me empreste) ≠ <strong>借りてもいいですか</strong></p>
            <p><strong>住んでいます/あります(obj)</strong> = に</p>
            <p><strong>Ações e Eventos (祭り)</strong> = で</p>
            <p><strong>今日/明日/来週/今晩</strong> = SEM に!</p>
          </div>
        </div>
      </div>

      {/* 3. 15 GOLDEN QUESTIONS FOR THE 2 JAPANESE GUESTS */}
      <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3 print-card">
        <h2 className="font-extrabold text-base text-[#2B5B84] flex items-center gap-2">
          <MessageCircle className="w-5 h-5" /> As 15 Melhores Perguntas para Fazer aos 2 Japoneses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {GOLDEN_QUESTIONS_FOR_NATIVES.map((q, i) => (
            <div key={i} className="rounded-xl bg-[#FAF7F2] border border-[#EDE5DA] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-extrabold text-[#2B5B84] uppercase">
                  #{i + 1} • {q.topic}
                </span>
              </div>
              <JapaneseText
                jp={q.jp}
                kana={q.kana}
                romaji={q.romaji}
                pt={q.pt}
                displayMode={displayMode}
                speechRate={speechRate}
                size="sm"
              />
              <p className="text-[11px] text-[#6E6259] mt-1.5 pl-9">💡 {q.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PARTICLE QUICK GUIDE */}
      <div className="rounded-2xl bg-white border border-[#E8DFD3] p-5 space-y-3 print-card">
        <h2 className="font-extrabold text-base text-[#1E1B18]">
          🧩 Tabela Relâmpago de Partículas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {ESSENTIAL_PARTICLES.map((p) => (
            <div key={p.particle} className="rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-jp font-extrabold text-base px-2.5 py-0.5 rounded-lg bg-[#231F1D] text-white">
                  {p.particle}
                </span>
                <span className="text-xs font-bold text-[#6E6259]">({p.reading})</span>
              </div>
              <p className="text-xs text-[#3A342E] leading-snug">{p.role}</p>
              <p className="font-jp text-xs font-bold text-[#2B5B84]">{p.example.jp}</p>
              <p className="text-[11px] text-[#6E6259]">{p.example.pt}</p>
              {p.warning && (
                <p className="text-[11px] font-semibold text-[#C84B31]">⚠️ {p.warning}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Compact Frequency + Ni/De summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print-card">
        <div className="rounded-2xl bg-white border border-[#E8DFD3] p-4 space-y-2">
          <h3 className="font-extrabold text-sm text-[#1E1B18]">Escala de Frequência</h3>
          <div className="flex flex-wrap gap-1.5">
            {FREQUENCY_LADDER.map((f) => (
              <span
                key={f.jp}
                className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                  f.level <= 15
                    ? 'bg-[#FDF1EE] border-[#EAB8AC] text-[#9A2D15]'
                    : 'bg-[#EDF7F1] border-[#B8DEC6] text-[#2F6F4E]'
                }`}
              >
                {f.jp} ({f.pt.split(' ')[0]})
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-[#E8DFD3] p-4 space-y-2">
          <h3 className="font-extrabold text-sm text-[#1E1B18]">Lugar: に vs で</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {PLACE_NI_VS_DE.map((x, i) => (
              <div key={i} className="bg-[#FAF7F2] p-2 rounded-lg border border-[#E8DFD3]">
                <strong>{x.particle}</strong> ({x.use}): <span className="font-jp">{x.jp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
