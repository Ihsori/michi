/* Beginner II — Lessons 13–18 (JLPT N4). Same format as lessons-1.js */
window.JP = window.JP || {};
JP.lessons = JP.lessons || [];

JP.lessons.push({
  n: 13, title: 'Looking for a part-time job', jp: 'アルバイトさがし', theme: 'Can do (potential) · and what\'s more · looks like · try doing',
  goals: ['Say what you can and can\'t do', 'Give several reasons at once', 'Say how something looks ("looks delicious")', 'Say you\'ll try doing something, and how often you do things'],
  vocab: `
探す|さがす|to look for (u-verb)
決まる|きまる|to be decided (u-verb)
運ぶ|はこぶ|to carry (u-verb)
乗る|のる|to ride; to get on (u-verb)
運動する|うんどうする|to exercise (irregular)
面接|めんせつ|job interview
給料|きゅうりょう|salary; pay
経験|けいけん|experience
着物|きもの|kimono
漢字|かんじ|kanji
外国語|がいこくご|foreign language
会話|かいわ|conversation
|コンビニ|convenience store
|カフェ|café
辛い|からい|spicy
眠い|ねむい|sleepy
寂しい|さびしい|lonely
嬉しい|うれしい|glad; happy
怖い|こわい|scary
優しい|やさしい|kind; gentle
幸せ|しあわせ|happy (な-adj)
残念|ざんねん|disappointing; too bad (な-adj)
今まで|いままで|until now
自分で|じぶんで|by oneself
〜回|〜かい|~ times
お茶|おちゃ|tea
英語|えいご|English (language)`,
  grammar: [
    { t: 'Potential verbs — "can do"', e: `<ul><li><b>ru-verbs:</b> る → <b>られる</b>: <span class="jp">見[み]る → 見[み]られる</span> (in casual speech often 見れる)</li><li><b>u-verbs:</b> -u → <b>-eる</b>: <span class="jp">話[はな]す → 話[はな]せる</span>, <span class="jp">行[い]く → 行[い]ける</span>, <span class="jp">泳[およ]ぐ → 泳[およ]げる</span></li><li><b>irregular:</b> する → <b>できる</b>, 来[く]る → <b>来[こ]られる</b></li></ul><p>Potential verbs conjugate like ru-verbs (<span class="jp">話[はな]せます, 話[はな]せない</span>). The object often switches from を to <b>が</b>.</p>`, x: [
      ['私[わたし]は|漢字[かんじ]が|読[よ]めます。', 'I can read kanji.'],
      ['リサさんは|一人[ひとり]で|着物[きもの]が|着[き]られます。', 'Lisa can put on a kimono by herself.'],
      ['明日[あした]は|忙[いそが]しいから、|パーティーに|行[い]けません。', 'I\'m busy tomorrow, so I can\'t go to the party.'],
      ['子供[こども]の|時[とき]、|泳[およ]げませんでした。', 'I couldn\'t swim when I was a child.']] },
    { t: '〜し — "and what\'s more…"', e: `<p>Short form + <b>し</b> lists reasons or features, implying there could be more. It often ends up explaining a conclusion.</p>`, x: [
      ['この|アルバイトは|給料[きゅうりょう]も|いいし、|楽[たの]しいです。', 'This job pays well, and it\'s fun.'],
      ['今日[きょう]は|眠[ねむ]いし、|寒[さむ]いし、|どこにも|行[い]きたくないです。', 'I\'m sleepy and it\'s cold, so I don\'t want to go anywhere today.'],
      ['トムさんは|優[やさ]しいし、|面白[おもしろ]いです。', 'Tom is kind, and he\'s funny too.']] },
    { t: '〜そうです — "looks like…"', e: `<p>Your impression from what you see:</p><ul><li>い-adj: drop い + <b>そう</b> (<span class="jp">おいしそう</span>); irregular: いい → <b>よさそう</b></li><li>な-adj: + そう (<span class="jp">元気[げんき]そう</span>)</li><li>verb stem + そう = "about to…" (<span class="jp">降[ふ]りそう</span>)</li></ul><p>Before a noun use <b>そうな</b>: <span class="jp">おいしそうなケーキ</span>.</p>`, x: [
      ['この|ケーキ、|おいしそうですね。', 'This cake looks delicious.'],
      ['ゆいさんは|嬉[うれ]しそうです。', 'Yui looks happy.'],
      ['雨[あめ]が|降[ふ]りそうです。', 'It looks like it\'s going to rain.'],
      ['辛[から]そうな|料理[りょうり]ですね。', 'That dish looks spicy.']] },
    { t: '〜てみる — "try doing"', e: `<p>て-form + <b>みる</b> = do something to see what it\'s like. <span class="jp">〜てみたい</span> = I want to try…</p>`, x: [
      ['着物[きもの]を|着[き]て|みたいです。', 'I want to try wearing a kimono.'],
      ['この|ケーキを|食[た]べて|みてください。', 'Please try this cake.'],
      ['日本[にほん]の|コンビニで|働[はたら]いて|みました。', 'I tried working at a Japanese convenience store.']] },
    { t: 'なら · how often (〜に〜回)', e: `<p>Noun + <b>なら</b> = "if it\'s X / as for X" — it often contrasts with something that doesn\'t apply. Frequency: period + <b>に</b> + number of times: <span class="jp">一週間[いっしゅうかん]に三回[さんかい]</span> = three times a week.</p>`, x: [
      ['外国語[がいこくご]なら、|英語[えいご]が|話[はな]せます。', 'As for foreign languages, I can speak English.'],
      ['コーヒーは|飲[の]みませんが、|お茶[ちゃ]なら|飲[の]みます。', 'I don\'t drink coffee, but tea I do.'],
      ['一週間[いっしゅうかん]に|三回[さんかい]|運動[うんどう]します。', 'I exercise three times a week.']] }
  ],
  dialogue: { title: 'A job interview at a café', lines: [
    ['Manager', 'リサさんは|どうして|この|カフェで|働[はたら]きたいんですか。', 'Lisa, why do you want to work at this café?'],
    ['Lisa', '日本語[にほんご]を|使[つか]って|みたいし、|コーヒーが|大好[だいす]きですから。', 'I want to try using my Japanese, and I love coffee.'],
    ['Manager', 'そうですか。日本語[にほんご]は|どのぐらい|話[はな]せますか。', 'I see. How well can you speak Japanese?'],
    ['Lisa', '簡単[かんたん]な|会話[かいわ]なら|できます。漢字[かんじ]も|少[すこ]し|読[よ]めます。', 'I can handle simple conversations. I can read a few kanji, too.'],
    ['Manager', '一週間[いっしゅうかん]に|何回[なんかい]|働[はたら]けますか。', 'How many times a week can you work?'],
    ['Lisa', '三回[さんかい]ぐらい|働[はたら]けます。', 'About three times.'],
    ['Manager', 'いいですね。じゃあ、来週[らいしゅう]から|お願[ねが]いします。', 'Great. Then we\'ll see you starting next week.']] },
  culture: 'Many students in Japan work part-time (アルバイト, from the German "Arbeit"!). Convenience stores, cafés and restaurants are the classic student jobs.'
});

