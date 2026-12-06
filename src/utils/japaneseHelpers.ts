// Geradores precisos de leituras japonesas (Idades, Horas 12h/24h, Meses, Dias do Mês) e Drills Infinitos

export interface ReadingResult {
  jp: string;
  kana: string;
  romaji: string;
  pt: string;
  irregular?: boolean;
}

const DIGIT_KANA: Record<number, string> = {
  1: 'いち',
  2: 'に',
  3: 'さん',
  4: 'よん',
  5: 'ご',
  6: 'ろく',
  7: 'なな',
  8: 'はち',
  9: 'きゅう',
};

const DIGIT_ROMAJI: Record<number, string> = {
  1: 'ichi',
  2: 'ni',
  3: 'san',
  4: 'yon',
  5: 'go',
  6: 'roku',
  7: 'nana',
  8: 'hachi',
  9: 'kyuu',
};

export function ageToJapanese(age: number): ReadingResult {
  const safeAge = Math.max(1, Math.min(99, Math.round(age)));
  if (safeAge === 20) {
    return {
      jp: '20歳',
      kana: 'はたち',
      romaji: 'hatachi',
      pt: '20 anos (leitura especial!)',
      irregular: true,
    };
  }

  const tens = Math.floor(safeAge / 10);
  const ones = safeAge % 10;

  let kanaPrefix = '';
  let romajiPrefix = '';
  if (tens === 1) {
    kanaPrefix = 'じゅう';
    romajiPrefix = 'juu';
  } else if (tens > 1) {
    kanaPrefix = DIGIT_KANA[tens] + 'じゅう';
    romajiPrefix = DIGIT_ROMAJI[tens] + 'juu';
  }

  if (ones === 0) {
    // 10, 30, 40...
    const baseTenKana = tens === 1 ? '' : DIGIT_KANA[tens];
    const baseTenRomaji = tens === 1 ? '' : DIGIT_ROMAJI[tens];
    return {
      jp: `${safeAge}歳`,
      kana: `${baseTenKana}じゅっさい`,
      romaji: `${baseTenRomaji}jussai`,
      pt: `${safeAge} anos`,
      irregular: true,
    };
  }

  let onesKana = DIGIT_KANA[ones] + 'さい';
  let onesRomaji = DIGIT_ROMAJI[ones] + 'sai';
  let irregular = false;

  if (ones === 1) {
    onesKana = 'いっさい';
    onesRomaji = 'issai';
    irregular = true;
  } else if (ones === 8) {
    onesKana = 'はっさい';
    onesRomaji = 'hassai';
    irregular = true;
  }

  return {
    jp: `${safeAge}歳`,
    kana: kanaPrefix + onesKana,
    romaji: romajiPrefix + onesRomaji,
    pt: `${safeAge} anos`,
    irregular,
  };
}

export const HOURS_MAP: Record<number, { kana: string; romaji: string; irregular?: boolean }> = {
  0: { kana: 'れいじ', romaji: 'reiji', irregular: true },
  1: { kana: 'いちじ', romaji: 'ichiji' },
  2: { kana: 'にじ', romaji: 'niji' },
  3: { kana: 'さんじ', romaji: 'sanji' },
  4: { kana: 'よじ', romaji: 'yoji', irregular: true },
  5: { kana: 'ごじ', romaji: 'goji' },
  6: { kana: 'ろくじ', romaji: 'rokuji' },
  7: { kana: 'しちじ', romaji: 'shichiji', irregular: true },
  8: { kana: 'はちじ', romaji: 'hachiji' },
  9: { kana: 'くじ', romaji: 'kuji', irregular: true },
  10: { kana: 'じゅうじ', romaji: 'juuji' },
  11: { kana: 'じゅういちじ', romaji: 'juuichiji' },
  12: { kana: 'じゅうにじ', romaji: 'juuniji' },
  13: { kana: 'じゅうさんじ', romaji: 'juusanji' },
  14: { kana: 'じゅうよじ', romaji: 'juuyoji', irregular: true },
  15: { kana: 'じゅうごじ', romaji: 'juugoji' },
  16: { kana: 'じゅうろくじ', romaji: 'juurokuji' },
  17: { kana: 'じゅうしちじ', romaji: 'juushichiji', irregular: true },
  18: { kana: 'じゅうはちじ', romaji: 'juuhachiji' },
  19: { kana: 'じゅうくじ', romaji: 'juukuji', irregular: true },
  20: { kana: 'にじゅうじ', romaji: 'nijuuji' },
  21: { kana: 'にじゅういちじ', romaji: 'nijuuichiji' },
  22: { kana: 'にじゅうにじ', romaji: 'nijuuniji' },
  23: { kana: 'にじゅうさんじ', romaji: 'nijuusanji' },
};

