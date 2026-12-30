import type { ReadingSession } from './reading';

export type ReadingTopicSort = 'updated' | 'finished' | 'title';
export type ReadingTopicSortData = { title: string; updated: string; finished: string };

export function readingTopicDates(sessions: Pick<ReadingSession, 'updated' | 'status' | 'archiveDate'>[]) {
  return {
    updated: sessions.map(session => session.updated ?? '').sort().at(-1) ?? '',
    finished: sessions.filter(session => session.status === 'finished').map(session => session.archiveDate ?? '').sort().at(-1) ?? '',
  };
}

export function readingTopicVisible(entry: ReadingTopicSortData, sort: ReadingTopicSort) {
  return sort === 'title' || Boolean(entry[sort]);
}

export function compareReadingTopics(a: ReadingTopicSortData, b: ReadingTopicSortData, sort: ReadingTopicSort) {
  const title = a.title.localeCompare(b.title, 'en', { numeric: true });
  return sort === 'title' ? title : b[sort].localeCompare(a[sort]) || title;
}
