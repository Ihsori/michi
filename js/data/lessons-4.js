/* Beginner II — Lessons 19–23 (JLPT N4). Same format as lessons-1.js */
window.JP = window.JP || {};
JP.lessons = JP.lessons || [];

JP.lessons.push({
  n: 19, title: 'Welcome back', jp: 'おむかえ', theme: 'Honorific speech (keigo) · respectful giving · thank you for… · should be',
  goals: ['Talk respectfully about teachers, bosses and customers', 'Make polite service-style requests', 'Thank people for what they did and say you\'re glad', 'Say what is supposed to be the case'],
  vocab: `
|いらっしゃる|(honorific) to go; to come; to be (u-verb)
|おっしゃる|(honorific) to say (u-verb)
召し上がる|めしあがる|(honorific) to eat; to drink (u-verb)
ご覧になる|ごらんになる|(honorific) to see; to look (u-verb)
|なさる|(honorific) to do (u-verb)
|くださる|(honorific) to give (to me) (u-verb)
|いただく|(humble) to receive (u-verb)
|さしあげる|(humble) to give (ru-verb)
ご存じ|ごぞんじ|(honorific) knowing
部長|ぶちょう|department manager
お客様|おきゃくさま|customer; guest
ご主人|ごしゅじん|(someone's) husband
奥様|おくさま|(someone's) wife
空港|くうこう|airport
研究室|けんきゅうしつ|professor's office; lab
生活|せいかつ|daily life
慣れる|なれる|to get used to (ru-verb)
疲れる|つかれる|to get tired (ru-verb)
合格する|ごうかくする|to pass (an exam) (irregular)
遠慮する|えんりょする|to hold back; to refrain (irregular)
気をつける|きをつける|to be careful (ru-verb)
久しぶり|ひさしぶり|it's been a long time
少々|しょうしょう|a little (formal)
|こちら|this way; this (polite)`,
  grammar: [
    { t: 'Honorific verbs (尊敬語) — raising the other person', e: `<p>To show respect to someone of higher status, Japanese uses special verbs for <i>their</i> actions:</p><ul><li>いる / 行[い]く / 来[く]る → <b>いらっしゃる</b> · 言[い]う → <b>おっしゃる</b> · 食[た]べる / 飲[の]む → <b>召[め]し上[あ]がる</b> · 見[み]る → <b>ご覧[らん]になる</b> · する → <b>なさる</b> · くれる → <b>くださる</b> · 知[し]っている → <b>ご存[ぞん]じです</b></li></ul><p>For other verbs: <b>お + stem + になる</b>: <span class="jp">お帰[かえ]りになる</span>. Note: いらっしゃる, おっしゃる, なさる, くださる have ます-forms ending in <b>-います</b> (いらっしゃいます).</p>`, x: [
      ['先生[せんせい]は|研究室[けんきゅうしつ]に|いらっしゃいます。', 'The professor is in her office.'],
      ['部長[ぶちょう]は|何[なん]と|おっしゃいましたか。', 'What did the manager say?'],
      ['社長[しゃちょう]は|もう|お帰[かえ]りに|なりました。', 'The president has already gone home.'],
      ['何[なに]を|召[め]し上[あ]がりますか。', 'What would you like to eat?']] },
    { t: 'お〜ください — polite service requests', e: `<p><b>お + stem + ください</b> (or <b>ご + する-noun + ください</b>) is the polite request you hear in shops, stations and offices.</p>`, x: [
      ['こちらに|お座[すわ]り|ください。', 'Please have a seat here.'],
      ['少々[しょうしょう]|お待[ま]ち|ください。', 'Please wait a moment.'],
      ['たばこは|ご遠慮[えんりょ]|ください。', 'Please refrain from smoking.']] },
    { t: 'くださる・いただく・さしあげる — respectful giving', e: `<p>The respectful versions of Lesson 14\'s giving verbs: <b>くださる</b> (a superior gives me), <b>いただく</b> (I receive from a superior), <b>さしあげる</b> (I give to a superior — use sparingly, it can sound pushy). They work with て-forms too.</p>`, x: [
      ['先生[せんせい]が|この|本[ほん]を|くださいました。', 'The professor gave me this book.'],
      ['部長[ぶちょう]に|お土産[みやげ]を|いただきました。', 'I received a souvenir from the manager.'],
      ['先生[せんせい]に|作文[さくぶん]を|直[なお]して|いただきました。', 'The professor kindly corrected my essay.']] },
    { t: '〜てくれてありがとう · 〜てよかった', e: `<p>て-form + <b>くれてありがとう</b> (polite: <span class="jp">〜てくださってありがとうございます</span>) = thank you for doing… · て-form + <b>よかった</b> = I\'m glad that…</p>`, x: [
      ['手伝[てつだ]って|くれて|ありがとう。', 'Thanks for helping me.'],
      ['迎[むか]えに|来[き]て|くださって|ありがとうございます。', 'Thank you very much for coming to pick me up.'],
      ['日本[にほん]に|来[き]て|よかったです。', 'I\'m glad I came to Japan.'],
      ['試験[しけん]に|合格[ごうかく]できて|よかった。', 'I\'m so glad I passed the exam.']] },
    { t: '〜はずです — "is supposed to / should be"', e: `<p>Short form + <b>はずです</b> = what you expect to be true based on what you know. な-adj + <b>な</b>はず, noun + <b>の</b>はず.</p>`, x: [
      ['トムさんは|今日[きょう]|来[く]る|はずです。', 'Tom is supposed to come today.'],
      ['リサさんは|漢字[かんじ]が|読[よ]める|はずです。', 'Lisa should be able to read kanji.'],
      ['この|店[みせ]は|日曜日[にちようび]は|休[やす]みの|はずです。', 'This shop should be closed on Sundays.']] }
  ],
  dialogue: { title: 'Back at the airport', lines: [
    ['Mrs. Kimura', 'リサさん、久[ひさ]しぶり！', 'Lisa, it\'s been so long!'],
    ['Lisa', 'お久[ひさ]しぶりです。わざわざ|迎[むか]えに|来[き]て|くださって、|ありがとうございます。', 'It really has. Thank you so much for coming all the way to pick me up.'],
    ['Mrs. Kimura', 'どういたしまして。疲[つか]れたでしょう。', 'You\'re welcome. You must be tired.'],
    ['Lisa', '大丈夫[だいじょうぶ]です。ご主人[しゅじん]は|お元気[げんき]ですか。', 'I\'m fine. How is your husband?'],
    ['Mrs. Kimura', 'ええ、家[いえ]で|待[ま]っていますよ。リサさんの|好[す]きな|料理[りょうり]を|作[つく]っている|はずです。', 'He\'s waiting at home. He should be cooking your favorite dish.'],
    ['Lisa', '本当[ほんとう]ですか。日本[にほん]に|帰[かえ]って|きて|よかったです！', 'Really? I\'m so glad to be back in Japan!']] },
  culture: 'Keigo (敬語, respectful language) has three parts: honorific (raising others), humble (lowering yourself — next lesson) and polite (です/ます). Even Japanese companies train new employees in it.'
});

