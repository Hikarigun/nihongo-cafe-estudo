import React, { useMemo, useState } from 'react';
import { Volume2, Square, Sparkles, UserCheck, MessageCircleQuestion, RotateCcw } from 'lucide-react';
import { DisplayMode, SelfIntroProfile } from '../types';
import { ageToJapanese, timeToJapanese } from '../utils/japaneseHelpers';
import { speakSequence, stopSpeaking } from '../utils/speech';
import { JapaneseText } from './JapaneseText';

interface SelfIntroBuilderProps {
  profile: SelfIntroProfile;
  onChange: (next: SelfIntroProfile) => void;
  displayMode: DisplayMode;
  speechRate: number;
}

const FOOD_OPTIONS = [
  { jp: 'すし', kana: 'すし', romaji: 'sushi', pt: 'sushi' },
  { jp: 'ラーメン', kana: 'ラーメン', romaji: 'raamen', pt: 'lámen' },
  { jp: 'うどん', kana: 'うどん', romaji: 'udon', pt: 'udon' },
  { jp: '天ぷら', kana: 'てんぷら', romaji: 'tenpura', pt: 'tempurá' },
  { jp: 'カレー', kana: 'カレー', romaji: 'karee', pt: 'curry' },
  { jp: '牛丼', kana: 'ぎゅうどん', romaji: 'gyuudon', pt: 'gyuudon' },
  { jp: '焼肉', kana: 'やきにく', romaji: 'yakiniku', pt: 'yakiniku' },
  { jp: '刺身', kana: 'さしみ', romaji: 'sashimi', pt: 'sashimi' },
];

const DISLIKE_OPTIONS = [
  { jp: '納豆', kana: 'なっとう', romaji: 'nattou', pt: 'nattō' },
  { jp: 'わさび', kana: 'わさび', romaji: 'wasabi', pt: 'wasabi' },
  { jp: '梅干し', kana: 'うめぼし', romaji: 'umeboshi', pt: 'umeboshi' },
  { jp: '刺身', kana: 'さしみ', romaji: 'sashimi', pt: 'sashimi' },
  { jp: '辛い食べ物', kana: 'からい たべもの', romaji: 'karai tabemono', pt: 'comida apimentada' },
];

const DRINK_OPTIONS = [
  { jp: 'コーヒー', kana: 'コーヒー', romaji: 'koohii', pt: 'café' },
  { jp: 'お茶', kana: 'おちゃ', romaji: 'ocha', pt: 'chá verde' },
  { jp: '紅茶', kana: 'こうちゃ', romaji: 'koucha', pt: 'chá preto' },
  { jp: 'オレンジジュース', kana: 'オレンジジュース', romaji: 'orenji juusu', pt: 'suco de laranja' },
  { jp: '水', kana: 'みず', romaji: 'mizu', pt: 'água' },
  { jp: 'ビール', kana: 'ビール', romaji: 'biiru', pt: 'cerveja' },
];

const HOBBY_OPTIONS = [
  { jp: 'アニメとマンガ', kana: 'アニメと マンガ', romaji: 'anime to manga', pt: 'anime e mangá', specificDefault: '「ワンピース」や「ドラゴンボール」' },
  { jp: '音楽', kana: 'おんがく', romaji: 'ongaku', pt: 'música', specificDefault: 'ロックやポップス' },
  { jp: '映画', kana: 'えいが', romaji: 'eiga', pt: 'filmes/cinema', specificDefault: 'アクション映画やSF' },
  { jp: 'ゲーム', kana: 'ゲーム', romaji: 'geemu', pt: 'videogames', specificDefault: 'RPGや任天堂のゲーム' },
  { jp: 'スポーツ', kana: 'スポーツ', romaji: 'supootsu', pt: 'esportes', specificDefault: 'サッカーや水泳' },
  { jp: '読書', kana: 'どくしょ', romaji: 'dokusho', pt: 'leitura', specificDefault: 'ミステリーやファンタジー' },
  { jp: '料理', kana: 'りょうり', romaji: 'ryouri', pt: 'culinária', specificDefault: 'ブラジル料理や日本料理' },
];

