import { JpPhrase } from '../types';

export interface ParticleRef {
  particle: string;
  reading: string;
  role: string;
  example: JpPhrase;
  warning?: string;
}

export const ESSENTIAL_PARTICLES: ParticleRef[] = [
  {
    particle: 'は',
    reading: 'wa',
    role: 'Marca o TÓPICO da frase e substitui が/を em frases NEGATIVAS ou contrastes.',
    example: {
      jp: '肉は好きじゃないです。／朝ご飯はあまり食べません。',
      kana: 'にくは すきじゃないです。／あさごはんは あまり たべません。',
      romaji: 'Niku wa suki ja nai desu. / Asagohan wa amari tabemasen.',
      pt: 'Não gosto de carne. / Não costumo tomar café da manhã.',
    },
    warning: 'Escreve-se は (ha), mas pronuncia-se sempre "wa" quando é partícula!',
  },
  {
    particle: 'が',
    reading: 'ga',
    role: 'Marca o objeto de 好きです (gostar), disponibilidade (～がいいです) e eventos (～があります).',
    example: {
      jp: 'うどんが好きです。／土曜日がいいです。／夏祭りがあります。',
      kana: 'うどんが すきです。／どようびが いいです。／なつまつりが あります。',
      romaji: 'Udon ga suki desu. / Doyoubi ga ii desu. / Natsumatsuri ga arimasu.',
      pt: 'Gosto de udon. / Sábado é bom. / Haverá festival de verão.',
    },
  },
  {
    particle: 'を',
    reading: 'o',
    role: 'Marca o objeto direto de verbos de ação (食べます, 飲みます, 見ます, 聞きます, 読みます, します).',
    example: {
      jp: 'パンを食べます。／音楽を聞きます。',
      kana: 'パンを たべます。／おんがくを ききます。',
      romaji: 'Pan o tabemasu. / Ongaku o kikimasu.',
      pt: 'Como pão. / Ouço música.',
    },
    warning: 'Em perguntas faladas rápidas, pode ser omitido (ex.: お茶、飲みますか？).',
  },
  {
    particle: 'に',
    reading: 'ni',
    role: '1) Horário/data exatos (5時に, 日曜日に) | 2) Moradia/existência (東京に住んでいます) | 3) Objetivo de ir (映画に行きます, 食べに行きませんか).',
    example: {
      jp: '7時に起きます。／日曜日に映画を見に行きます。',
      kana: 'しちじに おきます。／にちようびに えいがを みに いきます。',
      romaji: 'Shichiji ni okimasu. / Nichiyoubi ni eiga o mi ni ikimasu.',
      pt: 'Acordo às 7h. / No domingo vou ver um filme.',
    },
    warning: 'NÃO use に com 今日, 明日, 毎日, 来週, 今晩!',
  },
  {
    particle: 'で',
    reading: 'de',
    role: 'Marca o LOCAL onde uma AÇÃO ou EVENTO acontece (公園でテニスをします / 公園で祭りがあります).',
    example: {
      jp: 'うちでゆっくりします。／さくら公園でタイフェスティバルがあります。',
      kana: 'うちで ゆっくりします。／さくらこうえんで タイフェスティバルが あります。',
      romaji: 'Uchi de yukkuri shimasu. / Sakura-kouen de Tai Fesutibaru ga arimasu.',
      pt: 'Descanso em casa. / Haverá Festival da Tailândia no Parque Sakura.',
    },
    warning: 'Não confunda: 住んでいます/あります (existência) = に | Ações e Eventos = で!',
  },
  {
    particle: 'と',
    reading: 'to',
    role: '1) "E" ligando substantivos (パンと卵) | 2) "Com" alguém (友だちと買い物をします).',
    example: {
      jp: '友だちと映画を見ます。',
      kana: 'ともだちと えいがを みます。',
      romaji: 'Tomodachi to eiga o mimasu.',
      pt: 'Assisto filme com amigos.',
    },
  },
  {
    particle: 'も',
    reading: 'mo',
    role: '"Também" — substitui は, が ou を.',
    example: {
      jp: '私もです。／そばも好きです。／私も行きます。',
      kana: 'わたしもです。／そばも すきです。／わたしも いきます。',
      romaji: 'Watashi mo desu. / Soba mo suki desu. / Watashi mo ikimasu.',
      pt: 'Eu também! / Também gosto de soba. / Eu também vou.',
    },
  },
  {
    particle: 'から・まで',
    reading: 'kara / made',
    role: 'から = "a partir de / desde" (início) | まで = "até" (fim) | までに = "até (prazo limite)".',
    example: {
      jp: '12時から1時まで昼休みです。／10時までに片付けてください。',
      kana: 'じゅうにじから いちじまで ひるやすみです。／じゅうじまでに かたづけてください。',
      romaji: 'Juuniji kara ichiji made hiruyasumi desu. / Juuji made ni katazukete kudasai.',
      pt: 'O almoço é das 12h à 1h. / Arrume até às 10h, por favor.',
    },
  },
  {
    particle: 'ごろ',
    reading: 'goro',
    role: '"Por volta de" — substitui に em horários aproximados.',
    example: {
      jp: 'だいたい7時ごろ起きます。',
      kana: 'だいたい しちじごろ おきます。',
      romaji: 'Daitai shichiji goro okimasu.',
      pt: 'Acordo por volta das 7h.',
    },
  },
];

