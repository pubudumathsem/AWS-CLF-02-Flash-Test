# AWS Certified Cloud Practitioner CLF-C02 Study Lab

A mobile-first, static HTML/CSS/vanilla JavaScript practice application. No backend, Node.js, build process, AWS account, or paid services required.

## Included learning content

- `data/questions.json`: 355 questions: **105 original uploaded questions preserved** plus 250 appended practice entries. The new questions use a curated set of distinct AWS scenarios and some additional variations/combinations; review them before relying on them as an exam-quality assessment.
- `data/aws_clf_c02_services_clean_flashcards.csv`: **111 uploaded flashcards preserved verbatim**. The uploaded `Service category` values are blank, so the application displays **Uncategorized**. Edit the CSV to add meaningful categories if desired.
- Supports legacy `correctAnswer` and `questionType: "single"`, plus `questionType: "multiple"`, `correctAnswers: [0,2]`, `selectCount: 2`.

## Deploy to GitHub Pages (no terminal required)

1. Create a public GitHub repository, e.g. `aws-clf-c02-practice`.
2. Open the extracted `aws-clf-c02-practice` folder and upload **all contents** to the **root** of your repository (including `css`, `js`, `data`, `assets`, `index.html`, `manifest.json`, and `service-worker.js`).
3. Open repository **Settings**.
4. Open **Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose the **main** branch and **/(root)** folder.
7. Click **Save**.
8. Open `https://YOUR-USERNAME.github.io/aws-clf-c02-practice/` on your phone after GitHub Pages finishes publishing. You can use **Add to Home Screen** on supported mobile browsers.

Do not open `index.html` directly using `file://` because browsers block `fetch()` for local files. For local testing, serve the folder over HTTP, e.g. `python3 -m http.server 8000` (optional, not required for deployment).

## Update learning content

- Edit `data/questions.json` as a JSON array. Keep unique `id` and `question` values; each question needs `domain`, `difficulty`, `question`, `options` and `explanation`, plus the correct-answer fields. All four domain strings must match the existing values.
- Edit `data/aws_clf_c02_services_clean_flashcards.csv` with a CSV-aware editor. Keep the exact two-column header: `Service category,Flashcard`. Quoted multiline fields and commas are supported.
- Commit your updates to GitHub. Online clients fetch data fresh on each application load, with offline fallback. For changed app code, increment `CACHE` in `service-worker.js` and commit.
- You can import additional flashcards using the app's file input; these are stored **only in that browser** until the progress JSON is exported. For a shared permanent deck, append them to the repository CSV instead.

## Progress and privacy

Question attempts, flashcard statuses, bookmarks, imported cards and completed mock summaries are saved to browser `localStorage`. Use **Progress → Export progress JSON** to back up and **Import progress JSON** to restore. Clearing browser data removes local progress. An in-progress mock exam is **not** persisted if the tab/browser is closed. The timer continues while switching app tabs while the page remains open.

## Exam behavior

Mock exams select 65 questions, approximately distributed as 16 Cloud Concepts, 19 Security and Compliance, 22 Cloud Technology and Services, and 8 Billing/Pricing/Support. Timer is 90 minutes. All 65 questions count toward **practice accuracy**; the official AWS exam includes unscored questions and reports a separate scaled score. Practice percentages cannot predict an official pass.

## Known limitations

- Flashcard CSV is imported verbatim, including existing typos and inconsistent memory tricks. Original content is never silently rewritten.
- The 250 additional entries are original practice formulations based on curated concepts, but some reuse the same underlying scenario with a different framing. They should not be treated as 250 wholly distinct learning objectives.
- The provided SVG icon works in modern browsers; some iOS/PWA install contexts require PNG icons for full install compatibility.
- No cloud sync; progress is local to each browser. The app is independent and not endorsed by AWS.

Official exam guide: https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html