JP.lessons.push({
  n: 14, title: 'Valentine\'s Day', jp: 'バレンタインデー', theme: 'Want (things) · might · giving & receiving · suggestions',
  goals: ['Say what you want to have', 'Say something might be true', 'Talk about giving and receiving gifts', 'Make suggestions, and say "only" and "as many as"'],
  vocab: `
|プレゼント|present; gift
|チョコレート|chocolate
指輪|ゆびわ|ring
|マフラー|scarf
手袋|てぶくろ|gloves
|セーター|sweater
花|はな|flower
彼氏|かれし|boyfriend
彼女|かのじょ|girlfriend; she
恋人|こいびと|partner; sweetheart
|あげる|to give (to others) (ru-verb)
|くれる|to give (to me) (ru-verb)
|もらう|to receive (u-verb)
|ほしい|to want (a thing) (い-adj)
似合う|にあう|to look good on (u-verb)
考える|かんがえる|to think about (ru-verb)
相談する|そうだんする|to consult; to ask for advice (irregular)
お返し|おかえし|return gift
お金|おかね|money
手作り|てづくり|handmade
気持ち|きもち|feeling
毎年|まいとし|every year
〜個|〜こ|counter for small items
〜枚|〜まい|counter for flat things
〜本|〜ほん|counter for long things
〜冊|〜さつ|counter for books
|やっぱり|after all; as expected
|どうして|why
|もうすぐ|soon`,
  grammar: [
    { t: 'ほしい — "I want (something)"', e: `<p>Thing + <b>が</b> + <b>ほしい</b>. It\'s an い-adjective: <span class="jp">ほしくない</span> (don\'t want), <span class="jp">ほしかった</span> (wanted). Like 〜たい, use it for yourself, not for other people.</p>`, x: [
      ['新[あたら]しい|かばんが|ほしいです。', 'I want a new bag.'],
      ['子供[こども]の|時[とき]、|犬[いぬ]が|ほしかったです。', 'When I was a child, I wanted a dog.'],
      ['何[なに]も|ほしくないです。', 'I don\'t want anything.']] },
    { t: '〜かもしれません — "might"', e: `<p>Short form + <b>かもしれません</b> (casual: かもしれない). With な-adjectives and nouns, drop the だ.</p>`, x: [
      ['明日[あした]は|雪[ゆき]が|降[ふ]るかも|しれません。', 'It might snow tomorrow.'],
      ['けんたさんは|ゆいさんが|好[す]きかも|しれません。', 'Kenta might like Yui.'],
      ['あの|人[ひと]は|先生[せんせい]かも|しれません。', 'That person might be a teacher.']] },
    { t: 'あげる・くれる・もらう — giving & receiving', e: `<ul><li><b>あげる</b>: giver <b>は</b> receiver <b>に</b> thing を あげる — giving <i>outward</i> (from me, or between others).</li><li><b>くれる</b>: someone gives <i>to me</i> (or my family): <span class="jp">友達[ともだち]が私[わたし]にくれました</span>.</li><li><b>もらう</b>: receiver <b>は</b> giver <b>に</b> (or から) thing を もらう.</li></ul><p>The trick: never use あげる for things coming toward you — that\'s くれる.</p>`, x: [
      ['私[わたし]は|トムさんに|チョコレートを|あげました。', 'I gave Tom chocolate.'],
      ['ゆいさんが|私[わたし]に|マフラーを|くれました。', 'Yui gave me a scarf.'],
      ['リサさんは|けんたさんに|花[はな]を|もらいました。', 'Lisa got flowers from Kenta.'],
      ['母[はは]が|手袋[てぶくろ]を|くれました。', 'My mother gave me gloves.']] },
    { t: '〜たらどうですか — suggestions', e: `<p>た-form + <b>らどうですか</b> = "why don\'t you…?". Casual: <span class="jp">〜たらどう？</span></p>`, x: [
      ['お母[かあ]さんに|相談[そうだん]したら|どうですか。', 'Why don\'t you ask your mother for advice?'],
      ['手作[てづく]りの|チョコレートを|あげたら|どうですか。', 'Why don\'t you give handmade chocolate?']] },
    { t: 'Counters · も (as many as) · しか (only)', e: `<p>Counters: <b>個</b> small objects, <b>枚</b> flat things (paper, shirts), <b>本</b> long things (pens, bottles), <b>冊</b> books. Watch the sound changes: いっぽん, さんぼん, ろっぽん, はっぽん.</p><p>Number + <b>も</b> = "as many as" (surprise at a large amount). <b>しか</b> + <i>negative</i> = "only".</p>`, x: [
      ['チョコレートを|十個[じゅっこ]も|もらいました。', 'I got as many as ten chocolates.'],
      ['お金[かね]が|千円[せんえん]しか|ありません。', 'I only have 1,000 yen.'],
      ['本[ほん]を|三冊[さんさつ]|買[か]いました。', 'I bought three books.']] }
  ],
  dialogue: { title: 'What to give? (casual)', lines: [
    ['Kenta', 'もうすぐ|バレンタインデーだね。', 'Valentine\'s Day is coming up soon.'],
    ['Yui', 'うん。トムさんは|何[なに]が|ほしいと|思[おも]う？', 'Yeah. What do you think Tom wants?'],
    ['Kenta', 'うーん、マフラーが|ほしいと|言[い]っていたよ。', 'Hmm, he said he wanted a scarf.'],
    ['Yui', 'マフラーか。', 'A scarf, huh.'],
    ['Kenta', '手作[てづく]りの|マフラーを|あげたら|どう？', 'How about giving him a handmade one?'],
    ['Yui', 'いいね。でも、一週間[いっしゅうかん]しか|ないよ。', 'Good idea. But there\'s only one week left.'],
    ['Kenta', 'ゆいさんなら|できるかもしれないよ。', 'You might be able to do it, Yui.']] },
  culture: 'In Japan, women traditionally give chocolate on Valentine\'s Day — including obligatory "giri-choco" (義理チョコ) for coworkers. Men return the favor a month later on White Day, March 14.'
});