export const GOLDEN_QUESTIONS_FOR_NATIVES: (JpPhrase & { topic: string; tip: string })[] = [
  {
    topic: 'Origem / Japão',
    jp: '日本のどこから来ましたか？',
    kana: 'にほんの どこから きましたか？',
    romaji: 'Nihon no doko kara kimashita ka?',
    pt: 'De qual lugar do Japão você veio?',
    tip: 'Ótima abertura logo após se apresentarem!',
  },
  {
    topic: 'Brasil',
    jp: 'ブラジルの食べ物、何が好きですか？',
    kana: 'ブラジルの たべもの、なにが すきですか？',
    romaji: 'Burajiru no tabemono, nani ga suki desu ka?',
    pt: 'De que comida brasileira você gosta?',
    tip: 'Usa a estrutura da Lição 05 aplicada ao Brasil — japoneses adoram responder isso!',
  },
  {
    topic: 'Comida Japonesa',
    jp: '日本の食べ物で、おすすめは何ですか？',
    kana: 'にほんの たべもので、おすすめは なんですか？',
    romaji: 'Nihon no tabemono de, osusume wa nan desu ka?',
    pt: 'De comida japonesa, qual é a sua recomendação?',
    tip: 'Puxa conversa fácil sobre ramen, sushi, udon, gyuudon, etc.',
  },
  {
    topic: 'Café da Manhã',
    jp: '朝ご飯、いつも何を食べますか？',
    kana: 'あさごはん、いつも なにを たべますか？',
    romaji: 'Asagohan, itsumo nani o tabemasu ka?',
    pt: 'O que você sempre come no café da manhã?',
    tip: 'Diretamente da Lição 05! Pergunte também: 納豆は好きですか？',
  },
  {
    topic: 'Bebidas',
    jp: 'コーヒーとお茶、どちらが好きですか？',
    kana: 'コーヒーと おちゃ、どちらが すきですか？',
    romaji: 'Koohii to ocha, dochira ga suki desu ka?',
    pt: 'Entre café e chá, de qual você gosta mais?',
    tip: 'Ou simples: コーヒー、好きですか？ / お酒、飲みますか？',
  },
  {
    topic: 'Rotina',
    jp: '毎日、何時に起きますか？何時に寝ますか？',
    kana: 'まいにち、なんじに おきますか？なんじに ねますか？',
    romaji: 'Mainichi, nanji ni okimasu ka? Nanji ni nemasu ka?',
    pt: 'Todos os dias, a que horas você acorda e dorme?',
    tip: 'Reaja com 早いですね！(Que cedo!) ou 遅いですね！(Que tarde!)',
  },
  {
    topic: 'Hobbies',
    jp: '趣味は何ですか？',
    kana: 'しゅみは なんですか？',
    romaji: 'Shumi wa nan desu ka?',
    pt: 'Qual é o seu hobby?',
    tip: 'SEMPRE emende com どんな〜が好きですか？ para manter o papo vivo!',
  },
  {
    topic: 'Aprofundar Hobby',
    jp: 'どんな映画／音楽／マンガが好きですか？',
    kana: 'どんな えいが／おんがく／マンガが すきですか？',
    romaji: 'Donna eiga / ongaku / manga ga suki desu ka?',
    pt: 'De que tipo de filme / música / mangá você gosta?',
    tip: 'Estrutura estrela da Lição 11 — mostra que você realmente escutou a resposta.',
  },
  {
    topic: 'Dia de Folga',
    jp: '休みの日は、いつも何をしますか？',
    kana: 'やすみの ひは、いつも なにを しますか？',
    romaji: 'Yasumi no hi wa, itsumo nani o shimasu ka?',
    pt: 'Nos dias de folga, o que você sempre faz?',
    tip: 'Dá para continuar com スポーツはしますか？ ou よく料理をしますか？',
  },
  {
    topic: 'Eventos no Japão',
    jp: '日本の町には、どんな祭りやイベントがありますか？',
    kana: 'にほんの まちには、どんな まつりや イベントが ありますか？',
    romaji: 'Nihon no machi ni wa, donna matsuri ya ibento ga arimasu ka?',
    pt: 'Na sua cidade no Japão, que tipos de festivais ou eventos acontecem?',
    tip: 'Pergunta da capa da Lição 12! Rende ótimas histórias sobre 夏祭り!',
  },
  {
    topic: 'Convite (Prática L12)',
    jp: '今度、いっしょにブラジル料理を食べに行きませんか？',
    kana: 'こんど、いっしょに ブラジルりょうりを たべに いきませんか？',
    romaji: 'Kondo, issho ni Burajiru ryouri o tabe ni ikimasen ka?',
    pt: 'Um dia desses, gostaria de ir comer comida brasileira juntos?',
    tip: 'Usa V-に行きませんか？ (Lição 12) de forma natural e simpática!',
  },
  {
    topic: 'Disponibilidade (L09)',
    jp: 'いつがいいですか？土曜日はどうですか？',
    kana: 'いつが いいですか？どようびは どうですか？',
    romaji: 'Itsu ga ii desu ka? Doyoubi wa dou desu ka?',
    pt: 'Quando é bom para você? Que tal no sábado?',
    tip: 'Combina Lição 09 e Lição 12 na hora de simular marcar um encontro!',
  },
  {
    topic: 'Devolver a Bola (Fácil!)',
    jp: '〇〇さんは？',
    kana: '〇〇さんは？',
    romaji: '〇〇-san wa?',
    pt: 'E você, 〇〇-san?',
    tip: 'A forma mais fácil e natural de não deixar a conversa morrer depois de responder!',
  },
  {
    topic: 'Pedir Emprestado (L10)',
    jp: 'すみません、ペンを借りてもいいですか？',
    kana: 'すみません、ペンを かりても いいですか？',
    romaji: 'Sumimasen, pen o karitemo ii desu ka?',
    pt: 'Com licença, posso pegar uma caneta emprestada?',
    tip: 'Pode usar também: 〇〇、貸してください ou 〇〇、ありますか？',
  },
  {
    topic: 'Confirmar Informação (L10)',
    jp: 'すみません、何時ですか？／はい、7時ですね。',
    kana: 'すみません、なんじですか？／はい、しちじですね。',
    romaji: 'Sumimasen, nanji desu ka? / Hai, shichiji desu ne.',
    pt: 'Desculpe, a que horas? / Sim, às 7h, certo?',
    tip: 'Mostrar que você sabe pedir repetição e confirmar dá MUITOS pontos na avaliação oral!',
  },
];

