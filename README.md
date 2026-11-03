# Fieldnotes · Engineering Learning Lab

A living learning record for Yaswanth's path toward AI Engineer and Forward Deployed Engineer roles. Built with HTML, CSS, and JavaScript; no build step, backend, account, or API key.

## Preview locally

From this directory, run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. Use an HTTP server rather than opening index.html directly so the published progress snapshot loads correctly. Fonts are optional Google Fonts with system fallbacks; all application features work without them.

## Learning workflow

1. Open the next published lesson. Read the mechanism and limitations.
2. Attempt the exercises before asking AI to solve them.
3. Record your reasoning and open questions in the lesson notes.
4. Bring your attempt to the next mentoring session for review.
5. Update notes with corrections. Mark the lesson complete when you have worked through it.
6. Open **Study journal → Export progress**. Replace the repository's `progress.json` with the download (avoid `progress (1).json`).
7. Validate, commit, and push the learning record.

```powershell
node scripts/check.mjs
git add data.js progress.json notes exercises
git commit -m "Record learning session and review"
git push
```

Only stage files you changed. Application changes can be committed separately. Never commit credentials, internal IBM material, or confidential examples.

### What is saved where?

- **Lessons and roadmap:** `data.js`, versioned in Git.
- **Exercise solutions:** `exercises/`, versioned in Git.
- **Mentoring/session records:** `notes/`, versioned in Git.
- **Live notes and completion:** browser localStorage under `fieldnotes-progress-v1`.
- **Durable progress snapshot:** exported `progress.json`, versioned in Git.

Browser changes do **not** write to Git or automatically sync between devices. A browser without local progress loads the published snapshot. Existing local progress takes priority; use **Import snapshot** to explicitly replace it. Export before clearing site data or changing browsers. Private/incognito browsing may discard local data. Public GitHub Pages files, including committed progress and notes, are public. Do not store secrets here.

The completion percentage counts **published lessons**, not the whole curriculum. Planned modules are clearly labeled. A checkbox records self-reported study, not independently verified mastery. Practice-hour budgets are estimates that overlap and will be adjusted.

## Publish on GitHub Pages

Target repository: https://github.com/Yaswanthsai888/My_Progess

1. Push the site to the repository's `main` branch.
2. In **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. Run the **Deploy learning notebook to GitHub Pages** workflow, or push another commit.
4. The expected project URL is https://yaswanthsai888.github.io/My_Progess/ (available after successful configuration and deployment).

The workflow validates content, stages only the five site files, and publishes them. Relative URLs support GitHub project subpaths. Repository permissions or organization policies may affect Pages availability.

## Continue mentoring in a future session

Ask the mentor to read `LEARNING_PLAN.md`, `notes/`, `progress.json`, and relevant `exercises/` before choosing the next lesson. Browser-only notes are not available to the mentor: export first or paste your attempt into the conversation.

Update course content in `data.js`. Keep lesson IDs stable because they connect notes and progress. Add lessons only when their explanation, exercises, limitations, and review prompts are written. Run `node scripts/check.mjs` before committing.

## Checks

```powershell
node --check app.js
node --check data.js
node scripts/check.mjs
```

The content checker validates IDs, lesson references, quizzes, resource URLs, site assets, and the committed progress schema. Browser checks should additionally cover navigation, search, quiz feedback, local persistence, export/import, and mobile layout.

With Chrome or Edge installed on Windows, run `node scripts/browser-check.mjs` for those functional checks. It uses an isolated browser profile, serves the app under a project subpath, and saves desktop/mobile screenshots in the ignored `.local/` directory. Set `CHROME_PATH` to use another browser installation.
