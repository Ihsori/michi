/* Hiragana & Katakana data. Each char: [kana, romaji, ...accepted alternatives] */
window.JP = window.JP || {};
(function () {
  const H = [
    { id: 'a', name: 'Vowels', chars: [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o']],
      note: 'Japanese has only <b>five vowels</b>, and they never change: <b>a</b> as in "father", <b>i</b> as in "machine", <b>u</b> as in "food" (but with relaxed, unrounded lips), <b>e</b> as in "get", <b>o</b> as in "old" (short and clean). Every other sound in this alphabet is a consonant + one of these vowels.' },
    { id: 'k', name: 'K-row', chars: [['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko']],
      note: 'Add a <b>k</b> in front of each vowel. Notice how き looks like a key and く like a bird\'s beak going "ku-ku".' },
    { id: 's', name: 'S-row', chars: [['さ', 'sa'], ['し', 'shi', 'si'], ['す', 'su'], ['せ', 'se'], ['そ', 'so']],
      note: 'Watch out: し is pronounced <b>shi</b>, not "si". In handwriting, さ and き often have the lower stroke separated — both forms are correct.' },
    { id: 't', name: 'T-row', chars: [['た', 'ta'], ['ち', 'chi', 'ti'], ['つ', 'tsu', 'tu'], ['て', 'te'], ['と', 'to']],
      note: 'Two irregulars: ち is <b>chi</b> and つ is <b>tsu</b> (like the end of "cats"). Don\'t confuse ち (chi) with さ (sa) — they are mirror images.' },
    { id: 'n', name: 'N-row', chars: [['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no']],
      note: 'ぬ (nu) and め (me, coming soon) look alike — ぬ has a little loop at the end. ね (ne) also has a loop, わ (wa) does not.' },
    { id: 'h', name: 'H-row', chars: [['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu', 'hu'], ['へ', 'he'], ['ほ', 'ho']],
      note: 'ふ sits between "fu" and "hu" — blow air softly through your lips, without your teeth touching. Special rule: は is read <b>wa</b> when it is the topic particle, and へ is read <b>e</b> when it is the direction particle.' },
    { id: 'm', name: 'M-row', chars: [['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo']],
      note: 'め (me) has no loop, ぬ (nu) does. も looks like a fish hook — "more fish!".' },
    { id: 'y', name: 'Y-row', chars: [['や', 'ya'], ['ゆ', 'yu'], ['よ', 'yo']],
      note: 'Only three sounds: <b>yi</b> and <b>ye</b> do not exist in modern Japanese.' },
    { id: 'r', name: 'R-row', chars: [['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro']],
      note: 'The Japanese r is a quick <b>tap of the tongue</b> behind the upper teeth — somewhere between r, l and d. る has a loop, ろ does not.' },
    { id: 'w', name: 'W & N', chars: [['わ', 'wa'], ['を', 'wo', 'o'], ['ん', 'n', 'nn']],
      note: 'を is pronounced just <b>o</b> and is only used as the object particle. ん is the only consonant that can stand alone; it counts as its own beat (に-ほ-ん = 3 beats).' },
    { id: 'dakuten', name: 'Dakuten ゛ & ゜', chars: [
      ['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go'],
      ['ざ', 'za'], ['じ', 'ji', 'zi'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo'],
      ['だ', 'da'], ['ぢ', 'ji', 'di'], ['づ', 'zu', 'du'], ['で', 'de'], ['ど', 'do'],
      ['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo'],
      ['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']],
      note: 'Two little marks (゛, <i>dakuten</i>) make a sound voiced: <b>k→g, s→z, t→d, h→b</b>. A small circle (゜, <i>handakuten</i>) turns <b>h→p</b>. ぢ and づ sound like じ and ず and are rare — you mostly use じ and ず.' },
    { id: 'yoon', name: 'Combinations', chars: [
      ['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo'], ['しゃ', 'sha', 'sya'], ['しゅ', 'shu', 'syu'], ['しょ', 'sho', 'syo'],
      ['ちゃ', 'cha', 'cya', 'tya'], ['ちゅ', 'chu', 'cyu', 'tyu'], ['ちょ', 'cho', 'cyo', 'tyo'], ['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo'],
      ['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo'], ['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo'],
      ['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo'], ['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo'],
      ['じゃ', 'ja', 'jya', 'zya'], ['じゅ', 'ju', 'jyu', 'zyu'], ['じょ', 'jo', 'jyo', 'zyo'], ['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo'],
      ['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo']],
      note: 'A <b>small</b> ゃ, ゅ or ょ after an i-sound merges into one syllable: き + ゃ = きゃ <b>kya</b> (1 beat). Compare with a big や: きや = <b>ki-ya</b> (2 beats). There\'s nothing new to memorize here — just the rule.' }
  ];

  const kataNotes = {
    a: 'Katakana are the angular sister of hiragana. They are used for <b>foreign words</b> (コーヒー coffee), foreign names, sound effects and emphasis — like italics. Same sounds, different shapes.',
    s: 'The classic trap: <b>シ (shi)</b> vs <b>ツ (tsu)</b>. シ\'s short strokes are stacked more horizontally and its long stroke sweeps <i>up</i> from the bottom-left. ツ\'s short strokes stand side by side and its long stroke comes <i>down</i> from the top-right.',
    n: 'ナ (na) is a simple cross. ヌ (nu) looks like ス with a slash. <b>ソ (so, from the S-row)</b> comes down like ツ — and its twin ン (n) in the next rows sweeps up like シ.',
    k: 'カ is basically か without the extra dash, and キ is close to き. Don\'t mix up ク (ku) with タ (ta, coming soon) — タ has one more stroke.',
    t: 'タ (ta) = ク plus a stroke. チ (chi) looks like a "+" with a hat. テ (te) has two horizontals on top. ツ (tsu) — remember the シ/ツ trap from the S-row!',
    h: 'ヘ is identical to hiragana へ. フ (fu) is just the top part of ふ. ホ (ho) looks like a little cross with legs.',
    m: 'Careful: マ (ma) vs ア (a, from the vowels) — マ\'s second stroke is a short slash. ム (mu) looks like a nose, メ (me) like an X.',
    y: 'ヤ looks a lot like や. ユ (yu) is a simple frame, ヨ (yo) has three horizontal lines.',
    r: 'リ looks almost like り. ル (ru) looks like two legs. ロ (ro) is a simple box. レ (re) is like the end of hiragana れ.',
    w: 'ヲ (wo) almost never appears — the particle is always written in hiragana を. ン (n) is written like シ: the long stroke sweeps upward.',
    yoon: 'Same rule as in hiragana: small ャ ュ ョ merge with the character before: キャ = kya.'
  };

  const toK = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
  const K = H.map(g => ({ id: g.id, name: g.name, chars: g.chars.map(c => [toK(c[0]), ...c.slice(1)]),
    note: kataNotes[g.id] || g.note.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60)) }));
  K.push({ id: 'ext', name: 'Extended sounds', chars: [
    ['ファ', 'fa'], ['フィ', 'fi'], ['フェ', 'fe'], ['フォ', 'fo'], ['ティ', 'ti', 'thi'], ['ディ', 'di', 'dhi'],
    ['トゥ', 'tu', 'twu'], ['ドゥ', 'du', 'dwu'], ['ウィ', 'wi'], ['ウェ', 'we'], ['ウォ', 'wo'],
    ['シェ', 'she'], ['ジェ', 'je'], ['チェ', 'che'], ['ヴァ', 'va'], ['ヴィ', 'vi'], ['ヴ', 'vu'], ['ヴェ', 've'], ['ヴォ', 'vo']],
    note: 'To write sounds Japanese doesn\'t have, katakana adds <b>small vowels</b>: フ + ァ = ファ <b>fa</b> (ファン fan), テ + ィ = ティ <b>ti</b> (パーティー party). ヴ (v) is often just pronounced like b.' });

  JP.kana = { hira: H, kata: K };

  JP.kanaWords = {
    hira: [
      ['あめ', 'rain'], ['いぬ', 'dog'], ['ねこ', 'cat'], ['さかな', 'fish'], ['すし', 'sushi'], ['やま', 'mountain'],
      ['ひと', 'person'], ['みず', 'water'], ['がっこう', 'school'], ['きって', 'postage stamp'], ['おかあさん', 'mother'],
      ['にほんご', 'Japanese language'], ['しゃしん', 'photo'], ['きょう', 'today'], ['びょういん', 'hospital'],
      ['ぎゅうにゅう', 'milk'], ['ちょっと', 'a little'], ['おいしい', 'delicious'], ['せんせい', 'teacher'], ['ありがとう', 'thank you']
    ],
    kata: [
      ['コーヒー', 'coffee'], ['テレビ', 'TV'], ['パン', 'bread'], ['アメリカ', 'America'], ['カメラ', 'camera'],
      ['ホテル', 'hotel'], ['ノート', 'notebook'], ['ピザ', 'pizza'], ['ジュース', 'juice'], ['チョコレート', 'chocolate'],
      ['コンピューター', 'computer'], ['スマホ', 'smartphone'], ['パーティー', 'party'], ['フォーク', 'fork'],
      ['ゲーム', 'game'], ['シャツ', 'shirt'], ['ケーキ', 'cake'], ['タクシー', 'taxi'], ['ビール', 'beer'], ['ドイツ', 'Germany']
    ]
  };

  JP.kanaRules = {
    hira: `<p><b>Small っ (double consonant):</b> a small っ means "pause for one beat" and doubles the next consonant. <span class="jp">きって</span> = <b>kitte</b> (stamp) vs <span class="jp">きて</span> = kite (come). You feel a tiny stop before the t.</p>
<p><b>Long vowels:</b> some vowels are held for two beats. In hiragana you write an extra vowel: <span class="jp">おかあさん</span> (o-ka-a-sa-n). Long <b>e</b> is usually written えい (<span class="jp">せんせい</span> sensei) and long <b>o</b> usually おう (<span class="jp">がっこう</span> gakkou). Length changes meaning: <span class="jp">おばさん</span> aunt vs <span class="jp">おばあさん</span> grandmother!</p>`,
    kata: `<p><b>The long-vowel bar ー:</b> katakana writes long vowels with a dash: <span class="jp">コーヒー</span> = ko-o-hi-i. In vertical text the bar is vertical. When typing romaji in this app you can type the vowel twice (<b>koohii</b>) or use a hyphen (<b>ko-hi-</b>).</p>
<p><b>Small ッ</b> works just like in hiragana: <span class="jp">ベッド</span> = beddo (bed).</p>`
  };
})();
