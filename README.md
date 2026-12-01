# Michi 道 — Japanese, step by step

A free, all-in-one Japanese learning path: hiragana → katakana → grammar, vocabulary and kanji (Genki-style lessons), with spaced repetition, audio, stroke order and writing practice. No account, no paywall, no install.

## Use it

- **On your PC:** double-click `index.html`. That's it.
- **On your phone:** the app is just static files, so host the folder for free and open the link on your phone. For example:
  - **GitHub Pages:** push this folder to a GitHub repo → Settings → Pages → deploy from the main branch.
  - **Netlify Drop:** drag the folder onto https://app.netlify.com/drop.
- Progress is saved in your browser (localStorage). Use **Settings → Export / Import backup** to move progress between devices.

## What's inside

| Stage | Content |
|---|---|
| Start here | How Japanese is written, pronunciation, how to study |
| Hiragana | 12 rows incl. dakuten & combinations, reading practice, final test |
| Katakana | Same, plus extended sounds (ファ, ティ…) and loanwords |
| Beginner I (N5) | Lessons 1–12: 381 words, 60 grammar points, 145 kanji, dialogues, culture notes |
| Beginner II (N4) | Lessons 13–23: keigo, passive, causative, conditionals, giving & receiving, 154 more kanji |
| Intermediate / Advanced | Outlined (coming next) |

Features: SRS reviews (4h → 4 months), typing answers in romaji *or* kana (with live conversion), multiple choice, sentence building, writing questions (draw each stroke — order and direction are checked) plus a Writing practice page for kana and kanji drills (with an optional tracing mode), flashcards, stroke-order animations + drawing pad, text-to-speech, furigana toggle, dark mode, mobile layout.

## Notes

- **Audio** uses your device's Japanese text-to-speech voice. On Windows: Settings → Time & language → Language & region → add Japanese with "Text-to-speech". Edge has good built-in voices.
- **Stroke order** comes from [KanjiVG](https://kanjivg.tagaini.net) (CC BY-SA 3.0, Ulrich Apel). It needs internet the first time each character is opened, then it's cached.

## Adding content

All content lives in `js/data/`:
- `lessons-1.js` … `lessons-4.js` — lessons (vocab lines are `kanji|kana|meaning`; in sentences `漢字[かんじ]` adds furigana and `|` splits chunks for the sentence-builder)
- `kanji.js`, `kanji-2.js` — kanji per lesson (`kanji|meaning|on|kun|word:reading:meaning;…`)
- `kana.js` — kana rows and reading-practice words
- `path.js` — intro pages and the outline of future stages

To add Lesson 24, push another object onto `JP.lessons` (and a `#24` block in a kanji file) — the path, reviews, library and quizzes pick it up automatically.
