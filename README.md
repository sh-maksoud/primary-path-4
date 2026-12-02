# Primary Path 4 – Study Guide

React + Vite + CSS study site for Cambridge Primary Path Level 4 (Units 1–9).

## Run it
```bash
npm install
npm run dev
```
Open the link shown (usually http://localhost:5173).

## Build for hosting
```bash
npm run build
```
Upload the `dist` folder to Netlify / GitHub Pages / any host.

## What's inside
- **Vocabulary** – every Key Word (1–4) with Arabic meaning, English definition, example sentence, audio and flashcards
- **Reading** – summary in English + Arabic, reading strategy, key ideas, comprehension questions with model answers, oracy phrases
- **Grammar** – 18 grammar points explained in detail in Arabic: uses, form tables, examples with audio, notes, tricks, common mistakes, quick check
- **Word Study** – phonics / spelling patterns with audio and tongue twisters
- **Writing** – Improve Your Writing rule + practice, writing task steps, useful phrases, model answer
- **Workbook** – workbook-style exercises with model answers (show one / show all)
- **Quiz** – 16 MCQs per unit with explanations; best score is saved
- **Grammar page** – all grammar of the book in one place
- **Final Test** – 25 random questions from the units you choose

## Editing content
All content lives in `src/data/unit1.js … unit9.js`. To change or add a word, question or answer, edit the matching file.
- Words: `["word", "Arabic", "definition", "example", "part of speech"]`
- Practice items: `["question", "model answer", "optional Arabic note"]`
- Quiz: `["question", ["a","b","c","d"], correctIndex, "Arabic explanation"]`

Audio uses the browser's built-in English voice (best in Chrome / Edge). The speed buttons (🐢 🚶 🏃) are in the top bar.