export const SOS_PHRASES: (JpPhrase & { when: string })[] = [
  {
    when: 'Não entendeu / quer que repitam',
    jp: 'すみません、もういちどお願いします。',
    kana: 'すみません、もういちど おねがいします。',
    romaji: 'Sumimasen, mou ichido onegaishimasu.',
    pt: 'Desculpe, mais uma vez, por favor.',
  },
  {
    when: 'Estão falando rápido demais',
    jp: 'もう少しゆっくりお願いします。',
    kana: 'もうすこし ゆっくり おねがいします。',
    romaji: 'Mou sukoshi yukkuri onegaishimasu.',
    pt: 'Um pouco mais devagar, por favor.',
  },
  {
    when: 'Não sabe uma palavra em japonês',
    jp: '「〇〇」は日本語で何ですか？',
    kana: '「〇〇」は にほんごで なんですか？',
    romaji: '"〇〇" wa nihongo de nan desu ka?',
    pt: 'Como se diz "〇〇" em japonês?',
  },
  {
    when: 'Não sabe o significado de uma palavra que eles falaram',
    jp: '「〇〇」はどういう意味ですか？',
    kana: '「〇〇」は どういう いみですか？',
    romaji: '"〇〇" wa dou iu imi desu ka?',
    pt: 'O que significa "〇〇"?',
  },
  {
    when: 'Precisa de 2 segundos para pensar (natural!)',
    jp: 'そうですねえ……／えーと……',
    kana: 'そうですねえ……／えーと……',
    romaji: 'Sou desu nee... / Eeto...',
    pt: 'Deixe-me ver... / Hum...',
  },
  {
    when: 'Quer recusar comida ou convite com educação',
    jp: 'すみません、〇〇はちょっと……。',
    kana: 'すみません、〇〇は ちょっと……。',
    romaji: 'Sumimasen, 〇〇 wa chotto...',
    pt: 'Desculpe, 〇〇 é meio complicado para mim...',
  },
  {
    when: 'Quer recusar bebida oferecida',
    jp: 'いえ、けっこうです。ありがとうございます。',
    kana: 'いえ、けっこうです。ありがとうございます。',
    romaji: 'Ie, kekkou desu. Arigatou gozaimasu.',
    pt: 'Não, obrigado(a). Muito obrigado(a).',
  },
  {
    when: 'Não entendeu bem mesmo depois',
    jp: 'すみません、ちょっとわかりません。',
    kana: 'すみません、ちょっと わかりません。',
    romaji: 'Sumimasen, chotto wakarimasen.',
    pt: 'Desculpe, não entendi muito bem.',
  },
];

