import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const review = "Bath: 1/5 stars, spent six weeks developing my signature scent and the staff called it a problem.";
const characterCount = Array.from(review).length;

if (characterCount < 1 || characterCount > 199) {
  throw new Error(`Review must contain 1-199 characters; got ${characterCount}.`);
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, review, 'utf8');
console.log(characterCount);