JP.lessons.push({
  n: 20, title: 'At the department store', jp: 'デパートで', theme: 'Humble speech · without doing · embedded questions · easy / hard to do',
  goals: ['Speak humbly about yourself (and understand shop staff)', 'Say you did something without doing something else', 'Put a question inside a sentence ("I don\'t know where…")', 'Say things are easy or hard to do'],
  vocab: `
|ございます|(extra-modest) to be; to exist
|おる|(humble) to be (u-verb)
参る|まいる|(humble) to go; to come (u-verb)
申す|もうす|(humble) to say; to be called (u-verb)
|いたす|(humble) to do (u-verb)
伺う|うかがう|(humble) to visit; to ask (u-verb)
拝見する|はいけんする|(humble) to see (irregular)
交換する|こうかんする|to exchange (irregular)
|サイズ|size
|レシート|receipt
〜階|〜かい|~th floor
売り場|うりば|sales section (of a store)
品物|しなもの|goods; item
種類|しゅるい|kind; type
使い方|つかいかた|how to use
地味|じみ|plain; subdued (な-adj)
派手|はで|flashy (な-adj)
辞書|じしょ|dictionary
|ちょうど|exactly; just
|かしこまりました|certainly (humble)
申し訳ありません|もうしわけありません|I'm terribly sorry
|けっこうです|that's fine; no thank you
|ほかの|other`,
  grammar: [
    { t: 'Extra-modest expressions', e: `<p>Very polite, formal speech replaces everyday words: です → <b>でございます</b>, あります → <b>ございます</b>, います → <b>おります</b>. You\'ll hear these constantly from shop and hotel staff.</p>`, x: [
      ['お手洗[てあら]いは|二階[にかい]で|ございます。', 'The restroom is on the second floor.'],
      ['黒[くろ]い|かばんも|ございます。', 'We also have black bags.'],
      ['母[はは]は|今[いま]|出[で]かけて|おります。', 'My mother is out at the moment.']] },
    { t: 'Humble expressions (謙譲語) — lowering yourself', e: `<p>For <i>your own</i> actions toward a superior: 言[い]う → <b>申[もう]す</b> · 行[い]く/来[く]る → <b>参[まい]る</b> · する → <b>いたす</b> · 訪[たず]ねる/聞[き]く → <b>伺[うかが]う</b> · 見[み]る → <b>拝見[はいけん]する</b>. For other verbs: <b>お + stem + する</b> (<span class="jp">お持[も]ちします</span>).</p><p>Rule of thumb: honorific = <i>their</i> actions go up, humble = <i>my</i> actions go down.</p>`, x: [
      ['リサ・シュミットと|申[もう]します。', 'My name is Lisa Schmidt.'],
      ['お荷物[にもつ]を|お持[も]ちします。', 'Let me carry your bags.'],
      ['明日[あした]|研究室[けんきゅうしつ]に|伺[うかが]っても|よろしいですか。', 'May I come to your office tomorrow?'],
      ['チケットを|拝見[はいけん]します。', 'May I see your ticket?']] },
    { t: '〜ないで — "without doing…"', e: `<p>ない-form + <b>で</b> = do B without doing A (or instead of A).</p>`, x: [
      ['朝[あさ]ご飯[はん]を|食[た]べないで|学校[がっこう]に|行[い]きました。', 'I went to school without eating breakfast.'],
      ['辞書[じしょ]を|使[つか]わないで|読[よ]んで|みてください。', 'Try reading it without using a dictionary.']] },
    { t: 'Questions inside sentences', e: `<p>A question word clause + <b>か</b> can be part of a bigger sentence: "(I don\'t know) <i>where</i> it is". For yes/no questions, use <b>かどうか</b> ("whether or not").</p>`, x: [
      ['駅[えき]が|どこに|あるか|知[し]っていますか。', 'Do you know where the station is?'],
      ['トムさんが|来[く]るか|どうか|分[わ]かりません。', 'I don\'t know whether Tom is coming.'],
      ['何時[なんじ]に|始[はじ]まるか|調[しら]べて|おきます。', 'I\'ll find out what time it starts.']] },
    { t: 'X という Y — "a Y called X"', e: `<p>Use <b>という</b> to name something the listener may not know.</p>`, x: [
      ['「さくら」という|カフェを|知[し]っていますか。', 'Do you know a café called "Sakura"?'],
      ['これは|何[なん]という|料理[りょうり]ですか。', 'What is this dish called?']] },
    { t: '〜やすい · 〜にくい — easy / hard to do', e: `<p>Verb stem + <b>やすい</b> (easy to…) or <b>にくい</b> (hard to…). Both conjugate like い-adjectives.</p>`, x: [
      ['この|ペンは|書[か]きやすいです。', 'This pen is easy to write with.'],
      ['先生[せんせい]の|説明[せつめい]は|分[わ]かりやすいです。', 'The teacher\'s explanations are easy to understand.'],
      ['この|靴[くつ]は|歩[ある]きにくいです。', 'These shoes are hard to walk in.']] }
  ],
  dialogue: { title: 'Exchanging a sweater', lines: [
    ['Clerk', 'いらっしゃいませ。何[なに]か|お探[さが]しですか。', 'Welcome. Are you looking for something?'],
    ['Lisa', 'すみません、昨日[きのう]|この|セーターを|買[か]ったんですが、|サイズを|交換[こうかん]して|いただけますか。', 'Excuse me, I bought this sweater yesterday. Could I exchange it for another size?'],
    ['Clerk', 'かしこまりました。レシートを|拝見[はいけん]しても|よろしいですか。', 'Certainly. May I see your receipt?'],
    ['Lisa', 'はい、どうぞ。', 'Yes, here you are.'],
    ['Clerk', '申[もう]し訳[わけ]ありません。この|色[いろ]の|Mサイズは|ございません。グレーなら|ございますが…', 'I\'m terribly sorry, we don\'t have a medium in this color. We do have it in gray…'],
    ['Lisa', 'グレーは|ちょっと|地味[じみ]ですね。じゃあ、ほかの|セーターを|見[み]て|みます。', 'Gray is a bit plain. Then I\'ll take a look at other sweaters.']] },
  culture: 'Japanese department stores (デパート) are famous for their basement food halls — デパ地下 — full of beautifully packaged sweets, bento and free samples.'
});

