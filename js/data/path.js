/* Intro pages & outline of later stages */
window.JP = window.JP || {};

JP.intro = [
  { id: 'scripts', title: 'How Japanese is written', time: '5 min', html: `
<p>Japanese mixes <b>three writing systems</b> in the same sentence. Don't panic — each one has a clear job:</p>
<div class="script-demo jp"><span class="s-kanji">私</span><span class="s-hira">は</span><span class="s-kata">コーヒー</span><span class="s-hira">を</span><span class="s-kanji">飲</span><span class="s-hira">みます。</span></div>
<p class="center muted">"I drink coffee." — <span class="s-kanji">kanji</span> · <span class="s-hira">hiragana</span> · <span class="s-kata">katakana</span></p>
<div class="cols3">
  <div class="mini-card"><h4><span class="jp">ひらがな</span> Hiragana</h4><p>46 basic characters, each one a <b>sound</b> (a syllable). Used for grammar — particles and verb endings — and native words. Learn this first: you can write <i>everything</i> in hiragana.</p></div>
  <div class="mini-card"><h4><span class="jp">カタカナ</span> Katakana</h4><p>The same 46 sounds with angular shapes. Used for <b>foreign words</b> (コーヒー <i>kōhī</i>, coffee), foreign names and emphasis.</p></div>
  <div class="mini-card"><h4><span class="jp">漢字</span> Kanji</h4><p>Characters from Chinese that carry <b>meaning</b>. 飲 means "drink". Most have several readings. About 2,000 are in daily use — you'll learn them gradually, a few per lesson.</p></div>
</div>
<h3>What about romaji?</h3>
<p><b>Romaji</b> is Japanese written in Latin letters (<i>watashi wa kōhī o nomimasu</i>). It's useful for typing, but it's a crutch: learn kana quickly and stop reading romaji as soon as you can. This app only shows romaji while you're learning kana.</p>
<h3>Three things that feel different</h3>
<ul>
  <li><b>The verb comes last.</b> "I coffee drink." Japanese is subject–object–verb.</li>
  <li><b>Particles</b> — tiny words like は, を, に — mark the role of each word. Word order is flexible because the particles do the work.</li>
  <li><b>Politeness is built into grammar.</b> You'll start with the polite です/ます style, which is safe with everyone, and learn casual speech later (Lesson 8).</li>
</ul>` },
  { id: 'sounds', title: 'The sounds of Japanese', time: '5 min', html: `
<p>Good news: Japanese pronunciation is <b>simple and regular</b>. There are only five vowels, and spelling (in kana) matches sound almost perfectly.</p>
<h3>Five vowels</h3>
<div class="vowel-row jp">
  <button class="vowel" data-say="あ">あ<small>a</small></button><button class="vowel" data-say="い">い<small>i</small></button><button class="vowel" data-say="う">う<small>u</small></button><button class="vowel" data-say="え">え<small>e</small></button><button class="vowel" data-say="お">お<small>o</small></button>
</div>
<p>a as in <i>father</i> · i as in <i>machine</i> · u as in <i>food</i> (lips relaxed) · e as in <i>get</i> · o as in <i>old</i>. Tap to listen.</p>
<h3>Every beat is the same length</h3>
<p>Japanese rhythm is counted in <b>morae</b> (beats), not syllables. Each kana is one beat, and each beat takes the same time — like a metronome. <span class="jp">にほん</span> (Japan) is ni-ho-n: three beats. <span class="jp">とうきょう</span> (Tokyo) is to-u-kyo-u: four beats, not two!</p>
<h3>Length matters</h3>
<ul>
  <li><b>Long vowels</b> are held twice as long: <span class="jp">おばさん</span> (aunt) vs <span class="jp">おばあさん</span> (grandmother). <button class="say-inline" data-say="おばさん">🔊</button> <button class="say-inline" data-say="おばあさん">🔊</button></li>
  <li><b>Double consonants</b> (small っ) add a tiny pause: <span class="jp">きて</span> (come) vs <span class="jp">きって</span> (stamp). <button class="say-inline" data-say="きて">🔊</button> <button class="say-inline" data-say="きって">🔊</button></li>
</ul>
<h3>A few tricky sounds</h3>
<ul>
  <li><b>r</b> is a light tap of the tongue — between English r, l and d.</li>
  <li><b>u and i often go quiet</b> between voiceless consonants or at the end: <span class="jp">です</span> sounds like "des", <span class="jp">します</span> like "shimas".</li>
  <li><b>Pitch accent:</b> Japanese uses high and low pitch rather than stress. <span class="jp">はし</span> can be "chopsticks" or "bridge" depending on pitch. Don't worry about it at the start — listen and imitate.</li>
</ul>
<p class="tip">💡 The 🔊 buttons use your device's built-in Japanese voice. If you hear nothing or an English voice, see <a href="#/settings">Settings</a> for how to install a Japanese voice.</p>` },
  { id: 'method', title: 'How to study with Michi', time: '3 min', html: `
<h3>The path</h3>
<ol class="path-list">
  <li><b>Hiragana</b> (1–2 weeks) — row by row, with stroke order and writing practice.</li>
  <li><b>Katakana</b> (1–2 weeks) — same sounds, new shapes, plus loanwords.</li>
  <li><b>Beginner I · Lessons 1–12</b> (about 1 week per lesson) — vocabulary, grammar, kanji, dialogues and practice. This covers most of the JLPT N5 level.</li>
  <li><b>Beginner II, Intermediate, Advanced</b> — outlined in the path so you always see what comes next.</li>
</ol>
<h3>A daily routine (15–30 minutes)</h3>
<div class="routine">
  <div><span class="num">1</span><b>Reviews first.</b> The Review tab shows items that are due. Spaced repetition brings things back right before you'd forget them — that's what makes them stick.</div>
  <div><span class="num">2</span><b>Then something new.</b> Continue your next step on the path. One kana row or one lesson section a day is plenty.</div>
  <div><span class="num">3</span><b>Write and speak.</b> Use the drawing pad (or paper!) and read every example sentence out loud.</div>
</div>
<h3>How reviews work</h3>
<p>When you finish a kana row or a lesson section, its items go into your review queue. Answer correctly and the next review moves further away (4 hours → 8 hours → 1 day → 2 days → 4 days → 1 week → 2 weeks → 1 month → 4 months). Get it wrong and it comes back sooner. <b>Consistency beats intensity</b>: 15 minutes every day is far better than 3 hours on Sunday.</p>
<h3>Your progress stays on this device</h3>
<p>Everything is saved in your browser — no account, no paywall. Use <a href="#/settings">Settings → Export</a> to back up your progress or move it to another device.</p>` }
];

