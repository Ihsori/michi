/* Beginner I — Lessons 1–6.
   vocab lines: kanji|kana|meaning (kanji may be empty)
   sentences: kanji[reading] marks furigana, | separates chunks for sentence-building exercises. */
window.JP = window.JP || {};
JP.lessons = JP.lessons || [];

JP.lessons.push({
  n: 1, title: 'Nice to meet you', jp: 'はじめまして', theme: 'Introductions · nationality · time · numbers',
  goals: ['Greet people at any time of day', 'Introduce yourself: name, country, school year, major', 'Ask simple yes/no and "what" questions', 'Count from 0 to 10 and tell the time'],
  vocab: `
|はじめまして|nice to meet you
|よろしくおねがいします|nice to meet you (lit. please treat me well)
|おはようございます|good morning
|こんにちは|hello; good afternoon
|こんばんは|good evening
|さようなら|goodbye
|ありがとうございます|thank you
|すみません|excuse me; I'm sorry
|はい|yes
|いいえ|no
|あのう|um…
|そうです|that's right
私|わたし|I
学生|がくせい|student
先生|せんせい|teacher; professor
大学|だいがく|university
留学生|りゅうがくせい|international student
友達|ともだち|friend
名前|なまえ|name
専攻|せんこう|major (field of study)
日本|にほん|Japan
|アメリカ|America (USA)
|イギリス|Britain
|ドイツ|Germany
中国|ちゅうごく|China
韓国|かんこく|Korea
〜人|〜じん|person from ~ (nationality)
〜語|〜ご|~ language
〜年生|〜ねんせい|~ year student
今|いま|now
〜時|〜じ|~ o'clock
半|はん|half (past)
何|なん|what
|ゼロ/れい|zero
一|いち|one
二|に|two
三|さん|three
四|よん/し|four
五|ご|five
六|ろく|six
七|なな/しち|seven
八|はち|eight
九|きゅう/く|nine
十|じゅう|ten`,
  grammar: [
    { t: 'X は Y です — "X is Y"', e: `<p>The most basic sentence pattern. <b>は</b> marks the topic ("as for X…") and is pronounced <b>wa</b> — not ha! <b>です</b> works like "is / am / are" and makes the sentence polite.</p><p>Japanese drops what is obvious from context: if it's clear you're talking about yourself, just say <span class="jp">学生[がくせい]です。</span> — "(I) am a student."</p>`, x: [
      ['私[わたし]は|学生[がくせい]です。', 'I am a student.'],
      ['けんたさんは|日本人[にほんじん]です。', 'Kenta is Japanese.'],
      ['専攻[せんこう]は|ビジネスです。', 'My major is business.'],
      ['リサさんは|ドイツ人[じん]です。', 'Lisa is German.']] },
    { t: 'Questions with か', e: `<p>Turn any statement into a question by adding <b>か</b> at the end — no change in word order. Question words (<b>何[なん]</b> what) go where the answer would go.</p><p>Answer with <span class="jp">はい、そうです</span> (yes, that's right) or <span class="jp">いいえ</span> (no). Note: Japanese never calls the person in front of you "you" much — use their name + <b>さん</b> instead. Never use さん for yourself.</p>`, x: [
      ['リサさんは|留学生[りゅうがくせい]ですか。', 'Lisa, are you an international student?'],
      ['はい、|そうです。', 'Yes, that\'s right.'],
      ['専攻[せんこう]は|何[なん]ですか。', 'What is your major?'],
      ['何年生[なんねんせい]|ですか。', 'What year are you in?']] },
    { t: 'Noun の Noun — "of / \'s"', e: `<p><b>の</b> links two nouns. The first one describes the second, like English "\'s" or "of": <span class="jp">私[わたし]の名前[なまえ]</span> = my name, <span class="jp">日本語[にほんご]の先生[せんせい]</span> = a teacher of Japanese.</p>`, x: [
      ['私[わたし]の|名前[なまえ]は|リサです。', 'My name is Lisa.'],
      ['日本語[にほんご]の|先生[せんせい]です。', '(She) is a Japanese-language teacher.'],
      ['さくら大学[だいがく]の|学生[がくせい]です。', 'I\'m a student at Sakura University.'],
      ['けんたさんの|専攻[せんこう]は|何[なん]ですか。', 'What is Kenta\'s major?']] },
    { t: 'Numbers & telling time', e: `<p>Numbers 0–10: <span class="jp">ゼロ, いち, に, さん, よん, ご, ろく, なな, はち, きゅう, じゅう</span>. 11 = じゅういち (10+1), 20 = にじゅう (2×10), 35 = さんじゅうご.</p><p>Hours: number + <b>時[じ]</b>. Three are irregular: <b>よじ</b> (4:00), <b>しちじ</b> (7:00), <b>くじ</b> (9:00). Half past: add <b>半[はん]</b>.</p>`, x: [
      ['今[いま]|何時[なんじ]|ですか。', 'What time is it now?'],
      ['三時[さんじ]|です。', 'It\'s three o\'clock.'],
      ['九時半[くじはん]|です。', 'It\'s nine thirty.'],
      ['今[いま]|四時[よじ]です。', 'It\'s four o\'clock now.']] }
  ],
  dialogue: { title: 'At the university', lines: [
    ['Kenta', 'あのう、すみません。今[いま]|何時[なんじ]ですか。', 'Um, excuse me. What time is it?'],
    ['Lisa', '十時半[じゅうじはん]です。', 'It\'s ten thirty.'],
    ['Kenta', 'ありがとうございます。……留学生[りゅうがくせい]ですか。', 'Thank you. …Are you an international student?'],
    ['Lisa', 'はい。ドイツ人[じん]です。リサです。', 'Yes, I\'m German. I\'m Lisa.'],
    ['Kenta', '山田[やまだ]けんたです。さくら大学[だいがく]の|二年生[にねんせい]です。', 'I\'m Kenta Yamada. I\'m a second-year at Sakura University.'],
    ['Lisa', 'はじめまして。よろしくおねがいします。', 'Nice to meet you.'],
    ['Kenta', '専攻[せんこう]は|何[なん]ですか。', 'What\'s your major?'],
    ['Lisa', '日本語[にほんご]です。', 'Japanese.']] },
  culture: 'In Japan the family name comes first: 山田けんた = Kenta of the Yamada family. Address people as family name + さん. People bow when greeting — a small nod is fine for casual situations.'
});

