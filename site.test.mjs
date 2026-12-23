import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm, mkdir, copyFile, writeFile } from 'node:fs/promises';

import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const page = await readFile('site/index.html', 'utf8');

test('page has a title, main heading and mobile viewport', () => {
  assert.match(page, /<title>[^<]*\S[^<]*<\/title>/);
  assert.match(page, /<main>[^]*<h1>\s*[^\s<]/);
  assert.match(page, /name="viewport" content="width=device-width/);
});

test('build removes stale output and publishes only the source page', async t => {
  const cwd = await mkdtemp('.test-build-');
  t.after(() => rm(cwd, { recursive: true, force: true }));
  await mkdir(join(cwd, 'site'));
  await copyFile('site/index.html', join(cwd, 'site/index.html'));
  const dist = join(cwd, 'dist');
  await mkdir(dist);
  await writeFile(join(dist, 'stale.txt'), 'old');
  const script = fileURLToPath(new URL('./build.mjs', import.meta.url));
  execFileSync(process.execPath, [script], { cwd });
  assert.deepEqual(await readdir(dist), ['index.html']);
  assert.equal(await readFile(join(dist, 'index.html'), 'utf8'), page);
});
