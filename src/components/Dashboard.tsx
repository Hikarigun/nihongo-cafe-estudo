import React from 'react';
import {
  CheckCircle2,
  Circle,
  Coffee,
  Flame,
  BookOpen,
  Brain,
  Layers,
  UserCheck,
  FileText,
  Sparkles,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { ModuleId, NavTab, UserProgress } from '../types';
import { ALL_LESSONS, ALL_VOCAB } from '../data';
import { ONE_DAY_STUDY_PLAN } from '../data/referenceTables';
import { QUIZ_QUESTIONS } from '../data/exercises';
import { SIMULATOR_SCENARIOS } from '../data/simulator';

interface DashboardProps {
  progress: UserProgress;
  onToggleChecklist: (taskId: string) => void;
  onNavigate: (tab: NavTab, moduleId?: ModuleId) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onToggleChecklist,
  onNavigate,
}) => {
  const totalTasks = ONE_DAY_STUDY_PLAN.reduce((sum, b) => sum + b.tasks.length, 0);
  const doneTasks = progress.completedChecklistIds.length;
  const masteredVocab = progress.masteredVocabIds.length;
  const totalVocab = ALL_VOCAB.length;
  const solvedQuiz = progress.correctQuizIds.length;
  const totalQuiz = QUIZ_QUESTIONS.length;
  const simDone = Object.keys(progress.completedScenarios).length;

  // Readiness calculation (weighted for a 1-day sprint)
  const readinessPct = Math.min(
    100,
    Math.round(
      (doneTasks / Math.max(1, totalTasks)) * 35 +
        (Math.min(masteredVocab, 80) / 80) * 20 +
        (Math.min(solvedQuiz, 45) / 45) * 25 +
        (simDone / Math.max(1, SIMULATOR_SCENARIOS.length)) * 20
    )
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#231F1D] via-[#2F2724] to-[#4A251D] text-white p-6 sm:p-8 shadow-lg">
        <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-[#C84B31]/20 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wide text-[#F9C6B8]">
              <Coffee className="w-3.5 h-3.5" />
              SPRINT INTENSIVO DE 1 DIA • IDIOMAS SEM FRONTEIRAS (IsF)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Missão Amanhã: <span className="text-[#F8A58E]">Nihongo Café</span>{' '}
              <span className="font-jp font-semibold text-white/90 text-xl sm:text-2xl">
                (にほんごカフェ)
              </span>
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Tudo das <strong>Lições 05, 09, 10, 11 e 12</strong> do <em>Irodori Introdutório</em> +{' '}
              <strong>Autoapresentação, Idade, Origem e Sobrevivência</strong> em um só lugar —
              com áudio nativo, simulador com 2 convidados japoneses e dezenas de exercícios para você{' '}
              <strong>responder e perguntar com segurança</strong>.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('self-intro')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C84B31] hover:bg-[#B23E26] text-white text-sm font-bold shadow-sm transition cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                1º Passo: Montar Minha Apresentação
              </button>
              <button
                type="button"
                onClick={() => onNavigate('simulator')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition cursor-pointer"
              >
                <Coffee className="w-4 h-4" />
                Simulador Nihongo Café
              </button>
            </div>
          </div>

          {/* Readiness Gauge Card */}
          <div className="shrink-0 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 min-w-[230px]">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-white/75 font-semibold">
              <span>Prontidão p/ Prova</span>
              <span className="inline-flex items-center gap-1 text-[#FBBF24]">
                <Flame className="w-3.5 h-3.5" /> {progress.xp} XP
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white">{readinessPct}%</span>
              <span className="text-xs text-white/75">
                {readinessPct < 30
                  ? 'Aquecendo!'
                  : readinessPct < 70
                  ? 'Bom ritmo!'
                  : 'Pronto p/ brilhar!'}
              </span>
            </div>
            <div className="mt-3 h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] via-[#E87A5D] to-[#4ADE80] transition-all duration-500"
                style={{ width: `${Math.max(4, readinessPct)}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-lg bg-black/20 p-2">
                <div className="font-bold text-sm">{masteredVocab}/{totalVocab}</div>
                <div className="text-white/65">Vocab</div>
              </div>
              <div className="rounded-lg bg-black/20 p-2">
                <div className="font-bold text-sm">{solvedQuiz}/{totalQuiz}</div>
                <div className="text-white/65">Quizzes</div>
              </div>
              <div className="rounded-lg bg-black/20 p-2">
                <div className="font-bold text-sm">{simDone}/{SIMULATOR_SCENARIOS.length}</div>
                <div className="text-white/65">Simulados</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert for Wrong Questions if any */}
      {progress.wrongQuizIds.length > 0 && (
        <div className="rounded-2xl bg-[#FEF6EB] border border-[#F5CBA7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#7C2D12]">
                Você tem {progress.wrongQuizIds.length} ponto(s) para revisar!
              </p>
              <p className="text-xs text-[#9A3412]">
                Revisar os próprios erros hoje garante que você não trave nas mesmas pegadinhas amanhã.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('exercises')}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-bold transition cursor-pointer"
          >
            Revisar Erros Agora <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Quick Launch Feature Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            tab: 'self-intro' as NavTab,
            icon: UserCheck,
            title: 'Minha Autoapresentação',
            desc: 'Gere seu roteiro pessoal com idade exata (ex.: はたち), rotina, gostos e áudio para treinar shadowing.',
            badge: 'ESSENCIAL',
            accent: 'text-[#C84B31] bg-[#FDF1EE]',
          },
          {
            tab: 'lessons' as NavTab,
            icon: BookOpen,
            title: 'Guia das 6 Unidades',
            desc: 'Explicações completas em PT, pegadinhas, vocabulário c/ áudio, diálogos do Irodori, kanji e cultura.',
            badge: 'Mód 0 + L05/09/10/11/12',
            accent: 'text-[#2B5B84] bg-[#EEF4FA]',
          },
          {
            tab: 'exercises' as NavTab,
            icon: Brain,
            title: 'Central de Exercícios',
            desc: '60+ Quizzes, Monte a Frase, Treino de Perguntar de Volta, Leitura Real e Gerador Infinito de Horas/Datas.',
            badge: '5 MODOS DE TREINO',
            accent: 'text-[#2F6F4E] bg-[#EDF7F1]',
          },
          {
            tab: 'simulator' as NavTab,
            icon: Coffee,
            title: 'Simulador Nihongo Café',
            desc: 'Converse com Kenta-san (Tóquio) e Misaki-san (Osaka) + Modo Entrevista em Voz Alta com microfone!',
            badge: 'PROVA REAL',
            accent: 'text-[#6B4E71] bg-[#F6F1F8]',
          },
          {
            tab: 'flashcards' as NavTab,
            icon: Layers,
            title: 'Flashcards Inteligentes',
            desc: `${totalVocab} cartões de vocabulário com repetição imediata para os erros e reprodução automática em japonês.`,
            badge: `${totalVocab} CARTÕES`,
            accent: 'text-[#B45309] bg-[#FEF6EB]',
          },
          {
            tab: 'cheatsheet' as NavTab,
            icon: FileText,
            title: 'Cola de Bolso (5 min antes)',
            desc: 'Tabela relâmpago de partículas, irregulares em vermelho, 15 perguntas de ouro e S.O.S. imprimível!',
            badge: 'REVISÃO RELÂMPAGO',
            accent: 'text-[#1E1B18] bg-[#F0EAE1]',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="group text-left rounded-2xl bg-white border border-[#E8DFD3] hover:border-[#C84B31]/50 p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[#6E6259] border border-[#E8DFD3]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-bold text-base text-[#1E1B18] group-hover:text-[#C84B31] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C534B] mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C84B31]">
                Abrir agora <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* 6 Modules Overview Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#1E1B18] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C84B31]" />
            Conteúdo Completo da Prova (Acesso Direto)
          </h2>
          <span className="text-xs text-[#6E6259]">Clique em qualquer lição para estudar</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_LESSONS.map((mod) => {
            const modVocab = mod.vocab.length;
            const modMastered = mod.vocab.filter((v) =>
              progress.masteredVocabIds.includes(v.id)
            ).length;
            const pct = Math.round((modMastered / Math.max(1, modVocab)) * 100);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate('lessons', mod.id)}
                className="text-left rounded-2xl bg-white border border-[#E8DFD3] hover:border-[#C84B31]/60 p-4 transition-all hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: mod.color }}
                  >
                    {mod.shortLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-[#6E6259]">
                    {modMastered}/{modVocab} vocab
                  </span>
                </div>
                <p className="font-jp font-bold text-sm text-[#1E1B18] mt-2.5">{mod.titleJp}</p>
                <p className="text-xs font-semibold text-[#5C534B] mt-0.5">{mod.titlePt}</p>
                <div className="mt-3 h-1.5 rounded-full bg-[#F0EAE1] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: mod.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 1-Day Intensive Study Roadmap Checklist */}
      <section className="rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#1E1B18]">
              📋 Roteiro de Guerra — Plano Intensivo de 1 Dia
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6259]">
              Siga os 4 blocos hoje e marque cada tarefa concluída. Sem pular etapas, você chega voando amanhã!
            </p>
          </div>
          <span className="self-start sm:self-center text-xs font-bold px-3 py-1.5 rounded-full bg-[#EDF7F1] text-[#2F6F4E] border border-[#2F6F4E]/20">
            {doneTasks} / {totalTasks} concluídas
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ONE_DAY_STUDY_PLAN.map((block) => {
            const blockDone = block.tasks.filter((t) =>
              progress.completedChecklistIds.includes(t.id)
            ).length;
            return (
              <div
                key={block.id}
                className="rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C84B31]">
                      {block.block}
                    </span>
                    <h3 className="font-bold text-sm text-[#1E1B18] mt-0.5">{block.title}</h3>
                  </div>
                  <span className="text-xs font-bold text-[#6E6259]">
                    {blockDone}/{block.tasks.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {block.tasks.map((task) => {
                    const checked = progress.completedChecklistIds.includes(task.id);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => onToggleChecklist(task.id)}
                        className={`w-full text-left flex items-start gap-2.5 p-2 rounded-xl transition cursor-pointer ${
                          checked
                            ? 'bg-[#EDF7F1]/80 text-[#2F6F4E]'
                            : 'bg-white hover:bg-[#F5EFE6] text-[#2E2925]'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#BCAE9C] shrink-0 mt-0.5" />
                        )}
                        <span className={`text-xs leading-snug ${checked ? 'line-through opacity-80' : ''}`}>
                          {task.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