JP.lessons.push({
  n: 15, title: 'A trip to Nagano', jp: 'ながのりょこう', theme: 'Let\'s (volitional) · I\'m planning to · doing in advance',
  goals: ['Suggest things casually ("let\'s…")', 'Talk about what you\'re thinking of doing', 'Say you\'ll do something in advance', 'Describe things with longer phrases'],
  vocab: `
予約する|よやくする|to reserve (irregular)
旅館|りょかん|Japanese-style inn
|ガイドブック|guidebook
地図|ちず|map
調べる|しらべる|to look up; to check (ru-verb)
準備する|じゅんびする|to prepare (irregular)
貯める|ためる|to save (money) (ru-verb)
頑張る|がんばる|to do one's best (u-verb)
続ける|つづける|to continue (ru-verb)
招待する|しょうたいする|to invite (irregular)
景色|けしき|scenery
自然|しぜん|nature
湖|みずうみ|lake
|スキー|skiing
夏休み|なつやすみ|summer vacation
卒業する|そつぎょうする|to graduate (irregular)
大学院|だいがくいん|graduate school
世界|せかい|world
|ペット|pet
今晩|こんばん|tonight
|いつか|someday
必ず|かならず|without fail; definitely`,
  grammar: [
    { t: 'The volitional form — "let\'s…" (casual)', e: `<ul><li><b>ru-verbs:</b> る → <b>よう</b>: <span class="jp">食[た]べよう</span></li><li><b>u-verbs:</b> -u → <b>-oう</b>: <span class="jp">行[い]こう, 飲[の]もう, 待[ま]とう</span></li><li><b>irregular:</b> する → しよう, 来[く]る → 来[こ]よう</li></ul><p>It\'s the casual version of 〜ましょう. Add <b>か</b> for "shall we…?".</p>`, x: [
      ['一緒[いっしょ]に|旅行[りょこう]に|行[い]こう。', 'Let\'s go on a trip together.'],
      ['晩[ばん]ご飯[はん]、|何[なに]を|食[た]べようか。', 'What shall we eat for dinner?'],
      ['週末[しゅうまつ]、|スキーを|しよう。', 'Let\'s go skiing this weekend.']] },
    { t: 'Volitional + と思っています — "I\'m thinking of…"', e: `<p>Volitional + <b>と思[おも]っています</b> = a plan you\'ve been considering. <b>と思[おも]います</b> = a decision you\'re making right now.</p>`, x: [
      ['夏休[なつやす]みに|日本[にほん]を|旅行[りょこう]しようと|思[おも]っています。', 'I\'m thinking of traveling around Japan over summer vacation.'],
      ['大学院[だいがくいん]に|行[い]こうと|思[おも]っています。', 'I\'m thinking of going to graduate school.'],
      ['毎日[まいにち]|日本語[にほんご]の|勉強[べんきょう]を|続[つづ]けようと|思[おも]います。', 'I think I\'ll keep studying Japanese every day.']] },
    { t: '〜ておく — doing in advance', e: `<p>て-form + <b>おく</b> = do something now in preparation, or leave something in a state. Casual: <span class="jp">〜とく</span> (<span class="jp">予約[よやく]しとく</span>).</p>`, x: [
      ['旅行[りょこう]の|前[まえ]に|旅館[りょかん]を|予約[よやく]して|おきます。', 'I\'ll reserve the inn before the trip.'],
      ['地図[ちず]を|調[しら]べて|おきました。', 'I checked the map beforehand.'],
      ['お金[かね]を|貯[た]めて|おかなければ|いけません。', 'I have to save up money.']] },
    { t: 'Describing nouns with longer phrases', e: `<p>You met this in Lesson 9 — now with potential verbs and adjectives too. The whole describing phrase comes <i>before</i> the noun, in short form.</p>`, x: [
      ['これは|去年[きょねん]|行[い]った|湖[みずうみ]の|写真[しゃしん]です。', 'This is a photo of the lake I went to last year.'],
      ['日本語[にほんご]が|話[はな]せる|人[ひと]を|探[さが]しています。', 'I\'m looking for someone who can speak Japanese.'],
      ['景色[けしき]が|きれいな|旅館[りょかん]に|泊[と]まりたいです。', 'I want to stay at an inn with beautiful scenery.']] }
  ],
  dialogue: { title: 'Ski trip plans (casual)', lines: [
    ['Tom', '冬休[ふゆやす]みに|長野[ながの]へ|スキーに|行[い]こうと|思[おも]っているんだ。', 'I\'m thinking of going skiing in Nagano over winter break.'],
    ['Lisa', 'いいね！私[わたし]も|行[い]きたい。', 'Nice! I want to go too.'],
    ['Tom', 'じゃあ、一緒[いっしょ]に|行[い]こう。旅館[りょかん]は|早[はや]く|予約[よやく]して|おいた|ほうが|いいよ。', 'Then let\'s go together. We\'d better book the inn early.'],
    ['Lisa', 'そうだね。今晩[こんばん]|調[しら]べて|おくね。', 'Right. I\'ll look into it tonight.'],
    ['Tom', '景色[けしき]が|きれいな|旅館[りょかん]が|いいな。', 'I\'d like an inn with a nice view.'],
    ['Lisa', '温泉[おんせん]が|ある|旅館[りょかん]も|探[さが]して|みよう。', 'Let\'s look for one with a hot spring too.']] },
  culture: 'Nagano hosted the 1998 Winter Olympics. It\'s also home to the famous "snow monkeys" of Jigokudani, who bathe in hot springs in winter.'
});

