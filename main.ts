// The World Today — 28 November 2026 (make.fun news-image-20261128).
//
// The entry is one picture: a broadsheet front page summing up Saturday
// 28 November 2026, rendered from front.html into entry.png. This program
// does the only thing the grader needs: it copies that picture, byte for
// byte, to /output/entry.png. It runs with no network and writes the same
// bytes on every run.
//
// Note: /output is created with mkdirSync only — never removed or emptied
// (in the grader's container /output is the mount itself, and removing it
// fails the run).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, openSync, closeSync, fstatSync, readSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = new URL('./entry.png', import.meta.url);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, join(OUT_DIR, 'entry.png'));

// Self-check: report (on stderr) any gate limit entry.png is past, so a
// local run shows it before submission. The gate itself still decides.
const problems = checkPicture(SOURCE);
for (const line of problems) console.error(line);

function checkPicture(file: URL): string[] {
  const fd = openSync(file, 'r');
  let bytes = 0;
  let head = Buffer.alloc(0);
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const found: string[] = [];
  if (bytes > 1048576) found.push(`picture cap: entry.png is ${bytes.toLocaleString('en-US')} bytes (max 1,048,576)`);
  const size = pngSize(head);
  if (size === null) found.push('picture: entry.png is not a PNG whose size can be read from its first bytes');
  else if (size.width > 1024 || size.height > 1024) {
    found.push(`picture cap: entry.png is ${size.width}x${size.height} pixels (max 1024x1024)`);
  }
  if (found.length === 0) return [];
  return ['main.ts: copied entry.png, but the gate refuses it:', ...found.map((line) => `  ${line}`)];
}

/** Width and height from a PNG's IHDR chunk, or null when not a PNG. */
function pngSize(b: Uint8Array): { width: number; height: number } | null {
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !magic.every((v, i) => b[i] === v)) return null;
  if (String.fromCharCode(...b.subarray(12, 16)) !== 'IHDR') return null;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  return { width: u32(16), height: u32(20) };
}