export const AIZUCHI_REACTIONS: JpPhrase[] = [
  { jp: 'そうですか。', kana: 'そうですか。', romaji: 'Sou desu ka.', pt: 'Ah, é? / Entendo.' },
  { jp: 'へー！', kana: 'へー！', romaji: 'Hee!', pt: 'Nossa! / Sério?! (interesse)' },
  { jp: 'いいですね！', kana: 'いいですね！', romaji: 'Ii desu ne!', pt: 'Que legal! / Muito bom!' },
  { jp: 'すごいですね！', kana: 'すごいですね！', romaji: 'Sugoi desu ne!', pt: 'Uau, que incrível!' },
  { jp: '私もです！', kana: 'わたしもです！', romaji: 'Watashi mo desu!', pt: 'Eu também!' },
  { jp: 'そうですね！', kana: 'そうですね！', romaji: 'Sou desu ne!', pt: 'É verdade! / Concordo!' },
  { jp: '早いですね！／遅いですね！', kana: 'はやいですね！／おそいですね！', romaji: 'Hayai desu ne! / Osoi desu ne!', pt: 'Que cedo! / Que tarde!' },
  { jp: 'えらいですね！', kana: 'えらいですね！', romaji: 'Erai desu ne!', pt: 'Puxa, como é esforçado(a)!' },
  { jp: '楽しみですね！', kana: 'たのしみですね！', romaji: 'Tanoshimi desu ne!', pt: 'Estou na expectativa! / Que animado!' },
  { jp: '残念ですね。', kana: 'ざんねんですね。', romaji: 'Zannen desu ne.', pt: 'Que pena!' },
  { jp: 'え～！', kana: 'え～！', romaji: 'E~!', pt: 'Ah, é?! (surpresa)' },
  { jp: 'もちろん！', kana: 'もちろん！', romaji: 'Mochiron!', pt: 'Claro! / Com certeza!' },
];