JP.lessons.push({
  n: 2, title: 'Shopping', jp: 'かいもの', theme: 'This & that · prices · whose · also / not',
  goals: ['Point at things near and far', 'Ask how much something is and understand prices', 'Ask whose something is', 'Say "also" and "is not"'],
  vocab: `
|これ|this one
|それ|that one (near you)
|あれ|that one (over there)
|どれ|which one
|この|this ~
|その|that ~
|あの|that ~ (over there)
|どの|which ~
|ここ|here
|そこ|there
|あそこ|over there
|どこ|where
|だれ|who
|いくら|how much
本|ほん|book
|かばん|bag
傘|かさ|umbrella
靴|くつ|shoes
時計|とけい|watch; clock
|ペン|pen
財布|さいふ|wallet
魚|さかな|fish
肉|にく|meat
|メニュー|menu
|レストラン|restaurant
|トイレ|toilet; restroom
|おいしい|delicious
高い|たかい|expensive; high
円|えん|yen
百|ひゃく|hundred
千|せん|thousand
万|まん|ten thousand
|ください|please give me
|じゃあ|then…; in that case
|いらっしゃいませ|welcome (to our store)`,
  grammar: [
    { t: 'これ・それ・あれ・どれ', e: `<p>Japanese has three distances: <b>こ-</b> near me, <b>そ-</b> near you, <b>あ-</b> far from both of us. <b>ど-</b> asks "which?". これ/それ/あれ/どれ stand alone as nouns.</p>`, x: [
      ['これは|いくらですか。', 'How much is this?'],
      ['それは|私[わたし]の|かさです。', 'That is my umbrella.'],
      ['あれは|何[なん]ですか。', 'What is that over there?'],
      ['リサさんの|かばんは|どれですか。', 'Which one is Lisa\'s bag?']] },
    { t: 'この・その・あの・どの + noun', e: `<p>Same three distances, but these must be followed by a noun: <span class="jp">この本[ほん]</span> this book. You can't say "この" alone.</p>`, x: [
      ['この|時計[とけい]は|三千円[さんぜんえん]です。', 'This watch is 3,000 yen.'],
      ['その|本[ほん]は|だれのですか。', 'Whose book is that?'],
      ['あの|レストランは|おいしいです。', 'That restaurant over there is good.']] },
    { t: 'ここ・そこ・あそこ・どこ', e: `<p>Places: here, there, over there, where. <span class="jp">Xはどこですか</span> is the phrase you will use most when traveling.</p>`, x: [
      ['トイレは|どこですか。', 'Where is the restroom?'],
      ['あそこ|です。', 'It\'s over there.'],
      ['すみません、|ここは|どこですか。', 'Excuse me, where am I?']] },
    { t: 'Big numbers & prices', e: `<p>百[ひゃく] 100, 千[せん] 1,000, 万[まん] 10,000. Japanese counts in units of ten-thousand: 50,000 = 五万[ごまん].</p><p>Sound changes: 300 <b>さんびゃく</b>, 600 <b>ろっぴゃく</b>, 800 <b>はっぴゃく</b>, 3,000 <b>さんぜん</b>, 8,000 <b>はっせん</b>.</p>`, x: [
      ['三百円[さんびゃくえん]|です。', 'It\'s 300 yen.'],
      ['この|かさは|千五百円[せんごひゃくえん]です。', 'This umbrella is 1,500 yen.'],
      ['あの|かばんは|二万円[にまんえん]です。', 'That bag over there is 20,000 yen.']] },
    { t: 'も (also) & じゃないです (is not)', e: `<p><b>も</b> replaces は to mean "also": <span class="jp">トムさんも学生[がくせい]です</span> — Tom is a student too.</p><p>The negative of です is <b>じゃないです</b> (or the more formal ではありません).</p>`, x: [
      ['トムさんも|留学生[りゅうがくせい]です。', 'Tom is also an international student.'],
      ['これは|私[わたし]の|財布[さいふ]じゃないです。', 'This is not my wallet.'],
      ['けんたさんは|一年生[いちねんせい]じゃないです。', 'Kenta is not a first-year student.']] },
    { t: 'ね and よ (sentence endings)', e: `<p><b>ね</b> seeks agreement — like "…, isn't it?". <b>よ</b> tells the listener something new — like "…, you know."</p>`, x: [
      ['この|肉[にく]、|おいしいですね。', 'This meat is delicious, isn\'t it?'],
      ['あれは|ゆいさんの|かばんですよ。', 'That\'s Yui\'s bag, you know.']] }
  ],
  dialogue: { title: 'At a watch shop', lines: [
    ['Clerk', 'いらっしゃいませ。', 'Welcome!'],
    ['Tom', 'すみません。この|時計[とけい]は|いくらですか。', 'Excuse me, how much is this watch?'],
    ['Clerk', 'それは|三千円[さんぜんえん]です。', 'That one is 3,000 yen.'],
    ['Tom', 'そうですか。あれは|いくらですか。', 'I see. How much is that one over there?'],
    ['Clerk', 'あれは|八千円[はっせんえん]です。', 'That one is 8,000 yen.'],
    ['Tom', 'じゃあ、この|時計[とけい]を|ください。', 'Then I\'ll take this watch, please.']] },
  culture: 'Prices in Japan usually include tax (税込, ぜいこみ). Tipping is not expected — good service is the norm.'
});

