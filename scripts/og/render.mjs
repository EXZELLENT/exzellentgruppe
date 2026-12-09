// Renders scripts/og/og.html to public/og.png with a locally installed Chrome (headless).
// Usage: node scripts/og/render.mjs   (set CHROME=/path/to/chrome if it is not found)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const candidates = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error('Chrome not found; set CHROME=/path/to/chrome');
const out = resolve(here, '../../public/og.png');
execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--allow-file-access-from-files', '--virtual-time-budget=3000',
  '--window-size=1200,630', `--screenshot=${out}`, pathToFileURL(resolve(here, 'og.html')).href,
], { stdio: 'inherit' });
console.log('wrote', out);
