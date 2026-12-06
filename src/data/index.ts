import { LESSONS_CORE } from './lessonsCore';
import { LESSONS_ADVANCED } from './lessonsAdvanced';
import { LessonModule, ModuleId, VocabItem } from '../types';

export const ALL_LESSONS: LessonModule[] = [...LESSONS_CORE, ...LESSONS_ADVANCED];

export const ALL_VOCAB: VocabItem[] = ALL_LESSONS.flatMap((lesson) => lesson.vocab);

export function getLessonById(id: ModuleId): LessonModule {
  return ALL_LESSONS.find((l) => l.id === id) ?? ALL_LESSONS[0];
}