JP.lessons.push({
  n: 3, title: 'Everyday life', jp: 'まいにちのせいかつ', theme: 'Verbs · particles を・で・に・へ · invitations',
  goals: ['Conjugate verbs into the polite present (ます / ません)', 'Say where and when you do things', 'Invite someone ("Won\'t you…?")', 'Say how often you do something'],
  vocab: `
行く|いく|to go (u-verb)
帰る|かえる|to go back; to return (u-verb)
聞く|きく|to listen; to hear (u-verb)
飲む|のむ|to drink (u-verb)
話す|はなす|to speak (u-verb)
読む|よむ|to read (u-verb)
起きる|おきる|to get up (ru-verb)
食べる|たべる|to eat (ru-verb)
寝る|ねる|to sleep; to go to bed (ru-verb)
見る|みる|to see; to watch (ru-verb)
来る|くる|to come (irregular)
|する|to do (irregular)
勉強する|べんきょうする|to study (irregular)
朝ご飯|あさごはん|breakfast
晩ご飯|ばんごはん|dinner
|コーヒー|coffee
|テレビ|TV
音楽|おんがく|music
映画|えいが|movie
家|いえ|house; home
学校|がっこう|school
図書館|としょかん|library
|うち|home; my place
今日|きょう|today
明日|あした|tomorrow
毎日|まいにち|every day
週末|しゅうまつ|weekend
|よく|often; well
|ときどき|sometimes
|あまり|not much (+ negative)
|ぜんぜん|not at all (+ negative)
|いいですね|that sounds good`,
  grammar: [
    { t: 'Verb types & polite present (ます / ません)', e: `<p>Dictionary forms end in <b>-u</b>. To make the polite form:</p><ul><li><b>ru-verbs</b> (end in -iru / -eru): drop る, add ます → <span class="jp">食[た]べる → 食[た]べます</span></li><li><b>u-verbs</b>: change the last -u to -i, add ます → <span class="jp">飲[の]む → 飲[の]みます</span>, <span class="jp">行[い]く → 行[い]きます</span></li><li><b>irregular</b>: する → します, 来[く]る → 来[き]ます</li></ul><p>Negative: replace ます with <b>ません</b>. Watch out: <span class="jp">帰[かえ]る</span> looks like a ru-verb but is a u-verb → 帰[かえ]ります. The present tense also covers the future: "I go / I will go".</p>`, x: [
      ['私[わたし]は|毎日[まいにち]|コーヒーを|飲[の]みます。', 'I drink coffee every day.'],
      ['明日[あした]|大学[だいがく]に|行[い]きます。', 'I will go to the university tomorrow.'],
      ['けんたさんは|テレビを|見[み]ません。', 'Kenta doesn\'t watch TV.']] },
    { t: 'Particles を, で, に / へ', e: `<ul><li><b>を</b> (pronounced <i>o</i>) marks the direct object: <span class="jp">本[ほん]を読[よ]みます</span> read <i>a book</i>.</li><li><b>で</b> marks where an action happens: <span class="jp">図書館[としょかん]で</span> at the library.</li><li><b>に</b> or <b>へ</b> (pronounced <i>e</i>) mark the destination of movement: <span class="jp">学校[がっこう]に行[い]きます</span>.</li></ul>`, x: [
      ['図書館[としょかん]で|本[ほん]を|読[よ]みます。', 'I read books at the library.'],
      ['うちに|帰[かえ]ります。', 'I go home.'],
      ['学校[がっこう]へ|行[い]きます。', 'I go to school.'],
      ['家[いえ]で|晩[ばん]ご飯[はん]を|食[た]べます。', 'I eat dinner at home.']] },
    { t: 'Time expressions & に', e: `<p>Clock times, days and dates take <b>に</b>: <span class="jp">七時[しちじ]に</span> at seven. Relative words like <span class="jp">今日[きょう], 明日[あした], 毎日[まいにち]</span> take <b>no</b> particle.</p>`, x: [
      ['七時[しちじ]に|起[お]きます。', 'I get up at seven.'],
      ['週末[しゅうまつ]に|映画[えいが]を|見[み]ます。', 'I watch movies on the weekend.'],
      ['今日[きょう]|図書館[としょかん]で|勉強[べんきょう]します。', 'I\'ll study at the library today.']] },
    { t: '〜ませんか — "Won\'t you…?"', e: `<p>A polite invitation is a negative question: <span class="jp">見[み]ませんか</span> — "won\'t you watch…?". Accept with <span class="jp">いいですね</span>.</p>`, x: [
      ['明日[あした]|映画[えいが]を|見[み]ませんか。', 'Would you like to see a movie tomorrow?'],
      ['コーヒーを|飲[の]みませんか。', 'Won\'t you have some coffee?'],
      ['いいですね。', 'That sounds good.']] },
    { t: 'How often: よく, ときどき, あまり, ぜんぜん', e: `<p><b>よく</b> (often) and <b>ときどき</b> (sometimes) go with positive verbs. <b>あまり</b> (not much) and <b>ぜんぜん</b> (not at all) <i>require</i> a negative verb.</p>`, x: [
      ['私[わたし]は|よく|音楽[おんがく]を|聞[き]きます。', 'I often listen to music.'],
      ['リサさんは|ときどき|日本[にほん]の|映画[えいが]を|見[み]ます。', 'Lisa sometimes watches Japanese movies.'],
      ['私[わたし]は|あまり|テレビを|見[み]ません。', 'I don\'t watch TV much.'],
      ['トムさんは|ぜんぜん|朝[あさ]ご飯[はん]を|食[た]べません。', 'Tom never eats breakfast.']] }
  ],
  dialogue: { title: 'Weekend plans', lines: [
    ['Yui', 'リサさん、週末[しゅうまつ]は|何[なに]を|しますか。', 'Lisa, what do you do on weekends?'],
    ['Lisa', 'よく|図書館[としょかん]で|勉強[べんきょう]します。ゆいさんは？', 'I often study at the library. And you, Yui?'],
    ['Yui', '私[わたし]は|映画[えいが]を|見[み]ます。じゃあ、土曜日[どようび]に|映画[えいが]を|見[み]ませんか。', 'I watch movies. So, would you like to see a movie on Saturday?'],
    ['Lisa', 'いいですね。何時[なんじ]に|行[い]きますか。', 'Sounds good. What time shall we go?'],
    ['Yui', '十時[じゅうじ]は|どうですか。', 'How about ten?'],
    ['Lisa', 'いいですよ。', 'Sure.']] },
  culture: 'ご飯 literally means "cooked rice" — and also "meal". Breakfast is "morning rice", dinner "evening rice".'
});

