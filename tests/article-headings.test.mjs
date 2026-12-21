import test from 'node:test';
import assert from 'node:assert/strict';
import { getArticleHeadings } from '../src/article-headings.js';

test('article contents distinguish repeated headings and ignore code examples', () => {
  const source = ['## Round 1', 'Text', '### **Questions**', '```md', '## Not a real section', '```', '## Round 1'];
  assert.deepEqual(getArticleHeadings(source.join('\n')), [
    { id: 'section-1', level: 2, text: 'Round 1' },
    { id: 'section-3', level: 3, text: 'Questions' },
    { id: 'section-7', level: 2, text: 'Round 1' },
  ]);
});
