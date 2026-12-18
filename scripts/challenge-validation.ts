import Ajv from 'ajv';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { Challenge } from '../src/lib/types';

export function validateChallenges(
  challengesDirectory = path.resolve(process.cwd(), 'content/challenges'),
  schemaPath = path.resolve(process.cwd(), 'content/schema/challenge.schema.json'),
): string[] {
  const schema = JSON.parse(readFileSync(schemaPath, 'utf8')) as object;
  const ajv = new Ajv({ allErrors: true });
  const validate = ajv.compile<Challenge>(schema);
  const entries = readdirSync(challengesDirectory, { withFileTypes: true });
  const folders = entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name)
    .sort();
  const errors: string[] = [];
  const seenIds = new Set<string>();

  if (folders.length === 0) {
    errors.push(`No challenge folders found in ${challengesDirectory}.`);
  }

  for (const folder of folders) {
    const challengePath = path.join(challengesDirectory, folder, 'challenge.json');
    let challenge: unknown;

    try {
      challenge = JSON.parse(readFileSync(challengePath, 'utf8')) as unknown;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      errors.push(`${folder}/challenge.json could not be read: ${message}`);
      continue;
    }

    const record = typeof challenge === 'object' && challenge !== null ? challenge : undefined;
    const id = record && 'id' in record && typeof record.id === 'string' ? record.id : undefined;

    if (id !== undefined) {
      if (folder !== id) {
        errors.push(`${folder}/challenge.json has id "${id}" but its folder is "${folder}".`);
      }

      if (seenIds.has(id)) {
        errors.push(`${folder}/challenge.json repeats the id "${id}".`);
      } else {
        seenIds.add(id);
      }
    }

    if (!validate(challenge)) {
      for (const issue of validate.errors ?? []) {
        errors.push(`${folder}/challenge.json ${issue.instancePath || '(root)'} ${issue.message}`);
      }
    }
  }

  return errors;
}