JP.lessons.push({
  n: 4, title: 'Where things are', jp: 'どこにありますか', theme: 'あります / います · location · past tense',
  goals: ['Say that something or someone exists / is somewhere', 'Describe locations (on, under, in front of…)', 'Talk about the past', 'Say who you did something with and for how long'],
  vocab: `
|あります|there is (things)
|います|there is (people, animals)
上|うえ|on; above
下|した|under; below
前|まえ|in front of; before
後ろ|うしろ|behind
中|なか|inside
横|よこ|beside
|となり|next to; next door
右|みぎ|right
左|ひだり|left
机|つくえ|desk
|いす|chair
猫|ねこ|cat
犬|いぬ|dog
子供|こども|child
写真|しゃしん|photograph
公園|こうえん|park
駅|えき|station
|デパート|department store
バス停|バスてい|bus stop
|アルバイト|part-time job
昨日|きのう|yesterday
先週|せんしゅう|last week
〜時間|〜じかん|~ hours
|たくさん|many; a lot
一人で|ひとりで|alone
月曜日|げつようび|Monday
火曜日|かようび|Tuesday
水曜日|すいようび|Wednesday
木曜日|もくようび|Thursday
金曜日|きんようび|Friday
土曜日|どようび|Saturday
日曜日|にちようび|Sunday
会う|あう|to meet (u-verb)
買う|かう|to buy (u-verb)
書く|かく|to write (u-verb)
撮る|とる|to take (a picture) (u-verb)
待つ|まつ|to wait (u-verb)`,
  grammar: [
    { t: 'あります / います — "there is"', e: `<p>Both mean "there is / to exist". Use <b>います</b> for living things that move (people, animals) and <b>あります</b> for everything else — objects, places, events. The thing that exists is marked with <b>が</b>, the place with <b>に</b>.</p><p>あります also means "to have": <span class="jp">アルバイトがあります</span> — I have a part-time job.</p>`, x: [
      ['あそこに|バス停[てい]が|あります。', 'There is a bus stop over there.'],
      ['公園[こうえん]に|子供[こども]が|います。', 'There are children in the park.'],
      ['明日[あした]|アルバイトが|あります。', 'I have my part-time job tomorrow.'],
      ['家[いえ]に|猫[ねこ]が|います。', 'There\'s a cat at my house.']] },
    { t: 'Location words: X の上 (on X)', e: `<p>Location words are nouns: <span class="jp">机[つくえ]の上[うえ]</span> = "the desk\'s top" = on the desk. Combine them with です or with に + あります/います.</p>`, x: [
      ['本[ほん]は|机[つくえ]の|上[うえ]です。', 'The book is on the desk.'],
      ['駅[えき]は|デパートの|前[まえ]です。', 'The station is in front of the department store.'],
      ['犬[いぬ]は|いすの|下[した]に|います。', 'The dog is under the chair.']] },
    { t: 'Past of です: でした / じゃなかったです', e: `<p>Present ↔ past: <span class="jp">です → でした</span>, <span class="jp">じゃないです → じゃなかったです</span>.</p>`, x: [
      ['昨日[きのう]は|月曜日[げつようび]でした。', 'Yesterday was Monday.'],
      ['その|写真[しゃしん]は|千円[せんえん]でした。', 'That photo was 1,000 yen.'],
      ['昨日[きのう]は|日曜日[にちようび]じゃなかったです。', 'Yesterday wasn\'t Sunday.']] },
    { t: 'Past of verbs: ました / ませんでした', e: `<p>Replace ます with <b>ました</b> (did) or <b>ませんでした</b> (didn\'t): <span class="jp">食[た]べます → 食[た]べました → 食[た]べませんでした</span>. Meeting a person takes に: <span class="jp">友達[ともだち]に会[あ]います</span>.</p>`, x: [
      ['昨日[きのう]|友達[ともだち]に|会[あ]いました。', 'I met a friend yesterday.'],
      ['先週[せんしゅう]|写真[しゃしん]を|たくさん|撮[と]りました。', 'Last week I took a lot of photos.'],
      ['週末[しゅうまつ]は|勉強[べんきょう]しませんでした。', 'I didn\'t study on the weekend.']] },
    { t: 'と (with) · 一人で · durations · も', e: `<p><b>と</b> after a person = "together with". <span class="jp">一人[ひとり]で</span> = alone. Durations like <span class="jp">一時間[いちじかん]</span> (one hour) take no particle. <b>も</b> can replace は, が or を to mean "also".</p>`, x: [
      ['ゆいさんと|公園[こうえん]に|行[い]きました。', 'I went to the park with Yui.'],
      ['一時間[いちじかん]|待[ま]ちました。', 'I waited for an hour.'],
      ['一人[ひとり]で|映画[えいが]を|見[み]ました。', 'I watched a movie alone.'],
      ['私[わたし]も|行[い]きました。', 'I went too.']] }
  ],
  dialogue: { title: 'Meeting at the station', lines: [
    ['Kenta', 'すみません、待[ま]ちましたか。', 'Sorry — did you wait long?'],
    ['Lisa', 'いいえ、私[わたし]も|今[いま]|来[き]ました。', 'No, I just got here too.'],
    ['Kenta', '昨日[きのう]は|何[なに]を|しましたか。', 'What did you do yesterday?'],
    ['Lisa', 'デパートに|行[い]きました。かばんを|買[か]いました。', 'I went to the department store. I bought a bag.'],
    ['Kenta', 'いいですね。あ、駅[えき]の|前[まえ]に|おいしい|レストランが|ありますよ。', 'Nice. Oh, there\'s a good restaurant in front of the station.'],
    ['Lisa', 'いいですね！行[い]きませんか。', 'Great! Shall we go?']] },
  culture: 'Japanese trains are famously punctual — a delay of a few minutes can come with an official apology and a "delay certificate" for your school or boss.'
});

