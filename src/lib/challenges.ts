import greeting from '../../content/challenges/print-a-greeting/challenge.json';
import variable from '../../content/challenges/use-a-variable/challenge.json';
import choice from '../../content/challenges/make-a-choice/challenge.json';
import type { Challenge } from './types';

const challenges: Challenge[] = [greeting, variable, choice];

export function getChallenges(): Challenge[] {
  return challenges;
}

export function getChallenge(id: string): Challenge | undefined {
  return challenges.find((challenge) => challenge.id === id);
}