export const MINUTES_COMMON: Record<number, { jp: string; kana: string; romaji: string }> = {
  0: { jp: '', kana: '', romaji: '' },
  15: { jp: '15分', kana: 'じゅうごふん', romaji: 'juugofun' },
  30: { jp: '半', kana: 'はん', romaji: 'han' },
  45: { jp: '45分', kana: 'よんじゅうごふん', romaji: 'yonjuugofun' },
};

export function timeToJapanese(hour: number, minute: 0 | 15 | 30 | 45 = 0): ReadingResult {
  const h = HOURS_MAP[hour] ?? HOURS_MAP[12];
  const m = MINUTES_COMMON[minute];
  const minDisplay = minute === 0 ? '00' : String(minute);
  return {
    jp: `${hour}時${m.jp}`,
    kana: `${h.kana}${m.kana}`,
    romaji: `${h.romaji}${m.romaji ? ' ' + m.romaji : ''}`,
    pt: `${hour}h${minDisplay === '00' ? '' : minDisplay}`,
    irregular: h.irregular,
  };
}

export const MONTHS_LIST: ReadingResult[] = [
  { jp: '1月', kana: 'いちがつ', romaji: 'ichigatsu', pt: 'Janeiro' },
  { jp: '2月', kana: 'にがつ', romaji: 'nigatsu', pt: 'Fevereiro' },
  { jp: '3月', kana: 'さんがつ', romaji: 'sangatsu', pt: 'Março' },
  { jp: '4月', kana: 'しがつ', romaji: 'shigatsu', pt: 'Abril', irregular: true },
  { jp: '5月', kana: 'ごがつ', romaji: 'gogatsu', pt: 'Maio' },
  { jp: '6月', kana: 'ろくがつ', romaji: 'rokugatsu', pt: 'Junho' },
  { jp: '7月', kana: 'しちがつ', romaji: 'shichigatsu', pt: 'Julho', irregular: true },
  { jp: '8月', kana: 'はちがつ', romaji: 'hachigatsu', pt: 'Agosto' },
  { jp: '9月', kana: 'くがつ', romaji: 'kugatsu', pt: 'Setembro', irregular: true },
  { jp: '10月', kana: 'じゅうがつ', romaji: 'juugatsu', pt: 'Outubro' },
  { jp: '11月', kana: 'じゅういちがつ', romaji: 'juuichigatsu', pt: 'Novembro' },
  { jp: '12月', kana: 'じゅうにがつ', romaji: 'juunigatsu', pt: 'Dezembro' },
];

