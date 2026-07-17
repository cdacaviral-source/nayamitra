# Nyaymitra (न्यायमित्र) — Bilingual Legal Aid Assistant

Nyaymitra ("friend in justice") is a free, bilingual (English + Hindi) web app that helps Indian
citizens understand their basic legal rights in plain language. Built with React + Vite.

## ✨ Features

- **Full English ⇄ Hindi toggle** — every piece of UI text, FAQ content, and the chat assistant
  respond in the selected language (persisted across visits).
- **"Ask Nyaymitra" chat assistant** — a rule-based Q&A assistant that matches your question
  against a bilingual legal knowledge base (Property, Family, Consumer, Employment, Criminal,
  Cyber Crime, Women's Rights, RTI) and replies instantly — no internet/API key required.
- **8 legal topic categories** with curated, plain-language FAQs.
- **Official helpline directory** with one-tap `tel:` calling (Police 100, Women Helpline 1091,
  Child Helpline 1098, NALSA Free Legal Aid 15100, Cyber Crime 1930, etc).
- **Light / dark theme** toggle.
- **Fully responsive** — mobile hamburger nav, adaptive grids.
- **Clear legal disclaimer** — the app makes clear it gives general information, not legal advice.

## 🛠 Running locally in VS Code

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## 📁 Project structure

```
src/
  components/       UI components (Header, Hero, Categories, ChatAssistant, FAQ, Helplines, Footer)
  context/           LanguageContext (EN/HI) and ThemeContext (light/dark)
  data/               legalData.js — bilingual FAQ content, helplines, chatbot keyword map
  i18n/                translations.js — all UI strings in English & Hindi
  App.jsx / App.css   page composition + styling
  main.jsx             app entry point, wraps providers
```

## ⚠️ Disclaimer

This project provides general legal information only and is **not** a substitute for advice from
a licensed advocate. For real cases, contact a lawyer or an official legal aid authority
(NALSA / State Legal Services Authority).
