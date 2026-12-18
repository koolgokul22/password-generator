# Password Generator

**A React + Vite app that makes a random password as you change the settings: pick a length from 5 to 15, turn numbers and special characters on or off, and copy the result with one click.**

[![CI](https://github.com/koolgokul22/password-generator/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/koolgokul22/password-generator/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React_18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

<!-- Add a screenshot here once you have one, e.g. ![Password Generator](docs/screenshot.png) -->

## Features

- Length slider from 5 to 15 characters
- Checkboxes for numbers and special characters
- New password generated whenever a setting changes
- Copy button that writes to the clipboard and shows "Copied !"

## How it works

`PasswordGen.jsx` keeps the settings in `useState`. A `useEffect` calls `generatePassword()` from `src/lib/generatePassword.js` whenever the length or a checkbox changes. That function is pure: it builds the character set and picks each character, so it can be tested on its own.

## Getting started

```bash
git clone https://github.com/koolgokul22/password-generator.git
cd password-generator
npm install
npm run dev                     # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest unit tests |

## Project structure

```
src/
  main.jsx                     entry point
  App.jsx                      renders the generator
  components/PasswordGen.jsx   settings and copy button
  lib/generatePassword.js      the password generator (pure function)
  lib/generatePassword.test.js its tests
  components/PasswordGen.css   styles
```
