/* Beginner I — Lessons 7–12. Same format as lessons-1.js */
window.JP = window.JP || {};
JP.lessons = JP.lessons || [];

JP.lessons.push({
  n: 7, title: 'Family photo', jp: 'かぞくのしゃしん', theme: '〜ている · describing people · purpose',
  goals: ['Talk about your family', 'Say what someone is doing right now', 'Describe ongoing states (lives in, is married…)', 'Describe what people look like'],
  vocab: `
父|ちち|(my) father
母|はは|(my) mother
兄|あに|(my) older brother
姉|あね|(my) older sister
弟|おとうと|younger brother
妹|いもうと|younger sister
お父さん|おとうさん|(someone's) father
お母さん|おかあさん|(someone's) mother
家族|かぞく|family
両親|りょうしん|parents
会社|かいしゃ|company
会社員|かいしゃいん|office worker
髪|かみ|hair
目|め|eye
背|せ|height (stature)
頭|あたま|head
眼鏡|めがね|glasses
長い|ながい|long
短い|みじかい|short (length)
|かっこいい|good-looking; cool
親切|しんせつ|kind (な-adj)
便利|べんり|convenient (な-adj)
町|まち|town
住む|すむ|to live (u-verb)
働く|はたらく|to work (u-verb)
知る|しる|to know (u-verb)
結婚する|けっこんする|to get married (irregular)
着る|きる|to put on (clothes) (ru-verb)
〜人|〜にん|counter for people
一人|ひとり|one person
二人|ふたり|two people`,
  grammar: [
    { t: '〜ている — ongoing action', e: `<p>て-form + <b>いる</b> (polite: <b>います</b>) describes an action in progress, like English "-ing".</p>`, x: [
      ['今[いま]、|リサさんは|勉強[べんきょう]しています。', 'Lisa is studying right now.'],
      ['けんたさんは|音楽[おんがく]を|聞[き]いています。', 'Kenta is listening to music.'],
      ['何[なに]を|していますか。', 'What are you doing?']] },
    { t: '〜ている — resulting state', e: `<p>With verbs of change, 〜ている describes the state <i>after</i> the change: <span class="jp">結婚[けっこん]しています</span> = is married (has gotten married). Also used for habits/jobs: <span class="jp">働[はたら]いています</span> = works (at).</p><p>Watch out: "I know" = <span class="jp">知[し]っています</span>, but "I don\'t know" = <span class="jp">知[し]りません</span>.</p>`, x: [
      ['姉[あね]は|結婚[けっこん]しています。', 'My older sister is married.'],
      ['両親[りょうしん]は|東京[とうきょう]に|住[す]んでいます。', 'My parents live in Tokyo.'],
      ['兄[あに]は|会社[かいしゃ]で|働[はたら]いています。', 'My older brother works at a company.'],
      ['リサさんを|知[し]っていますか。', 'Do you know Lisa?']] },
    { t: 'X は Y が Adjective — describing people', e: `<p>To describe a feature: person <b>は</b> body part <b>が</b> adjective. <span class="jp">父[ちち]は背[せ]が高[たか]いです</span> — "As for my father, height is high" = he is tall.</p>`, x: [
      ['妹[いもうと]は|髪[かみ]が|長[なが]いです。', 'My younger sister has long hair.'],
      ['父[ちち]は|背[せ]が|高[たか]いです。', 'My father is tall.'],
      ['けんたさんは|頭[あたま]が|いいです。', 'Kenta is smart.'],
      ['母[はは]は|眼鏡[めがね]を|かけています。', 'My mother wears glasses.']] },
    { t: 'Joining adjectives & nouns with て', e: `<p>To say "A and B": い-adj い → <b>くて</b>, な-adj / noun + <b>で</b>.</p>`, x: [
      ['弟[おとうと]は|背[せ]が|高[たか]くて、|かっこいいです。', 'My younger brother is tall and good-looking.'],
      ['この|町[まち]は|静[しず]かで、|きれいです。', 'This town is quiet and pretty.'],
      ['ゆいさんは|二十歳[はたち]で、|学生[がくせい]です。', 'Yui is twenty and a student.']] },
    { t: 'Verb stem + に行く (going to do) · counting people', e: `<p>Verb stem (the ます-form without ます) + <b>に</b> + 行[い]く/来[く]る = "go/come to do". Counting people: ひとり, ふたり, then number + <b>人[にん]</b>: さんにん, <b>よにん</b>, ごにん…</p>`, x: [
      ['デパートに|かばんを|買[か]いに|行[い]きます。', 'I\'m going to the department store to buy a bag.'],
      ['友達[ともだち]が|晩[ばん]ご飯[はん]を|食[た]べに|来[き]ます。', 'A friend is coming over to eat dinner.'],
      ['私[わたし]の|家族[かぞく]は|四人[よにん]です。', 'There are four people in my family.']] }
  ],
  dialogue: { title: 'Looking at a family photo', lines: [
    ['Yui', 'これは|リサさんの|家族[かぞく]の|写真[しゃしん]ですか。', 'Is this a photo of your family, Lisa?'],
    ['Lisa', 'はい。父[ちち]と|母[はは]と|兄[あに]です。', 'Yes. My father, my mother and my older brother.'],
    ['Yui', 'お兄[にい]さんは|背[せ]が|高[たか]くて、|かっこいいですね。何[なに]を|していますか。', 'Your brother is tall and good-looking! What does he do?'],
    ['Lisa', '会社[かいしゃ]で|働[はたら]いています。もう|結婚[けっこん]していますよ。', 'He works at a company. He\'s already married, you know.'],
    ['Yui', 'そうですか。ご両親[りょうしん]は|どこに|住[す]んでいますか。', 'I see. Where do your parents live?'],
    ['Lisa', 'ミュンヘンに|住[す]んでいます。', 'They live in Munich.']] },
  culture: 'Japanese uses different words for your own family (父, 母, 兄 — humble) and for someone else\'s (お父さん, お母さん, お兄さん — respectful).'
});