JP.lessons.push({
  n: 21, title: 'A burglar!', jp: 'どろぼう', theme: 'Passive · has been done · while · make something… · want someone to',
  goals: ['Say what was done to you (passive)', 'Describe things that have been prepared or left a certain way', 'Say something happened while something else was going on', 'Say you want someone else to do something'],
  vocab: `
|どろぼう|thief; burglar
盗む|ぬすむ|to steal (u-verb)
叱る|しかる|to scold (u-verb)
踏む|ふむ|to step on (u-verb)
|ほめる|to praise (ru-verb)
笑う|わらう|to laugh (u-verb)
飾る|かざる|to decorate (u-verb)
貼る|はる|to stick; to put up (u-verb)
置く|おく|to put; to place (u-verb)
刺す|さす|to sting; to bite (insect) (u-verb)
鍵|かぎ|key; lock
|かける|to lock; to hang; to wear (glasses) (ru-verb)
壁|かべ|wall
|ポスター|poster
蚊|か|mosquito
足|あし|foot; leg
留守|るす|being away from home
犯人|はんにん|criminal; culprit
連絡する|れんらくする|to contact (irregular)
気がつく|きがつく|to notice (u-verb)
音|おと|sound
|ひどい|terrible; cruel
|うるさい|noisy; annoying`,
  grammar: [
    { t: 'The passive — "was done to…"', e: `<ul><li><b>ru-verbs:</b> る → <b>られる</b> (<span class="jp">ほめられる</span>) — same shape as the potential!</li><li><b>u-verbs:</b> -u → <b>-aれる</b> (<span class="jp">盗[ぬす]まれる, 言[い]われる</span> — う becomes わ)</li><li><b>irregular:</b> する → <b>される</b>, 来[く]る → <b>来[こ]られる</b></li></ul><p>The doer is marked with <b>に</b>. Japanese often uses the passive to show you were <i>affected</i> (usually negatively): <span class="jp">財布[さいふ]を盗[ぬす]まれた</span> = I had my wallet stolen.</p>`, x: [
      ['電車[でんしゃ]で|財布[さいふ]を|盗[ぬす]まれました。', 'I had my wallet stolen on the train.'],
      ['先生[せんせい]に|ほめられました。', 'I was praised by the teacher.'],
      ['子供[こども]の|時[とき]、|よく|母[はは]に|叱[しか]られました。', 'I was often scolded by my mother as a child.'],
      ['蚊[か]に|足[あし]を|刺[さ]されました。', 'I got bitten on the leg by a mosquito.']] },
    { t: '〜てある — "has been done (on purpose)"', e: `<p>Transitive verb て-form + <b>ある</b> = the result of someone\'s intentional action is still there. The thing takes <b>が</b>. Compare: <span class="jp">窓[まど]が開[あ]いている</span> (the window is open) vs <span class="jp">窓[まど]が開[あ]けてある</span> (someone has opened it, for a reason).</p>`, x: [
      ['壁[かべ]に|ポスターが|貼[は]って|あります。', 'A poster has been put up on the wall.'],
      ['晩[ばん]ご飯[はん]は|もう|作[つく]って|あります。', 'Dinner has already been made.'],
      ['ドアに|鍵[かぎ]が|かけて|ありませんでした。', 'The door hadn\'t been locked.']] },
    { t: '〜間に — "while / during"', e: `<p>Clause (often 〜ている) or noun + の + <b>間[あいだ]に</b> = something happens at some point during that time.</p>`, x: [
      ['留守[るす]の|間[あいだ]に、|どろぼうが|入[はい]りました。', 'A burglar broke in while I was away.'],
      ['寝[ね]ている|間[あいだ]に、|雪[ゆき]が|降[ふ]りました。', 'It snowed while I was asleep.'],
      ['日本[にほん]に|いる|間[あいだ]に、|富士山[ふじさん]に|登[のぼ]りたいです。', 'While I\'m in Japan, I want to climb Mt. Fuji.']] },
    { t: 'Adjective + する — "make something…"', e: `<p>い-adj: い → <b>くする</b>; な-adj: + <b>にする</b>. Compare with Lesson 10\'s なる: なる = become, する = make.</p>`, x: [
      ['部屋[へや]を|きれいに|しました。', 'I cleaned up the room.'],
      ['テレビの|音[おと]を|小[ちい]さく|して|ください。', 'Please turn the TV down.'],
      ['髪[かみ]を|短[みじか]く|しました。', 'I had my hair cut short.']] },
    { t: '〜てほしい — "I want (someone) to…"', e: `<p>Person + <b>に</b> + て-form + <b>ほしい</b>. (Remember: 〜たい is for things <i>you</i> want to do.)</p>`, x: [
      ['両親[りょうしん]に|元気[げんき]で|いて|ほしいです。', 'I want my parents to stay healthy.'],
      ['友達[ともだち]に|もっと|手紙[てがみ]を|書[か]いて|ほしいです。', 'I want my friends to write me more letters.'],
      ['うるさいから、|静[しず]かに|して|ほしい。', 'It\'s noisy — I want you to be quiet.']] }
  ],
  dialogue: { title: 'Reporting a burglary', lines: [
    ['Officer', '何[なに]を|盗[ぬす]まれましたか。', 'What was stolen?'],
    ['Kenta', 'パソコンと|カメラです。旅行[りょこう]の|間[あいだ]に|入[はい]られました。', 'My computer and camera. Someone broke in while I was traveling.'],
    ['Officer', '窓[まど]は|閉[し]めて|ありましたか。', 'Had the windows been closed?'],
    ['Kenta', 'はい。でも、ドアに|鍵[かぎ]を|かけるのを|忘[わす]れて|しまいました。', 'Yes. But I forgot to lock the door.'],
    ['Officer', 'そうですか。何[なに]か|気[き]がついたら、|連絡[れんらく]して|ください。', 'I see. If you notice anything, please contact us.'],
    ['Kenta', 'はい。早[はや]く|犯人[はんにん]を|見[み]つけて|ほしいです。', 'OK. I hope you find the culprit soon.']] },
  culture: 'Japan has one of the lowest crime rates in the world — many people in the countryside still don\'t lock their doors.'
});

