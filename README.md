# Ember

A beginner-friendly mobile app for learning to code, built with Expo and React Native. Learners pick a short challenge and
read its instructions and starter code, with a keyboard row for the characters code needs. Group challenges and an AI
tutor are planned ([roadmap](docs/roadmap.md)) but not built yet.

## Run it

Use Node.js 26 (`.nvmrc`), then:

```sh
npm ci
npm start   # open the app in Expo Go on your phone
```

## Check a change

```sh
npm run format:check && npm run lint && npm run typecheck && npm test && npm run validate
```

CI runs the same checks. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add a challenge and open a pull request,
[docs/architecture.md](docs/architecture.md) where things live, and [AGENTS.md](AGENTS.md) the rules for AI coding agents.