JP.lessons.push({
  n: 8, title: 'Barbecue plans', jp: 'バーベキュー', theme: 'Casual speech · I think · they said · please don\'t',
  goals: ['Speak casually with friends using short forms', 'Give your opinion ("I think…")', 'Report what someone said', 'Ask someone not to do something'],
  vocab: `
天気予報|てんきよほう|weather forecast
雨|あめ|rain
雪|ゆき|snow
晴れ|はれ|sunny weather
降る|ふる|(rain/snow) to fall (u-verb)
思う|おもう|to think (u-verb)
言う|いう|to say (u-verb)
作る|つくる|to make (u-verb)
洗う|あらう|to wash (u-verb)
始まる|はじまる|(something) begins (u-verb)
分かる|わかる|to understand (u-verb)
持ってくる|もってくる|to bring (a thing) (irregular)
運転する|うんてんする|to drive (irregular)
掃除する|そうじする|to clean (irregular)
料理|りょうり|cooking; dish
野菜|やさい|vegetable
車|くるま|car
仕事|しごと|job; work
|パーティー|party
|カラオケ|karaoke
今度|こんど|next time; this coming
来週|らいしゅう|next week
|みんな|everyone
上手|じょうず|good at (な-adj)
下手|へた|bad at (な-adj)
有名|ゆうめい|famous (な-adj)
|たぶん|probably
何か|なにか|something
何も|なにも|nothing (+ negative)
|まだ|not yet; still
|うん|yes (casual)
|ううん|no (casual)`,
  grammar: [
    { t: 'Short (plain) forms — present', e: `<p>Friends and family talk in <b>short forms</b> instead of です/ます. Present affirmative = dictionary form (<span class="jp">行[い]く</span>). Negative = <b>ない-form</b>:</p><ul><li>ru-verbs: る → <b>ない</b> (<span class="jp">食[た]べない</span>)</li><li>u-verbs: -u → <b>-a + ない</b> (<span class="jp">行[い]かない</span>, <span class="jp">待[ま]たない</span>); う → <b>わない</b> (<span class="jp">買[か]わない</span>)</li><li>irregular: する → しない, 来[く]る → <b>来[こ]ない</b>, ある → <b>ない</b></li></ul><p>Adjectives/nouns: <span class="jp">高[たか]い / 高[たか]くない</span>, <span class="jp">静[しず]かだ / 静[しず]かじゃない</span>, <span class="jp">学生[がくせい]だ / 学生[がくせい]じゃない</span>. In casual questions, だ is usually dropped.</p>`, x: [
      ['明日[あした]、|カラオケに|行[い]く？', 'Are you going to karaoke tomorrow?'],
      ['ううん、|行[い]かない。', 'No, I\'m not going.'],
      ['今[いま]、|暇[ひま]？', 'Are you free now?'],
      ['この|料理[りょうり]、|おいしい。', 'This dish is tasty.']] },
    { t: '〜と思います — "I think…"', e: `<p>Short form + <b>と思[おも]います</b>. With な-adjectives and nouns, keep the <b>だ</b>: <span class="jp">上手[じょうず]だと思[おも]います</span>.</p>`, x: [
      ['明日[あした]は|雨[あめ]が|降[ふ]ると|思[おも]います。', 'I think it will rain tomorrow.'],
      ['ゆいさんは|料理[りょうり]が|上手[じょうず]だと|思[おも]います。', 'I think Yui is good at cooking.'],
      ['けんたさんは|来[こ]ないと|思[おも]います。', 'I don\'t think Kenta will come.']] },
    { t: '〜と言っていました — "(someone) said…"', e: `<p>To report what someone said: short form + <b>と言[い]っていました</b>.</p>`, x: [
      ['リサさんは|忙[いそが]しいと|言[い]っていました。', 'Lisa said she\'s busy.'],
      ['天気予報[てんきよほう]は|雪[ゆき]が|降[ふ]ると|言[い]っていました。', 'The forecast said it will snow.'],
      ['トムさんは|野菜[やさい]を|持[も]ってくると|言[い]っていました。', 'Tom said he\'ll bring vegetables.']] },
    { t: '〜ないでください — "Please don\'t…"', e: `<p>ない-form + <b>でください</b>.</p>`, x: [
      ['ここで|写真[しゃしん]を|撮[と]らないでください。', 'Please don\'t take photos here.'],
      ['宿題[しゅくだい]を|忘[わす]れないでください。', 'Please don\'t forget your homework.'],
      ['まだ|食[た]べないでください。', 'Please don\'t eat yet.']] },
    { t: 'Verb + のが好き · が for "who" · 何か / 何も', e: `<p>Turn a verb into a noun with <b>の</b>: <span class="jp">料理[りょうり]を作[つく]るのが好[す]きです</span> — I like cooking. Question words as the subject take <b>が</b> (never は): <span class="jp">だれが来[き]ますか</span>. <span class="jp">何[なに]か</span> = something; <span class="jp">何[なに]も</span> + negative = nothing.</p>`, x: [
      ['私[わたし]は|料理[りょうり]を|作[つく]るのが|好[す]きです。', 'I like cooking.'],
      ['だれが|パーティーに|来[き]ますか。', 'Who is coming to the party?'],
      ['何[なに]か|飲[の]みますか。', 'Will you drink something?'],
      ['今日[きょう]は|何[なに]も|食[た]べませんでした。', 'I didn\'t eat anything today.']] }
  ],
  dialogue: { title: 'Planning a barbecue (casual)', lines: [
    ['Kenta', '今度[こんど]の|週末[しゅうまつ]、|バーベキューを|しない？', 'Want to have a barbecue this weekend?'],
    ['Yui', 'いいね！でも、天気予報[てんきよほう]は|雨[あめ]が|降[ふ]ると|言[い]っていたよ。', 'Nice! But the forecast said it\'s going to rain.'],
    ['Kenta', 'そうか。じゃあ、日曜日[にちようび]は？', 'I see. Then how about Sunday?'],
    ['Yui', '日曜日[にちようび]は|晴[は]れると|思[おも]う。', 'I think Sunday will be sunny.'],
    ['Kenta', 'よかった。リサさんも|来[く]る？', 'Great. Is Lisa coming too?'],
    ['Yui', 'うん。野菜[やさい]を|持[も]ってくると|言[い]っていたよ。', 'Yeah. She said she\'ll bring vegetables.']] },
  culture: 'Using short forms with a teacher or a stranger sounds rude; using です/ます with close friends sounds cold. Switching between the two is a big part of speaking naturally.'
});

