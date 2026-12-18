import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { getChallenge, getChallenges } from '../src/lib/challenges';
import { validateChallenges } from '../scripts/challenge-validation';

describe('challenge catalogue', () => {
  it('loads the three beginner challenges with unique IDs', () => {
    const challenges = getChallenges();
    const ids = challenges.map((challenge) => challenge.id);

    expect(challenges).toHaveLength(3);
    expect(new Set(ids).size).toBe(ids.length);
    expect(challenges.every((challenge) => challenge.level === 'beginner')).toBe(true);
  });

  it('finds a challenge by ID', () => {
    expect(getChallenge('print-a-greeting')?.title).toBe('Print a greeting');
    expect(getChallenge('missing-challenge')).toBeUndefined();
  });

  it('runs the challenge validator against the repository catalogue', () => {
    expect(validateChallenges()).toEqual([]);
  });

  it('reports challenge IDs that do not match their folder names', () => {
    const temporaryRoot = mkdtempSync(path.join(os.tmpdir(), 'ember-challenge-validation-'));
    const challengesDirectory = path.join(temporaryRoot, 'challenges');
    const challengeFolder = path.join(challengesDirectory, 'wrong-folder');

    try {
      mkdirSync(challengeFolder, { recursive: true });
      writeFileSync(
        path.join(challengeFolder, 'challenge.json'),
        JSON.stringify({
          id: 'expected-folder',
          title: 'A valid title',
          level: 'beginner',
          language: 'Python',
          description: 'A valid description.',
          starterCode: '',
          hints: ['A helpful hint.'],
          solution: 'print("Hello")',
          tests: ['Displays a greeting.'],
        }),
      );

      expect(
        validateChallenges(
          challengesDirectory,
          path.resolve(process.cwd(), 'content/schema/challenge.schema.json'),
        ),
      ).toContain(
        'wrong-folder/challenge.json has id "expected-folder" but its folder is "wrong-folder".',
      );
    } finally {
      rmSync(temporaryRoot, { recursive: true, force: true });
    }
  });
});