JP.lessons.push({
  n: 16, title: 'Lost and found', jp: 'わすれもの', theme: 'Doing favors · polite requests · I hope · when',
  goals: ['Say who did a favor for whom', 'Make very polite requests', 'Express hopes ("I hope that…")', 'Say when something happened, and apologize properly'],
  vocab: `
忘れ物|わすれもの|thing left behind
起こす|おこす|to wake (someone) up (u-verb)
貸す|かす|to lend (u-verb)
送る|おくる|to send; to take (someone) somewhere (u-verb)
迎えに行く|むかえにいく|to go to pick up (u-verb)
案内する|あんないする|to show around (irregular)
翻訳する|ほんやくする|to translate (irregular)
説明する|せつめいする|to explain (irregular)
直す|なおす|to fix; to correct (u-verb)
拾う|ひろう|to pick up (from the ground) (u-verb)
見つかる|みつかる|to be found (u-verb)
遅れる|おくれる|to be late (ru-verb)
寝坊する|ねぼうする|to oversleep (irregular)
交番|こうばん|police box
駅員|えきいん|station attendant
作文|さくぶん|essay; composition
約束|やくそく|promise; appointment
時|とき|time; when
今朝|けさ|this morning
道|みち|way; road
|わざわざ|going to the trouble of
|ごめん|sorry (casual)`,
  grammar: [
    { t: '〜てあげる・〜てくれる・〜てもらう — favors', e: `<p>Same direction rules as Lesson 14, but with actions: て-form + <b>あげる</b> (do for others), <b>くれる</b> (someone does for me), <b>もらう</b> (I get someone to do). Japanese uses these constantly to show gratitude — <span class="jp">送[おく]ってくれました</span> sounds much warmer than just <span class="jp">送[おく]りました</span>.</p>`, x: [
      ['私[わたし]は|妹[いもうと]の|宿題[しゅくだい]を|手伝[てつだ]って|あげました。', 'I helped my little sister with her homework.'],
      ['トムさんが|駅[えき]まで|送[おく]って|くれました。', 'Tom walked me to the station.'],
      ['ゆいさんに|作文[さくぶん]を|直[なお]して|もらいました。', 'I had Yui correct my essay.'],
      ['友達[ともだち]が|京都[きょうと]を|案内[あんない]して|くれました。', 'A friend showed me around Kyoto.']] },
    { t: '〜てくれませんか · 〜ていただけませんか', e: `<p>Polite requests, from polite to very polite: <span class="jp">〜てください</span> → <b>〜てくれませんか</b> → <b>〜ていただけませんか</b>. Use the last one with teachers, bosses and strangers.</p>`, x: [
      ['ちょっと|ペンを|貸[か]して|くれませんか。', 'Could you lend me a pen for a moment?'],
      ['この|手紙[てがみ]を|翻訳[ほんやく]して|いただけませんか。', 'Would you be so kind as to translate this letter?'],
      ['もう|一度[いちど]|説明[せつめい]して|いただけませんか。', 'Could you please explain it once more?']] },
    { t: '〜といいですね · 〜といいんですが — "I hope…"', e: `<p>Plain present + <b>といいですね</b> = hoping for someone else. <b>といいんですが</b> = hoping for yourself (with a little worry).</p>`, x: [
      ['明日[あした]、|晴[は]れると|いいですね。', 'I hope it\'s sunny tomorrow.'],
      ['財布[さいふ]が|見[み]つかると|いいんですが。', 'I hope my wallet turns up.'],
      ['試験[しけん]が|簡単[かんたん]だと|いいですね。', 'I hope the exam is easy.']] },
    { t: '〜時 — "when…"', e: `<p>Short form + <b>時[とき]</b>. Watch the tense <i>before</i> 時: present = the action hasn\'t happened yet at that time, past = it already has.</p><p><span class="jp">日本[にほん]に行[い]く時[とき]</span> = on the way to / before going to Japan · <span class="jp">日本[にほん]に行[い]った時[とき]</span> = when I was in Japan.</p>`, x: [
      ['日本[にほん]に|行[い]く|時[とき]、|カメラを|買[か]いました。', 'I bought a camera before going to Japan.'],
      ['日本[にほん]に|行[い]った|時[とき]、|カメラを|買[か]いました。', 'I bought a camera when I was in Japan.'],
      ['寂[さび]しい|時[とき]、|家族[かぞく]に|電話[でんわ]します。', 'When I\'m lonely, I call my family.']] },
    { t: '〜てすみませんでした — apologizing', e: `<p>て-form + <b>すみませんでした</b> apologizes for what you did. For something you <i>didn\'t</i> do, use the ない-form: ない → <b>なくて</b>. Casual: <span class="jp">〜てごめん</span>.</p>`, x: [
      ['遅[おく]れて|すみませんでした。', 'I\'m sorry I was late.'],
      ['約束[やくそく]を|忘[わす]れて|すみませんでした。', 'I\'m sorry I forgot our appointment.'],
      ['昨日[きのう]は|電話[でんわ]しなくて|ごめん。', 'Sorry I didn\'t call yesterday.']] }
  ],
  dialogue: { title: 'Late for class', lines: [
    ['Lisa', '先生[せんせい]、遅[おく]れて|すみませんでした。', 'Professor, I\'m sorry I\'m late.'],
    ['Prof. Mori', 'どうしたんですか。', 'What happened?'],
    ['Lisa', '今朝[けさ]、|電車[でんしゃ]の|中[なか]に|かばんを|忘[わす]れたんです。', 'This morning I left my bag on the train.'],
    ['Prof. Mori', 'それは|大変[たいへん]でしたね。', 'That must have been stressful.'],
    ['Lisa', 'でも、駅員[えきいん]さんが|探[さが]して|くれて、|見[み]つかりました。', 'But a station attendant looked for it, and it was found.'],
    ['Prof. Mori', 'よかったですね。', 'I\'m glad.'],
    ['Lisa', 'あのう、あとで|作文[さくぶん]を|見[み]て|いただけませんか。', 'Um, could you please look at my essay later?'],
    ['Prof. Mori', 'いいですよ。', 'Sure.']] },
  culture: 'Japan is famous for returning lost items: wallets with cash, phones and umbrellas regularly end up at the local 交番 (police box) or the station\'s lost-and-found.'
});

