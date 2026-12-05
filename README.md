# Lipibondhu AI (লিপিবন্ধু এআই)

**Tagline:** Every Bangla page, accessible to everyone.

Lipibondhu AI is an AI platform that turns Bangla documents into Braille-ready files, audio and screen-reader text.

## What This Prototype Is

This repository contains a **static, front-end-only clickable prototype** for **Lipibondhu AI (লিপিবন্ধু এআই)** by team **three braincells** (BRAC University, Edtech track, SDG 4.5). It demonstrates the user journeys for two roles — **Institutions** and **Blind and low-vision students** — using sample data and simulated client-side workflows.

- **No backend, database, or server code.**
- **No AI, OCR, Braille conversion engine, speech recognition, or text-to-speech.**
- **No external requests, third-party libraries, build tools, or `localStorage`.**
- All content in English and Bangla is stored in [`sample-data.js`](./sample-data.js), and all processing steps are simulated with timers.

Voice control is a planned feature, shown here as a simulated panel.

## Simulated Sign-In & Access Guard Note

- The prototype includes a simulated Log in / Sign up screen ([`auth.html`](./auth.html)) with Institution and Student role choices and demo accounts.
- **Real access control needs a backend, planned for the build phase.** The front-end demo gate in this prototype is for demonstration only and is **not secure**.
- Because the repository also provides separate direct HTML entry files (`workspace.html`, `library.html`, etc.), `sessionStorage` is used under one key (`lipibondhu_demo_session`) to store **only** `{ role, displayName }` so direct navigation across entry files keeps your demo role. Logging out clears `sessionStorage`. Emails and passwords are **never** stored, logged, or transmitted.

## Core Concept

**One upload, a person in the loop, the right outputs for each user:**

1. **One document goes in:** Upload a printed Bangla PDF once, whether textbooks, exam papers, university handouts or workplace guides.
2. **A person stays in the loop:** Staff review flagged low-confidence words before Braille conversion, and check the audio before publishing.
3. **The right outputs for each user:** Institutions receive Braille-ready files, Audio and Accessible text. Students receive audio and accessible text (never Braille).

## How to Run Locally

Because the prototype uses plain HTML, CSS, vanilla JavaScript, and relative paths with zero external requests:

1. Download or clone the repository.
2. Open `index.html` directly in any modern web browser, **or** serve the folder with any static file server.

## How to Deploy on GitHub Pages

1. Push all files in the root of this repository to GitHub.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose your default branch (e.g., `main`) and `/ (root)`, and click **Save**.

## Sourced Problem & Pricing References

- **Braille books take 3 to 4 months to publish.** — IFLA, 2019.
- **Most books have no Braille edition.** — Financial Express, 2026.
- **Volunteers have retyped pages by hand.** — Banglanews24, 2013.
- **Braille has to be written backwards to make it readable.** — CDD Braille Production Unit.
- **Pricing & unit economics sources (assumptions to be measured in the build phase):** Bikroy listing (Bangla typing, Tk 15 to 35 per page), Payscale 2026, Google Cloud pricing.

## SDG 4.5 Mapping

**SDG 4, target 4.5: equal access to education for persons with disabilities.**

- **Institutional production support:** Cuts manual preparation bottlenecks for Braille production units, NGOs, universities, schools, publishers, and employers.
- **Free student access:** Extends institution-reviewed Audio and Accessible text beyond textbooks to reference books, exam papers, university handouts, and workplace handbooks.

## Planned Architecture & Roadmap (Build Phase)

As illustrated on [`how-it-works.html`](./how-it-works.html), the planned 6-stage pipeline for the build phase is:

1. **Input** → 2. **OCR** → 3. **AI Cleanup** → 4. **Human review** → 5. **Rule-based Braille** → 6. **Audio & Accessible text** (each badged *Planned for build phase*).

**Roadmap:**
- **Dec 11 to 20:** build one working path: upload, review, Braille-ready file for institutions, audio and accessible text for students.
- **Dec 21:** Demo Day.
- **Jan to Mar 2027:** 3-month pilot with 3 partners. Then NGOs and universities, followed by schools, publishers and funders.

## What Is Simulated in This Prototype

- **Log in / Sign up & access guard:** Simulated role selection (`Institution` or `Student`), demo account fill, and UI guard blocking students from the Institution Workspace.
- **Document upload & processing:** Loads `Class9_Physics_Ch3.pdf, 24 pages` and simulates three timed steps (`Reading page`, `Cleaning text`, `Preparing review`).
- **Human-in-the-loop review:** Three sample flagged words (`দৃষ্টিপ্রতিবন্ধী`, `গুরুত্বপূর্ণ`, `প্রযুক্তি`) and illustrative Unicode Braille cell previews.
- **Outputs & downloads:** Illustrative `.brf` preview, silent simulated audio player, structured accessible text with silent screen reader preview, and simulated download toasts.
- **Publish & Impact counter:** Audio-checked toggle gates publishing to the in-memory Student Library and increments the `"Pages converted (demo)"` counter from `0` by `+24`.
- **Voice control:** Simulated command modal (`Alt+Shift+V` on desktop, floating button on mobile) with scripted `"Watch demo"` transcript and clickable commands.
- **Pilot & Contact forms:** Client-side validation with local confirmation toasts; nothing is sent.

## File Inventory

- [`index.html`](./index.html) — Landing page entry shell with hero Braille lens, outputs, Why it matters statements, and SDG 4.5 section.
- [`auth.html`](./auth.html) — Direct entry shell for simulated Log in / Sign up with Institution and Student roles.
- [`workspace.html`](./workspace.html) — Direct entry shell for the 5-step Institution Workspace (guarded for Institutions only).
- [`library.html`](./library.html) — Direct entry shell for the free Student Library (Audio and Accessible text only).
- [`pricing.html`](./pricing.html) — Direct entry shell for Pricing plans and assumptions (all figures tagged as assumptions).
- [`how-it-works.html`](./how-it-works.html) — Direct entry shell for the 6-node planned pipeline diagram, current limits, and existing landscape gap table.
- [`impact.html`](./impact.html) — Direct entry shell for pilot goals table, Today vs. Pilot goal chart, and live demo page counter.
- [`institutions.html`](./institutions.html) — Direct entry shell for customer rollout stages and validated pilot request form.
- [`about.html`](./about.html) — Direct entry shell for problem statement, SDG 4.5, roadmap, and team details (`three braincells`, BRAC University).
- [`contact.html`](./contact.html) — Direct entry shell for the validated Contact Us form and team block.
- [`styles.css`](./styles.css) — High-contrast, WCAG AA+ responsive stylesheet with safe-area support, mobile disclosures, and flexible pipeline layout.
- [`sample-data.js`](./sample-data.js) — Bilingual (English and Bangla) dictionary containing all UI copy, deck content, sample texts, and demo figures.
- [`script.js`](./script.js) — Vanilla JavaScript application controller managing routing, simulated session guard, Braille lens, audio player, and accessibility features.
- [`README.md`](./README.md) — Project documentation, sources, SDG 4.5 mapping, simulated features, and file inventory.

## The AI used for UI
### Google Antigravity