export const DAYS_OF_MONTH_LIST: ReadingResult[] = [
  { jp: '1日', kana: 'ついたち', romaji: 'tsuitachi', pt: 'dia 1', irregular: true },
  { jp: '2日', kana: 'ふつか', romaji: 'futsuka', pt: 'dia 2', irregular: true },
  { jp: '3日', kana: 'みっか', romaji: 'mikka', pt: 'dia 3', irregular: true },
  { jp: '4日', kana: 'よっか', romaji: 'yokka', pt: 'dia 4', irregular: true },
  { jp: '5日', kana: 'いつか', romaji: 'itsuka', pt: 'dia 5', irregular: true },
  { jp: '6日', kana: 'むいか', romaji: 'muika', pt: 'dia 6', irregular: true },
  { jp: '7日', kana: 'なのか', romaji: 'nanoka', pt: 'dia 7', irregular: true },
  { jp: '8日', kana: 'ようか', romaji: 'youka', pt: 'dia 8', irregular: true },
  { jp: '9日', kana: 'ここのか', romaji: 'kokonoka', pt: 'dia 9', irregular: true },
  { jp: '10日', kana: 'とおか', romaji: 'tooka', pt: 'dia 10', irregular: true },
  { jp: '11日', kana: 'じゅういちにち', romaji: 'juuichinichi', pt: 'dia 11' },
  { jp: '12日', kana: 'じゅうににち', romaji: 'juuninichi', pt: 'dia 12' },
  { jp: '13日', kana: 'じゅうさんにち', romaji: 'juusannichi', pt: 'dia 13' },
  { jp: '14日', kana: 'じゅうよっか', romaji: 'juuyokka', pt: 'dia 14', irregular: true },
  { jp: '15日', kana: 'じゅうごにち', romaji: 'juugonichi', pt: 'dia 15' },
  { jp: '16日', kana: 'じゅうろくにち', romaji: 'juurokunichi', pt: 'dia 16' },
  { jp: '17日', kana: 'じゅうしちにち', romaji: 'juushichinichi', pt: 'dia 17', irregular: true },
  { jp: '18日', kana: 'じゅうはちにち', romaji: 'juuhachinichi', pt: 'dia 18' },
  { jp: '19日', kana: 'じゅうくにち', romaji: 'juukunichi', pt: 'dia 19', irregular: true },
  { jp: '20日', kana: 'はつか', romaji: 'hatsuka', pt: 'dia 20', irregular: true },
  { jp: '21日', kana: 'にじゅういちにち', romaji: 'nijuuichinichi', pt: 'dia 21' },
  { jp: '22日', kana: 'にじゅうににち', romaji: 'nijuuninichi', pt: 'dia 22' },
  { jp: '23日', kana: 'にじゅうさんにち', romaji: 'nijuusannichi', pt: 'dia 23' },
  { jp: '24日', kana: 'にじゅうよっか', romaji: 'nijuuyokka', pt: 'dia 24', irregular: true },
  { jp: '25日', kana: 'にじゅうごにち', romaji: 'nijuugonichi', pt: 'dia 25' },
  { jp: '26日', kana: 'にじゅうろくにち', romaji: 'nijuurokunichi', pt: 'dia 26' },
  { jp: '27日', kana: 'にじゅうしちにち', romaji: 'nijuushichinichi', pt: 'dia 27', irregular: true },
  { jp: '28日', kana: 'にじゅうはちにち', romaji: 'nijuuhachinichi', pt: 'dia 28' },
  { jp: '29日', kana: 'にじゅうくにち', romaji: 'nijuukunichi', pt: 'dia 29', irregular: true },
  { jp: '30日', kana: 'さんじゅうにち', romaji: 'sanjuunichi', pt: 'dia 30' },
  { jp: '31日', kana: 'さんじゅういちにち', romaji: 'sanjuuichinichi', pt: 'dia 31' },
];

export const WEEKDAYS_LIST: ReadingResult[] = [
  { jp: '月曜日', kana: 'げつようび', romaji: 'getsuyoubi', pt: 'Segunda-feira' },
  { jp: '火曜日', kana: 'かようび', romaji: 'kayoubi', pt: 'Terça-feira' },
  { jp: '水曜日', kana: 'すいようび', romaji: 'suiyoubi', pt: 'Quarta-feira' },
  { jp: '木曜日', kana: 'もくようび', romaji: 'mokuyoubi', pt: 'Quinta-feira' },
  { jp: '金曜日', kana: 'きんようび', romaji: 'kinyoubi', pt: 'Sexta-feira' },
  { jp: '土曜日', kana: 'どようび', romaji: 'doyoubi', pt: 'Sábado' },
  { jp: '日曜日', kana: 'にちようび', romaji: 'nichiyoubi', pt: 'Domingo' },
];

export type DrillCategory = 'horas' | 'datas' | 'semana' | 'idades' | 'misto';

export interface GeneratedDrill {
  category: string;
  audioText: string;
  questionDisplay: string;
  correctLabel: string;
  correctKana: string;
  correctRomaji: string;
  options: string[];
  correctIndex: number;
  tip: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateNumberDrill(cat: DrillCategory): GeneratedDrill {
  const resolved: Exclude<DrillCategory, 'misto'> =
    cat === 'misto'
      ? (['horas', 'datas', 'semana', 'idades'][Math.floor(Math.random() * 4)] as Exclude<
          DrillCategory,
          'misto'
        >)
      : cat;

  if (resolved === 'horas') {
    const poolHours = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 19, 20, 22];
    const h = poolHours[Math.floor(Math.random() * poolHours.length)];
    const mins: (0 | 15 | 30 | 45)[] = [0, 0, 15, 30, 30, 45];
    const m = mins[Math.floor(Math.random() * mins.length)];
    const target = timeToJapanese(h, m);

    const distractors = new Set<string>([target.pt]);
    while (distractors.size < 4) {
      const dh = poolHours[Math.floor(Math.random() * poolHours.length)];
      const dm = mins[Math.floor(Math.random() * mins.length)];
      distractors.add(timeToJapanese(dh, dm).pt);
    }
    const opts = shuffle(Array.from(distractors));
    return {
      category: 'Horários (12h & 24h)',
      audioText: target.kana,
      questionDisplay: target.jp,
      correctLabel: target.pt,
      correctKana: target.kana,
      correctRomaji: target.romaji,
      options: opts,
      correctIndex: opts.indexOf(target.pt),
      tip: target.irregular
        ? `Atenção à leitura irregular: ${target.jp} lê-se "${target.kana}" (${target.romaji})!`
        : `${target.jp} lê-se "${target.kana}" (${target.romaji}).`,
    };
  }