JP.lessons.push({
  n: 17, title: 'Gossip', jp: 'うわさ', theme: 'I heard · if / when (たら) · don\'t have to · seems like · before & after',
  goals: ['Pass on things you heard', 'Talk about conditions ("if… / once…")', 'Say what isn\'t necessary', 'Say what something seems like, and order events with before / after'],
  vocab: `
|うわさ|rumor; gossip
|ニュース|news
|ドラマ|TV drama
有名人|ゆうめいじん|celebrity
社長|しゃちょう|company president
離婚する|りこんする|to divorce (irregular)
就職する|しゅうしょくする|to get a job (after school) (irregular)
残業する|ざんぎょうする|to work overtime (irregular)
生まれる|うまれる|to be born (ru-verb)
払う|はらう|to pay (u-verb)
引っ越す|ひっこす|to move (house) (u-verb)
宝くじ|たからくじ|lottery
当たる|あたる|to win (a lottery); to hit (u-verb)
最近|さいきん|recently
相手|あいて|partner; the other person
楽|らく|easy; comfortable (な-adj)
|うらやましい|envious
|それに|besides; moreover
|〜によると|according to ~
歯|は|tooth
|みがく|to brush; to polish (u-verb)`,
  grammar: [
    { t: '〜そうです — "I heard that…"', e: `<p>Short form + <b>そうです</b> passes on information you heard. With な-adjectives and nouns, keep <b>だ</b>: <span class="jp">有名[ゆうめい]だそうです</span>. Often paired with <span class="jp">〜によると</span> (according to…).</p><p>Don\'t mix it up with Lesson 13\'s "looks like" そう: <span class="jp">降[ふ]りそうです</span> (looks like rain) vs <span class="jp">降[ふ]るそうです</span> (I heard it will rain).</p>`, x: [
      ['天気予報[てんきよほう]に|よると、|明日[あした]は|雪[ゆき]が|降[ふ]るそうです。', 'According to the forecast, it\'s going to snow tomorrow.'],
      ['けんたさんの|お兄[にい]さんは|結婚[けっこん]したそうです。', 'I heard Kenta\'s older brother got married.'],
      ['あの|店[みせ]の|ケーキは|おいしいそうです。', 'I hear the cake at that shop is delicious.']] },
    { t: '〜って — casual quotes', e: `<p>In conversation, <b>って</b> replaces と言[い]っていました or そうです: "(they) say…".</p>`, x: [
      ['トムさん、|来年[らいねん]|日本[にほん]に|引[ひ]っ越[こ]すって。', 'Tom says he\'s moving to Japan next year.'],
      ['ゆいさんは|今日[きょう]|来[こ]ないって。', 'Yui says she isn\'t coming today.']] },
    { t: '〜たら — "if… / once…"', e: `<p>Past short form + <b>ら</b>: <span class="jp">行[い]ったら, 安[やす]かったら, 暇[ひま]だったら</span>. It means "if A happens, then B", or "once A has happened, B".</p>`, x: [
      ['宝[たから]くじに|当[あ]たったら、|世界[せかい]を|旅行[りょこう]したいです。', 'If I win the lottery, I want to travel the world.'],
      ['卒業[そつぎょう]したら、|日本[にほん]で|就職[しゅうしょく]する|つもりです。', 'After I graduate, I plan to get a job in Japan.'],
      ['暑[あつ]かったら、|窓[まど]を|開[あ]けてください。', 'If you\'re hot, please open the window.']] },
    { t: '〜なくてもいいです — "don\'t have to"', e: `<p>ない-form: drop い + <b>くてもいいです</b>. The opposite of 〜なければいけません (Lesson 12).</p>`, x: [
      ['明日[あした]は|学校[がっこう]に|来[こ]なくても|いいです。', 'You don\'t have to come to school tomorrow.'],
      ['お金[かね]を|払[はら]わなくても|いいですよ。', 'You don\'t have to pay.'],
      ['ネクタイを|しなくても|いいです。', 'You don\'t have to wear a tie.']] },
    { t: '〜みたいです — "seems like / is like"', e: `<p>Noun or short form (drop だ) + <b>みたいです</b> = "it seems…", a guess based on what you notice. Noun + みたい can also mean "like a…".</p>`, x: [
      ['あの|人[ひと]は|有名人[ゆうめいじん]みたいです。', 'That person seems to be a celebrity.'],
      ['けんたさんは|風邪[かぜ]を|ひいたみたいです。', 'Kenta seems to have caught a cold.'],
      ['ゆいさんは|猫[ねこ]みたいですね。', 'Yui is like a cat, isn\'t she?']] },
    { t: '〜前に · 〜てから — before & after', e: `<p>Dictionary form + <b>前[まえ]に</b> = before doing (always the dictionary form, even about the past!). て-form + <b>から</b> = after doing.</p>`, x: [
      ['寝[ね]る|前[まえ]に|歯[は]を|みがきます。', 'I brush my teeth before going to bed.'],
      ['シャワーを|浴[あ]びてから、|朝[あさ]ご飯[はん]を|食[た]べます。', 'I eat breakfast after taking a shower.'],
      ['日本[にほん]に|来[く]る|前[まえ]に、|少[すこ]し|日本語[にほんご]を|勉強[べんきょう]しました。', 'Before coming to Japan, I studied a little Japanese.']] }
  ],
  dialogue: { title: 'Did you hear? (casual)', lines: [
    ['Yui', 'ねえ、聞[き]いた？もり先生[せんせい]、|結婚[けっこん]するんだって。', 'Hey, did you hear? Professor Mori is getting married.'],
    ['Kenta', 'えっ、本当[ほんとう]？だれと？', 'What, really? To whom?'],
    ['Yui', '相手[あいて]は|歌手[かしゅ]みたい。', 'Apparently it\'s a singer.'],
    ['Kenta', 'すごいね。どこで|会[あ]ったのかな。', 'Wow. I wonder where they met.'],
    ['Yui', '分[わ]からない。今度[こんど]|先生[せんせい]に|会[あ]ったら、|聞[き]いて|みよう。', 'No idea. Next time I see the professor, let\'s ask.'],
    ['Kenta', 'でも、うわさだから、|まだ|だれにも|言[い]わない|ほうが|いいよ。', 'But it\'s just a rumor, so better not tell anyone yet.']] },
  culture: 'Celebrity gossip shows (ワイドショー) are a daytime TV staple in Japan — and news about a pop idol dating can make national headlines.'
});

