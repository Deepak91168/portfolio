import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { parseContent } from '../src/parse-content.js';

const expectedInterviewSlugs = [
  'iit-delhi-interview-experience-cse-2025-summer',
  'iit-delhi-interview-experience-cse-2025-winter',
  'iit-delhi-interview-experience-sit-2025-winter',
];

test('all original interview experiences retain their exact Markdown bodies and routes', async () => {
  const slugs = [];
  for (const file of await readdir('content/posts')) {
    const path = `content/posts/${file}`;
    const raw = await readFile(path, 'utf8');
    const article = parseContent(raw, path);
    assert.equal(article.type, 'posts');
    assert.ok(article.title.startsWith('Interview Experience:'));
    assert.equal(article.body, raw.slice(raw.indexOf('\n+++', 4) + 5));
    assert.ok(article.minutes > 0);
    slugs.push(article.slug);
    for (const [, image] of article.body.matchAll(/!\[[^\]]*\]\(\/portfolio\/([^)]*)\)/g)) {
      await access(`static/${image}`);
    }
  }
  assert.deepEqual(slugs.sort(), expectedInterviewSlugs.sort());
});

test('project routes are unique and contain the existing detailed write-ups', async () => {
  const slugs = new Set();
  for (const file of await readdir('content/projects')) {
    const path = `content/projects/${file}`;
    const article = parseContent(await readFile(path, 'utf8'), path);
    assert.equal(article.type, 'projects');
    assert.ok(article.body.includes('## Overview'));
    assert.match(article.body, /^## Problem$/m, `Missing problem statement: ${path}`);
    assert.match(article.body, /^## My contributions$/m, `Missing contributions: ${path}`);
    assert.ok(!slugs.has(article.slug));
    slugs.add(article.slug);
  }
  assert.deepEqual([...slugs].sort(), ['btech-major-project-nit-hamirpur', 'stdlib-opensource-contributions', 'vca-monitoring', 'vpn-traffic-research']);
});
