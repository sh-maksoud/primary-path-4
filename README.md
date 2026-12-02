# Primary Path 4 – Study Guide

React + Vite + CSS study site for Cambridge Primary Path Level 4 (Units 1–9).
Students can study alone: every English word can be tapped to see its Arabic meaning and hear it.

## Run it
```bash
npm install
npm run dev
```
Open the link shown (usually http://localhost:5173).

## Build for hosting
```bash
npm run build
npm run preview   # check the built site before uploading
```
Upload the `dist` folder to Netlify / Vercel / GitHub Pages (routing uses `#/`, so no server setup is needed).
After uploading, put the full site address in the `og:image` / `twitter:image` tags in `index.html` so link previews work on WhatsApp.

## What's inside
- **Home** – learning-path map of the 9 units, word of the day, search by word or by book page, link to the Pygmalion story site
- **External books** – School Sheet, Elite and Diamond (1st term) with model answers, page numbers, lesson lists and explanations
- **Learn** – Vocabulary (audio, Arabic, flashcards, save ☆), Reading, Grammar (2 rules per unit), Word Study, Writing
- **Practise** – Extra Practice (written for this site), Exam Practice, Quiz with stars
- **Grammar page**, **Games** (match, meaning race, listen & spell, unscramble), **Saved words**, **Final Test**
- **Settings (⚙️)** – reading speed (Slow / Normal / Fast), 4 voices, tap-to-translate, Arabic on/off, dark mode

## Editing content
- Units: `src/data/unit1.js … unit9.js`
- Books: `src/data/sheet.js`, `elite.js`, `diamond.js` (page numbers in `bookPages.js`)
- Link to the story site: `STORY_URL` in `src/App.jsx` and the story card in `src/components/Home.jsx`

Progress (stars, saved words, streak) is stored in each student's browser.
