# Playwright with Cucumber BDD tutorial

Code for the YouTube series [Playwright with Cucumber BDD Full Course](https://www.youtube.com/playlist?list=PLTudpKs7hY4k) on [Learn with Animesh](https://www.youtube.com/@learn_with_animesh). A beginner course in 20 lectures, with TypeScript and a real demo shop.

The `main` branch has the finished framework from the last lecture. Every lecture also has its own branch, with the project exactly as it is at the end of that lecture.

## Before you start

- Install [Node.js](https://nodejs.org) (LTS version) and Git.
- Start the demo shop that we test in this series: follow the README of [demo-front-end](https://github.com/Animesh66/demo-front-end). The shop opens on http://localhost:5173 and its API on http://localhost:3000.
- The tests use the demo user `demo@example.com` with the password `Demo@1234`. If login fails, register this user once in the shop.

## Get the code of a lecture

```bash
git clone https://github.com/Animesh66/playwright-cucumber-tutorial.git
cd playwright-cucumber-tutorial
git checkout lecture-05
```

To code along with a lecture, start from the branch of the lecture before it. For example, for lecture 6 start from `lecture-05`.

## Run the tests

```bash
npm install
npx playwright install chromium
npm test
```

Only the smoke tests: `npm run test:smoke`

Watch the browser in slow motion: `HEADED=1 SLOWMO=400 npm test`

## All lectures

| Lecture | Topic | Code | Video | Public from |
| --- | --- | --- | --- | --- |
| 1 | Introduction to BDD, Cucumber and Playwright | [`lecture-01`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-01) | [Watch](https://www.youtube.com/watch?v=OhSpt2NaXvI) | 28 Dec 2026 |
| 2 | Set up Playwright with Cucumber and TypeScript from scratch | [`lecture-02`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-02) | [Watch](https://www.youtube.com/watch?v=2F5-nfHWOd4) | 30 Dec 2026 |
| 3 | Learn Gherkin and write your first Cucumber feature file | [`lecture-03`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-03) | [Watch](https://www.youtube.com/watch?v=ohcNlgmgFSw) | 1 Jan 2027 |
| 4 | Step definitions: connect Gherkin with Playwright | [`lecture-04`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-04) | [Watch](https://www.youtube.com/watch?v=Up8FGKEVKLc) | 3 Jan 2027 |
| 5 | Cucumber hooks: Before, After, BeforeAll and AfterAll | [`lecture-05`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-05) | [Watch](https://www.youtube.com/watch?v=MLcg28idr6k) | 4 Jan 2027 |
| 6 | Custom World: share page and data between steps | [`lecture-06`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-06) | [Watch](https://www.youtube.com/watch?v=HTOhrpjYLKA) | 6 Jan 2027 |
| 7 | Playwright locators and actions in Cucumber steps | [`lecture-07`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-07) | [Watch](https://www.youtube.com/watch?v=wYwmqVUQ-yI) | 8 Jan 2027 |
| 8 | Assertions, auto waiting and timeouts without sleep | [`lecture-08`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-08) | [Watch](https://www.youtube.com/watch?v=XH2b7S4wYu4) | 10 Jan 2027 |
| 9 | Cucumber expressions and custom parameter types | [`lecture-09`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-09) | [Watch](https://www.youtube.com/watch?v=el6ZbpHBV-I) | 11 Jan 2027 |
| 10 | Scenario Outline and Examples: data driven testing | [`lecture-10`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-10) | [Watch](https://www.youtube.com/watch?v=7IrZZixwPNY) | 13 Jan 2027 |
| 11 | Data tables and doc strings in Cucumber | [`lecture-11`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-11) | [Watch](https://www.youtube.com/watch?v=oe3-StjuQVA) | 15 Jan 2027 |
| 12 | Background, Rule and how to write clean Gherkin | [`lecture-12`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-12) | [Watch](https://www.youtube.com/watch?v=vTlhY-KLo6Y) | 17 Jan 2027 |
| 13 | Cucumber tags and profiles: smoke, regression and mobile runs | [`lecture-13`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-13) | [Watch](https://www.youtube.com/watch?v=t2A1NLanYWY) | 18 Jan 2027 |
| 14 | Page Object Model with Playwright and Cucumber | [`lecture-14`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-14) | [Watch](https://www.youtube.com/watch?v=O5tGAylRCxM) | 20 Jan 2027 |
| 15 | End to end test: shopping cart, checkout and payment | [`lecture-15`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-15) | [Watch](https://www.youtube.com/watch?v=_7PNiXN0Dfc) | 22 Jan 2027 |
| 16 | Debugging: screenshots, trace viewer and config | [`lecture-16`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-16) | [Watch](https://www.youtube.com/watch?v=KiKD_bEnU1g) | 24 Jan 2027 |
| 17 | API testing with Playwright and Cucumber BDD | [`lecture-17`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-17) | [Watch](https://www.youtube.com/watch?v=vC0Bu7gHEuc) | 25 Jan 2027 |
| 18 | Hybrid tests: API login and test data for faster UI tests | [`lecture-18`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-18) | [Watch](https://www.youtube.com/watch?v=uscsKh1wdh4) | 27 Jan 2027 |
| 19 | Cucumber reports, parallel execution and retries | [`lecture-19`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-19) | [Watch](https://www.youtube.com/watch?v=j648v1hiUq0) | 29 Jan 2027 |
| 20 | GitHub Actions CI pipeline and Cucumber interview questions | [`lecture-20`](https://github.com/Animesh66/playwright-cucumber-tutorial/tree/lecture-20) | [Watch](https://www.youtube.com/watch?v=n1jhc6YeIek) | 31 Jan 2027 |

## Free ebook

Get the free Playwright with Cucumber BDD ebook, with common interview questions and answers: https://learnwithanimesh.com/free-playwright-with-cucumber-ebook/
