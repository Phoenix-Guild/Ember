# Contributing to Ember

Welcome! You do not need to be an experienced programmer to help. Start with a small change, ask questions, and let the automatic checks catch common mistakes.

## 1. Pick an issue

1. Open the repository's **Issues** tab.
2. Look for an issue labelled `good first issue` or ask a maintainer which issue is a good starting point.
3. Read the issue and its comments. If anything is unclear, leave a comment before starting.
4. Do not work on a large change unless a maintainer has agreed on the approach.

## 2. Ask an AI coding agent for help

Copilot, Codex, and Jules can help you make a change. Give the agent a clear task and ask it to work on a new branch. For example:

> Please work on issue #number in this repository. Read `AGENTS.md` and `CONTRIBUTING.md` first. Create a new branch; do not push to `main`. Make only the changes needed for this issue, explain them in plain English, and run lint, typecheck, tests, and challenge validation before finishing. Use British English.

Replace `#number` with the issue number. Review the agent's changes yourself: check the diff, ask questions about anything you do not understand, and do not add secrets. An AI agent can make mistakes.

## 3. Open a pull request

1. Make sure your work is on a branch other than `main`.
2. Open the repository on GitHub and choose **Compare & pull request** (or **New pull request**).
3. Select `main` as the base branch and your branch as the compare branch.
4. Fill in the pull request template. Explain what changed and how you checked it in plain English.
5. Submit the pull request and wait for the automatic checks. A maintainer will review it and may ask for changes.

## 4. Understand the automatic checks

- **Lint** looks for code-style problems and common mistakes. Read the reported file and line, fix the issue, then push another commit to your branch.
- **Typecheck** checks that TypeScript values are used consistently. Follow the error to the named file and line; ask an agent to explain it if needed.
- **Tests** check that important app behaviour and the challenge validator still work. If one fails, read the test output and fix the cause rather than removing the test.
- **Validate challenges** checks each challenge's fields, unique ID, and folder name. Compare the error with the challenge schema and the examples.

You can run these checks on your computer with `npm run lint`, `npm run typecheck`, `npm test`, and `npm run validate`. After fixing a failure, run the relevant command again. If you are stuck, post the error in your pull request and ask for help.

## Add a new challenge

1. Choose a short, lowercase ID using hyphens, such as `repeat-a-message`.
2. Copy `content/challenges/_template/` to a new folder named with that ID.
3. Use the template's commented `challenge.jsonc` as a guide. Create a `challenge.json` in your new folder using valid JSON: remove the `//` comments, then replace every example value. JSON files do not allow comments.
4. Write a clear title and description. Set the level, language, and starter code. Give hints in order, from a small nudge to a more specific clue. Do not make a hint reveal the whole answer.
5. Add a solution for maintainers and a few plain-English test descriptions. The app does not run learner code or display the solution.
6. Add a static import for the new JSON file to `src/lib/challenges.ts`. Metro needs this list of imports to bundle the challenge into the mobile app.
7. From the project root, run `npm run validate`. Fix any reported errors before continuing.
8. Run `npm run lint`, `npm run typecheck`, and `npm test`, then open a pull request with a short explanation of your challenge.
