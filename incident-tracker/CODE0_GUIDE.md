# Using Code0 (CodeZero)
1. Use VS Code 1.90+. Press Ctrl+P and run `ext install frigga.code0`.
2. Open CodeZero in the Activity Bar and sign in or create a Frigga account (email code, organisation).
3. Choose a chat provider: run "CodeZero: Connect OpenRouter" (free), or use an installed CLI (Claude Code, Codex, Copilot, Cursor).
4. In this folder run: `git init && git add . && git commit -m "Initial scaffold"`
5. In CodeZero's Files view click + to add the repository, then check "Code Zero: Show Indexing Status".
6. Pick a mode: Normal (confirm each edit) or Planned (approve a plan first).

Screenshot each chat, review each diff, and commit after each task.

## Task 1: Understand the workflow (Normal mode)
Prompt: "Trace what happens when I resolve an incident, from UpdateStatus.jsx to MongoDB. List files, functions and failure responses. Do not edit."
Verify: follow the path in the code; send an invalid jump and see 409.

## Task 2: Unit tests (Test Writer)
Prompt: "Add backend/test/transitions.test.js with node:test covering every from/to pair and the reopen flag. Add a test:unit script."
Verify: run it; break one rule in transitions.js, confirm a failure, then restore.

## Task 3: Title search (Planned mode)
Prompt: "Add ?q= title search to GET /api/incidents with Zod validation (max 60 characters), escape regex characters, add a search box to IncidentFeed, and add a smoke test."
Verify: try `q=.*` and `q[$ne]=x`; the first must match literally, the second must return 400. Run npm test and npm run build.
