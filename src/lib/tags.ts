export type Topic = { identity: string; slug: string; label: string; count: number };

// Edit these lists when a tag needs a special display name or acronym.
export const tagNames: Record<string, string> = {
  inputs: 'Inputs',
  music: 'Music',
  'an album a day': 'An Album a Day',
};
export const tagAcronyms = ['API', 'CSS', 'HTML', 'RSS', 'URL'];

const minorWords = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'per', 'the', 'to', 'via', 'yet']);
const symbols: Record<string, string> = { '+': 'plus', '#': 'sharp', '&': 'and', '@': 'at', '%': 'percent', '=': 'equals' };

export function tagIdentity(tag: string): string {
  return tag.trim().toLocaleLowerCase('en').replace(/[\s-]+/g, ' ');
}

export function tagSlug(tag: string): string {
  const identity = tagIdentity(tag);
  const ascii = identity.normalize('NFKD').replace(/\p{M}/gu, '');
  if (/[^\x00-\x7F]/.test(ascii)) {
    throw new Error(`Tag "${tag}" cannot be reliably converted to an ASCII topic URL.`);
  }
  const slug = [...ascii]
    .map(character => symbols[character] ? ` ${symbols[character]} ` : character)
    .join('')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-|-$/g, '');
  if (!slug) throw new Error(`Tag "${tag}" has an empty topic URL.`);
  return slug;
}

export function tagLabel(tag: string): string {
  const identity = tagIdentity(tag);
  if (Object.hasOwn(tagNames, identity)) return tagNames[identity];
  const words = identity.split(' ');
  const acronyms = new Map(tagAcronyms.map(acronym => [acronym.toLowerCase(), acronym]));
  return words.map((word, index) => {
    if (acronyms.has(word)) return acronyms.get(word)!;
    if (index > 0 && index < words.length - 1 && minorWords.has(word)) return word;
    return word.replace(/\p{L}/u, letter => letter.toLocaleUpperCase('en'));
  }).join(' ');
}

export function getTopics(items: { tags: string[] }[]): Topic[] {
  const topics = new Map<string, Topic>();
  const slugs = new Map<string, string>();
  for (const item of items) {
    for (const identity of new Set(item.tags.map(tagIdentity))) {
      const slug = tagSlug(identity);
      const existing = slugs.get(slug);
      if (existing && existing !== identity) {
        throw new Error(`Tags "${existing}" and "${identity}" both produce topic URL "${slug}". Rename one of them.`);
      }
      slugs.set(slug, identity);
      const topic = topics.get(identity);
      if (topic) topic.count += 1;
      else topics.set(identity, { identity, slug, label: tagLabel(identity), count: 1 });
    }
  }
  return [...topics.values()].sort((a, b) => a.label.localeCompare(b.label, 'en') || a.identity.localeCompare(b.identity, 'en'));
}

export function tagHref(basePath: string, tag: string): string {
  return `${basePath.replace(/\/$/, '')}/tags/${encodeURIComponent(tagSlug(tag))}/`;
}
