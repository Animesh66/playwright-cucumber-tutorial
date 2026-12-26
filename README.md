# Lecture 18: Hybrid tests: API login and test data for faster UI tests

Part of the YouTube series [Playwright with Cucumber BDD Full Course](https://www.youtube.com/playlist?list=PLTudpKs7hY4k) on [Learn with Animesh](https://www.youtube.com/@learn_with_animesh).

Video: https://www.youtube.com/watch?v=uscsKh1wdh4 (public from 27 Jan 2027)

This branch has the project exactly as it is at the end of lecture 18. To code along, start from the branch [`lecture-17`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-17).

## Before you start

- Install [Node.js](https://nodejs.org) (LTS version) and Git.
- Start the demo shop that we test in this series: follow the README of [demo-front-end](https://github.com/Animesh66/demo-front-end). The shop opens on http://localhost:5173 and its API on http://localhost:3000.
- The tests use the demo user `demo@example.com` with the password `Demo@1234`. If login fails, register this user once in the shop.

## Run the tests

```bash
npm install
npx playwright install chromium
npm test
```

Only the smoke tests: `npm run test:smoke`

Watch the browser in slow motion: `HEADED=1 SLOWMO=400 npm test`

## All lectures

See the [main branch](https://github.com/Animesh66/playwright-cucumber-tutorial) for the list of all 20 lectures.

## Free ebook

Get the free Playwright with Cucumber BDD ebook, with common interview questions and answers: https://learnwithanimesh.com/free-playwright-with-cucumber-ebook/
