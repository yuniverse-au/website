/*
 * Tests the Camcorder QR frame decoder that lives inline in public/T.html.
 * Run with: npm test
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const html = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'T.html'),
  'utf8'
);
const match = html.match(/\/\* decoder:start \*\/([\s\S]*?)\/\* decoder:end \*\//);
assert.ok(match, 'decoder markers not found in public/T.html');
const readCamcorderFrame = new Function(`${match[1]}\nreturn readCamcorderFrame;`)();

const CURRENT_VERSION = 7;
function kind(url) {
  const hash = url.includes('#') ? url.slice(url.indexOf('#')) : '';
  const frame = readCamcorderFrame(hash);
  if (!frame) return 'not a code';
  if (frame.version !== CURRENT_VERSION) return 'different version';
  return frame.group ? 'group' : 'tray';
}

const cases = [
  ['Group, v7', 'https://yuniverse.au/T#0FU100NC04P0Q*0791TL1AY1W521R0IIFGRH-DTU6047R723', 'group'],
  ['Tray, v7', 'https://yuniverse.au/T#IDU100NC04P0Q*0791TL1AY1W521R0IIFGRH-DTU6047R8AX', 'tray'],
  ['Group, v6', 'https://yuniverse.au/T#V8U100NC04P0Q*0791TL1AY1W521R0IIFGRH-DTU6047RMH4', 'different version'],
  ['Bad CRC', 'https://yuniverse.au/T#0FU100NC04P0Q*0791TL1AY1W521R0IIFGRH-DTU6047R720', 'not a code'],
  ['No fragment', 'https://yuniverse.au/T', 'not a code'],
  ['Empty fragment', 'https://yuniverse.au/T#', 'not a code'],
  ['Lowercase', 'https://yuniverse.au/T#0fu100nc04p0q*0791tl1ay1w521r0iifgrh-dtu6047r723', 'not a code'],
  ['Length % 3 == 1', 'https://yuniverse.au/T#0FU100NC04P0Q*0791TL1AY1W521R0IIFGRH-DTU6047R7230', 'not a code'],
  ['Triplet over 0xFFFF', 'https://yuniverse.au/T#:::', 'not a code'],
  ['Percent-encoded', 'https://yuniverse.au/T#0FU100NC04P0Q%2A0791TL1AY1W521R0IIFGRH-DTU6047R723', 'group'],
];

let failed = 0;
for (const [name, url, expected] of cases) {
  const got = kind(url);
  const ok = got === expected;
  if (!ok) failed++;
  console.log(`${ok ? 'pass' : 'FAIL'}  ${name}: ${got}${ok ? '' : ` (expected ${expected})`}`);
}
if (failed) {
  console.error(`${failed} failed`);
  process.exit(1);
}
console.log(`all ${cases.length} passed`);