JP.lessons.push({
  n: 9, title: 'Kabuki', jp: 'かぶき', theme: 'Past short forms · describing nouns with verbs · already / not yet',
  goals: ['Talk about the past casually', 'Describe things and people with whole sentences ("the bag I bought")', 'Say you\'ve already / not yet done something', 'Count things'],
  vocab: `
歌舞伎|かぶき|kabuki (traditional theater)
病気|びょうき|illness; sick
薬|くすり|medicine
お弁当|おべんとう|boxed lunch
|ギター|guitar
|ピアノ|piano
|チケット|ticket
人|ひと|person
色|いろ|color
赤い|あかい|red
青い|あおい|blue
白い|しろい|white
黒い|くろい|black
簡単|かんたん|easy; simple (な-adj)
去年|きょねん|last year
先月|せんげつ|last month
来月|らいげつ|next month
弾く|ひく|to play (piano, guitar) (u-verb)
踊る|おどる|to dance (u-verb)
終わる|おわる|(something) ends (u-verb)
覚える|おぼえる|to memorize (ru-verb)
出る|でる|to exit; to appear (ru-verb)
練習する|れんしゅうする|to practice (irregular)
|もう|already
一つ|ひとつ|one (thing)
二つ|ふたつ|two (things)
三つ|みっつ|three (things)
四つ|よっつ|four (things)
五つ|いつつ|five (things)`,
  grammar: [
    { t: 'Past short forms', e: `<p>The past short form (<b>た-form</b>) follows exactly the same rules as the て-form — just swap て→た, で→だ: <span class="jp">食[た]べて → 食[た]べた</span>, <span class="jp">読[よ]んで → 読[よ]んだ</span>, <span class="jp">行[い]って → 行[い]った</span>.</p><p>Negative: ない → <b>なかった</b>. Adjectives: <span class="jp">高[たか]かった / 高[たか]くなかった</span>; な-adj & nouns: <span class="jp">静[しず]かだった / 静[しず]かじゃなかった</span>.</p>`, x: [
      ['昨日[きのう]、|何[なに]を|した？', 'What did you do yesterday?'],
      ['映画[えいが]を|見[み]た。', 'I watched a movie.'],
      ['昨日[きのう]は|ぜんぜん|寝[ね]なかった。', 'I didn\'t sleep at all last night.'],
      ['テストは|簡単[かんたん]だった。', 'The test was easy.']] },
    { t: 'Past short forms + と思う / と言っていた', e: `<p>Everything you learned in Lesson 8 works with past short forms too.</p>`, x: [
      ['リサさんは|病気[びょうき]だったと|思[おも]います。', 'I think Lisa was sick.'],
      ['けんたさんは|歌舞伎[かぶき]を|見[み]たと|言[い]っていました。', 'Kenta said he saw kabuki.']] },
    { t: 'Sentences that describe nouns', e: `<p>In Japanese, a whole clause can stand before a noun to describe it — no "who / which / that" needed. Use short forms: <span class="jp">私[わたし]が作[つく]ったお弁当[べんとう]</span> = "the lunch box (that) I made".</p>`, x: [
      ['あれは|私[わたし]が|作[つく]った|お弁当[べんとう]です。', 'That\'s the lunch box I made.'],
      ['ギターを|弾[ひ]いている|人[ひと]は|けんたさんです。', 'The person playing guitar is Kenta.'],
      ['先月[せんげつ]|買[か]った|かばんは|赤[あか]いです。', 'The bag I bought last month is red.'],
      ['眼鏡[めがね]を|かけている|人[ひと]は|だれですか。', 'Who is the person wearing glasses?']] },
    { t: 'もう〜ました / まだ〜ていません', e: `<p><b>もう</b> + past = already did. "Not yet" is <b>まだ</b> + <b>〜ていません</b> (not the past negative!). Short answer: <span class="jp">いいえ、まだです</span>.</p>`, x: [
      ['もう|薬[くすり]を|飲[の]みました。', 'I\'ve already taken the medicine.'],
      ['まだ|チケットを|買[か]っていません。', 'I haven\'t bought the ticket yet.'],
      ['宿題[しゅくだい]は|もう|終[お]わりましたか。', 'Have you finished your homework yet?']] },
    { t: 'Counting things: 一つ, 二つ, 三つ…', e: `<p>The general counter for objects: ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお. The number usually goes right before the verb.</p>`, x: [
      ['りんごを|三[みっ]つ|ください。', 'Three apples, please.'],
      ['お弁当[べんとう]を|二[ふた]つ|買[か]いました。', 'I bought two boxed lunches.'],
      ['ケーキが|一[ひと]つ|あります。', 'There is one cake.']] }
  ],
  dialogue: { title: 'After the kabuki show (casual)', lines: [
    ['Lisa', '昨日[きのう]、|歌舞伎[かぶき]を|見[み]に|行[い]った？', 'Did you go to see kabuki yesterday?'],
    ['Tom', 'うん、行[い]った。とても|よかったよ。', 'Yeah, I went. It was really good.'],
    ['Lisa', 'どんな|話[はなし]だった？', 'What was the story like?'],
    ['Tom', 'ちょっと|難[むずか]しかった。でも、着物[きもの]が|きれいだった。', 'It was a bit difficult. But the kimonos were beautiful.'],
    ['Lisa', 'いいなあ。私[わたし]は|まだ|見[み]ていない。', 'Lucky. I haven\'t seen it yet.'],
    ['Tom', '来月[らいげつ]も|あるよ。一緒[いっしょ]に|行[い]かない？', 'There\'s one next month too. Want to go together?']] },
  culture: 'In kabuki, all roles — including women — are traditionally played by men. Some performances last a whole day; audiences bring お弁当 to eat between acts.'
});