const DAYOFF_OPTIONS = [
  { jp: 'うちでゆっくりします', kana: 'うちで ゆっくりします', romaji: 'uchi de yukkuri shimasu', pt: 'descanso em casa' },
  { jp: 'うちで映画を見ます', kana: 'うちで えいがを みます', romaji: 'uchi de eiga o mimasu', pt: 'assisto filmes em casa' },
  { jp: 'うちでゲームをします', kana: 'うちで ゲームを します', romaji: 'uchi de geemu o shimasu', pt: 'jogo videogame em casa' },
  { jp: '音楽を聞いたり、本を読んだりします', kana: 'おんがくを きいたり、ほんを よんだり します', romaji: 'ongaku o kiitari, hon o yondari shimasu', pt: 'ouço música e leio livros' },
  { jp: '友だちと買い物をします', kana: 'ともだちと かいものを します', romaji: 'tomodachi to kaimono o shimasu', pt: 'faço compras com amigos' },
  { jp: '外でスポーツをします', kana: 'そとで スポーツを します', romaji: 'soto de supootsu o shimasu', pt: 'pratico esportes fora de casa' },
  { jp: '日本語を勉強します', kana: 'にほんごを べんきょうします', romaji: 'nihongo o benkyou shimasu', pt: 'estudo japonês' },
];

const INVITE_OPTIONS = [
  { jp: 'ブラジル料理を食べに行きませんか？', kana: 'ブラジルりょうりを たべに いきませんか？', romaji: 'Burajiru ryouri o tabe ni ikimasen ka?', pt: 'ir comer comida brasileira' },
  { jp: 'ラーメンを食べに行きませんか？', kana: 'ラーメンを たべに いきませんか？', romaji: 'raamen o tabe ni ikimasen ka?', pt: 'ir comer lámen' },
  { jp: '映画を見に行きませんか？', kana: 'えいがを みに いきませんか？', romaji: 'eiga o mi ni ikimasen ka?', pt: 'ir ver um filme' },
  { jp: 'コーヒーを飲みに行きませんか？', kana: 'コーヒーを のみに いきませんか？', romaji: 'koohii o nomi ni ikimasen ka?', pt: 'ir tomar café' },
];

const MAJOR_PRESETS = [
  { jp: 'コンピュータ科学', kana: 'コンピュータかがく', pt: 'Ciência da Computação' },
  { jp: '工学', kana: 'こうがく', pt: 'Engenharia' },
  { jp: '日本語', kana: 'にほんご', pt: 'Língua Japonesa' },
  { jp: '医学', kana: 'いがく', pt: 'Medicina' },
  { jp: '法学', kana: 'ほうがく', pt: 'Direito' },
  { jp: '経済学', kana: 'けいざいがく', pt: 'Economia' },
  { jp: '文学', kana: 'ぶんがく', pt: 'Letras / Literatura' },
  { jp: 'デザイン', kana: 'デザイン', pt: 'Design' },
];

const WAKE_HOURS = [5, 6, 7, 8, 9, 10];
const SLEEP_HOURS = [22, 23, 0, 1, 2];