export const NAN_VS_NANI_RULE = {
  nan: {
    label: 'なん (nan)',
    when: 'Antes de です / ですか e antes de contadores (sons t, d, n):',
    examples: [
      '何ですか？ (なんですか — O que é?)',
      '何歳 (なんさい — quantos anos)',
      '何時 (なんじ — que horas)',
      '何分 (なんぷん — quantos minutos)',
      '何曜日 (なんようび — que dia da semana)',
      '何月 (なんがつ — que mês)',
      '何日 (なんにち — que dia do mês)',
      '何枚 (なんまい — quantas folhas)',
      '何の映画 (なんのえいが — qual filme)',
    ],
  },
  nani: {
    label: 'なに (nani)',
    when: 'Antes de partículas (が, を, に, も) ou sozinho antes de verbo:',
    examples: [
      '何が好きですか？ (なにが すきですか — Do que você gosta?)',
      '何を食べますか？ (なにを たべますか — O que você come?)',
      '何をしますか？ (なにを しますか — O que você faz?)',
      '何、飲みますか？ (なに、のみますか — O que quer beber?)',
    ],
  },
};

export const FREQUENCY_LADDER = [
  { jp: 'いつも', romaji: 'itsumo', pt: 'Sempre (100%)', polarity: 'V-ます (Afirmativo)', level: 100 },
  { jp: 'たいてい', romaji: 'taitei', pt: 'Geralmente (~80%)', polarity: 'V-ます (Afirmativo)', level: 80 },
  { jp: 'よく', romaji: 'yoku', pt: 'Frequentemente (~65%)', polarity: 'V-ます (Afirmativo)', level: 65 },
  { jp: 'ときどき', romaji: 'tokidoki', pt: 'Às vezes (~40%)', polarity: 'V-ます (Afirmativo)', level: 40 },
  { jp: 'あまり', romaji: 'amari', pt: 'Não muito (~15%)', polarity: 'V-ません / Adj-neg (NEGATIVO!)', level: 15 },
  { jp: 'ぜんぜん', romaji: 'zenzen', pt: 'Nunca / De modo algum (0%)', polarity: 'V-ません / Adj-neg (NEGATIVO!)', level: 4 },
];

export const PLACE_NI_VS_DE = [
  {
    particle: 'に',
    use: 'Moradia / Permanência',
    jp: '東京に住んでいます。',
    kana: 'とうきょうに すんでいます。',
    pt: 'Moro em Tóquio.',
  },
  {
    particle: 'に',
    use: 'Existência de objeto/pessoa',
    jp: '電子レンジは食堂にあります。',
    kana: 'でんしレンジは しょくどうに あります。',
    pt: 'O micro-ondas está no refeitório.',
  },
  {
    particle: 'で',
    use: 'Local de uma AÇÃO',
    jp: '公園でテニスをします。',
    kana: 'こうえんで テニスを します。',
    pt: 'Jogo tênis no parque.',
  },
  {
    particle: 'で',
    use: 'Local de um EVENTO',
    jp: 'さくら公園で夏祭りがあります。',
    kana: 'さくらこうえんで なつまつりが あります。',
    pt: 'Haverá festival de verão no Parque Sakura.',
  },
];

