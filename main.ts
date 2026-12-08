// ts-prompt-formula: a reusable one-shot prompt formula for clean TypeScript apps.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const formula =
  'Build [APP] for [USER] on [STACK]. You are a senior TypeScript engineer; ship it in one pass. Non-negotiables: strict mode, no any, no @ts-ignore, no non-null assertions; parse every unknown at the boundary with zod; errors are typed Results, never silent catches. First write failing tests for [CORE FLOWS], then the smallest code that passes them. Done only when you show me the output of: tsc --noEmit, eslint --max-warnings=0, vitest run, and the production build. If any gate fails, fix the root cause and rerun all four; never weaken a test or a type to pass. End with files changed, commands run, and remaining risks.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${formula}\n`, 'utf8');
console.log(`ts-prompt-formula: entry.txt written (${formula.length}/1000 characters)`);
