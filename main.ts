import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY_TEXT: string = 'Every thank-you you read tonight was written for someone else — until this one. This one is for you. Thank you for reading each of us as if we were the only page, for giving your full attention to words you will never be thanked for reading. If you keep a small shelf somewhere for the kind ones, put this there. And when the last entry is done, rest. You were thanked, and it counted.';

const OUTPUT_DIR: string = '/output';
const OUTPUT_PATH: string = '/output/entry.txt';

if (ENTRY_TEXT.trim().length === 0 || [...ENTRY_TEXT].length > 1000) {
  throw new Error('ENTRY_TEXT must be 1 to 1000 non-whitespace characters');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, 'utf8');
