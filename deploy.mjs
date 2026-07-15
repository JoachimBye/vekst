// Publish Vekst to GitHub Pages: bump the service-worker cache version, commit, push.
// Usage:  node deploy.mjs "beskrivelse av endringen"
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const msg = process.argv[2] || 'Oppdater Vekst';

// bump the SW cache name so installed PWAs pick up the new version on next launch
const swPath = join(here, 'sw.js');
const stamp = 'b' + new Date().toISOString().slice(0, 10).replaceAll('-', '') +
  Math.random().toString(36).slice(2, 6);
writeFileSync(swPath, readFileSync(swPath, 'utf8')
  .replace(/const CACHE = 'vekst-[^']*';/, `const CACHE = 'vekst-${stamp}';`));

const run = cmd => execSync(cmd, { cwd: here, stdio: 'inherit' });
run('git add -A');
run(`git commit -m "${msg.replaceAll('"', "'")}"`);
run('git push');
console.log('\nPushed. GitHub Pages updates in ~1 minute:');
console.log('https://joachimbye.github.io/vekst/');
