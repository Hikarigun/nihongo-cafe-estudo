export type ModuleId = 'm0' | 'l05' | 'l09' | 'l10' | 'l11' | 'l12';

export type DisplayMode = 'furigana-romaji' | 'furigana' | 'kanji-only';

export type NavTab =
  | 'dashboard'
  | 'self-intro'
  | 'lessons'
  | 'exercises'
  | 'flashcards'
  | 'simulator'
  | 'cheatsheet';

export interface JpPhrase {
  jp: string;
  kana: string;
  romaji: string;
  pt: string;
  note?: string;
}

export interface VocabItem extends JpPhrase {
  id: string;
  category: string;
  moduleId: ModuleId;
  irregular?: boolean;
}

export interface GrammarPoint {
  id: string;
  number: string;
  pattern: string;
  patternKana?: string;
  titlePt: string;
  explanation: string[];
  trapWarning?: string;
  examples: {
    speaker?: string;
    jp: string;
    kana: string;
    romaji: string;
    pt: string;
  }[];
}

export interface DialogueLine {
  speaker: string;
  jp: string;
  kana: string;
  romaji: string;
  pt: string;
}

export interface LessonDialogue {
  id: string;
  title: string;
  context: string;
  lines: DialogueLine[];
}

export interface FlowchartBranch {
  label: string;
  lines: DialogueLine[];
}

export interface SpeakingFlowchart {
  id: string;
  title: string;
  goal: string;
  opening: DialogueLine[];
  branches: FlowchartBranch[];
}

export interface KanjiEntry {
  kanji: string;
  kana: string;
  romaji: string;
  pt: string;
  example: JpPhrase;
}

export interface CulturalTip {
  title: string;
  jpTerm: string;
  summary: string;
  conversationHook: JpPhrase;
}

export interface LessonModule {
  id: ModuleId;
  shortLabel: string;
  numberLabel: string;
  titleJp: string;
  titleKana: string;
  titlePt: string;
  topicPt: string;
  color: string;
  accentBg: string;
  canDos: string[];
  examTips: string[];
  grammar: GrammarPoint[];
  vocab: VocabItem[];
  flowcharts: SpeakingFlowchart[];
  dialogues: LessonDialogue[];
  kanji: KanjiEntry[];
  culture: CulturalTip[];
}

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  category:
    | 'gramatica'
    | 'particulas'
    | 'vocabulario'
    | 'leitura-irregular'
    | 'conversacao'
    | 'compreensao';
  prompt: string;
  jpContext?: string;
  kanaContext?: string;
  romajiContext?: string;
  audioText?: string;
  options: {
    label: string;
    kana?: string;
    romaji?: string;
    pt?: string;
  }[];
  correctIndex: number;
  explanation: string;
}

export interface SentenceBuilderItem {
  id: string;
  moduleId: ModuleId;
  direction: 'responder' | 'perguntar';
  promptPt: string;
  hint: string;
  chunks: string[]; // correct order
  fullKana: string;
  fullRomaji: string;
  explanation: string;
}

export interface QuestionDrillItem {
  id: string;
  moduleId: ModuleId;
  situationPt: string;
  goalPt: string;
  options: {
    jp: string;
    kana: string;
    romaji: string;
  }[];
  correctIndex: number;
  expectedReply: JpPhrase;
  explanation: string;
}

export interface ReadingCase {
  id: string;
  moduleId: ModuleId;
  type: 'cartaz' | 'memo' | 'quadro' | 'sns';
  title: string;
  subtitle: string;
  contentLines: string[];
  badge?: string;
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface SimulatorOption {
  jp: string;
  kana: string;
  romaji: string;
  pt: string;
  quality: 'best' | 'ok' | 'wrong';
  feedback: string;
  guestFollowUp?: {
    speaker: 'kenta' | 'misaki';
    jp: string;
    kana: string;
    romaji: string;
    pt: string;
  };
}

export interface SimulatorTurn {
  speaker: 'kenta' | 'misaki';
  jp: string;
  kana: string;
  romaji: string;
  pt: string;
  situationNote?: string;
  options: SimulatorOption[];
}

export interface SimulatorScenario {
  id: string;
  title: string;
  badge: string;
  moduleId: ModuleId | 'all';
  description: string;
  turns: SimulatorTurn[];
}

export interface SpeakingPromptCard {
  id: string;
  moduleId: ModuleId;
  guest: 'kenta' | 'misaki';
  questionJp: string;
  questionKana: string;
  questionRomaji: string;
  questionPt: string;
  structureHint: string;
  modelAnswers: JpPhrase[];
  askBackSuggestion: JpPhrase;
}

export interface SelfIntroProfile {
  nameRomaji: string;
  nameKatakana: string;
  age: number;
  city: string;
  occupationType: 'student' | 'worker';
  majorOrJobJp: string;
  majorOrJobKana: string;
  majorOrJobPt: string;
  favJpFood: string;
  dislikeJpFood: string;
  favDrink: string;
  breakfastHabit: 'bread' | 'rice' | 'cereal' | 'skip';
  wakeTime: string;
  sleepTime: string;
  mainHobby: string;
  specificHobby: string;
  dayOffActivity: string;
  dayOffFrequency: 'いつも' | 'たいてい' | 'よく' | 'ときどき';
  inviteActivity: string;
}

export interface UserProgress {
  completedChecklistIds: string[];
  masteredVocabIds: string[];
  correctQuizIds: string[];
  wrongQuizIds: string[];
  completedBuilderIds: string[];
  completedQuestionDrillIds: string[];
  completedScenarios: Record<string, number>; // scenarioId -> best %
  xp: number;
}