JP.lessons.push({
  n: 18, title: 'A bad day', jp: 'ついてない日', theme: 'Transitive & intransitive verbs · ended up · whenever · while · should have',
  goals: ['Tell apart "I opened the door" and "the door opened"', 'Say something happened completely — or unfortunately', 'Describe automatic results ("whenever…")', 'Do two things at once, and express regret'],
  vocab: `
開く|あく|(something) opens (u-verb)
閉まる|しまる|(something) closes (u-verb)
|つける|to turn on (ru-verb)
|つく|(something) turns on (u-verb)
消す|けす|to turn off; to erase (u-verb)
消える|きえる|to go off; to disappear (ru-verb)
壊す|こわす|to break (something) (u-verb)
壊れる|こわれる|(something) breaks (ru-verb)
汚す|よごす|to make dirty (u-verb)
汚れる|よごれる|to get dirty (ru-verb)
落ちる|おちる|to fall; to drop (ru-verb)
入れる|いれる|to put in (ru-verb)
出す|だす|to take out; to hand in (u-verb)
止まる|とまる|(something) stops (u-verb)
押す|おす|to push; to press (u-verb)
|ドア|door
|エアコン|air conditioner
|パソコン|computer
|ボタン|button
冷蔵庫|れいぞうこ|refrigerator
部屋|へや|room
明るい|あかるい|bright
暗い|くらい|dark
|ちゃんと|properly
|さっき|a little while ago`,
  grammar: [
    { t: 'Transitive & intransitive pairs', e: `<p>Many verbs come in pairs. <b>Transitive</b>: someone does it to something (object + <b>を</b>). <b>Intransitive</b>: it happens by itself (subject + <b>が</b>).</p><p><span class="jp">開[あ]ける / 開[あ]く</span> · <span class="jp">閉[し]める / 閉[し]まる</span> · <span class="jp">つける / つく</span> · <span class="jp">消[け]す / 消[き]える</span> · <span class="jp">壊[こわ]す / 壊[こわ]れる</span> · <span class="jp">入[い]れる / 入[はい]る</span> · <span class="jp">出[だ]す / 出[で]る</span></p>`, x: [
      ['私[わたし]が|ドアを|開[あ]けました。', 'I opened the door.'],
      ['ドアが|開[あ]きました。', 'The door opened.'],
      ['弟[おとうと]が|パソコンを|壊[こわ]しました。', 'My little brother broke the computer.'],
      ['パソコンが|壊[こわ]れました。', 'The computer broke.']] },
    { t: 'Intransitive + 〜ている — a state', e: `<p>Intransitive verb + <b>ている</b> describes the current state: <span class="jp">開[あ]いている</span> = is open.</p>`, x: [
      ['窓[まど]が|開[あ]いて|います。', 'The window is open.'],
      ['電気[でんき]が|ついて|いますよ。', 'The light is on.'],
      ['シャツが|汚[よご]れて|います。', 'The shirt is dirty.']] },
    { t: '〜てしまう — completely / unfortunately', e: `<p>て-form + <b>しまう</b> has two flavors: doing something <i>completely</i>, or something happening <i>to your regret</i>. Casual: 〜てしまう → <b>〜ちゃう</b>, 〜でしまう → <b>〜じゃう</b>.</p>`, x: [
      ['宿題[しゅくだい]を|全部[ぜんぶ]|やって|しまいました。', 'I finished all of my homework.'],
      ['電車[でんしゃ]に|かさを|忘[わす]れて|しまいました。', 'I (stupidly) left my umbrella on the train.'],
      ['ケーキを|食[た]べちゃった。', 'Oops, I ate the cake.']] },
    { t: '〜と — "whenever / if…, then"', e: `<p>Dictionary form + <b>と</b> = whenever A happens, B follows automatically. Good for nature, machines and habits — not for requests or plans.</p>`, x: [
      ['春[はる]に|なると、|暖[あたた]かく|なります。', 'When spring comes, it gets warm.'],
      ['この|ボタンを|押[お]すと、|電気[でんき]が|つきます。', 'When you press this button, the light comes on.'],
      ['コーヒーを|飲[の]むと、|眠[ねむ]れません。', 'Whenever I drink coffee, I can\'t sleep.']] },
    { t: '〜ながら — "while…"', e: `<p>Verb stem + <b>ながら</b> = doing two things at once. The main action comes last.</p>`, x: [
      ['音楽[おんがく]を|聞[き]きながら|勉強[べんきょう]します。', 'I study while listening to music.'],
      ['テレビを|見[み]ながら|晩[ばん]ご飯[はん]を|食[た]べました。', 'I ate dinner while watching TV.']] },
    { t: '〜ばよかった — "I should have…"', e: `<p>The <b>ば-form</b>: u-verbs -u → <b>-eば</b> (<span class="jp">行[い]けば</span>), ru-verbs る → <b>れば</b> (<span class="jp">食[た]べれば</span>), する → <b>すれば</b>, 来[く]る → <b>来[く]れば</b>. Negative: ない → <b>なければ</b>.</p><p>ば-form + <b>よかった</b> = "it would have been good if…" — regret.</p>`, x: [
      ['もっと|勉強[べんきょう]すれば|よかったです。', 'I should have studied more.'],
      ['かさを|持[も]ってくれば|よかった。', 'I should have brought an umbrella.'],
      ['あんな|こと、|言[い]わなければ|よかった。', 'I shouldn\'t have said that.']] }
  ],
  dialogue: { title: 'Power outage (casual)', lines: [
    ['Tom', 'あれ、部屋[へや]が|暗[くら]いね。電気[でんき]が|消[き]えて|いる。', 'Huh, the room is dark. The lights are off.'],
    ['Kenta', 'さっきは|ついて|いたよ。', 'They were on a minute ago.'],
    ['Tom', 'エアコンも|止[と]まって|いるし、|パソコンも|つかない。', 'The air conditioner has stopped too, and the computer won\'t turn on.'],
    ['Kenta', '停電[ていでん]かな。', 'Maybe it\'s a power outage.'],
    ['Tom', 'あっ、レポート！ちゃんと|保存[ほぞん]して|おけば|よかった！', 'Oh no, my report! I should have saved it properly!'],
    ['Kenta', 'ろうそくを|つけて、|待[ま]とう。', 'Let\'s light a candle and wait.']] },
  culture: 'ついてない (out of luck) is a handy casual phrase. Its opposite, ついてる, means you\'re on a lucky streak.'
});
