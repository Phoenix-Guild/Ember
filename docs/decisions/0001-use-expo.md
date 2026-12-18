# ADR 0001: Use Expo for the mobile app

- **Status:** Accepted
- **Date:** 2026-12-18

## Context

Ember is being built by a small team, most of whom are new to programming. Contributors need a straightforward way to run and test the app on their own phones. The project should avoid requiring each contributor to configure native Android or iOS build tools.

## Decision

Use Expo with React Native, TypeScript, and Expo Router. Keep the initial app compatible with Expo Go and avoid dependencies that require a custom development build.

## Consequences

- Contributors can start the app with `npx expo start` and open it in Expo Go.
- Expo provides a consistent mobile toolchain while the team learns React Native.
- Packages must be checked for Expo Go compatibility before they are added.
- If a future feature needs a native module unavailable in Expo Go, the team must discuss that trade-off in a new decision record before adopting it.
