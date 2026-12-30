import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { compareReadingTopics, readingTopicDates, readingTopicVisible } from '../src/lib/reading-topic-sort.ts';

test('latest activity can come from an older session and finished dates survive a reread', () => {
  const dates = readingTopicDates([
    { status: 'reading', updated: '2026-01-01', archiveDate: undefined },
    { status: 'finished', updated: '2026-03-01', archiveDate: '2025-12-01' },
  ]);
  assert.deepEqual(dates, { updated: '2026-03-01', finished: '2025-12-01' });
});

test('date sorting hides undated works and uses title as a tie-breaker', () => {
  const entries = [
    { title: 'The Zebra', updated: '', finished: '' },
    { title: 'Beta', updated: '2026-01-01', finished: '' },
    { title: 'Alpha', updated: '2026-01-01', finished: '2025-01-01' },
  ];
  assert.deepEqual(entries.filter(entry => readingTopicVisible(entry, 'updated')).sort((a, b) => compareReadingTopics(a, b, 'updated')).map(entry => entry.title), ['Alpha', 'Beta']);
  assert.deepEqual(entries.filter(entry => readingTopicVisible(entry, 'finished')).map(entry => entry.title), ['Alpha']);
  assert.deepEqual(entries.filter(entry => readingTopicVisible(entry, 'title')).sort((a, b) => compareReadingTopics(a, b, 'title')).map(entry => entry.title), ['Alpha', 'Beta', 'The Zebra']);
});