JP.lessons.push({
  n: 10, title: 'Winter vacation', jp: 'ふゆやすみのよてい', theme: 'Comparisons · become · plans · by means of',
  goals: ['Compare two or more things', 'Say something has changed ("became…")', 'Talk about your plans and intentions', 'Say how you get somewhere and how long it takes'],
  vocab: `
春|はる|spring
夏|なつ|summer
秋|あき|autumn
冬|ふゆ|winter
冬休み|ふゆやすみ|winter vacation
季節|きせつ|season
予定|よてい|plan; schedule
飛行機|ひこうき|airplane
新幹線|しんかんせん|bullet train
地下鉄|ちかてつ|subway
自転車|じてんしゃ|bicycle
|ホテル|hotel
服|ふく|clothes
速い|はやい|fast
遅い|おそい|slow; late
近い|ちかい|near
遠い|とおい|far
暖かい|あたたかい|warm
涼しい|すずしい|cool (weather)
|どちら|which (of two)
|どのぐらい|how long; how much
一番|いちばん|the most; number one
|ずっと|by far; all the time
泊まる|とまる|to stay (at a hotel) (u-verb)
|なる|to become (u-verb)
|かかる|to take (time / money) (u-verb)
決める|きめる|to decide (ru-verb)
来年|らいねん|next year
今年|ことし|this year`,
  grammar: [
    { t: 'Comparing two things', e: `<p><b>A は B より</b> adjective = "A is more … than B". To ask: <b>A と B と どちらが</b> …ですか. Answer: <b>A のほうが</b> … = "A is more…".</p>`, x: [
      ['新幹線[しんかんせん]は|バスより|速[はや]いです。', 'The bullet train is faster than the bus.'],
      ['夏[なつ]と|冬[ふゆ]と|どちらが|好[す]きですか。', 'Which do you like better, summer or winter?'],
      ['冬[ふゆ]の|ほうが|好[す]きです。', 'I like winter better.']] },
    { t: 'The most: 〜の中で〜が一番', e: `<p>Group + <b>の中[なか]で</b> + item + <b>が一番[いちばん]</b> + adjective.</p>`, x: [
      ['季節[きせつ]の|中[なか]で|秋[あき]が|一番[いちばん]|好[す]きです。', 'Of all the seasons, I like autumn best.'],
      ['日本[にほん]で|一番[いちばん]|高[たか]い|山[やま]は|富士山[ふじさん]です。', 'The highest mountain in Japan is Mt. Fuji.'],
      ['家族[かぞく]の|中[なか]で|だれが|一番[いちばん]|背[せ]が|高[たか]いですか。', 'Who is the tallest in your family?']] },
    { t: 'Adjective / noun + なる — "to become"', e: `<p>い-adj: い → <b>く</b>なる (<span class="jp">暖[あたた]かくなる</span>). な-adj & nouns: + <b>に</b>なる (<span class="jp">上手[じょうず]になる</span>, <span class="jp">先生[せんせい]になる</span>).</p>`, x: [
      ['暖[あたた]かく|なりました。', 'It has gotten warm.'],
      ['日本語[にほんご]が|上手[じょうず]に|なりました。', 'My Japanese has gotten better.'],
      ['兄[あに]は|先生[せんせい]に|なりました。', 'My older brother became a teacher.']] },
    { t: '〜つもりです — "I plan to…"', e: `<p>Dictionary form (or ない-form) + <b>つもりです</b> expresses a plan or intention.</p>`, x: [
      ['冬休[ふゆやす]みに|北海道[ほっかいどう]へ|行[い]くつもりです。', 'I plan to go to Hokkaido over winter vacation.'],
      ['今年[ことし]は|ホテルに|泊[と]まらないつもりです。', 'I don\'t plan to stay at a hotel this year.']] },
    { t: 'で (by means of) · から〜まで · かかる', e: `<p><b>で</b> marks the means or tool: <span class="jp">自転車[じてんしゃ]で</span> by bicycle. <b>から</b> from, <b>まで</b> until/to. <b>かかる</b> = to take (time or money).</p>`, x: [
      ['大学[だいがく]まで|自転車[じてんしゃ]で|行[い]きます。', 'I go to the university by bicycle.'],
      ['東京[とうきょう]から|大阪[おおさか]まで|新幹線[しんかんせん]で|どのぐらい|かかりますか。', 'How long does it take from Tokyo to Osaka by bullet train?'],
      ['二時間半[にじかんはん]ぐらい|かかります。', 'It takes about two and a half hours.']] }
  ],
  dialogue: { title: 'Plans for the break', lines: [
    ['Kenta', '冬休[ふゆやす]みは|何[なに]を|しますか。', 'What are you doing over winter break?'],
    ['Lisa', '北海道[ほっかいどう]に|行[い]くつもりです。雪[ゆき]祭[まつ]りが|有名[ゆうめい]ですから。', 'I plan to go to Hokkaido — the snow festival is famous.'],
    ['Kenta', 'いいですね。飛行機[ひこうき]で|行[い]きますか。', 'Nice. Are you going by plane?'],
    ['Lisa', 'はい。新幹線[しんかんせん]より|飛行機[ひこうき]の|ほうが|速[はや]いですから。', 'Yes. Planes are faster than the bullet train.'],
    ['Kenta', '北海道[ほっかいどう]は|東京[とうきょう]より|ずっと|寒[さむ]いですよ。', 'Hokkaido is much colder than Tokyo, you know.'],
    ['Lisa', 'はい、暖[あたた]かい|服[ふく]を|買[か]うつもりです。', 'Yes, I plan to buy warm clothes.']] },
  culture: 'The Sapporo Snow Festival (さっぽろ雪まつり) in February features gigantic snow and ice sculptures — some are as big as buildings.'
});