JP.lessons.push({
  n: 22, title: 'Growing up in Japan', jp: 'こどものころ', theme: 'Causative (make / let) · commands · if (ば) · even though',
  goals: ['Say who made or let someone do something', 'Understand parent-style commands', 'Make conditions with the ば-form', 'Express frustration with "even though…"'],
  vocab: `
教育|きょういく|education
塾|じゅく|cram school
習い事|ならいごと|after-school lessons
受験|じゅけん|taking entrance exams
成績|せいせき|grades
部活|ぶかつ|school club activities
子供の頃|こどものころ|childhood
厳しい|きびしい|strict
自由|じゆう|free; freedom (な-adj)
|させる|to make / let (someone) do (ru-verb)
育てる|そだてる|to raise; to bring up (ru-verb)
片付ける|かたづける|to tidy up (ru-verb)
|やる|to do (casual) (u-verb)
反対する|はんたいする|to oppose (irregular)
賛成する|さんせいする|to agree (irregular)
嫌がる|いやがる|to be reluctant; to dislike (u-verb)
親|おや|parent
一生懸命|いっしょうけんめい|as hard as one can
|せっかく|with much effort; rare (chance)
|もっと|more
|いつも|always
|おかげで|thanks to`,
  grammar: [
    { t: 'The causative — "make / let someone do"', e: `<ul><li><b>ru-verbs:</b> る → <b>させる</b> (<span class="jp">食[た]べさせる</span>)</li><li><b>u-verbs:</b> -u → <b>-aせる</b> (<span class="jp">行[い]かせる, 書[か]かせる</span>; う → わせる)</li><li><b>irregular:</b> する → <b>させる</b>, 来[く]る → <b>来[こ]させる</b></li></ul><p>The person who is made to act is marked with <b>に</b> (or を with verbs that have no object).</p>`, x: [
      ['母[はは]は|弟[おとうと]に|野菜[やさい]を|食[た]べさせました。', 'My mother made my little brother eat vegetables.'],
      ['先生[せんせい]は|学生[がくせい]に|作文[さくぶん]を|書[か]かせました。', 'The teacher had the students write essays.'],
      ['子供[こども]を|塾[じゅく]に|行[い]かせる|親[おや]が|多[おお]いです。', 'Many parents send their children to cram school.']] },
    { t: 'Causative + てあげる / てくれる / てください — "let"', e: `<p>Combined with giving verbs, the causative becomes kind permission: <span class="jp">〜させてくれる</span> = (someone) lets me…, <b>〜させてください</b> = please let me…</p>`, x: [
      ['父[ちち]は|私[わたし]に|車[くるま]を|運転[うんてん]させて|くれました。', 'My father let me drive his car.'],
      ['子供[こども]に|好[す]きな|ことを|させて|あげたいです。', 'I want to let my children do what they like.'],
      ['私[わたし]に|払[はら]わせて|ください。', 'Please let me pay.']] },
    { t: 'Verb stem + なさい — commands', e: `<p>Stem + <b>なさい</b> is a firm command used by parents and teachers. You\'ll hear it, but don\'t use it with adults.</p>`, x: [
      ['早[はや]く|寝[ね]なさい。', 'Go to bed now.'],
      ['部屋[へや]を|片付[かたづ]けなさい。', 'Tidy up your room.'],
      ['野菜[やさい]も|食[た]べなさい。', 'Eat your vegetables too.']] },
    { t: '〜ば — "if…"', e: `<p>The ば-form from Lesson 18 on its own means "if". い-adjectives: い → <b>ければ</b> (<span class="jp">安[やす]ければ</span>; いい → <b>よければ</b>). な-adj & nouns: <b>なら</b>.</p>`, x: [
      ['毎日[まいにち]|練習[れんしゅう]すれば、|上手[じょうず]に|なります。', 'If you practice every day, you\'ll get better.'],
      ['安[やす]ければ、|買[か]います。', 'If it\'s cheap, I\'ll buy it.'],
      ['時間[じかん]が|なければ、|来[こ]なくても|いいです。', 'If you don\'t have time, you don\'t have to come.']] },
    { t: '〜のに — "even though…"', e: `<p>Short form + <b>のに</b> (な-adj / noun + <b>なのに</b>) = "even though A, B" — B is unexpected or disappointing.</p>`, x: [
      ['一生懸命[いっしょうけんめい]|勉強[べんきょう]したのに、|合格[ごうかく]できませんでした。', 'Even though I studied really hard, I couldn\'t pass.'],
      ['日曜日[にちようび]なのに、|学校[がっこう]に|行[い]かなければ|いけません。', 'Even though it\'s Sunday, I have to go to school.'],
      ['せっかく|作[つく]ったのに、|だれも|食[た]べませんでした。', 'I went to all the trouble of making it, and nobody ate it.']] }
  ],
  dialogue: { title: 'Cram school memories', lines: [
    ['Tom', 'ゆいさんは|子供[こども]の|頃[ころ]、|塾[じゅく]に|行[い]っていましたか。', 'Yui, did you go to cram school as a child?'],
    ['Yui', 'はい。母[はは]は|厳[きび]しくて、|私[わたし]を|週[しゅう]に|四回[よんかい]も|塾[じゅく]に|行[い]かせました。', 'Yes. My mother was strict — she made me go four times a week.'],
    ['Tom', '大変[たいへん]でしたね。遊[あそ]ぶ|時間[じかん]は|ありましたか。', 'That sounds tough. Did you have time to play?'],
    ['Yui', 'あまり。友達[ともだち]は|遊[あそ]んでいるのに、|私[わたし]は|いつも|勉強[べんきょう]していました。', 'Not much. My friends were out playing, but I was always studying.'],
    ['Tom', 'でも、そのおかげで|いい|大学[だいがく]に|入[はい]れたんですね。', 'But thanks to that, you got into a good university.'],
    ['Yui', 'そうですね。でも、自分[じぶん]の|子供[こども]には|もっと|自由[じゆう]に|させて|あげたいです。', 'True. But I want to give my own kids more freedom.']] },
  culture: 'Many Japanese students attend 塾 (juku, cram school) in the evenings to prepare for high school and university entrance exams — some from elementary school on.'
});

