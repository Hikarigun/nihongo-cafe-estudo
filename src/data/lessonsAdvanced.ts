import { LessonModule } from '../types';

export const LESSONS_ADVANCED: LessonModule[] = [
  // =========================================================================
  // LIÇÃO 10: PEDIDOS, CONFIRMAÇÕES E EMPRÉSTIMOS (ホチキス貸してください)
  // =========================================================================
  {
    id: 'l10',
    shortLabel: 'Lição 10',
    numberLabel: '第10課 (Lição 10)',
    titleJp: 'ホチキス貸してください',
    titleKana: 'ホチキス かしてください',
    titlePt: 'Pedidos, Confirmações e Empréstimos',
    topicPt: '毎日の生活 (No trabalho e no dia a dia)',
    color: '#6B4E71',
    accentBg: 'bg-[#F6F1F8]',
    canDos: [
      'Can-do 39: Entender instruções breves na forma て (～てください / ～て / ～てくれる？).',
      'Can-do 40: Confirmar informações importantes com 「はい、～ですね」 e pedir repetição (いくつですか？ / 何時ですか？).',
      'Can-do 41: Ler bilhetes/memos simples escritos à mão com horários, prazos e telefones.',
      'Can-do 42: Pedir objetos emprestados (貸してください / 借りてもいいですか？ / いいですか？ / ありますか？).',
      'Can-do 43: Conferir listas de itens (restaurante e banheiro de hotel).',
    ],
    examTips: [
      'MUITO ÚTIL NO NIHONGO CAFÉ: usar 「はい、〇〇ですね」 para confirmar o que o japonês falou, e 「すみません、何時ですか？／いくつですか？」 se não ouviu o número!',
      'Memorize as horas 24h irregulares: 14時 = じゅうよじ, 17時 = じゅうしちじ, 19時 = じゅうくじ, 0時 = れいじ!',
      'Diferença essencial: 貸します (かす = emprestar para alguém) vs 借ります (かりる = pegar emprestado de alguém). Logo: 「ホチキス、貸してください」 = "Me empreste" | 「借りてもいいですか？」 = "Posso pegar emprestado?".',
    ],
    grammar: [
      {
        id: 'l10-g1',
        number: '❶',
        pattern: 'V-てください ／ V-て ／ V-てくれる？',
        patternKana: 'V-てください ／ V-て ／ V-てくれる？',
        titlePt: 'Entender pedidos e instruções (forma テ)',
        explanation: [
          '～てください: pedido polido ("Por favor, faça ～"). Ex.: 手伝ってください (Me ajude, por favor).',
          '～て: pedido informal (amigos / chefes íntimos), retirando ください. Ex.: ごみ、捨てて (Jogue o lixo fora).',
          '～てくれる？: pedido informal em forma de pergunta ("Pode fazer ～ para mim?"). Ex.: 窓、閉めてくれる？.',
          'Ao receber uma instrução no trabalho ou sala, responda: 「はい、わかりました。」 (Sim, entendido!).',
        ],
        examples: [
          { speaker: 'A', jp: 'すみません。ちょっと、手伝ってください。', kana: 'すみません。ちょっと、てつだってください。', romaji: 'Sumimasen. Chotto, tetsudatte kudasai.', pt: 'Com licença. Pode me ajudar um pouco, por favor?' },
          { speaker: 'B', jp: 'はい、わかりました。', kana: 'はい、わかりました。', romaji: 'Hai, wakarimashita.', pt: 'Sim, entendido.' },
          { speaker: 'A', jp: 'すみません。塩、取ってくれる？', kana: 'すみません。しお、とってくれる？', romaji: 'Sumimasen. Shio, totte kureru?', pt: 'Por favor, poderia me passar o sal?' },
          { speaker: 'B', jp: 'どうぞ。', kana: 'どうぞ。', romaji: 'Douzo.', pt: 'Aqui está.' },
        ],
      },
      {
        id: 'l10-g2',
        number: '❷',
        pattern: 'はい、[Informação] ですね ／ すみません、いくつ・何時ですか？',
        patternKana: 'はい、[〇〇] ですね ／ すみません、いくつ・なんじですか？',
        titlePt: 'Confirmar informações e pedir repetição',
        explanation: [
          'Quando você ENTENDEU o número ou horário, repita o dado + 「ですね」 para confirmar: 「はい、30ですね。」「はい、10時ですね。」.',
          'Quando NÃO ENTENDEU o número/horário, peça para repetir com 「すみません。いくつですか？」 (quantos?) ou 「すみません。何時ですか？」 (que horas?).',
          'Repare em 「～までに」 (prazo limite "até no máximo ～"): 「10時までに片付けてください」 (Arrume até às 10h!).',
        ],
        examples: [
          { speaker: 'A', jp: '隣の部屋、10時までに片付けてください。', kana: 'となりの へや、じゅうじまでに かたづけてください。', romaji: 'Tonari no heya, juuji made ni katazukete kudasai.', pt: 'Arrume a sala ao lado até às 10h, por favor.' },
          { speaker: 'B', jp: 'はい、10時ですね。', kana: 'はい、じゅうじですね。', romaji: 'Hai, juuji desu ne.', pt: 'Sim, até às 10h, certo?' },
          { speaker: 'A', jp: '14時半に事務室に来てください。', kana: 'じゅうよじはんに じむしつに きてください。', romaji: 'Juuyojihan ni jimushitsu ni kite kudasai.', pt: 'Venha ao escritório às 14h30.' },
          { speaker: 'B', jp: 'すみません。何時ですか？', kana: 'すみません。なんじですか？', romaji: 'Sumimasen. Nanji desu ka?', pt: 'Desculpe. A que horas?' },
        ],
      },
      {
        id: 'l10-g3',
        number: '❸',
        pattern: 'N、貸してください ／ 借りてもいいですか？ ／ いいですか？ ／ ありますか？',
        patternKana: 'N、かしてください ／ かりてもいいですか？ ／ いいですか？ ／ ありますか？',
        titlePt: '4 formas de pedir algo emprestado',
        explanation: [
          '① 「[Objeto]、貸してください」 = "Me empreste [objeto], por favor" (verbo 貸す = emprestar).',
          '② 「[Objeto]、借りてもいいですか？」 = "Posso pegar [objeto] emprestado?" (verbo 借りる = pegar emprestado — super educado!).',
          '③ 「これ／[Objeto]、いいですか？」 = "Posso pegar isto?" (forma curta de 借りてもいいですか quando o objeto está à vista).',
          '④ 「[Objeto]、ありますか？」 = "Você tem [objeto]?" — pergunte primeiro quando não vê o objeto, e depois peça com 「借りてもいいですか？」 ou 「じゃあ、ちょっと借ります」!',
        ],
        trapWarning: 'NUNCA confunda 貸してください (me empreste!) com 借りてください (pegue emprestado — errado para pedir!). Se usar 借りる, use sempre 借りてもいいですか？!',
        examples: [
          { speaker: 'A', jp: 'すみません。ホチキス、貸してください。', kana: 'すみません。ホチキス、かしてください。', romaji: 'Sumimasen. Hochikisu, kashite kudasai.', pt: 'Com licença. Me empreste o grampeador, por favor.' },
          { speaker: 'B', jp: 'どうぞ。', kana: 'どうぞ。', romaji: 'Douzo.', pt: 'Aqui está.' },
          { speaker: 'A', jp: 'あのう、スマホの充電器、ありますか？', kana: 'あのう、スマホの じゅうでんき、ありますか？', romaji: 'Anou, sumaho no juudenki, arimasu ka?', pt: 'Com licença, você tem carregador de celular?' },
          { speaker: 'B', jp: 'ありますよ。', kana: 'ありますよ。', romaji: 'Arimasu yo.', pt: 'Tenho sim.' },
          { speaker: 'A', jp: 'すみません。借りてもいいですか？', kana: 'すみません。かりても いいですか？', romaji: 'Sumimasen. Karitemo ii desu ka?', pt: 'Desculpe. Posso pegar emprestado?' },
        ],
      },
    ],
    vocab: [
      // Verbos forma te
      { id: 'l10-v1', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '置いてください', kana: 'おいてください', romaji: 'oite kudasai', pt: 'coloque, por favor (置く)' },
      { id: 'l10-v2', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '取ってください', kana: 'とってください', romaji: 'totte kudasai', pt: 'pegue / passe, por favor (取る)' },
      { id: 'l10-v3', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '並べてください', kana: 'ならべてください', romaji: 'narabete kudasai', pt: 'alinhe / organize em fila (並べる)' },
      { id: 'l10-v4', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '片付けてください', kana: 'かたづけてください', romaji: 'katazukete kudasai', pt: 'arrume / limpe, por favor (片付ける)' },
      { id: 'l10-v5', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '捨ててください', kana: 'すててください', romaji: 'sutete kudasai', pt: 'jogue fora, por favor (捨てる)' },
      { id: 'l10-v6', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '持って来てください', kana: 'もってきてください', romaji: 'motte kite kudasai', pt: 'traga, por favor (持って来る)' },
      { id: 'l10-v7', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '持って行ってください', kana: 'もっていってください', romaji: 'motte itte kudasai', pt: 'leve, por favor (持って行く)' },
      { id: 'l10-v8', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '閉めてください', kana: 'しめてください', romaji: 'shimete kudasai', pt: 'feche, por favor (閉める)' },
      { id: 'l10-v9', moduleId: 'l10', category: 'Instruções (Forma て)', jp: '手伝ってください', kana: 'てつだってください', romaji: 'tetsudatte kudasai', pt: 'ajude, por favor (手伝う)' },
      // Utensílios e empréstimos
      { id: 'l10-v10', moduleId: 'l10', category: 'Utensílios (道具)', jp: '貸します（貸す）', kana: 'かします（かす）', romaji: 'kashimasu (kasu)', pt: 'emprestar (para alguém)' },
      { id: 'l10-v11', moduleId: 'l10', category: 'Utensílios (道具)', jp: '借ります（借りる）', kana: 'かります（かりる）', romaji: 'karimasu (kariru)', pt: 'pegar emprestado (de alguém)' },
      { id: 'l10-v12', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'はさみ', kana: 'はさみ', romaji: 'hasami', pt: 'tesoura' },
      { id: 'l10-v13', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'カッター', kana: 'カッター', romaji: 'kattaa', pt: 'estilete' },
      { id: 'l10-v14', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'のり', kana: 'のり', romaji: 'nori', pt: 'cola' },
      { id: 'l10-v15', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'ホチキス', kana: 'ホチキス', romaji: 'hochikisu', pt: 'grampeador' },
      { id: 'l10-v16', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'えんぴつ', kana: 'えんぴつ', romaji: 'enpitsu', pt: 'lápis' },
      { id: 'l10-v17', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'ペン', kana: 'ペン', romaji: 'pen', pt: 'caneta' },
      { id: 'l10-v18', moduleId: 'l10', category: 'Utensílios (道具)', jp: '電卓', kana: 'でんたく', romaji: 'dentaku', pt: 'calculadora' },
      { id: 'l10-v19', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'スマホの充電器', kana: 'スマホの じゅうでんき', romaji: 'sumaho no juudenki', pt: 'carregador de celular' },
      { id: 'l10-v20', moduleId: 'l10', category: 'Utensílios (道具)', jp: 'ふせん', kana: 'ふせん', romaji: 'fusen', pt: 'post-it / bloco adesivo' },
      // Escritório e 24h
      { id: 'l10-v21', moduleId: 'l10', category: 'Escritório & Memos', jp: '段ボール', kana: 'だんボール', romaji: 'danbooru', pt: 'caixa de papelão' },
      { id: 'l10-v22', moduleId: 'l10', category: 'Escritório & Memos', jp: 'ドライバー', kana: 'ドライバー', romaji: 'doraibaa', pt: 'chave de fenda' },
      { id: 'l10-v23', moduleId: 'l10', category: 'Escritório & Memos', jp: 'ごみ', kana: 'ごみ', romaji: 'gomi', pt: 'lixo' },
      { id: 'l10-v24', moduleId: 'l10', category: 'Escritório & Memos', jp: '窓', kana: 'まど', romaji: 'mado', pt: 'janela' },
      { id: 'l10-v25', moduleId: 'l10', category: 'Escritório & Memos', jp: 'コピー', kana: 'コピー', romaji: 'kopii', pt: 'cópia' },
      { id: 'l10-v26', moduleId: 'l10', category: 'Escritório & Memos', jp: '隣', kana: 'となり', romaji: 'tonari', pt: 'ao lado de' },
      { id: 'l10-v27', moduleId: 'l10', category: 'Escritório & Memos', jp: '～までに', kana: '～までに', romaji: '~made ni', pt: 'até (prazo limite)' },
      { id: 'l10-v28', moduleId: 'l10', category: 'Escritório & Memos', jp: 'あとで', kana: 'あとで', romaji: 'atode', pt: 'mais tarde / depois' },
      { id: 'l10-v29', moduleId: 'l10', category: 'Escritório & Memos', jp: 'すぐに', kana: 'すぐに', romaji: 'sugu ni', pt: 'imediatamente' },
      { id: 'l10-v30', moduleId: 'l10', category: 'Escritório & Memos', jp: '14時', kana: 'じゅうよじ', romaji: 'juuyoji', pt: '14 horas (irregular!)', irregular: true },
      { id: 'l10-v31', moduleId: 'l10', category: 'Escritório & Memos', jp: '0時', kana: 'れいじ', romaji: 'reiji', pt: '0 hora / meia-noite (irregular!)', irregular: true },
      { id: 'l10-v32', moduleId: 'l10', category: 'Escritório & Memos', jp: '電話してください', kana: 'でんわしてください', romaji: 'denwa shite kudasai', pt: 'telefone, por favor' },
      // Restaurante e Hotel
      { id: 'l10-v33', moduleId: 'l10', category: 'Restaurante & Hotel', jp: 'フォーク／ナイフ／スプーン', kana: 'フォーク／ナイフ／スプーン', romaji: 'fooku / naifu / supuun', pt: 'garfo / faca / colher' },
      { id: 'l10-v34', moduleId: 'l10', category: 'Restaurante & Hotel', jp: 'はし', kana: 'はし', romaji: 'hashi', pt: 'hashi / pauzinhos' },
      { id: 'l10-v35', moduleId: 'l10', category: 'Restaurante & Hotel', jp: '塩／こしょう／砂糖', kana: 'しお／こしょう／さとう', romaji: 'shio / koshou / satou', pt: 'sal / pimenta / açúcar' },
      { id: 'l10-v36', moduleId: 'l10', category: 'Restaurante & Hotel', jp: '石けん／歯ブラシ／かみそり', kana: 'せっけん／はブラシ／かみそり', romaji: 'sekken / haburashi / kamisori', pt: 'sabonete / escova de dentes / lâmina' },
      { id: 'l10-v37', moduleId: 'l10', category: 'Restaurante & Hotel', jp: 'タオル／バスタオル', kana: 'タオル／バスタオル', romaji: 'taoru / basutaoru', pt: 'toalha / toalha de banho' },
    ],
    flowcharts: [
      {
        id: 'l10-f1',
        title: 'Confirmar instrução ou pedir repetição',
        goal: 'Mostrar que entendeu ou perguntar novamente um número/horário.',
        opening: [
          { speaker: 'Chefe', jp: '14時半に事務室に来てください。', kana: 'じゅうよじはんに じむしつに きてください。', romaji: 'Juuyojihan ni jimushitsu ni kite kudasai.', pt: 'Venha ao escritório às 14h30, por favor.' },
        ],
        branches: [
          {
            label: 'Quando você entendeu',
            lines: [{ speaker: 'Você', jp: 'はい、14時半ですね。わかりました。', kana: 'はい、じゅうよじはんですね。わかりました。', romaji: 'Hai, juuyojihan desu ne. Wakarimashita.', pt: 'Sim, 14h30, certo? Entendido.' }],
          },
          {
            label: 'Quando não ouviu bem o horário',
            lines: [
              { speaker: 'Você', jp: 'すみません。何時ですか？', kana: 'すみません。なんじですか？', romaji: 'Sumimasen. Nanji desu ka?', pt: 'Desculpe. A que horas?' },
              { speaker: 'Chefe', jp: '14時半。午後2時半です。', kana: 'じゅうよじはん。ごご にじはんです。', romaji: 'Juuyojihan. Gogo nijihan desu.', pt: '14h30. Duas e meia da tarde.' },
              { speaker: 'Você', jp: 'わかりました。', kana: 'わかりました。', romaji: 'Wakarimashita.', pt: 'Entendido.' },
            ],
          },
        ],
      },
      {
        id: 'l10-f2',
        title: 'Pedir um objeto emprestado',
        goal: 'Pedir educadamente quando o item está à vista ou quando precisa perguntar se tem.',
        opening: [
          { speaker: 'Você', jp: 'あのう、スマホの充電器、ありますか？', kana: 'あのう、スマホの じゅうでんき、ありますか？', romaji: 'Anou, sumaho no juudenki, arimasu ka?', pt: 'Com licença, você tem carregador de celular?' },
          { speaker: 'Colega', jp: 'ありますよ。', kana: 'ありますよ。', romaji: 'Arimasu yo.', pt: 'Tenho sim.' },
        ],
        branches: [
          {
            label: 'Pedir permissão e agradecer',
            lines: [
              { speaker: 'Você', jp: 'すみません。借りてもいいですか？', kana: 'すみません。かりても いいですか？', romaji: 'Sumimasen. Karitemo ii desu ka?', pt: 'Desculpe. Posso pegar emprestado?' },
              { speaker: 'Colega', jp: 'どうぞ。', kana: 'どうぞ。', romaji: 'Douzo.', pt: 'Claro, aqui está.' },
              { speaker: 'Você', jp: 'じゃあ、ちょっと借ります。ありがとうございます。', kana: 'じゃあ、ちょっと かります。ありがとうございます。', romaji: 'Jaa, chotto karimasu. Arigatou gozaimasu.', pt: 'Então vou pegar um pouquinho. Muito obrigado(a).' },
            ],
          },
        ],
      },
    ],
    dialogues: [
      {
        id: 'l10-d1',
        title: 'Pedindo repetição de quantidade e hora (Irodori 10-13 & 10-14)',
        context: 'Recebendo tarefas do chefe no trabalho.',
        lines: [
          { speaker: '上司', jp: '会議室に、いす、8つ並べてくれる？', kana: 'かいぎしつに、いす、やっつ ならべてくれる？', romaji: 'Kaigishitsu ni, isu, yattsu narabete kureru?', pt: 'Pode alinhar 8 cadeiras na sala de reuniões?' },
          { speaker: '部下', jp: 'すみません。いくつですか？', kana: 'すみません。いくつですか？', romaji: 'Sumimasen. Ikutsu desu ka?', pt: 'Desculpe. Quantas são?' },
          { speaker: '上司', jp: '8つです。8。', kana: 'やっつです。はち。', romaji: 'Yattsu desu. Hachi.', pt: 'São 8. Oito.' },
          { speaker: '部下', jp: 'はい、わかりました。', kana: 'はい、わかりました。', romaji: 'Hai, wakarimashita.', pt: 'Sim, entendido.' },
        ],
      },
      {
        id: 'l10-d2',
        title: 'Pedindo calculadora e carregador (Irodori 10-25 & 10-26)',
        context: 'Pedindo utensílios emprestados para colegas.',
        lines: [
          { speaker: 'A', jp: 'すみません。電卓、ありますか？', kana: 'すみません。でんたく、ありますか？', romaji: 'Sumimasen. Dentaku, arimasu ka?', pt: 'Com licença. Você tem calculadora?' },
          { speaker: 'B', jp: '電卓？あるよ。はい。', kana: 'でんたく？あるよ。はい。', romaji: 'Dentaku? Aru yo. Hai.', pt: 'Calculadora? Tenho sim. Toma.' },
          { speaker: 'A', jp: 'じゃあ、ちょっと借ります。', kana: 'じゃあ、ちょっと かります。', romaji: 'Jaa, chotto karimasu.', pt: 'Então vou pegar emprestada um pouco.' },
        ],
      },
    ],
    kanji: [
      { kanji: '朝・昼・夜', kana: 'あさ・ひる・よる', romaji: 'asa / hiru / yoru', pt: 'manhã / meio-dia / noite', example: { jp: '明日の夜までにお願いします。', kana: 'あしたの よるまでに おねがいします。', romaji: 'Ashita no yoru made ni onegaishimasu.', pt: 'Até amanhã à noite, por favor.' } },
      { kanji: '～時・～分・～半', kana: '～じ・～ふん・～はん', romaji: '~ji / ~fun / ~han', pt: 'hora / minuto / e meia', example: { jp: '12時半から昼休みです。', kana: 'じゅうにじはんから ひるやすみです。', romaji: 'Juunijihan kara hiruyasumi desu.', pt: 'O almoço começa às 12h30.' } },
      { kanji: '～枚', kana: '～まい', romaji: '~mai', pt: 'contador de folhas/objetos planos', example: { jp: 'コピー、30枚お願いします。', kana: 'コピー、さんじゅうまい おねがいします。', romaji: 'Kopii, sanjuumai onegaishimasu.', pt: '30 cópias, por favor.' } },
    ],
    culture: [
      {
        title: '和製英語 (Wasei-eigo) — "Inglês feito no Japão"',
        jpTerm: 'ホチキス・コンセント・マイバッグ',
        summary: 'Palavras em katakana que parecem inglês mas só existem no Japão: ホチキス (grampeador), コンセント (tomada), ノートパソコン (notebook), マイバッグ (ecobag). Ótimo tema engraçado para comentar!',
        conversationHook: {
          jp: '「ホチキス」や「コンセント」は和製英語ですね！おもしろいですね！',
          kana: '「ホチキス」や「コンセント」は わせいえいごですね！おもしろいですね！',
          romaji: '"Hochikisu" ya "konsento" wa wasei-eigo desu ne! Omoshiroi desu ne!',
          pt: '"Hochikisu" e "konsento" são wasei-eigo, né! Que interessante!',
        },
      },
    ],
  },

  // =========================================================================
  // LIÇÃO 11: HOBBIES, GOSTOS E DIAS DE FOLGA (どんなマンガが好きですか？)
  // =========================================================================
  {
    id: 'l11',
    shortLabel: 'Lição 11',
    numberLabel: '第11課 (Lição 11)',
    titleJp: 'どんなマンガが好きですか？',
    titleKana: 'どんな マンガが すきですか？',
    titlePt: 'Hobbies, Gostos Específicos e Dias de Folga',
    topicPt: '私の好きなこと (Coisas de que gosto)',
    color: '#2F6F4E',
    accentBg: 'bg-[#EDF7F1]',
    canDos: [
      'Can-do 44: Responder de forma simples qual é seu hobby (趣味は何ですか？).',
      'Can-do 45: Perguntar e responder em detalhes sobre hobbies usando どんなN e 大好きです / あまり好きじゃないです.',
      'Can-do 46: Conversar sobre o que faz nos dias de folga usando frequência (いつも〜ぜんぜん), companhia (と) e local (で).',
      'Can-do 47: Ler perfis simples de redes sociais (SNS) e entender os gostos da pessoa.',
    ],
    examTips: [
      'ESSA É A LIÇÃO ESTRELA DO NIHONGO CAFÉ! Hobbies, anime, filmes, música e dias de folga rendem 60% da conversa com os japoneses!',
      'Memorize a regra 何 = なん vs なに: 「趣味は何(なん)ですか？」 vs 「何(なに)が好きですか？ / 何(なに)をしますか？」.',
      'Sempre que o japonês falar um hobby (ex.: 映画です), aprofunde com 「どんな映画が好きですか？」! Isso eleva MUITO sua nota de conversação!',
    ],
    grammar: [
      {
        id: 'l11-g1',
        number: '❶',
        pattern: 'N は 何(なん)ですか？ (Regra なん vs なに)',
        patternKana: 'しゅみは なんですか？',
        titlePt: 'Perguntar "Qual é...?" e acertar a leitura de 何',
        explanation: [
          'Lê-se なん antes de です/ですか e antes de contadores: 何ですか？, 何歳, 何時, 何曜日, 何月, 何日, 何枚.',
          'Lê-se なに antes de partículas (が, を): 何が好きですか？, 何を食べますか？, 何をしますか？.',
          'Respostas naturais para 「趣味は何ですか？」: 「[Hobby] です。」 ou 「[Hobby] が好きです。」 ou 「[A] と [B] です。」.',
        ],
        trapWarning: 'Não erre na prova oral: 趣味は何(なん)ですか？ ≠ 何(なに)が好きですか？!',
        examples: [
          { speaker: 'A', jp: '趣味は、何ですか？', kana: 'しゅみは、なんですか？', romaji: 'Shumi wa, nan desu ka?', pt: 'Qual é o seu hobby?' },
          { speaker: 'B', jp: '読書と映画です。あと、音楽も好きです。', kana: 'どくしょと えいがです。あと、おんがくも すきです。', romaji: 'Dokusho to eiga desu. Ato, ongaku mo suki desu.', pt: 'É leitura e cinema. Além disso, também gosto de música.' },
        ],
      },
      {
        id: 'l11-g2',
        number: '❷',
        pattern: 'どんな N が 好きですか？',
        patternKana: 'どんな N が すきですか？',
        titlePt: 'Perguntar "Que tipo de...?" para aprofundar a conversa',
        explanation: [
          'どんな vem sempre diretamente ANTES de um substantivo para pedir gêneros, estilos ou obras específicas.',
          'Exemplos matadores: どんなスポーツ / どんな映画 / どんな音楽 / どんなマンガ / どんなアニメ / どんな本.',
        ],
        examples: [
          { speaker: 'A', jp: 'どんな映画が好きですか？', kana: 'どんな えいがが すきですか？', romaji: 'Donna eiga ga suki desu ka?', pt: 'De que tipo de filme você gosta?' },
          { speaker: 'B', jp: 'アクション映画とSFが好きです。', kana: 'アクションえいがと エスエフが すきです。', romaji: 'Akushon eiga to esuefu ga suki desu.', pt: 'Gosto de filmes de ação e ficção científica.' },
          { speaker: 'A', jp: 'どんなマンガが好きですか？', kana: 'どんな マンガが すきですか？', romaji: 'Donna manga ga suki desu ka?', pt: 'De que tipo de mangá você gosta?' },
          { speaker: 'B', jp: 'そうですねえ、「ドラゴンボール」が大好きです。', kana: 'そうですねえ、「ドラゴンボール」が だいすきです。', romaji: 'Sou desu nee, "Doragon Booru" ga daisuki desu.', pt: 'Deixe-me ver... Eu amo "Dragon Ball".' },
        ],
      },
      {
        id: 'l11-g3',
        number: '❸',
        pattern: 'あまり／ぜんぜん ＋ ナA-じゃないです ／ イA-くないです',
        patternKana: 'あまり／ぜんぜん すきじゃないです',
        titlePt: 'Intensidade com adjetivos (muito vs não muito / nada)',
        explanation: [
          'Alta intensidade: 「とても好きです」 ou 「大好きです」 (amo / gosto muito).',
          'Baixa intensidade (SEMPRE negativa!): 「あまり好きじゃないです」 (não gosto muito) e 「ぜんぜん好きじゃないです」 (não gosto de jeito nenhum).',
          'Com adjetivos-i (ex.: 広い): 「ぜんぜん広くないです」 (não é amplo de forma alguma).',
        ],
        examples: [
          { speaker: 'A', jp: 'スポーツ、好きですか？', kana: 'スポーツ、すきですか？', romaji: 'Supootsu, suki desu ka?', pt: 'Você gosta de esportes?' },
          { speaker: 'B', jp: 'うーん、スポーツは、あまり好きじゃないです。', kana: 'うーん、スポーツは、あまり すきじゃないです。', romaji: 'Uun, supootsu wa, amari suki ja nai desu.', pt: 'Humm, não gosto muito de esportes.' },
        ],
      },
      {
        id: 'l11-g4',
        number: '➍',
        pattern: 'いつも／たいてい／よく／ときどき V-ます ｜ あまり／ぜんぜん V-ません',
        patternKana: 'いつも・たいてい・よく・ときどき V-ます ｜ あまり・ぜんぜん V-ません',
        titlePt: 'Escala completa de frequência com verbos',
        explanation: [
          'Do maior para o menor: いつも (sempre) > たいてい (geralmente) > よく (frequentemente) > ときどき (às vezes) — todos com verbo AFIRMATIVO (V-ます).',
          'あまり (não muito) > ぜんぜん (nunca / de modo algum) — SEMPRE com verbo NEGATIVO (V-ません / V-ないです)!',
        ],
        examples: [
          { jp: '休みの日は、たいてい、うちでゆっくりします。ときどき、散歩をします。', kana: 'やすみの ひは、たいてい、うちで ゆっくりします。ときどき、さんぽを します。', romaji: 'Yasumi no hi wa, taitei, uchi de yukkuri shimasu. Tokidoki, sanpo o shimasu.', pt: 'Nos dias de folga, geralmente descanso em casa. Às vezes dou uma caminhada.' },
          { jp: 'テレビは、あまり見ません。スポーツは、ぜんぜんしません。', kana: 'テレビは、あまり みません。スポーツは、ぜんぜん しません。', romaji: 'Terebi wa, amari mimasen. Supootsu wa, zenzen shimasen.', pt: 'TV não assisto muito. Esportes não pratico nunca.' },
        ],
      },
      {
        id: 'l11-g5',
        number: '➎',
        pattern: '[Pessoa] と [Lugar] で V-ます',
        patternKana: '[ひと] と [ばしょ] で V-ます',
        titlePt: 'Dizer COM QUEM (と) e ONDE (で) realiza uma ação',
        explanation: [
          'と após uma pessoa indica companhia ("com"): 友だちと (com amigos), 夫と (com meu marido), 家族と (com a família). Se for sozinho(a), diga 「1人で」 (ひとりで — sem と!).',
          'で após um lugar indica onde a ação ocorre: うちで (em casa), 外で (fora de casa), 公園で (no parque).',
          'O verbo sempre fica no FINAL da frase; tempo, pessoa e lugar podem trocar de ordem antes dele!',
        ],
        trapWarning: 'Sozinho(a) é 「1人で (ひとりで)」 — NUNCA diga 「1人と」!',
        examples: [
          { jp: 'たいてい、夫と公園でテニスをします。', kana: 'たいてい、おっとと こうえんで テニスを します。', romaji: 'Taitei, otto to kouen de tenisu o shimasu.', pt: 'Geralmente jogo tênis com meu marido no parque.' },
          { jp: 'ときどき、1人でジョギングをします。', kana: 'ときどき、ひとりで ジョギングを します。', romaji: 'Tokidoki, hitori de jogingu o shimasu.', pt: 'Às vezes faço corrida sozinho(a).' },
        ],
      },
    ],
    vocab: [
      // Hobbies
      { id: 'l11-v1', moduleId: 'l11', category: 'Hobbies (趣味)', jp: '趣味', kana: 'しゅみ', romaji: 'shumi', pt: 'hobby / passatempo' },
      { id: 'l11-v2', moduleId: 'l11', category: 'Hobbies (趣味)', jp: 'スポーツ', kana: 'スポーツ', romaji: 'supootsu', pt: 'esportes' },
      { id: 'l11-v3', moduleId: 'l11', category: 'Hobbies (趣味)', jp: '音楽', kana: 'おんがく', romaji: 'ongaku', pt: 'música' },
      { id: 'l11-v4', moduleId: 'l11', category: 'Hobbies (趣味)', jp: '映画', kana: 'えいが', romaji: 'eiga', pt: 'filmes / cinema' },
      { id: 'l11-v5', moduleId: 'l11', category: 'Hobbies (趣味)', jp: '読書', kana: 'どくしょ', romaji: 'dokusho', pt: 'leitura' },
      { id: 'l11-v6', moduleId: 'l11', category: 'Hobbies (趣味)', jp: '買い物', kana: 'かいもの', romaji: 'kaimono', pt: 'compras' },
      { id: 'l11-v7', moduleId: 'l11', category: 'Hobbies (趣味)', jp: '料理', kana: 'りょうり', romaji: 'ryouri', pt: 'culinária / cozinhar' },
      { id: 'l11-v8', moduleId: 'l11', category: 'Hobbies (趣味)', jp: 'ゲーム', kana: 'ゲーム', romaji: 'geemu', pt: 'jogos / videogames' },
      { id: 'l11-v9', moduleId: 'l11', category: 'Hobbies (趣味)', jp: 'マンガ', kana: 'マンガ', romaji: 'manga', pt: 'mangá' },
      { id: 'l11-v10', moduleId: 'l11', category: 'Hobbies (趣味)', jp: 'アニメ', kana: 'アニメ', romaji: 'anime', pt: 'anime' },
      // Gêneros e esportes
      { id: 'l11-v11', moduleId: 'l11', category: 'Gêneros & Esportes', jp: 'サッカー', kana: 'サッカー', romaji: 'sakkaa', pt: 'futebol' },
      { id: 'l11-v12', moduleId: 'l11', category: 'Gêneros & Esportes', jp: 'バスケットボール', kana: 'バスケットボール', romaji: 'basukettobooru', pt: 'basquetebol' },
      { id: 'l11-v13', moduleId: 'l11', category: 'Gêneros & Esportes', jp: '水泳', kana: 'すいえい', romaji: 'suiei', pt: 'natação' },
      { id: 'l11-v14', moduleId: 'l11', category: 'Gêneros & Esportes', jp: '卓球', kana: 'たっきゅう', romaji: 'takkyuu', pt: 'tênis de mesa' },
      { id: 'l11-v15', moduleId: 'l11', category: 'Gêneros & Esportes', jp: '恋愛映画', kana: 'れんあいえいが', romaji: 'renai eiga', pt: 'filme romântico' },
      { id: 'l11-v16', moduleId: 'l11', category: 'Gêneros & Esportes', jp: 'アクション映画', kana: 'アクションえいが', romaji: 'akushon eiga', pt: 'filme de ação' },
      { id: 'l11-v17', moduleId: 'l11', category: 'Gêneros & Esportes', jp: 'SF／ホラー', kana: 'エスエフ／ホラー', romaji: 'esuefu / horaa', pt: 'ficção científica / terror' },
      { id: 'l11-v18', moduleId: 'l11', category: 'Gêneros & Esportes', jp: 'ミステリー／ファンタジー', kana: 'ミステリー／ファンタジー', romaji: 'misuterii / fantajii', pt: 'mistério / fantasia' },
      { id: 'l11-v19', moduleId: 'l11', category: 'Gêneros & Esportes', jp: 'ロック／ジャズ／クラシック', kana: 'ロック／ジャズ／クラシック', romaji: 'rokku / jazu / kurashikku', pt: 'rock / jazz / música clássica' },
      // Dia de folga
      { id: 'l11-v20', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '休みの日', kana: 'やすみの ひ', romaji: 'yasumi no hi', pt: 'dia de folga' },
      { id: 'l11-v21', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '本を読みます', kana: 'ほんを よみます', romaji: 'hon o yomimasu', pt: 'ler livros' },
      { id: 'l11-v22', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: 'テレビを見ます', kana: 'テレビを みます', romaji: 'terebi o mimasu', pt: 'assistir TV' },
      { id: 'l11-v23', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '掃除をします', kana: 'そうじを します', romaji: 'souji o shimasu', pt: 'fazer faxina / limpar' },
      { id: 'l11-v24', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '洗濯をします', kana: 'せんたくを します', romaji: 'sentaku o shimasu', pt: 'lavar roupa' },
      { id: 'l11-v25', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '料理をします', kana: 'りょうりを します', romaji: 'ryouri o shimasu', pt: 'cozinhar' },
      { id: 'l11-v26', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '散歩をします', kana: 'さんぽを します', romaji: 'sanpo o shimasu', pt: 'dar uma caminhada / passear' },
      { id: 'l11-v27', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '買い物をします', kana: 'かいものを します', romaji: 'kaimono o shimasu', pt: 'fazer compras' },
      { id: 'l11-v28', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: '勉強します', kana: 'べんきょうします', romaji: 'benkyou shimasu', pt: 'estudar' },
      { id: 'l11-v29', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: 'ゆっくりします', kana: 'ゆっくりします', romaji: 'yukkuri shimasu', pt: 'descansar / relaxar' },
      { id: 'l11-v30', moduleId: 'l11', category: 'Dia de Folga (休みの日)', jp: 'ごろごろします', kana: 'ごろごろします', romaji: 'gorogoro shimasu', pt: 'ficar à toa / de bobeira' },
      // Frequência e expressões
      { id: 'l11-v31', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'いつも', kana: 'いつも', romaji: 'itsumo', pt: 'sempre' },
      { id: 'l11-v32', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'たいてい', kana: 'たいてい', romaji: 'taitei', pt: 'geralmente' },
      { id: 'l11-v33', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'よく', kana: 'よく', romaji: 'yoku', pt: 'frequentemente' },
      { id: 'l11-v34', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'ときどき', kana: 'ときどき', romaji: 'tokidoki', pt: 'às vezes' },
      { id: 'l11-v35', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'あまり（～ません）', kana: 'あまり', romaji: 'amari', pt: 'não muito (+ negativa)' },
      { id: 'l11-v36', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'ぜんぜん（～ません）', kana: 'ぜんぜん', romaji: 'zenzen', pt: 'nunca / de modo algum (+ negativa)' },
      { id: 'l11-v37', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'どんな', kana: 'どんな', romaji: 'donna', pt: 'que tipo de' },
      { id: 'l11-v38', moduleId: 'l11', category: 'Frequência & Expressões', jp: '大好き（な）', kana: 'だいすき（な）', romaji: 'daisuki (na)', pt: 'amar / gostar muito' },
      { id: 'l11-v39', moduleId: 'l11', category: 'Frequência & Expressões', jp: '1人で', kana: 'ひとりで', romaji: 'hitori de', pt: 'sozinho(a)' },
      { id: 'l11-v40', moduleId: 'l11', category: 'Frequência & Expressões', jp: '外で／うちで', kana: 'そとで／うちで', romaji: 'soto de / uchi de', pt: 'fora de casa / em casa' },
      { id: 'l11-v41', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'えらいですね', kana: 'えらいですね', romaji: 'erai desu ne', pt: 'Puxa, como é esforçado(a)!' },
      { id: 'l11-v42', moduleId: 'l11', category: 'Frequência & Expressões', jp: 'そうですねえ', kana: 'そうですねえ', romaji: 'sou desu nee', pt: 'Deixe-me ver... (pensando)' },
    ],
    flowcharts: [
      {
        id: 'l11-f1',
        title: 'Aprofundar conversa sobre Hobbies',
        goal: 'Sair da resposta rasa e puxar detalhes com どんな e devolver a pergunta.',
        opening: [
          { speaker: 'A', jp: '趣味は、何ですか？', kana: 'しゅみは、なんですか？', romaji: 'Shumi wa, nan desu ka?', pt: 'Qual é o seu hobby?' },
          { speaker: 'B', jp: 'スポーツです。', kana: 'スポーツです。', romaji: 'Supootsu desu.', pt: 'Esportes.' },
          { speaker: 'A', jp: 'どんなスポーツが好きですか？', kana: 'どんな スポーツが すきですか？', romaji: 'Donna supootsu ga suki desu ka?', pt: 'De que tipo de esportes você gosta?' },
          { speaker: 'B', jp: 'バスケットボールと水泳が好きです。〇〇さんは、スポーツ、好きですか？', kana: 'バスケットボールと すいえいが すきです。〇〇さんは、スポーツ、すきですか？', romaji: 'Basukettobooru to suiei ga suki desu. 〇〇-san wa, supootsu, suki desu ka?', pt: 'Gosto de basquete e natação. E você, gosta de esportes?' },
        ],
        branches: [
          {
            label: 'Se gosta muito',
            lines: [{ speaker: 'A', jp: 'はい、好きです！サッカーが大好きです。', kana: 'はい、すきです！サッカーが だいすきです。', romaji: 'Hai, suki desu! Sakkaa ga daisuki desu.', pt: 'Sim, gosto! Eu amo futebol.' }],
          },
          {
            label: 'Se não gosta muito e muda de assunto',
            lines: [
              { speaker: 'A', jp: 'あまり好きじゃないです。私はマンガが好きです。', kana: 'あまり すきじゃないです。わたしは マンガが すきです。', romaji: 'Amari suki ja nai desu. Watashi wa manga ga suki desu.', pt: 'Não gosto muito. Eu gosto de mangá.' },
              { speaker: 'B', jp: 'どんなマンガが好きですか？', kana: 'どんな マンガが すきですか？', romaji: 'Donna manga ga suki desu ka?', pt: 'De que tipo de mangá você gosta?' },
            ],
          },
        ],
      },
      {
        id: 'l11-f2',
        title: 'Falar sobre Dias de Folga',
        goal: 'Usar advérbios de frequência, pessoas (と) e locais (で).',
        opening: [
          { speaker: 'A', jp: '休みの日は、いつも、何をしますか？', kana: 'やすみの ひは、いつも、なにを しますか？', romaji: 'Yasumi no hi wa, itsumo, nani o shimasu ka?', pt: 'Nos dias de folga, o que você sempre faz?' },
          { speaker: 'B', jp: 'そうですねえ、たいてい、うちでゆっくりします。', kana: 'そうですねえ、たいてい、うちで ゆっくりします。', romaji: 'Sou desu nee, taitei, uchi de yukkuri shimasu.', pt: 'Deixe-me ver, geralmente descanso em casa.' },
          { speaker: 'A', jp: 'スポーツはしますか？', kana: 'スポーツは しますか？', romaji: 'Supootsu wa shimasu ka?', pt: 'Você pratica esportes?' },
        ],
        branches: [
          {
            label: 'Sim (com quem + onde)',
            lines: [{ speaker: 'B', jp: 'はい、ときどきします。友だちと公園でサッカーをします。', kana: 'はい、ときどき します。ともだちと こうえんで サッカーを します。', romaji: 'Hai, tokidoki shimasu. Tomodachi to kouen de sakkaa o shimasu.', pt: 'Sim, às vezes. Jogo futebol com amigos no parque.' }],
          },
          {
            label: 'Não (あまり / ぜんぜん)',
            lines: [{ speaker: 'B', jp: 'いいえ、あまりしません。／ぜんぜんしません。', kana: 'いいえ、あまり しません。／ぜんぜん しません。', romaji: 'Iie, amari shimasen. / Zenzen shimasen.', pt: 'Não, não muito. / Não pratico nunca.' }],
          },
        ],
      },
    ],
    dialogues: [
      {
        id: 'l11-d1',
        title: 'Esportes vs Mangá (Irodori 11-10)',
        context: 'Jun Jun e Zhao conversam no intervalo da aula de japonês.',
        lines: [
          { speaker: '趙', jp: 'ジュンジュンさんの趣味は、何ですか？', kana: 'ジュンジュンさんの しゅみは、なんですか？', romaji: 'Junjun-san no shumi wa, nan desu ka?', pt: 'Jun Jun-san, qual é o seu hobby?' },
          { speaker: 'ジュンジュン', jp: 'スポーツです。バスケットボールと水泳が好きです。趙さんは、スポーツ、好きですか？', kana: 'スポーツです。バスケットボールと すいえいが すきです。チョウさんは、スポーツ、すきですか？', romaji: 'Supootsu desu. Basukettobooru to suiei ga suki desu. Chou-san wa, supootsu, suki desu ka?', pt: 'Esportes. Gosto de basquete e natação. Zhao-san, você gosta de esportes?' },
          { speaker: '趙', jp: 'うーん、スポーツは、あまり好きじゃないです。私は、マンガが好きです。', kana: 'うーん、スポーツは、あまり すきじゃないです。わたしは、マンガが すきです。', romaji: 'Uun, supootsu wa, amari suki ja nai desu. Watashi wa, manga ga suki desu.', pt: 'Humm, não gosto muito de esportes. Eu gosto de mangá.' },
          { speaker: 'ジュンジュン', jp: 'どんなマンガが好きですか？', kana: 'どんな マンガが すきですか？', romaji: 'Donna manga ga suki desu ka?', pt: 'De que tipo de mangá você gosta?' },
          { speaker: '趙', jp: 'そうですねえ、「ドラゴンボール」が大好きです。', kana: 'そうですねえ、「ドラゴンボール」が だいすきです。', romaji: 'Sou desu nee, "Doragon Booru" ga daisuki desu.', pt: 'Deixe-me ver... Eu amo "Dragon Ball".' },
        ],
      },
      {
        id: 'l11-d2',
        title: 'Como passam os dias de folga (Irodori 11-18 & 11-19)',
        context: 'Colegas conversam sobre o que fazem no descanso.',
        lines: [
          { speaker: '森田', jp: 'ノミンさんは、うちで何をしますか？', kana: 'ノミンさんは、うちで なにを しますか？', romaji: 'Nomin-san wa, uchi de nani o shimasu ka?', pt: 'Nomin-san, o que você faz em casa?' },
          { speaker: 'ノミン', jp: 'たいてい、映画を見ます。ときどき、日本語を勉強します。テレビは、あまり見ません。', kana: 'たいてい、えいがを みます。ときどき、にほんごを べんきょうします。テレビは、あまり みません。', romaji: 'Taitei, eiga o mimasu. Tokidoki, nihongo o benkyou shimasu. Terebi wa, amari mimasen.', pt: 'Geralmente assisto filmes. Às vezes estudo japonês. TV não assisto muito.' },
          { speaker: 'ミゲル', jp: 'へー、えらいですね！森田さんは、どんなスポーツをしますか？', kana: 'へー、えらいですね！もりたさんは、どんな スポーツを しますか？', romaji: 'Hee, erai desu ne! Morita-san wa, donna supootsu o shimasu ka?', pt: 'Puxa, como é esforçada! Morita-san, que esportes você pratica?' },
          { speaker: '森田', jp: 'たいてい、夫と公園でテニスをします。あと、ときどき、1人でジョギングをします。', kana: 'たいてい、おっとと こうえんで テニスを します。あと、ときどき、ひとりで ジョギングを します。', romaji: 'Taitei, otto to kouen de tenisu o shimasu. Ato, tokidoki, hitori de jogingu o shimasu.', pt: 'Geralmente jogo tênis com meu marido no parque. E às vezes corro sozinha.' },
        ],
      },
    ],
    kanji: [
      { kanji: '読みます', kana: 'よみます', romaji: 'yomimasu', pt: 'ler', example: { jp: 'たいてい、本を読みます。', kana: 'たいてい、ほんを よみます。', romaji: 'Taitei, hon o yomimasu.', pt: 'Geralmente leio livros.' } },
      { kanji: '聞きます', kana: 'ききます', romaji: 'kikimasu', pt: 'ouvir / escutar', example: { jp: 'よく音楽を聞きます。', kana: 'よく おんがくを ききます。', romaji: 'Yoku ongaku o kikimasu.', pt: 'Frequentemente ouço música.' } },
      { kanji: '見ます', kana: 'みます', romaji: 'mimasu', pt: 'ver / assistir', example: { jp: 'テレビはあまり見ません。', kana: 'テレビは あまり みません。', romaji: 'Terebi wa amari mimasen.', pt: 'Não assisto muita TV.' } },
      { kanji: '本', kana: 'ほん', romaji: 'hon', pt: 'livro', example: { jp: 'どんな本を読みますか？', kana: 'どんな ほんを よみますか？', romaji: 'Donna hon o yomimasu ka?', pt: 'Que tipo de livros você lê?' } },
      { kanji: '友だち', kana: 'ともだち', romaji: 'tomodachi', pt: 'amigo(a)', example: { jp: 'ときどき友だちと買い物をします。', kana: 'ときどき ともだちと かいものを します。', romaji: 'Tokidoki tomodachi to kaimono o shimasu.', pt: 'Às vezes faço compras com amigos.' } },
      { kanji: '何', kana: 'なに／なん', romaji: 'nani / nan', pt: 'o quê / qual', example: { jp: '休みの日は何をしますか？', kana: 'やすみの ひは なにを しますか？', romaji: 'Yasumi no hi wa nani o shimasu ka?', pt: 'O que você faz nos dias de folga?' } },
    ],
    culture: [
      {
        title: 'Mangá, Anime e Games japoneses no mundo',
        jpTerm: 'マンガ・アニメ・ゲーム',
        summary: 'Mangá representa cerca de 1/3 de todo o mercado editorial japonês (de Dragon Ball e One Piece a Demon Slayer/Kimetsu no Yaiba). Games como Nintendo Switch, Pokémon e Animal Crossing (あつまれ どうぶつの森) são paixões comuns!',
        conversationHook: {
          jp: 'ブラジルでも日本のアニメが大人気です！おすすめのアニメがありますか？',
          kana: 'ブラジルでも にほんの アニメが だいにんきです！おすすめの アニメが ありますか？',
          romaji: 'Burajiru demo Nihon no anime ga daininki desu! Osusume no anime ga arimasu ka?',
          pt: 'No Brasil também os animes japoneses são muito populares! Você tem algum anime recomendado?',
        },
      },
      {
        title: 'Literatura e Esportes (J-League e Rugby)',
        jpTerm: '村上春樹・夏目漱石・Jリーグ',
        summary: 'Haruki Murakami e Natsume Soseki são ícones da literatura. No esporte, o futebol cresceu muito desde a criação da J-League (1993) — falar de futebol Brasil x Japão sempre rende ótimas risadas!',
        conversationHook: {
          jp: '日本のサッカー、Jリーグが好きですか？ブラジルのサッカーはどうですか？',
          kana: 'にほんの サッカー、ジェイリーグが すきですか？ブラジルの サッカーは どうですか？',
          romaji: 'Nihon no sakkaa, Jei-riigu ga suki desu ka? Burajiru no sakkaa wa dou desu ka?',
          pt: 'Você gosta de futebol japonês (J-League)? O que acha do futebol brasileiro?',
        },
      },
    ],
  },

  // =========================================================================
  // LIÇÃO 12: DATAS, EVENTOS E CONVITES (いっしょに飲みに行きませんか？)
  // =========================================================================
  {
    id: 'l12',
    shortLabel: 'Lição 12',
    numberLabel: '第12課 (Lição 12)',
    titleJp: 'いっしょに飲みに行きませんか？',
    titleKana: 'いっしょに のみに いきませんか？',
    titlePt: 'Datas, Eventos e Convites',
    topicPt: '私の好きなこと (Sair e convidar amigos)',
    color: '#B45309',
    accentBg: 'bg-[#FEF6EB]',
    canDos: [
      'Can-do 48: Ler anúncios/cartazes de eventos e identificar data (日時), local (会場/場所) e ingresso (入場料/入場無料).',
      'Can-do 49: Perguntar e responder se vão a um evento usando 「[日時]に [場所]で [イベント]がありますね」 e 「Nに行きますか？」.',
      'Can-do 50: Convidar alguém (V-ませんか？ / V-に行きませんか？), aceitar (V-ましょう) ou recusar educadamente (～はちょっと… / また今度).',
      'Can-do 51: Ler e responder mensagens curtas de convite no celular.',
    ],
    examTips: [
      'PEGADINHA DE PROVA (Meses e Dias): 4月=しがつ, 7月=しちがつ, 9月=くがつ! E dias 1 a 10 são TODOS especiais (ついたち〜とおか), mais 14日=じゅうよっか, 20日=はつか, 24日=にじゅうよっか!',
      'Local de EVENTO usa sempre で (さくら公園で夏祭りがあります) — NÃO に! (に é para objetos/moradia: 東京に住んでいます / 食堂にあります).',
      'Fórmula campeã de convite: tire ます do verbo e coloque に行きませんか？ → 食べに行きませんか？ / 見に行きませんか？ / 飲みに行きませんか？ / 聞きに行きませんか？',
    ],
    grammar: [
      {
        id: 'l12-g1',
        number: '❶',
        pattern: '[Data/Hora] に [Lugar] で [Evento] が あります',
        patternKana: '[にちじ] に [ばしょ] で [イベント] が あります',
        titlePt: 'Dizer quando e onde acontecerá um evento',
        explanation: [
          'Datas específicas e dias da semana levam に (日曜日に / 12月20日に / 7時に). Palavras relativas como 今日, 明日, あさって, 今週, 来週, 今晩 NÃO levam に!',
          'O local onde acontece o evento usa SEMPRE a partícula で (さくら公園で / 会社のホールで).',
          'Para perguntar onde será o evento: 「どこでありますか？」.',
        ],
        trapWarning: 'NÃO confunda: 公園【で】祭りがあります (evento = で) vs 食堂【に】電子レンジがあります (objeto existe = に) vs 東京【に】住んでいます (morar = に)!',
        examples: [
          { jp: '日曜日に、さくら公園でタイフェスティバルがありますね。', kana: 'にちようびに、さくらこうえんで タイフェスティバルが ありますね。', romaji: 'Nichiyoubi ni, Sakura-kouen de Tai Fesutibaru ga arimasu ne.', pt: 'No domingo haverá um Festival da Tailândia no Parque Sakura, não é?' },
          { speaker: 'A', jp: '明日、夏祭りがありますね。', kana: 'あした、なつまつりが ありますね。', romaji: 'Ashita, natsumatsuri ga arimasu ne.', pt: 'Amanhã haverá festival de verão, né?' },
          { speaker: 'B', jp: 'そうですか。どこでありますか？', kana: 'そうですか。どこで ありますか？', romaji: 'Sou desu ka. Doko de arimasu ka?', pt: 'Ah é? Onde vai ser?' },
        ],
      },
      {
        id: 'l12-g2',
        number: '❷',
        pattern: 'N に 行きます',
        patternKana: 'N に いきます',
        titlePt: 'Ir a um evento ou atividade (substantivo + に)',
        explanation: [
          'Após um substantivo que indica evento ou atividade (映画, 買い物, 散歩, パーティー, 試合, ハイキング, 忘年会), usa-se に + 行きます para dizer o objetivo.',
          'Respostas possíveis: 「はい、行きます / もちろん行きます」 (Sim / Claro!), 「いえ、行きません」 (Não vou), 「まだわかりません」 (Ainda não sei).',
        ],
        examples: [
          { speaker: 'A', jp: '明日の忘年会に行きますか？', kana: 'あしたの ぼうねんかいに いきますか？', romaji: 'Ashita no bounenkai ni ikimasu ka?', pt: 'Você vai à festa de fim de ano amanhã?' },
          { speaker: 'B', jp: 'もちろん、行きます！楽しみですね。', kana: 'もちろん、いきます！たのしみですね。', romaji: 'Mochiron, ikimasu! Tanoshimi desu ne.', pt: 'Claro que vou! Estou na expectativa!' },
        ],
      },
      {
        id: 'l12-g3',
        number: '❸',
        pattern: 'V-ませんか？ ／ V-ましょう',
        patternKana: 'いっしょに いきませんか？ ／ いきましょう',
        titlePt: 'Convidar (～ませんか？) e propor/confirmar (～ましょう)',
        explanation: [
          'Troque ～ます por ～ませんか？ com entonação subindo para CONVIDAR com educação: 「いっしょに行きませんか？」 (Gostaria de ir junto?).',
          'Troque ～ます por ～ましょう para PROPOR ou CONFIRMAR: 「じゃあ、行きましょう！」 (Então, vamos!) ou 「また今度行きましょう」 (Vamos numa outra vez!).',
        ],
        examples: [
          { speaker: 'A', jp: '日曜日、いっしょに買い物に行きませんか？', kana: 'にちようび、いっしょに かいものに いきませんか？', romaji: 'Nichiyoubi, issho ni kaimono ni ikimasen ka?', pt: 'No domingo, gostaria de ir fazer compras juntos?' },
          { speaker: 'B', jp: 'いいですね！行きましょう。', kana: 'いいですね！いきましょう。', romaji: 'Ii desu ne! Ikimashou.', pt: 'Que legal! Vamos!' },
          { speaker: 'B (recusa)', jp: 'すみません。日曜日はちょっと……。', kana: 'すみません。にちようびは ちょっと……。', romaji: 'Sumimasen. Nichiyoubi wa chotto...', pt: 'Desculpe. Domingo não dá...' },
          { speaker: 'A', jp: 'そうですか。じゃあ、また今度行きましょう。', kana: 'そうですか。じゃあ、また こんど いきましょう。', romaji: 'Sou desu ka. Jaa, mata kondo ikimashou.', pt: 'Entendo. Então vamos numa outra vez.' },
        ],
      },
      {
        id: 'l12-g4',
        number: '➍',
        pattern: '[V-ます sem ます] に 行きませんか？',
        patternKana: 'たべに／みに／のみに／ききに いきませんか？',
        titlePt: 'Convidar para ir FAZER algo (verbo de objetivo)',
        explanation: [
          'Retire ます da forma polida do verbo e adicione に行きます / に行きませんか？!',
          '食べます → 食べに行きませんか？ (ir comer) | 見ます → 見に行きませんか？ (ir ver) | 飲みます → 飲みに行きませんか？ (ir beber) | 聞きます → 聞きに行きませんか？ (ir ouvir).',
        ],
        trapWarning: 'Dica de ouro: 「飲みに行きませんか？」 no Japão significa ir beber bebida alcoólica (izakaya/bar)!',
        examples: [
          { jp: 'みんなで、いっしょに焼肉を食べに行きませんか？', kana: 'みんなで、いっしょに やきにくを たべに いきませんか？', romaji: 'Minna de, issho ni yakiniku o tabe ni ikimasen ka?', pt: 'Vamos todos juntos comer yakiniku?' },
          { jp: '金曜日の夜、ジャズを聞きに行きませんか？', kana: 'きんようびの よる、ジャズを ききに いきませんか？', romaji: 'Kinyoubi no yoru, jazu o kiki ni ikimasen ka?', pt: 'Na sexta à noite, quer ir ouvir jazz?' },
          { jp: '今晩、飲みに行きませんか？', kana: 'こんばん、のみに いきませんか？', romaji: 'Konban, nomi ni ikimasen ka?', pt: 'Hoje à noite, gostaria de ir beber?' },
        ],
      },
    ],
    vocab: [
      // Calendário e datas especiais
      { id: 'l12-v1', moduleId: 'l12', category: 'Calendário', jp: '今日', kana: 'きょう', romaji: 'kyou', pt: 'hoje' },
      { id: 'l12-v2', moduleId: 'l12', category: 'Calendário', jp: '明日', kana: 'あした', romaji: 'ashita', pt: 'amanhã' },
      { id: 'l12-v3', moduleId: 'l12', category: 'Calendário', jp: 'あさって', kana: 'あさって', romaji: 'asatte', pt: 'depois de amanhã' },
      { id: 'l12-v4', moduleId: 'l12', category: 'Calendário', jp: '今週', kana: 'こんしゅう', romaji: 'konshuu', pt: 'esta semana' },
      { id: 'l12-v5', moduleId: 'l12', category: 'Calendário', jp: '来週', kana: 'らいしゅう', romaji: 'raishuu', pt: 'semana que vem' },
      { id: 'l12-v6', moduleId: 'l12', category: 'Calendário', jp: '今度', kana: 'こんど', romaji: 'kondo', pt: 'na próxima vez / neste próximo' },
      { id: 'l12-v7', moduleId: 'l12', category: 'Calendário', jp: '今晩', kana: 'こんばん', romaji: 'konban', pt: 'esta noite' },
      { id: 'l12-v8', moduleId: 'l12', category: 'Datas Irregulares', jp: '4月／7月／9月', kana: 'しがつ／しちがつ／くがつ', romaji: 'shigatsu / shichigatsu / kugatsu', pt: 'Abril / Julho / Setembro', irregular: true },
      { id: 'l12-v9', moduleId: 'l12', category: 'Datas Irregulares', jp: '1日／2日／3日', kana: 'ついたち／ふつか／みっか', romaji: 'tsuitachi / futsuka / mikka', pt: 'dias 1, 2 e 3', irregular: true },
      { id: 'l12-v10', moduleId: 'l12', category: 'Datas Irregulares', jp: '4日／5日／6日', kana: 'よっか／いつか／むいか', romaji: 'yokka / itsuka / muika', pt: 'dias 4, 5 e 6', irregular: true },
      { id: 'l12-v11', moduleId: 'l12', category: 'Datas Irregulares', jp: '7日／8日／9日／10日', kana: 'なのか／ようか／ここのか／とおか', romaji: 'nanoka / youka / kokonoka / tooka', pt: 'dias 7, 8, 9 e 10', irregular: true },
      { id: 'l12-v12', moduleId: 'l12', category: 'Datas Irregulares', jp: '14日／20日／24日', kana: 'じゅうよっか／はつか／にじゅうよっか', romaji: 'juuyokka / hatsuka / nijuuyokka', pt: 'dias 14, 20 e 24', irregular: true },
      // Eventos e cartazes
      { id: 'l12-v13', moduleId: 'l12', category: 'Eventos & Lazer', jp: '夏祭り', kana: 'なつまつり', romaji: 'natsumatsuri', pt: 'festival de verão' },
      { id: 'l12-v14', moduleId: 'l12', category: 'Eventos & Lazer', jp: '交流パーティー', kana: 'こうりゅうパーティー', romaji: 'kouryuu paatii', pt: 'festa de intercâmbio' },
      { id: 'l12-v15', moduleId: 'l12', category: 'Eventos & Lazer', jp: 'バーベキュー', kana: 'バーベキュー', romaji: 'baabekyuu', pt: 'churrasco' },
      { id: 'l12-v16', moduleId: 'l12', category: 'Eventos & Lazer', jp: '忘年会', kana: 'ぼうねんかい', romaji: 'bounenkai', pt: 'festa de fim de ano' },
      { id: 'l12-v17', moduleId: 'l12', category: 'Eventos & Lazer', jp: '空手の試合', kana: 'からての しあい', romaji: 'karate no shiai', pt: 'competição de caratê' },
      { id: 'l12-v18', moduleId: 'l12', category: 'Eventos & Lazer', jp: '焼肉', kana: 'やきにく', romaji: 'yakiniku', pt: 'churrasco japonês na grelha' },
      { id: 'l12-v19', moduleId: 'l12', category: 'Eventos & Lazer', jp: 'ハイキング', kana: 'ハイキング', romaji: 'haikingu', pt: 'trilha / caminhada' },
      { id: 'l12-v20', moduleId: 'l12', category: 'Eventos & Lazer', jp: '飲み会', kana: 'のみかい', romaji: 'nomikai', pt: 'encontro para beber' },
      // Cartazes
      { id: 'l12-v21', moduleId: 'l12', category: 'Cartazes (案内)', jp: '会場／場所', kana: 'かいじょう／ばしょ', romaji: 'kaijou / basho', pt: 'local do evento / lugar' },
      { id: 'l12-v22', moduleId: 'l12', category: 'Cartazes (案内)', jp: '日時', kana: 'にちじ', romaji: 'nichiji', pt: 'data e horário' },
      { id: 'l12-v23', moduleId: 'l12', category: 'Cartazes (案内)', jp: '広場／ホール', kana: 'ひろば／ホール', romaji: 'hiroba / hooru', pt: 'praça / salão' },
      { id: 'l12-v24', moduleId: 'l12', category: 'Cartazes (案内)', jp: '駐車場', kana: 'ちゅうしゃじょう', romaji: 'chuushajou', pt: 'estacionamento' },
      { id: 'l12-v25', moduleId: 'l12', category: 'Cartazes (案内)', jp: '入場料／入場無料', kana: 'にゅうじょうりょう／にゅうじょうむりょう', romaji: 'nyuujouryou / nyuujou muryou', pt: 'valor do ingresso / entrada gratuita' },
      // Expressões de convite
      { id: 'l12-v26', moduleId: 'l12', category: 'Convites & Reações', jp: 'いっしょに', kana: 'いっしょに', romaji: 'issho ni', pt: 'juntos' },
      { id: 'l12-v27', moduleId: 'l12', category: 'Convites & Reações', jp: 'もちろん', kana: 'もちろん', romaji: 'mochiron', pt: 'é claro / com certeza' },
      { id: 'l12-v28', moduleId: 'l12', category: 'Convites & Reações', jp: '楽しみですね', kana: 'たのしみですね', romaji: 'tanoshimi desu ne', pt: 'estou na expectativa!' },
      { id: 'l12-v29', moduleId: 'l12', category: 'Convites & Reações', jp: 'まだわかりません', kana: 'まだ わかりません', romaji: 'mada wakarimasen', pt: 'ainda não sei' },
      { id: 'l12-v30', moduleId: 'l12', category: 'Convites & Reações', jp: '残念です', kana: 'ざんねんです', romaji: 'zannen desu', pt: 'que pena!' },
      { id: 'l12-v31', moduleId: 'l12', category: 'Convites & Reações', jp: 'また今度', kana: 'また こんど', romaji: 'mata kondo', pt: 'quem sabe numa outra vez' },
    ],
    flowcharts: [
      {
        id: 'l12-f1',
        title: 'Perguntar se vai a um evento',
        goal: 'Mencionar data e local de um evento e reagir à resposta.',
        opening: [
          { speaker: 'A', jp: '日曜日に、さくら公園でタイフェスティバルがありますね。〇〇さんは、行きますか？', kana: 'にちようびに、さくらこうえんで タイフェスティバルが ありますね。〇〇さんは、いきますか？', romaji: 'Nichiyoubi ni, Sakura-kouen de Tai Fesutibaru ga arimasu ne. 〇〇-san wa, ikimasu ka?', pt: 'Domingo haverá Festival da Tailândia no Parque Sakura, né? Você vai?' },
        ],
        branches: [
          {
            label: 'Vai ao evento',
            lines: [
              { speaker: 'B', jp: 'はい、行きます！／もちろん、行きます！', kana: 'はい、いきます！／もちろん、いきます！', romaji: 'Hai, ikimasu! / Mochiron, ikimasu!', pt: 'Sim, vou! / Claro que vou!' },
              { speaker: 'A', jp: '私も行きます。楽しみですね。', kana: 'わたしも いきます。たのしみですね。', romaji: 'Watashi mo ikimasu. Tanoshimi desu ne.', pt: 'Eu também vou. Estou na expectativa!' },
            ],
          },
          {
            label: 'Não vai / ainda não sabe',
            lines: [
              { speaker: 'B', jp: 'いえ、行きません。／まだわかりません。', kana: 'いえ、いきません。／まだ わかりません。', romaji: 'Ie, ikimasen. / Mada wakarimasen.', pt: 'Não vou. / Ainda não sei.' },
              { speaker: 'A', jp: 'そうですか。残念ですね。', kana: 'そうですか。ざんねんですね。', romaji: 'Sou desu ka. Zannen desu ne.', pt: 'Ah, entendo. Que pena!' },
            ],
          },
        ],
      },
      {
        id: 'l12-f2',
        title: 'Convidar para comer / sair juntos',
        goal: 'Usar V-に行きませんか？, checar a data e fechar ou adiar com educação.',
        opening: [
          { speaker: 'A', jp: 'いっしょに焼肉を食べに行きませんか？', kana: 'いっしょに やきにくを たべに いきませんか？', romaji: 'Issho ni yakiniku o tabe ni ikimasen ka?', pt: 'Gostaria de ir comer yakiniku juntos?' },
          { speaker: 'B', jp: 'いいですね！いつですか？', kana: 'いいですね！いつですか？', romaji: 'Ii desu ne! Itsu desu ka?', pt: 'Que legal! Quando é?' },
          { speaker: 'A', jp: '今度の土曜日／14日です。', kana: 'こんどの どようび／じゅうよっかです。', romaji: 'Kondo no doyoubi / juuyokka desu.', pt: 'Neste próximo sábado / dia 14.' },
        ],
        branches: [
          {
            label: 'Disponível',
            lines: [
              { speaker: 'B', jp: 'だいじょうぶです！', kana: 'だいじょうぶです！', romaji: 'Daijoubu desu!', pt: 'Por mim está ótimo!' },
              { speaker: 'A', jp: 'じゃあ、行きましょう！', kana: 'じゃあ、いきましょう！', romaji: 'Jaa, ikimashou!', pt: 'Então, vamos!' },
            ],
          },
          {
            label: 'Indisponível',
            lines: [
              { speaker: 'B', jp: 'すみません。14日はちょっと……。', kana: 'すみません。じゅうよっかは ちょっと……。', romaji: 'Sumimasen. Juuyokka wa chotto...', pt: 'Desculpe. Dia 14 é meio complicado...' },
              { speaker: 'A', jp: 'そうですか。じゃあ、また今度行きましょう。', kana: 'そうですか。じゃあ、また こんど いきましょう。', romaji: 'Sou desu ka. Jaa, mata kondo ikimashou.', pt: 'Entendo. Então vamos numa outra vez.' },
            ],
          },
        ],
      },
    ],
    dialogues: [
      {
        id: 'l12-d1',
        title: 'Convite para Yakiniku (Irodori 12-15)',
        context: 'Um colega convida Soriya para comer yakiniku no dia 14.',
        lines: [
          { speaker: 'A', jp: 'ソリヤさん、みんなで、いっしょに焼肉を食べに行きませんか？', kana: 'ソリヤさん、みんなで、いっしょに やきにくを たべに いきませんか？', romaji: 'Soriya-san, minna de, issho ni yakiniku o tabe ni ikimasen ka?', pt: 'Soriya-san, vamos todos juntos comer yakiniku?' },
          { speaker: 'ソリヤ', jp: 'いいですね。いつですか？', kana: 'いいですね。いつですか？', romaji: 'Ii desu ne. Itsu desu ka?', pt: 'Que legal! Quando é?' },
          { speaker: 'A', jp: '14日です。', kana: 'じゅうよっかです。', romaji: 'Juuyokka desu.', pt: 'É dia 14.' },
          { speaker: 'ソリヤ', jp: '来週の火曜日ですね。火曜日はちょっと……。すみません。', kana: 'らいしゅうの かようびですね。かようびは ちょっと……。すみません。', romaji: 'Raishuu no kayoubi desu ne. Kayoubi wa chotto... Sumimasen.', pt: 'Terça da semana que vem, né? Terça é meio complicado... Desculpe.' },
          { speaker: 'A', jp: 'そうですか。じゃあ、また今度行きましょう。', kana: 'そうですか。じゃあ、また こんど いきましょう。', romaji: 'Sou desu ka. Jaa, mata kondo ikimashou.', pt: 'Entendo. Então vamos numa outra vez.' },
        ],
      },
      {
        id: 'l12-d2',
        title: 'Convite para Cinema (Irodori 12-16)',
        context: 'Convite para ver um filme clássico amanhã à noite no Sakura Plaza.',
        lines: [
          { speaker: 'A', jp: 'アニタさん、明日の夜、さくらプラザで映画があります。いっしょに見に行きませんか？', kana: 'アニタさん、あしたの よる、さくらプラザで えいがが あります。いっしょに みに いきませんか？', romaji: 'Anita-san, ashita no yoru, Sakura Puraza de eiga ga arimasu. Issho ni mi ni ikimasen ka?', pt: 'Anita-san, amanhã à noite tem filme no Sakura Plaza. Vamos assistir juntos?' },
          { speaker: 'アニタ', jp: '明日ですか？いいですね。何の映画ですか？何時からですか？', kana: 'あしたですか？いいですね。なんの えいがですか？なんじからですか？', romaji: 'Ashita desu ka? Ii desu ne. Nan no eiga desu ka? Nanji kara desu ka?', pt: 'Amanhã? Que legal! Qual filme? A partir de que horas?' },
          { speaker: 'A', jp: '「男はつらいよ」です。7時半からです。', kana: '「おとこは つらいよ」です。しちじはんからです。', romaji: '"Otoko wa Tsurai yo" desu. Shichijihan kara desu.', pt: 'É "Otoko wa Tsurai yo". A partir das 7h30.' },
          { speaker: 'アニタ', jp: '7時半、だいじょうぶです！', kana: 'しちじはん、だいじょうぶです！', romaji: 'Shichijihan, daijoubu desu!', pt: '7h30, está ótimo!' },
          { speaker: 'A', jp: 'じゃあ、いっしょに行きましょう。', kana: 'じゃあ、いっしょに いきましょう。', romaji: 'Jaa, issho ni ikimashou.', pt: 'Então vamos juntos!' },
        ],
      },
    ],
    kanji: [
      { kanji: '～年・～月・～日', kana: '～ねん・～がつ・～にち', romaji: '~nen / ~gatsu / ~nichi', pt: 'ano / mês / dia', example: { jp: '今日は12月7日です。', kana: 'きょうは じゅうにがつ なのかです。', romaji: 'Kyou wa juunigatsu nanoka desu.', pt: 'Hoje é 7 de dezembro.' } },
      { kanji: '今日', kana: 'きょう', romaji: 'kyou', pt: 'hoje', example: { jp: '今日はだめです。', kana: 'きょうは だめです。', romaji: 'Kyou wa dame desu.', pt: 'Hoje não dá.' } },
      { kanji: '今週', kana: 'こんしゅう', romaji: 'konshuu', pt: 'esta semana', example: { jp: '今週、みんなで映画に行きませんか？', kana: 'こんしゅう、みんなで えいがに いきませんか？', romaji: 'Konshuu, minna de eiga ni ikimasen ka?', pt: 'Esta semana vamos todos ao cinema?' } },
      { kanji: '今度', kana: 'こんど', romaji: 'kondo', pt: 'próxima vez', example: { jp: 'また、今度行きましょう。', kana: 'また、こんど いきましょう。', romaji: 'Mata, kondo ikimashou.', pt: 'Vamos numa outra vez.' } },
    ],
    culture: [
      {
        title: '夏祭り (Festivais de Verão) e 屋台 (Barraquinhas)',
        jpTerm: '夏祭り・屋台・花火',
        summary: 'Entre julho e agosto acontecem festivais incríveis (Nebuta em Aomori, Tanabata em Sendai, Gion em Quioto, Awa Odori em Tokushima), cheios de barraquinhas (やきそば, たこ焼き, かき氷) e fogos!',
        conversationHook: {
          jp: '日本の夏祭りに行きたいです！おすすめの祭りはありますか？',
          kana: 'にほんの なつまつりに いきたいです！おすすめの まつりは ありますか？',
          romaji: 'Nihon no natsumatsuri ni ikitai desu! Osusume no matsuri wa arimasu ka?',
          pt: 'Quero ir a um festival de verão no Japão! Você recomenda algum festival?',
        },
      },
      {
        title: 'Montanhas do Japão (富士山 3.776m) & Onsen',
        jpTerm: '富士山・ハイキング・温泉',
        summary: '70% do Japão é montanhoso! O Monte Fuji (富士山 — 3776m) é o maior, seguido por Kitadake e Hotakadake. Trilhas de um dia como Monte Takao e Monte Rokko são muito populares — e no pé das montanhas quase sempre há 温泉 (águas termais)!',
        conversationHook: {
          jp: '〇〇さんは、富士山に行ったことがありますか？ハイキングが好きですか？',
          kana: '〇〇さんは、ふじさんに いったことが ありますか？ハイキングが すきですか？',
          romaji: '〇〇-san wa, Fujisan ni itta koto ga arimasu ka? Haikingu ga suki desu ka?',
          pt: '〇〇-san, você já foi ao Monte Fuji? Gosta de fazer trilhas?',
        },
      },
    ],
  },
];
