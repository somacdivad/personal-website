import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { getTopics, tagHref, tagIdentity, tagLabel, tagSlug } from '../src/lib/tags.ts';

test('equivalent spellings share an identity and count once per item', () => {
  const topics = getTopics([
    { tags: ['Creative-Writing', 'creative writing', 'essays'] },
    { tags: ['CREATIVE writing'] },
  ]);
  assert.equal(tagIdentity('Creative-Writing'), tagIdentity('creative writing'));
  assert.equal(topics.find(topic => topic.slug === 'creative-writing')?.count, 2);
});

test('labels use custom names, configured acronyms, and title-case minor words', () => {
  assert.equal(tagLabel('an-album-a-day'), 'An Album a Day');
  assert.equal(tagLabel('api-and-css-design'), 'API and CSS Design');
  assert.equal(tagLabel('POLITICS'), 'Politics');
  assert.equal(tagLabel('constructor'), 'Constructor');
});

test('slugs retain meaningful symbols and reject unsupported names', () => {
  assert.equal(tagSlug('C++'), 'c-plus-plus');
  assert.equal(tagSlug('C# & café'), 'c-sharp-and-cafe');
  assert.equal(tagSlug("writer's-room"), 'writers-room');
  assert.equal(tagHref('/about/reading/', 'C++'), '/about/reading/tags/c-plus-plus/');
  assert.throws(() => tagSlug('日本語'), /cannot be reliably converted/);
  assert.throws(() => tagSlug('!!!'), /empty topic URL/);
});

test('distinct identities cannot share a slug in one section', () => {
  assert.throws(() => getTopics([{ tags: ['C++', 'c-plus-plus'] }]), /both produce topic URL/);
  assert.doesNotThrow(() => getTopics([{ tags: ['Politics', 'politics'] }]));
});