  if (resolved === 'datas') {
    // 65% chance of irregular day to drill exam traps!
    const irregularDays = DAYS_OF_MONTH_LIST.filter((d) => d.irregular);
    const dayObj =
      Math.random() < 0.7
        ? irregularDays[Math.floor(Math.random() * irregularDays.length)]
        : DAYS_OF_MONTH_LIST[Math.floor(Math.random() * DAYS_OF_MONTH_LIST.length)];
    const monthObj = MONTHS_LIST[Math.floor(Math.random() * MONTHS_LIST.length)];
    const label = `${dayObj.pt} de ${monthObj.pt}`;

    const distractors = new Set<string>([label]);
    while (distractors.size < 4) {
      const dm = MONTHS_LIST[Math.floor(Math.random() * MONTHS_LIST.length)];
      const dd = DAYS_OF_MONTH_LIST[Math.floor(Math.random() * DAYS_OF_MONTH_LIST.length)];
      distractors.add(`${dd.pt} de ${dm.pt}`);
    }
    const opts = shuffle(Array.from(distractors));
    return {
      category: 'Meses & Dias do Mês',
      audioText: `${monthObj.kana}${dayObj.kana}`,
      questionDisplay: `${monthObj.jp}${dayObj.jp}`,
      correctLabel: label,
      correctKana: `${monthObj.kana} ${dayObj.kana}`,
      correctRomaji: `${monthObj.romaji} ${dayObj.romaji}`,
      options: opts,
      correctIndex: opts.indexOf(label),
      tip: `Lembre: ${monthObj.jp} = ${monthObj.kana} | ${dayObj.jp} = ${dayObj.kana}.`,
    };
  }

  if (resolved === 'semana') {
    const target = WEEKDAYS_LIST[Math.floor(Math.random() * WEEKDAYS_LIST.length)];
    const distractors = new Set<string>([target.pt]);
    while (distractors.size < 4) {
      distractors.add(WEEKDAYS_LIST[Math.floor(Math.random() * WEEKDAYS_LIST.length)].pt);
    }
    const opts = shuffle(Array.from(distractors));
    return {
      category: 'Dias da Semana',
      audioText: target.kana,
      questionDisplay: target.jp,
      correctLabel: target.pt,
      correctKana: target.kana,
      correctRomaji: target.romaji,
      options: opts,
      correctIndex: opts.indexOf(target.pt),
      tip: `${target.jp} (${target.kana}) = ${target.pt}.`,
    };
  }

  // idades
  const agePool = [18, 19, 20, 21, 22, 23, 24, 25, 27, 28, 29, 30, 31, 35, 38, 40];
  const age = agePool[Math.floor(Math.random() * agePool.length)];
  const target = ageToJapanese(age);
  const distractors = new Set<string>([`${age} anos`]);
  while (distractors.size < 4) {
    const da = agePool[Math.floor(Math.random() * agePool.length)];
    distractors.add(`${da} anos`);
  }
  const opts = shuffle(Array.from(distractors));
  return {
    category: 'Idades (〜歳)',
    audioText: target.kana,
    questionDisplay: target.jp,
    correctLabel: `${age} anos`,
    correctKana: target.kana,
    correctRomaji: target.romaji,
    options: opts,
    correctIndex: opts.indexOf(`${age} anos`),
    tip:
      age === 20
        ? 'EXCEÇÃO CLÁSSICA: 20歳 lê-se はたち (hatachi)!'
        : `${target.jp} lê-se "${target.kana}" (${target.romaji}).`,
  };
}
