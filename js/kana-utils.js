/* Romaji <-> kana conversion and lenient answer matching. */
window.Kana = (function () {
  'use strict';
  const V = ['a', 'i', 'u', 'e', 'o'];
  const ROWS = {
    '': 'あいうえお', k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの',
    h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ', g: 'がぎぐげご', z: 'ざじずぜぞ',
    d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ'
  };
  const R2K = {};
  for (const c in ROWS) V.forEach((v, i) => { R2K[c + v] = ROWS[c][i]; });
  Object.assign(R2K, { ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ' });
  const SMALL = { a: 'ゃ', u: 'ゅ', o: 'ょ' };
  const YOON = { k: 'き', g: 'ぎ', n: 'に', h: 'ひ', m: 'み', r: 'り', b: 'び', p: 'ぴ', s: 'し', z: 'じ', t: 'ち', c: 'ち', d: 'ぢ', j: 'じ', f: 'ふ' };
  for (const c in YOON) for (const v in SMALL) R2K[c + 'y' + v] = YOON[c] + SMALL[v];
  for (const v in SMALL) { R2K['sh' + v] = 'し' + SMALL[v]; R2K['ch' + v] = 'ち' + SMALL[v]; R2K['j' + v] = 'じ' + SMALL[v]; }
  Object.assign(R2K, {
    she: 'しぇ', che: 'ちぇ', je: 'じぇ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
    thi: 'てぃ', dhi: 'でぃ', twu: 'とぅ', dwu: 'どぅ', wi: 'うぃ', we: 'うぇ', ye: 'いぇ',
    va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ',
    xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
    xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xtsu: 'っ', xtu: 'っ', ltu: 'っ', ltsu: 'っ',
    '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！'
  });

  function toHira(s) { return String(s).replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)); }
  function toKata(s) { return String(s).replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60)); }
  function isKana(s) { return /^[぀-ヿー]+$/.test(s); }

  function toKana(input) {
    const s = String(input).toLowerCase();
    let out = '', i = 0;
    while (i < s.length) {
      const ch = s[i], nx = s[i + 1];
      if (ch === nx && /[bcdfghjklmpqrstvwxyz]/.test(ch)) { out += 'っ'; i++; continue; }
      if (ch === 't' && nx === 'c' && s[i + 2] === 'h') { out += 'っ'; i++; continue; }
      if (ch === 'n') {
        if (nx === "'") { out += 'ん'; i += 2; continue; }
        if (nx === 'n') {
          const n3 = s[i + 2];
          out += 'ん';
          i += (n3 && /[aiueoy]/.test(n3)) ? 1 : 2;
          continue;
        }
        if (!nx || !/[aiueoy]/.test(nx)) { out += 'ん'; i++; continue; }
      }
      let hit = false;
      for (let L = 4; L > 0; L--) {
        const sub = s.substr(i, L);
        if (sub.length === L && R2K[sub]) { out += R2K[sub]; i += L; hit = true; break; }
      }
      if (!hit) { out += input[i]; i++; }
    }
    return out;
  }

  // kana -> romaji (Hepburn)
  const K2R = {};
  ['shi', 'chi', 'tsu', 'fu', 'ji', 'zu', 'wo', 'sha', 'shu', 'sho', 'cha', 'chu', 'cho', 'ja', 'ju', 'jo'].forEach(r => { K2R[R2K[r]] = r; });
  Object.keys(R2K).forEach(r => { const k = R2K[r]; if (!(k in K2R) && /^[a-z]+$/.test(r) && !/^[xl]/.test(r)) K2R[k] = r; });
  Object.assign(K2R, { 'ぢ': 'ji', 'づ': 'zu', 'ん': 'n', 'てぃ': 'ti', 'でぃ': 'di', 'とぅ': 'tu', 'どぅ': 'du',
    'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o', 'ゃ': 'ya', 'ゅ': 'yu', 'ょ': 'yo' });

  function toRomaji(kana) {
    const s = toHira(kana);
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i], two = s.substr(i, 2);
      if (c === 'っ') {
        const nr = K2R[s.substr(i + 1, 2)] || K2R[s[i + 1]] || '';
        out += nr.startsWith('ch') ? 't' : (nr[0] || '');
        continue;
      }
      if (c === 'ー') { const last = out.slice(-1); out += /[aiueo]/.test(last) ? last : ''; continue; }
      if (two.length === 2 && /[ゃゅょぁぃぅぇぉ]/.test(s[i + 1]) && K2R[two] !== undefined) { out += K2R[two]; i++; continue; }
      if (c === 'ん') { out += 'n'; if (/^[aiueoy]/.test(K2R[s[i + 1]] || '')) out += "'"; continue; }
      out += K2R[c] !== undefined ? K2R[c] : c;
    }
    return out;
  }

  const VOW = {};
  Object.keys(K2R).forEach(k => { if (k.length === 1) { const v = K2R[k].slice(-1); if (V.includes(v)) VOW[k] = v; } });
  Object.assign(VOW, { 'ゃ': 'a', 'ゅ': 'u', 'ょ': 'o' });

  function normKana(s) {
    const t = toHira(s).replace(/[\s、。，．！？!?.,・「」『』()（）〜~…'"]/g, '');
    let out = '';
    for (const ch of t) {
      if (ch === 'ー' && out) { const v = VOW[out.slice(-1)]; out += v ? R2K[v] : 'ー'; }
      else out += ch;
    }
    return out;
  }
  function normRomaji(s) {
    return String(s).toLowerCase().replace(/[^a-z\-]/g, '').replace(/([aiueo])-+/g, '$1$1').replace(/-/g, '');
  }

  /** Does the user's input (romaji or kana) match the expected kana reading? expected may contain "/" alternatives. */
  function matches(input, expected) {
    if (!input || !String(input).trim()) return false;
    const alts = String(expected).split('/').flatMap(a => /は$/.test(a) ? [a, a.replace(/は$/, 'わ')] : [a]);
    const ik = normKana(toKana(String(input).trim()));
    const ir = normRomaji(input);
    return alts.some(a => {
      if (ik === normKana(a)) return true;
      return ir.length > 0 && ir === normRomaji(toRomaji(a));
    });
  }

  return { toKana, toRomaji, toHira, toKata, isKana, normKana, matches };
})();