export const WASEI_EIGO_LIST = [
  { jp: 'ホチキス', romaji: 'hochikisu', pt: 'Grampeador (da marca americana Hotchkiss)' },
  { jp: 'コンセント', romaji: 'konsento', pt: 'Tomada elétrica (de "concentric plug")' },
  { jp: 'ノートパソコン', romaji: 'nooto pasokon', pt: 'Notebook / Laptop' },
  { jp: 'マジック', romaji: 'majikku', pt: 'Caneta marcador permanente (Magic Ink)' },
  { jp: 'ガムテープ', romaji: 'gamu teepu', pt: 'Fita adesiva larga para caixas' },
  { jp: 'マイバッグ', romaji: 'mai baggu', pt: 'Sacola reutilizável própria (para mercado)' },
  { jp: 'マイカー / マイホーム', romaji: 'mai kaa / mai hoomu', pt: 'Carro próprio / Casa própria' },
];

export const ONE_DAY_STUDY_PLAN = [
  {
    id: 'block-1',
    block: 'Bloco 1 (Manhã / 1h30)',
    title: 'Autoapresentação + Sobrevivência + Lição 05',
    tasks: [
      { id: 't1', label: 'Montar e ouvir seu script pessoal na aba "Minha Apresentação"' },
      { id: 't2', label: 'Memorizar as 8 frases S.O.S. e as reações (そうですか / いいですね / へー)' },
      { id: 't3', label: 'Estudar Lição 05 (Comidas japonesas, bebidas, café da manhã e ちょっと…)' },
      { id: 't4', label: 'Fazer os exercícios e flashcards da Lição 05' },
    ],
  },
  {
    id: 'block-2',
    block: 'Bloco 2 (Almoço-Tarde / 1h30)',
    title: 'Lição 09 (Horários/Agenda) + Lição 10 (Pedidos/Empréstimos)',
    tasks: [
      { id: 't5', label: 'Dominar horas irregulares (よじ・しちじ・くじ・じゅうよじ・れいじ) e dias da semana' },
      { id: 't6', label: 'Treinar から〜まで, に vs ごろ, e combinar dias (土曜日がいいです / ちょっと…)' },
      { id: 't7', label: 'Estudar Lição 10 (V-てください, confirmar com ですね, pedir emprestado)' },
      { id: 't8', label: 'Fazer o Drill Infinito de Horários e quizzes das Lições 09 e 10' },
    ],
  },
  {
    id: 'block-3',
    block: 'Bloco 3 (Tarde / 1h30)',
    title: 'Lição 11 (Hobbies/Folga) + Lição 12 (Datas/Eventos/Convites)',
    tasks: [
      { id: 't9', label: 'Dominar どんなN, regra なん vs なに, e escala de frequência (いつも→ぜんぜん)' },
      { id: 't10', label: 'Memorizar meses (しがつ・しちがつ・くがつ) e dias irregulares (ついたち〜とおか・はつか)' },
      { id: 't11', label: 'Treinar convites com V-ませんか？, V-ましょう e V-に行きませんか？ (食べに/見に/飲みに)' },
      { id: 't12', label: 'Fazer o treino "Pergunte de Volta!" para ficar craque em fazer perguntas aos japoneses' },
    ],
  },
  {
    id: 'block-4',
    block: 'Bloco 4 (Noite & Amanhã cedo / 1h30)',
    title: 'Simulação Real do Nihongo Café + Revisão Final',
    tasks: [
      { id: 't13', label: 'Completar a Prova Simulada Completa no Simulador Nihongo Café (com Kenta e Misaki)' },
      { id: 't14', label: 'Falar em voz alta pelo menos 15 cartões do modo "Entrevista Livre"' },
      { id: 't15', label: 'Zerar as questões erradas no modo "Revisar Meus Erros" dos Exercícios' },
      { id: 't16', label: 'Ler a "Cola de Bolso" 15 minutos antes de entrar no Nihongo Café!' },
    ],
  },
];