JP.lessons.push({
  n: 23, title: 'Farewell', jp: 'わかれ', theme: 'Made to do · even if · decide to · until · how to',
  goals: ['Say what you were made to do (unwillingly)', 'Say "even if…"', 'Talk about decisions and personal rules', 'Say "until…" and "how to…"'],
  vocab: `
別れる|わかれる|to part; to break up (ru-verb)
思い出|おもいで|memory
帰国する|きこくする|to return to one's country (irregular)
見送る|みおくる|to see (someone) off (u-verb)
我慢する|がまんする|to put up with (irregular)
泣く|なく|to cry (u-verb)
感動する|かんどうする|to be moved (emotionally) (irregular)
習う|ならう|to learn (from someone) (u-verb)
健康|けんこう|health
毎晩|まいばん|every night
日記|にっき|diary
先輩|せんぱい|senior (at school or work)
留学する|りゅうがくする|to study abroad (irregular)
|たばこ|cigarette
悲しい|かなしい|sad
懐かしい|なつかしい|nostalgic; long-missed
恥ずかしい|はずかしい|embarrassing; shy
一生|いっしょう|one's whole life
|これから|from now on
|いつでも|any time
手紙|てがみ|letter
|元気でね|take care (casual farewell)`,
  grammar: [
    { t: 'Causative-passive — "be made to do"', e: `<p>Causative (させる) + passive (られる) = <b>させられる</b>: you were made to do something against your will.</p><ul><li>ru-verbs: <span class="jp">食[た]べさせられる</span></li><li>u-verbs: <span class="jp">飲[の]ませられる</span>, usually shortened to <b>-aされる</b>: <span class="jp">飲[の]まされる</span> (not for verbs ending in す)</li><li>する → <b>させられる</b>, 来[く]る → <b>来[こ]させられる</b></li></ul>`, x: [
      ['子供[こども]の|頃[ころ]、|母[はは]に|ピアノを|練習[れんしゅう]させられました。', 'As a child, my mother made me practice the piano.'],
      ['先輩[せんぱい]に|お酒[さけ]を|飲[の]まされました。', 'My senior made me drink.'],
      ['部長[ぶちょう]に|毎晩[まいばん]|残業[ざんぎょう]させられます。', 'My manager makes me work overtime every night.']] },
    { t: '〜ても — "even if…"', e: `<p>て-form + <b>も</b> = "even if / even though". い-adj: <span class="jp">高[たか]くても</span>; な-adj/noun: <span class="jp">雨[あめ]でも</span>.</p>`, x: [
      ['雨[あめ]が|降[ふ]っても、|見送[みおく]りに|行[い]きます。', 'Even if it rains, I\'ll come to see you off.'],
      ['高[たか]くても、|この|カメラが|ほしいです。', 'Even if it\'s expensive, I want this camera.'],
      ['国[くに]に|帰[かえ]っても、|日本語[にほんご]の|勉強[べんきょう]を|続[つづ]けます。', 'Even after I go home, I\'ll keep studying Japanese.']] },
    { t: '〜ことにする — "decide to…"', e: `<p>Dictionary form or ない-form + <b>ことにする</b> = to decide on something. <span class="jp">ことにしました</span> = I\'ve decided.</p>`, x: [
      ['来年[らいねん]、|日本[にほん]に|留学[りゅうがく]する|ことに|しました。', 'I\'ve decided to study abroad in Japan next year.'],
      ['今日[きょう]から|たばこを|やめる|ことに|しました。', 'I\'ve decided to quit smoking, starting today.'],
      ['今日[きょう]は|どこにも|行[い]かない|ことに|します。', 'I\'ve decided not to go anywhere today.']] },
    { t: '〜ことにしている — "make it a rule to…"', e: `<p>〜<b>ことにしている</b> describes a personal rule or habit you keep.</p>`, x: [
      ['毎晩[まいばん]|日記[にっき]を|書[か]く|ことに|しています。', 'I make a point of writing in my diary every night.'],
      ['お酒[さけ]は|週末[しゅうまつ]しか|飲[の]まない|ことに|しています。', 'I make it a rule to drink only on weekends.']] },
    { t: '〜まで — "until…"', e: `<p>Dictionary form + <b>まで</b> = until something happens.</p>`, x: [
      ['日本語[にほんご]が|上手[じょうず]に|なるまで|頑張[がんば]ります。', 'I\'ll keep going until my Japanese gets good.'],
      ['電車[でんしゃ]が|来[く]るまで|ここで|待[ま]ちましょう。', 'Let\'s wait here until the train comes.']] },
    { t: 'Verb stem + 方 — "how to…"', e: `<p>Stem + <b>方[かた]</b> turns a verb into "the way of doing": <span class="jp">読[よ]み方[かた]</span> how to read, <span class="jp">使[つか]い方[かた]</span> how to use. The object takes <b>の</b> instead of を.</p>`, x: [
      ['この|漢字[かんじ]の|読[よ]み方[かた]を|教[おし]えて|ください。', 'Please tell me how to read this kanji.'],
      ['着物[きもの]の|着方[きかた]が|分[わ]かりません。', 'I don\'t know how to put on a kimono.'],
      ['おいしい|お茶[ちゃ]の|入[い]れ方[かた]を|習[なら]いました。', 'I learned how to make good tea.']] }
  ],
  dialogue: { title: 'Goodbye at the airport (casual)', lines: [
    ['Kenta', 'リサさん、本当[ほんとう]に|帰[かえ]っちゃうんだね。', 'Lisa, you\'re really going home, huh.'],
    ['Lisa', 'うん。でも、ドイツに|帰[かえ]っても、|日本語[にほんご]の|勉強[べんきょう]は|続[つづ]ける|ことに|したよ。', 'Yeah. But even back in Germany, I\'ve decided to keep studying Japanese.'],
    ['Yui', '毎日[まいにち]|メールしてね。', 'Message me every day, OK?'],
    ['Lisa', 'もちろん。みんなに|会[あ]えて|本当[ほんとう]に|よかった。いい|思[おも]い出[で]が|たくさん|できたよ。', 'Of course. I\'m so glad I met you all. I made so many good memories.'],
    ['Tom', '泣[な]かないで。また|すぐ|会[あ]えるよ。', 'Don\'t cry. We\'ll see each other again soon.'],
    ['Lisa', 'うん、日本語[にほんご]が|もっと|上手[じょうず]に|なるまで、|頑張[がんば]るね。元気[げんき]でね！', 'Yeah — I\'ll keep at it until my Japanese is even better. Take care!']] },
  culture: 'Japanese has many ways to say goodbye: さようなら sounds final, so friends prefer じゃあね, またね (see you) — and 元気でね when they won\'t meet for a long time.'
});
