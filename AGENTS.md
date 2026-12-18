# Instructions for AI coding agents

- Keep each pull request small and focused on one change.
- Never push changes directly to `main`. Work on a new branch and open a pull request.
- Before finishing, run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run validate`.
- Explain every change in plain English in the pull request description.
- Do not add a dependency without explaining why it is needed in the pull request.
- Use British English in documentation and all text shown in the app.
- Do not commit credentials, API keys, or other secrets. Use `.env.example` for names of future settings, never real values.
- Do not run or evaluate learners' challenge code. The app does not have a code runner or AI tutor yet.
- Keep the app compatible with Expo Go; do not add packages that need a custom native development build.
- When adding a challenge, update `src/lib/challenges.ts` and run the challenge validator.