JP.futureStages = [
  { id: 'b2', title: 'Beginner II', sub: 'JLPT N4 · Lessons 13–23', icon: '🌿', topics: [
    'Potential verbs (can do) · 〜し (and what\'s more)', '〜そうです (looks like) · 〜てみる (try doing)',
    'Giving & receiving: あげる / くれる / もらう', 'Conditionals: 〜たら, 〜ば, 〜なら',
    'Volitional form (let\'s / I\'m going to)', '〜ておく (do in advance) · 〜てしまう (end up doing)',
    'Honorific & humble speech (敬語, keigo)', 'Passive & causative verbs', '〜ように · 〜のに · 〜ながら · 〜みたい',
    '~170 new kanji (≈300 total) · ~1,500 words'] },
  { id: 'int', title: 'Intermediate', sub: 'JLPT N3', icon: '🌳', topics: [
    'Expressing tendency, hearsay & appearance: 〜らしい, 〜っぽい, 〜ようだ', '〜はず · 〜わけ · 〜ばかり · 〜ところ',
    'Causative-passive (being made to do)', 'More keigo for work and service situations',
    'Reading short articles, blogs and graded readers', '~350 new kanji (≈650 total) · ~3,700 words'] },
  { id: 'adv', title: 'Advanced', sub: 'JLPT N2 – N1', icon: '⛰️', topics: [
    'Formal written grammar: 〜にもかかわらず, 〜ものの, 〜に際して', 'Reading newspapers, essays and novels',
    'Business Japanese & formal writing', 'All 2,136 常用漢字 (jōyō kanji) · ~10,000 words'] }
];

JP.resources = [
  ['Jisho.org', 'https://jisho.org', 'Free Japanese–English dictionary with kanji search'],
  ['NHK News Web Easy', 'https://www3.nhk.or.jp/news/easy/', 'Real news written in simple Japanese with furigana'],
  ['Tadoku free graded readers', 'https://tadoku.org/japanese/en/free-books-en/', 'Short stories sorted by level, starting from absolute beginner'],
  ['Tatoeba', 'https://tatoeba.org', 'Huge collection of example sentences with translations']
];
