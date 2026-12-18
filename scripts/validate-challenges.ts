import { validateChallenges } from './challenge-validation';

const errors = validateChallenges();

if (errors.length > 0) {
  console.error('Challenge validation failed:');
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log('All challenges are valid.');
}
