# Architecture

Ember is a mobile-first React Native app built with Expo and TypeScript. Expo Router maps files in `app/` to screens. The app is designed to run in Expo Go; the current foundation does not need a custom native development build.

## Where things live

- `app/` contains the home challenge list, a parameterised challenge screen, the About screen, and the shared navigation layout.
- `src/components/` contains reusable interface pieces. `CodeKeyboard` supplies the extra characters a learner often needs when typing code on a phone.
- `src/lib/types.ts` describes a challenge. `src/lib/challenges.ts` statically imports the JSON catalogue so Metro can bundle it for a phone.
- `content/challenges/<id>/challenge.json` stores each challenge. `_template/` is guidance, not a challenge that the app loads.
- `content/schema/challenge.schema.json` defines the challenge file format. `scripts/` validates the files and their folder names.
- `docs/decisions/` records choices that affect the project's direction.

## Data flow

The home screen reads the static challenge catalogue from `src/lib/challenges.ts`. Selecting a challenge navigates to `/challenge/<id>`, where the matching challenge is looked up by ID. The challenge screen displays its instructions and starter code. The solution and hints are content for future learning features and are not displayed as answers in this version.

JSON cannot be discovered dynamically by Metro at runtime. When adding a challenge, add its import to the catalogue as described in `CONTRIBUTING.md`.

## Deliberate limits

There is no code execution, account system, group challenge service, or AI tutor yet. The Hint button is a placeholder. Future work should introduce those capabilities in small, reviewed steps and keep tutor guidance focused on hints rather than completed answers.