JP.lessons.push({
  n: 5, title: 'A trip to the sea', jp: 'うみへのりょこう', theme: 'Adjectives · likes & dislikes · let\'s…',
  goals: ['Describe things with い- and な-adjectives', 'Talk about how something was (past adjectives)', 'Say what you like and dislike', 'Suggest doing something together'],
  vocab: `
大きい|おおきい|big
小さい|ちいさい|small
新しい|あたらしい|new
古い|ふるい|old (things)
暑い|あつい|hot (weather)
寒い|さむい|cold (weather)
楽しい|たのしい|fun
難しい|むずかしい|difficult
|やさしい|easy; kind
安い|やすい|cheap; inexpensive
面白い|おもしろい|interesting; funny
|かわいい|cute
忙しい|いそがしい|busy
|いい|good
元気|げんき|healthy; energetic (な-adj)
静か|しずか|quiet (な-adj)
|にぎやか|lively (な-adj)
|きれい|beautiful; clean (な-adj)
暇|ひま|free (time) (な-adj)
好き|すき|to like (な-adj)
嫌い|きらい|to dislike (な-adj)
大好き|だいすき|to love (な-adj)
海|うみ|sea
山|やま|mountain
天気|てんき|weather
旅行|りょこう|travel; trip
お土産|おみやげ|souvenir
切符|きっぷ|ticket
|とても|very
|どんな|what kind of
泳ぐ|およぐ|to swim (u-verb)
遊ぶ|あそぶ|to play; to hang out (u-verb)
一緒に|いっしょに|together`,
  grammar: [
    { t: 'い- and な-adjectives (present)', e: `<p>Two kinds of adjectives:</p><ul><li><b>い-adjectives</b> end in い: <span class="jp">高[たか]い</span>. Negative: change い → <b>くない</b>: <span class="jp">高[たか]くないです</span>.</li><li><b>な-adjectives</b> behave like nouns: <span class="jp">静[しず]かです</span>, negative <span class="jp">静[しず]かじゃないです</span>.</li></ul><p>Irregular: <span class="jp">いい</span> (good) → <span class="jp">よくないです</span>. Careful: <span class="jp">きれい</span> is a な-adjective even though it ends in い.</p>`, x: [
      ['この|本[ほん]は|面白[おもしろ]いです。', 'This book is interesting.'],
      ['日本語[にほんご]は|難[むずか]しくないです。', 'Japanese isn\'t difficult.'],
      ['この|町[まち]は|静[しず]かです。', 'This town is quiet.'],
      ['今日[きょう]は|暇[ひま]じゃないです。', 'I\'m not free today.']] },
    { t: 'Adjectives in the past', e: `<p><b>い-adj:</b> い → <b>かったです</b> (was) / <b>くなかったです</b> (wasn\'t). いい → よかったです.<br><b>な-adj:</b> <b>でした</b> / <b>じゃなかったです</b> — just like nouns.</p>`, x: [
      ['旅行[りょこう]は|楽[たの]しかったです。', 'The trip was fun.'],
      ['昨日[きのう]は|寒[さむ]くなかったです。', 'Yesterday wasn\'t cold.'],
      ['海[うみ]は|きれいでした。', 'The sea was beautiful.'],
      ['天気[てんき]は|よかったです。', 'The weather was good.']] },
    { t: 'Adjective + noun', e: `<p>い-adjectives go directly before a noun: <span class="jp">大[おお]きい犬[いぬ]</span>. な-adjectives need <b>な</b>: <span class="jp">静[しず]かな公園[こうえん]</span> — that\'s where the name comes from!</p>`, x: [
      ['大[おお]きい|犬[いぬ]が|います。', 'There\'s a big dog.'],
      ['静[しず]かな|公園[こうえん]ですね。', 'It\'s a quiet park, isn\'t it?'],
      ['古[ふる]い|お寺[てら]を|見[み]ました。', 'I saw an old temple.']] },
    { t: '好き / 嫌い — likes and dislikes', e: `<p>The thing you like is marked with <b>が</b>: <span class="jp">私[わたし]は海[うみ]が好[す]きです</span>. 好き and 嫌い are な-adjectives, so "don\'t like" is <span class="jp">好[す]きじゃないです</span> (softer than 嫌いです).</p>`, x: [
      ['私[わたし]は|海[うみ]が|大好[だいす]きです。', 'I love the sea.'],
      ['トムさんは|魚[さかな]が|好[す]きじゃないです。', 'Tom doesn\'t like fish.'],
      ['どんな|音楽[おんがく]が|好[す]きですか。', 'What kind of music do you like?']] },
    { t: '〜ましょう / 〜ましょうか — "Let\'s…"', e: `<p>Replace ます with <b>ましょう</b> to say "let\'s…", or <b>ましょうか</b> for "shall we…?".</p>`, x: [
      ['一緒[いっしょ]に|泳[およ]ぎましょう。', 'Let\'s swim together.'],
      ['お土産[みやげ]を|買[か]いましょうか。', 'Shall we buy some souvenirs?'],
      ['写真[しゃしん]を|撮[と]りましょう。', 'Let\'s take a picture.']] }
  ],
  dialogue: { title: 'At the beach', lines: [
    ['Lisa', '海[うみ]が|きれいですね！', 'The sea is beautiful!'],
    ['Tom', 'そうですね。でも、ちょっと|暑[あつ]いです。', 'It is. But it\'s a bit hot.'],
    ['Lisa', 'じゃあ、一緒[いっしょ]に|泳[およ]ぎましょう。', 'Then let\'s swim together.'],
    ['Tom', 'いいですよ。あとで|お土産[みやげ]も|買[か]いましょうか。', 'OK. Shall we buy souvenirs afterwards too?'],
    ['Lisa', 'はい。昨日[きのう]の|お店[みせ]は|安[やす]かったですね。', 'Yes. The shop yesterday was cheap, wasn\'t it?']] },
  culture: 'お土産 (souvenirs) are a social duty in Japan: after a trip, people bring local snacks for their coworkers or classmates.'
});