JP.lessons.push({
  n: 11, title: 'After the holidays', jp: 'やすみのあと', theme: 'Want to · doing things like… · experiences',
  goals: ['Say what you want (and don\'t want) to do', 'List example activities', 'Talk about experiences ("I have done…")', 'Give non-exhaustive lists of things'],
  vocab: `
将来|しょうらい|future
夢|ゆめ|dream
趣味|しゅみ|hobby
山登り|やまのぼり|mountain climbing
温泉|おんせん|hot spring
お祭り|おまつり|festival
お寺|おてら|temple
|キャンプ|camping
|ドライブ|drive
歌手|かしゅ|singer
医者|いしゃ|doctor
弁護士|べんごし|lawyer
授業|じゅぎょう|class; lecture
歌う|うたう|to sing (u-verb)
登る|のぼる|to climb (u-verb)
|やめる|to quit (ru-verb)
|サボる|to skip (class) (u-verb)
散歩する|さんぽする|to take a walk (irregular)
洗濯する|せんたくする|to do laundry (irregular)
一度|いちど|once
一度も|いちども|never; not even once (+ negative)
本当に|ほんとうに|really
特に|とくに|especially
|ぜひ|by all means; definitely`,
  grammar: [
    { t: '〜たい — "I want to…"', e: `<p>Verb stem + <b>たい</b>: <span class="jp">行[い]きます → 行[い]きたい</span>. It conjugates like an い-adjective: <span class="jp">行[い]きたくない</span> (don\'t want to), <span class="jp">行[い]きたかった</span> (wanted to). Use it for yourself — talking about others\' wishes needs other forms.</p>`, x: [
      ['日本[にほん]に|行[い]きたいです。', 'I want to go to Japan.'],
      ['今日[きょう]は|何[なに]も|食[た]べたくないです。', 'I don\'t want to eat anything today.'],
      ['将来[しょうらい]、|医者[いしゃ]に|なりたいです。', 'In the future I want to become a doctor.'],
      ['温泉[おんせん]に|行[い]きたかったです。', 'I wanted to go to a hot spring.']] },
    { t: '〜たり〜たりする — "do things like…"', e: `<p>た-form + <b>り</b>, repeated, then <b>する</b> at the end. It lists representative activities without claiming the list is complete.</p>`, x: [
      ['週末[しゅうまつ]は|掃除[そうじ]を|したり、|洗濯[せんたく]を|したりします。', 'On weekends I do things like cleaning and laundry.'],
      ['休[やす]みに|山[やま]に|登[のぼ]ったり、|温泉[おんせん]に|行[い]ったりしました。', 'Over the break I climbed mountains, went to hot springs and so on.'],
      ['パーティーで|歌[うた]ったり、|踊[おど]ったりしました。', 'At the party we sang, danced and so on.']] },
    { t: '〜ことがある — "I have (ever) done…"', e: `<p>た-form + <b>ことがあります</b> = have the experience of doing. Negative: <span class="jp">〜ことがありません</span> (have never…). Add <b>一度[いちど]も</b> for "not even once".</p>`, x: [
      ['富士山[ふじさん]に|登[のぼ]ったことが|あります。', 'I have climbed Mt. Fuji.'],
      ['お祭[まつ]りに|行[い]ったことが|ありますか。', 'Have you ever been to a festival?'],
      ['一度[いちど]も|授業[じゅぎょう]を|サボったことが|ありません。', 'I have never skipped class, not even once.']] },
    { t: 'Noun や Noun — "…and so on"', e: `<p><b>と</b> lists everything (A and B, that\'s all). <b>や</b> gives examples (A, B, and things like that).</p>`, x: [
      ['かばんの|中[なか]に|本[ほん]や|ペンが|あります。', 'There are books, pens and such in my bag.'],
      ['京都[きょうと]や|奈良[なら]に|行[い]きました。', 'I went to Kyoto, Nara and other places.'],
      ['趣味[しゅみ]は|山登[やまのぼ]りや|キャンプです。', 'My hobbies are things like mountain climbing and camping.']] }
  ],
  dialogue: { title: 'How was your break?', lines: [
    ['Yui', '休[やす]みは|どうでしたか。', 'How was your break?'],
    ['Tom', '楽[たの]しかったです。京都[きょうと]で|お寺[てら]を|見[み]たり、|温泉[おんせん]に|入[はい]ったりしました。', 'It was fun. In Kyoto I saw temples, went into hot springs and so on.'],
    ['Yui', 'いいですね。私[わたし]は|温泉[おんせん]に|行[い]ったことが|ありません。', 'Nice. I\'ve never been to a hot spring.'],
    ['Tom', 'えっ、本当[ほんとう]に？今度[こんど]|一緒[いっしょ]に|行[い]きましょう。', 'What, really? Let\'s go together next time.'],
    ['Yui', 'はい、ぜひ|行[い]きたいです！', 'Yes, I\'d love to!']] },
  culture: 'At an 温泉 you wash and rinse thoroughly at the shower stations <i>before</i> getting into the shared bath — and towels never go into the water.'
});