export const SelfIntroBuilder: React.FC<SelfIntroBuilderProps> = ({
  profile,
  onChange,
  displayMode,
  speechRate,
}) => {
  const [playingIdx, setPlayingIdx] = useState<number>(-1);
  const [hidePt, setHidePt] = useState(false);

  const ageJp = useMemo(() => ageToJapanese(profile.age), [profile.age]);

  const wakeHourNum = parseInt(profile.wakeTime, 10) || 7;
  const sleepHourNum = parseInt(profile.sleepTime, 10);
  const resolvedSleep = isNaN(sleepHourNum) ? 23 : sleepHourNum;

  const wakeJp = useMemo(() => timeToJapanese(wakeHourNum, 0), [wakeHourNum]);
  const sleepDisplayHour = resolvedSleep === 22 ? 10 : resolvedSleep === 23 ? 11 : resolvedSleep === 0 ? 12 : resolvedSleep;
  const sleepPrefix = resolvedSleep <= 2 ? '午前' : '夜';
  const sleepPrefixKana = resolvedSleep <= 2 ? 'ごぜん ' : 'よるは ';
  const sleepPrefixRomaji = resolvedSleep <= 2 ? 'gozen ' : 'yoru wa ';
  const sleepJp = useMemo(() => timeToJapanese(sleepDisplayHour, 0), [sleepDisplayHour]);

  const favFoodObj = FOOD_OPTIONS.find((f) => f.jp === profile.favJpFood) ?? FOOD_OPTIONS[0];
  const dislikeObj = DISLIKE_OPTIONS.find((f) => f.jp === profile.dislikeJpFood) ?? DISLIKE_OPTIONS[0];
  const drinkObj = DRINK_OPTIONS.find((d) => d.jp === profile.favDrink) ?? DRINK_OPTIONS[0];
  const hobbyObj = HOBBY_OPTIONS.find((h) => h.jp === profile.mainHobby) ?? HOBBY_OPTIONS[0];
  const dayOffObj = DAYOFF_OPTIONS.find((d) => d.jp === profile.dayOffActivity) ?? DAYOFF_OPTIONS[0];
  const inviteObj = INVITE_OPTIONS.find((i) => i.jp === profile.inviteActivity) ?? INVITE_OPTIONS[0];

  const displayName = profile.nameKatakana.trim() || profile.nameRomaji.trim() || 'ルーカス';
  const displayNameRomaji = profile.nameRomaji.trim() || 'Lucas';
  const displayCity = profile.city.trim() || 'サンパウロ';

  const generatedLines = useMemo(() => {
    const occLine =
      profile.occupationType === 'student'
        ? {
            tag: 'Ocupação / Curso',
            jp: `大学生です。大学で${profile.majorOrJobJp || '日本語'}を勉強しています。`,
            kana: `だいがくせいです。だいがくで ${profile.majorOrJobKana || 'にほんご'}を べんきょうしています。`,
            romaji: `Daigakusei desu. Daigaku de ${profile.majorOrJobPt || 'Nihongo'} o benkyou shite imasu.`,
            pt: `Sou universitário(a). Estudo ${profile.majorOrJobPt || 'Japonês'} na universidade.`,
          }
        : {
            tag: 'Profissão',
            jp: `会社員です。今、日本語を勉強しています。`,
            kana: `かいしゃいんです。いま、にほんごを べんきょうしています。`,
            romaji: `Kaishain desu. Ima, nihongo o benkyou shite imasu.`,
            pt: `Trabalho em empresa. Agora estou estudando japonês.`,
          };

    const breakfastMap = {
      bread: {
        jp: `朝ご飯は、いつもパンと卵を食べます。${drinkObj.jp}を飲みます。`,
        kana: `あさごはんは、いつも パンと たまごを たべます。${drinkObj.kana}を のみます。`,
        romaji: `Asagohan wa, itsumo pan to tamago o tabemasu. ${drinkObj.romaji} o nomimasu.`,
        pt: `No café da manhã, sempre como pão e ovo. Bebo ${drinkObj.pt}.`,
      },
      rice: {
        jp: `朝ご飯は、ご飯と果物をよく食べます。${drinkObj.jp}を飲みます。`,
        kana: `あさごはんは、ごはんと くだものを よく たべます。${drinkObj.kana}を のみます。`,
        romaji: `Asagohan wa, gohan to kudamono o yoku tabemasu. ${drinkObj.romaji} o nomimasu.`,
        pt: `No café da manhã, costumo comer arroz e frutas. Bebo ${drinkObj.pt}.`,
      },
      cereal: {
        jp: `朝ご飯は、シリアルとヨーグルトをよく食べます。${drinkObj.jp}を飲みます。`,
        kana: `あさごはんは、シリアルと ヨーグルトを よく たべます。${drinkObj.kana}を のみます。`,
        romaji: `Asagohan wa, shiriaru to yooguruto o yoku tabemasu. ${drinkObj.romaji} o nomimasu.`,
        pt: `No café da manhã, costumo comer cereal e iogurte. Bebo ${drinkObj.pt}.`,
      },
      skip: {
        jp: `朝ご飯は、あまり食べません。${drinkObj.jp}を飲みます。`,
        kana: `あさごはんは、あまり たべません。${drinkObj.kana}を のみます。`,
        romaji: `Asagohan wa, amari tabemasen. ${drinkObj.romaji} o nomimasu.`,
        pt: `Não costumo tomar café da manhã. Bebo ${drinkObj.pt}.`,
      },
    };

    return [
      {
        tag: '1. Saudação & Nome',
        jp: `はじめまして！${displayName}です。`,
        kana: `はじめまして！${displayName}です。`,
        romaji: `Hajimemashite! ${displayNameRomaji} desu.`,
        pt: `Muito prazer! Sou ${displayNameRomaji}.`,
      },
      {
        tag: '2. Origem & Onde Mora',
        jp: `ブラジルから来ました。${displayCity}に住んでいます。`,
        kana: `ブラジルから きました。${displayCity}に すんでいます。`,
        romaji: `Burajiru kara kimashita. ${displayCity} ni sunde imasu.`,
        pt: `Sou do Brasil. Moro em ${displayCity}.`,
      },
      {
        tag: `3. Idade ${ageJp.irregular ? '⚠️ LEITURA ESPECIAL!' : ''}`,
        jp: `${ageJp.jp}です。`,
        kana: `${ageJp.kana}です。`,
        romaji: `${ageJp.romaji} desu.`,
        pt: `Tenho ${profile.age} anos.${profile.age === 20 ? ' (20歳 lê-se はたち!)' : ''}`,
      },
      {
        ...occLine,
        tag: `4. ${occLine.tag}`,
      },
      {
        tag: '5. Comidas (Lição 05)',
        jp: `日本の食べ物の中で、${favFoodObj.jp}が大好きです！でも、${dislikeObj.jp}は、ちょっと……。`,
        kana: `にほんの たべものの なかで、${favFoodObj.kana}が だいすきです！でも、${dislikeObj.kana}は、ちょっと……。`,
        romaji: `Nihon no tabemono no naka de, ${favFoodObj.romaji} ga daisuki desu! Demo, ${dislikeObj.romaji} wa, chotto...`,
        pt: `Entre as comidas japonesas, eu amo ${favFoodObj.pt}! Mas ${dislikeObj.pt} eu não gosto muito...`,
      },
      {
        tag: '6. Café da Manhã (Lição 05)',
        ...breakfastMap[profile.breakfastHabit],
      },
      {
        tag: '7. Rotina & Horários (Lição 09)',
        jp: `毎日、だいたい${wakeJp.jp}ごろ起きます。${sleepPrefix}${sleepJp.jp}ごろ寝ます。`,
        kana: `まいにち、だいたい ${wakeJp.kana}ごろ おきます。${sleepPrefixKana}${sleepJp.kana}ごろ ねます。`,
        romaji: `Mainichi, daitai ${wakeJp.romaji} goro okimasu. ${sleepPrefixRomaji}${sleepJp.romaji} goro nemasu.`,
        pt: `Todos os dias acordo por volta das ${wakeJp.pt}. Durmo por volta das ${resolvedSleep}h.`,
      },
      {
        tag: '8. Hobbies & Dia de Folga (Lição 11)',
        jp: `趣味は${hobbyObj.jp}です。休みの日は、${profile.dayOffFrequency}、${dayOffObj.jp}。`,
        kana: `しゅみは ${hobbyObj.kana}です。やすみの ひは、${profile.dayOffFrequency}、${dayOffObj.kana}。`,
        romaji: `Shumi wa ${hobbyObj.romaji} desu. Yasumi no hi wa, ${profile.dayOffFrequency}, ${dayOffObj.romaji}.`,
        pt: `Meu hobby é ${hobbyObj.pt}. Nos dias de folga, (${profile.dayOffFrequency}) ${dayOffObj.pt}.`,
      },
      {
        tag: '9. Fechamento Educado',
        jp: `どうぞよろしくお願いします！`,
        kana: `どうぞ よろしく おねがいします！`,
        romaji: `Douzo yoroshiku onegaishimasu!`,
        pt: `Muito prazer em conhecê-lo(a)!`,
      },
      {
        tag: '10. Convite / Pergunta Bônus p/ os Japoneses (Lição 12)',
        jp: `今度、いっしょに${inviteObj.jp}`,
        kana: `こんど、いっしょに ${inviteObj.kana}`,
        romaji: `Kondo, issho ni ${inviteObj.romaji}`,
        pt: `Um dia desses, gostaria de ${inviteObj.pt} juntos?`,
      },
    ];
  }, [
    displayName,
    displayNameRomaji,
    displayCity,
    ageJp,
    profile,
    favFoodObj,
    dislikeObj,
    drinkObj,
    wakeJp,
    sleepJp,
    sleepPrefix,
    sleepPrefixKana,
    sleepPrefixRomaji,
    resolvedSleep,
    hobbyObj,
    dayOffObj,
    inviteObj,
  ]);

  const handlePlayAll = () => {
    if (playingIdx >= 0) {
      stopSpeaking();
      setPlayingIdx(-1);
      return;
    }
    speakSequence(
      generatedLines.map((l) => l.kana),
      speechRate,
      (idx) => setPlayingIdx(idx),
      () => setPlayingIdx(-1),
      750
    );
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-[#E8DFD3] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C84B31] uppercase tracking-wider">
              <UserCheck className="w-4 h-4" />
              Gerador Personalizado para o Nihongo Café
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E1B18] mt-1">
              Seu Script Real de Autoapresentação & Conversa
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6259] mt-1">
              Preencha com os <strong>seus dados verdadeiros</strong>. O app gera automaticamente todas as frases corretas — inclusive a leitura certa da sua idade e horários — para você ouvir e repetir em voz alta!
            </p>
          </div>
          <button
            type="button"
            onClick={handlePlayAll}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shadow-xs transition cursor-pointer ${
              playingIdx >= 0
                ? 'bg-[#1E1B18] text-white'
                : 'bg-[#C84B31] hover:bg-[#B23E26] text-white'
            }`}
          >
            {playingIdx >= 0 ? (
              <>
                <Square className="w-4 h-4" /> Parar Shadowing
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" /> Ouvir Tudo (Shadowing)
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E8DFD3] p-5 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#5C534B]">
              Seus Dados Reais
            </h2>
            <span className="text-[11px] text-[#2F6F4E] font-semibold">Salvo automaticamente</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Seu Nome</label>
              <input
                type="text"
                value={profile.nameRomaji}
                onChange={(e) => onChange({ ...profile, nameRomaji: e.target.value })}
                placeholder="Ex.: Lucas"
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:outline-none focus:border-[#C84B31]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Em Katakana</label>
              <input
                type="text"
                value={profile.nameKatakana}
                onChange={(e) => onChange({ ...profile, nameKatakana: e.target.value })}
                placeholder="Ex.: ルーカス"
                className="w-full font-jp rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:outline-none focus:border-[#C84B31]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">
                Idade ({ageJp.kana})
              </label>
              <input
                type="number"
                min={10}
                max={90}
                value={profile.age}
                onChange={(e) => onChange({ ...profile, age: Number(e.target.value) || 20 })}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:outline-none focus:border-[#C84B31]"
              />
              {ageJp.irregular && (
                <p className="text-[11px] font-bold text-[#C84B31] mt-1">
                  Atenção! Lê-se: {ageJp.kana} ({ageJp.romaji})
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Cidade (Katakana/PT)</label>
              <input
                type="text"
                value={profile.city}
                onChange={(e) => onChange({ ...profile, city: e.target.value })}
                placeholder="Ex.: サンパウロ / クリチバ"
                className="w-full font-jp rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:outline-none focus:border-[#C84B31]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4A433D] mb-1">Você é:</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'student' as const, label: 'Universitário (大学生)' },
                { id: 'worker' as const, label: 'Trabalhador (会社員)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ ...profile, occupationType: opt.id })}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    profile.occupationType === opt.id
                      ? 'bg-[#231F1D] text-white border-[#231F1D]'
                      : 'bg-[#FAF7F2] text-[#4A433D] border-[#DFD5C8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {profile.occupationType === 'student' && (
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Seu Curso / Área</label>
              <select
                value={profile.majorOrJobJp}
                onChange={(e) => {
                  const found = MAJOR_PRESETS.find((m) => m.jp === e.target.value);
                  if (found) {
                    onChange({
                      ...profile,
                      majorOrJobJp: found.jp,
                      majorOrJobKana: found.kana,
                      majorOrJobPt: found.pt,
                    });
                  }
                }}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm focus:outline-none focus:border-[#C84B31]"
              >
                {MAJOR_PRESETS.map((m) => (
                  <option key={m.jp} value={m.jp}>
                    {m.pt} ({m.jp})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Comida JP Favorita</label>
              <select
                value={profile.favJpFood}
                onChange={(e) => onChange({ ...profile, favJpFood: e.target.value })}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                {FOOD_OPTIONS.map((f) => (
                  <option key={f.jp} value={f.jp}>
                    {f.jp} ({f.pt})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Não gosta muito (ちょっと…)</label>
              <select
                value={profile.dislikeJpFood}
                onChange={(e) => onChange({ ...profile, dislikeJpFood: e.target.value })}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                {DISLIKE_OPTIONS.map((f) => (
                  <option key={f.jp} value={f.jp}>
                    {f.jp} ({f.pt})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Bebida Favorita</label>
              <select
                value={profile.favDrink}
                onChange={(e) => onChange({ ...profile, favDrink: e.target.value })}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                {DRINK_OPTIONS.map((d) => (
                  <option key={d.jp} value={d.jp}>
                    {d.jp} ({d.pt})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Café da Manhã</label>
              <select
                value={profile.breakfastHabit}
                onChange={(e) =>
                  onChange({
                    ...profile,
                    breakfastHabit: e.target.value as SelfIntroProfile['breakfastHabit'],
                  })
                }
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                <option value="bread">Pão e ovo (パンと卵)</option>
                <option value="rice">Arroz e frutas (ご飯と果物)</option>
                <option value="cereal">Cereal e iogurte</option>
                <option value="skip">Não costumo comer (あまり食べません)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Hora que acorda</label>
              <select
                value={profile.wakeTime}
                onChange={(e) => onChange({ ...profile, wakeTime: e.target.value })}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                {WAKE_HOURS.map((h) => {
                  const t = timeToJapanese(h);
                  return (
                    <option key={h} value={String(h)}>
                      {h}:00 ({t.kana})
                    </option>
                  );
                })}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Hora que dorme</label>
              <select
                value={profile.sleepTime}
                onChange={(e) => onChange({ ...profile, sleepTime: e.target.value })}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                {SLEEP_HOURS.map((h) => (
                  <option key={h} value={String(h)}>
                    {h}:00
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Hobby Principal</label>
              <select
                value={profile.mainHobby}
                onChange={(e) => onChange({ ...profile, mainHobby: e.target.value })}
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                {HOBBY_OPTIONS.map((h) => (
                  <option key={h.jp} value={h.jp}>
                    {h.jp} ({h.pt})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#4A433D] mb-1">Frequência na Folga</label>
              <select
                value={profile.dayOffFrequency}
                onChange={(e) =>
                  onChange({
                    ...profile,
                    dayOffFrequency: e.target.value as SelfIntroProfile['dayOffFrequency'],
                  })
                }
                className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
              >
                <option value="いつも">いつも (sempre)</option>
                <option value="たいてい">たいてい (geralmente)</option>
                <option value="よく">よく (frequentemente)</option>
                <option value="ときどき">ときどき (às vezes)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4A433D] mb-1">O que faz nos dias de folga</label>
            <select
              value={profile.dayOffActivity}
              onChange={(e) => onChange({ ...profile, dayOffActivity: e.target.value })}
              className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
            >
              {DAYOFF_OPTIONS.map((d) => (
                <option key={d.jp} value={d.jp}>
                  {d.pt} ({d.jp})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4A433D] mb-1">Convite para praticar (Lição 12)</label>
            <select
              value={profile.inviteActivity}
              onChange={(e) => onChange({ ...profile, inviteActivity: e.target.value })}
              className="w-full rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-sm"
            >
              {INVITE_OPTIONS.map((i) => (
                <option key={i.jp} value={i.jp}>
                  {i.pt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Generated Live Script Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#5C534B] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C84B31]" />
              Seu Roteiro Pronto para Decorar & Falar
            </h2>
            <button
              type="button"
              onClick={() => setHidePt((v) => !v)}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white border border-[#E8DFD3] text-[#5C534B] hover:border-[#C84B31] transition cursor-pointer"
            >
              {hidePt ? 'Mostrar Traduções' : 'Ocultar PT (Testar)'}
            </button>
          </div>

          <div className="space-y-3">
            {generatedLines.map((line, index) => (
              <div
                key={line.tag}
                className={`rounded-2xl border p-4 transition-all ${
                  playingIdx === index
                    ? 'bg-[#FDF1EE] border-[#C84B31] shadow-sm scale-[1.01]'
                    : 'bg-white border-[#E8DFD3]'
                }`}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C84B31] mb-2">
                  {line.tag}
                </div>
                <JapaneseText
                  jp={line.jp}
                  kana={line.kana}
                  romaji={line.romaji}
                  pt={line.pt}
                  displayMode={displayMode}
                  speechRate={speechRate}
                  showPt={!hidePt}
                />
              </div>
            ))}
          </div>

          {/* 3 Best Follow-up Questions Card */}
          <div className="rounded-2xl bg-[#EEF4FA] border border-[#C7DBEE] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#2B5B84] font-extrabold text-sm">
              <MessageCircleQuestion className="w-4 h-4" />
              Emende logo após se apresentar (Para fazer os japoneses falarem!):
            </div>
            <div className="space-y-3">
              {[
                {
                  jp: '〇〇さんは、日本のどこから来ましたか？',
                  kana: '〇〇さんは、にほんの どこから きましたか？',
                  romaji: '〇〇-san wa, Nihon no doko kara kimashita ka?',
                  pt: '〇〇-san, de qual lugar do Japão você veio?',
                },
                {
                  jp: 'ブラジルの食べ物、何が好きですか？',
                  kana: 'ブラジルの たべもの、なにが すきですか？',
                  romaji: 'Burajiru no tabemono, nani ga suki desu ka?',
                  pt: 'De que comida brasileira você gosta?',
                },
                {
                  jp: '趣味は何ですか？どんな〇〇が好きですか？',
                  kana: 'しゅみは なんですか？どんな 〇〇が すきですか？',
                  romaji: 'Shumi wa nan desu ka? Donna 〇〇 ga suki desu ka?',
                  pt: 'Qual é o seu hobby? De que tipo de 〇〇 você gosta?',
                },
              ].map((q) => (
                <div key={q.jp} className="rounded-xl bg-white/90 p-3 border border-[#D8E7F5]">
                  <JapaneseText
                    jp={q.jp}
                    kana={q.kana}
                    romaji={q.romaji}
                    pt={q.pt}
                    displayMode={displayMode}
                    speechRate={speechRate}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