JP.lessons.push({
  n: 6, title: 'In the classroom', jp: 'きょうしつで', theme: 'て-form · requests · permission · reasons',
  goals: ['Build the て-form of any verb', 'Ask someone to do something politely', 'Ask for permission and state rules', 'Connect actions in sequence and give reasons'],
  vocab: `
開ける|あける|to open (ru-verb)
閉める|しめる|to close (ru-verb)
教える|おしえる|to teach; to tell (ru-verb)
借りる|かりる|to borrow (ru-verb)
忘れる|わすれる|to forget (ru-verb)
浴びる|あびる|to take (a shower) (ru-verb)
入る|はいる|to enter (u-verb)
座る|すわる|to sit down (u-verb)
立つ|たつ|to stand up (u-verb)
使う|つかう|to use (u-verb)
手伝う|てつだう|to help (u-verb)
休む|やすむ|to rest; to be absent (u-verb)
吸う|すう|to smoke; to inhale (u-verb)
持つ|もつ|to hold; to carry (u-verb)
電気|でんき|electricity; light
窓|まど|window
教室|きょうしつ|classroom
教科書|きょうかしょ|textbook
宿題|しゅくだい|homework
荷物|にもつ|luggage
電車|でんしゃ|train
|テスト|test
|シャワー|shower
|ちょっと|a little; a moment
|すぐ|right away
後で|あとで|later
|ゆっくり|slowly; leisurely
大丈夫|だいじょうぶ|it's OK; all right
|どうぞ|please; here you go
|もちろん|of course`,
  grammar: [
    { t: 'The て-form + ください (please do…)', e: `<p>The て-form is the Swiss army knife of Japanese. Rules:</p><ul><li><b>ru-verbs:</b> る → て: <span class="jp">食[た]べる → 食[た]べて</span></li><li><b>u-verbs</b> by last syllable: う・つ・る → <b>って</b> (<span class="jp">待[ま]つ → 待[ま]って</span>), む・ぶ・ぬ → <b>んで</b> (<span class="jp">読[よ]む → 読[よ]んで</span>), く → <b>いて</b>, ぐ → <b>いで</b>, す → <b>して</b></li><li><b>irregular:</b> する → して, 来[く]る → 来[き]て, and <span class="jp">行[い]く → 行[い]って</span> (!)</li></ul><p>て-form + <b>ください</b> = "please do…".</p>`, x: [
      ['窓[まど]を|開[あ]けてください。', 'Please open the window.'],
      ['ちょっと|待[ま]ってください。', 'Please wait a moment.'],
      ['教科書[きょうかしょ]を|読[よ]んでください。', 'Please read the textbook.'],
      ['ゆっくり|話[はな]してください。', 'Please speak slowly.']] },
    { t: '〜てもいいです — permission', e: `<p>て-form + <b>もいいです</b> = "it\'s OK to…". As a question: <b>〜てもいいですか</b> — "May I…?"</p>`, x: [
      ['ここに|座[すわ]っても|いいですか。', 'May I sit here?'],
      ['この|ペンを|使[つか]っても|いいですか。', 'May I use this pen?'],
      ['明日[あした]|休[やす]んでも|いいですよ。', 'You may take tomorrow off.']] },
    { t: '〜てはいけません — prohibition', e: `<p>て-form + <b>はいけません</b> = "you must not…". You\'ll see this on signs everywhere.</p>`, x: [
      ['ここで|たばこを|吸[す]っては|いけません。', 'You must not smoke here.'],
      ['教室[きょうしつ]で|食[た]べては|いけません。', 'You must not eat in the classroom.'],
      ['宿題[しゅくだい]を|忘[わす]れては|いけません。', 'You must not forget your homework.']] },
    { t: 'て-form for sequences (and then…)', e: `<p>Connect actions in order with the て-form. The tense is decided by the last verb.</p>`, x: [
      ['うちに|帰[かえ]って、|晩[ばん]ご飯[はん]を|食[た]べます。', 'I\'ll go home and eat dinner.'],
      ['シャワーを|浴[あ]びて、|寝[ね]ました。', 'I took a shower and went to bed.'],
      ['図書館[としょかん]に|行[い]って、|本[ほん]を|借[か]りました。', 'I went to the library and borrowed a book.']] },
    { t: '〜から (because) & 〜ましょうか (offers)', e: `<p>Reason + <b>から</b> + result: <span class="jp">暑[あつ]いですから、…</span> "because it\'s hot, …". <b>〜ましょうか</b> can also offer help: "Shall I…?"</p>`, x: [
      ['明日[あした]|テストが|ありますから、|勉強[べんきょう]します。', 'I\'ll study because I have a test tomorrow.'],
      ['暑[あつ]いですから、|窓[まど]を|開[あ]けましょうか。', 'It\'s hot, so shall I open the window?'],
      ['荷物[にもつ]を|持[も]ちましょうか。', 'Shall I carry your luggage?']] }
  ],
  dialogue: { title: 'Forgot the textbook', lines: [
    ['Prof. Mori', 'みなさん、教科書[きょうかしょ]を|見[み]てください。', 'Everyone, please look at your textbooks.'],
    ['Tom', '先生[せんせい]、すみません。教科書[きょうかしょ]を|忘[わす]れました。', 'Professor, I\'m sorry. I forgot my textbook.'],
    ['Prof. Mori', 'じゃあ、ゆいさんの|教科書[きょうかしょ]を|見[み]てください。', 'Then please look at Yui\'s textbook.'],
    ['Tom', 'ゆいさん、一緒[いっしょ]に|見[み]ても|いいですか。', 'Yui, may I look at it with you?'],
    ['Yui', 'もちろん。どうぞ。', 'Of course. Here you go.'],
    ['Tom', 'ありがとうございます。', 'Thank you.']] },
  culture: 'When entering a Japanese home you take off your shoes at the 玄関 (げんかん, entrance) — and switch to slippers. There are even separate slippers for the toilet!'
});