JP.lessons.push({
  n: 12, title: 'Feeling sick', jp: 'びょうき', theme: 'Explaining · too much · advice · must · probably',
  goals: ['Explain a situation with 〜んです', 'Say something is "too much"', 'Give advice ("you\'d better…")', 'Say what you must do and what will probably happen'],
  vocab: `
風邪|かぜ|a cold
熱|ねつ|fever
|せき|cough
|のど|throat
お腹|おなか|stomach
歯|は|tooth
気分|きぶん|feeling; mood
病院|びょういん|hospital
試験|しけん|exam
お酒|おさけ|alcohol; sake
|ケーキ|cake
痛い|いたい|painful; sore
悪い|わるい|bad
甘い|あまい|sweet
心配|しんぱい|worry (な-adj, する-verb)
大変|たいへん|tough; terrible (situation)
落とす|おとす|to drop; to lose (u-verb)
困る|こまる|to be in trouble (u-verb)
|きっと|surely
早く|はやく|early; quickly
〜度|〜ど|~ degrees (temperature)
無理|むり|impossible; overdoing it
顔色|かおいろ|complexion`,
  grammar: [
    { t: '〜んです — explaining', e: `<p>Short form + <b>んです</b> (な-adj/noun + <b>なんです</b>) adds an explanatory tone: "it\'s that…", "the thing is…". Use it to explain a situation or ask for an explanation: <span class="jp">どうしたんですか</span> — "What\'s wrong?"</p>`, x: [
      ['どうしたんですか。', 'What\'s the matter?'],
      ['頭[あたま]が|痛[いた]いんです。', 'I have a headache, you see.'],
      ['昨日[きのう]、|財布[さいふ]を|落[お]としたんです。', 'The thing is, I lost my wallet yesterday.'],
      ['熱[ねつ]が|あるんです。', 'I have a fever.']] },
    { t: '〜すぎる — "too much"', e: `<p>Verb stem / adjective stem (drop い or な) + <b>すぎる</b>: <span class="jp">飲[の]みすぎる</span> drink too much, <span class="jp">甘[あま]すぎる</span> too sweet.</p>`, x: [
      ['昨日[きのう]、|お酒[さけ]を|飲[の]みすぎました。', 'I drank too much yesterday.'],
      ['この|ケーキは|甘[あま]すぎます。', 'This cake is too sweet.'],
      ['試験[しけん]は|難[むずか]しすぎました。', 'The exam was too difficult.']] },
    { t: '〜ほうがいいです — advice', e: `<p>た-form + <b>ほうがいいです</b> = "you\'d better…". For "you\'d better not…" use ない-form + ほうがいいです.</p>`, x: [
      ['薬[くすり]を|飲[の]んだ|ほうが|いいですよ。', 'You\'d better take some medicine.'],
      ['今日[きょう]は|学校[がっこう]に|行[い]かない|ほうが|いいです。', 'You\'d better not go to school today.'],
      ['早[はや]く|寝[ね]た|ほうが|いいですよ。', 'You should go to bed early.']] },
    { t: '〜ので — because', e: `<p>Like から, but softer and more objective — good for explanations and excuses. Short form + <b>ので</b>; な-adj/noun + <b>なので</b>.</p>`, x: [
      ['風邪[かぜ]を|ひいたので、|授業[じゅぎょう]を|休[やす]みます。', 'I caught a cold, so I\'ll skip class.'],
      ['お腹[なか]が|痛[いた]いので、|何[なに]も|食[た]べたくないです。', 'My stomach hurts, so I don\'t want to eat anything.']] },
    { t: '〜なければいけません — must', e: `<p>ない-form, drop い, add <b>ければいけません</b>: <span class="jp">行[い]かない → 行[い]かなければいけません</span> — "I must go".</p>`, x: [
      ['毎日[まいにち]|薬[くすり]を|飲[の]まなければ|いけません。', 'I must take medicine every day.'],
      ['明日[あした]|病院[びょういん]に|行[い]かなければ|いけません。', 'I have to go to the hospital tomorrow.'],
      ['明日[あした]は|試験[しけん]なので、|勉強[べんきょう]しなければ|いけません。', 'I have an exam tomorrow, so I have to study.']] },
    { t: '〜でしょう — probably', e: `<p>Short form + <b>でしょう</b> (drop だ) = "probably…". Weather forecasts use it constantly. With rising intonation, <span class="jp">でしょう？</span> means "…right?"</p>`, x: [
      ['明日[あした]は|雨[あめ]が|降[ふ]るでしょう。', 'It will probably rain tomorrow.'],
      ['試験[しけん]は|難[むずか]しいでしょう。', 'The exam will probably be difficult.'],
      ['リサさんは|きっと|元気[げんき]に|なるでしょう。', 'Lisa will surely get better.']] }
  ],
  dialogue: { title: 'You don\'t look well', lines: [
    ['Prof. Mori', 'トムさん、どうしたんですか。顔色[かおいろ]が|悪[わる]いですよ。', 'Tom, what\'s wrong? You look pale.'],
    ['Tom', '昨日[きのう]から|のどが|痛[いた]いんです。熱[ねつ]も|あります。', 'My throat has been sore since yesterday. I have a fever too.'],
    ['Prof. Mori', 'それは|大変[たいへん]ですね。風邪[かぜ]でしょう。', 'That\'s terrible. It\'s probably a cold.'],
    ['Tom', 'でも、今日[きょう]は|試験[しけん]が|あるんです。', 'But I have an exam today.'],
    ['Prof. Mori', '無理[むり]しない|ほうが|いいですよ。早[はや]く|帰[かえ]って、|寝[ね]た|ほうが|いいです。', 'You shouldn\'t push yourself. You\'d better go home and sleep.'],
    ['Tom', 'はい、ありがとうございます。', 'OK, thank you.']] },
  culture: 'You will often see people wearing masks in Japan when they have a cold — it\'s considered polite, to protect the people around you.'
});
