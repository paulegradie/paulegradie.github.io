import test from 'node:test'
import assert from 'node:assert/strict'
import { chapterAnchor, sectionAnchor, slugHeading, findBookletTarget, resolveChapterHref } from '../src/components/blog/markdownBookletNavigation.mjs'

const chapters = [
  { id: 'intro', source: '00-README.md', sections: [] },
  { id: 'charter', source: '01-Founding-Charter.md', sections: [{ id: 'article-c1-establishment-and-purpose' }] },
]
test('stable unique URLs for chapter and article', () => {
  assert.equal(slugHeading('Article C1 — Establishment and purpose'), 'article-c1-establishment-and-purpose')
  const chapter = chapterAnchor('book', 'charter')
  const section = sectionAnchor('book', 'charter', chapters[1].sections[0].id)
  assert.deepEqual(findBookletTarget('book', chapters, '#' + chapter), { chapterId: 'charter', target: chapter })
  assert.deepEqual(findBookletTarget('book', chapters, '#' + section), { chapterId: 'charter', target: section })
})
test('reject unrelated and malformed hashes', () => {
  assert.equal(findBookletTarget('book', chapters, '#other--charter'), null)
  assert.equal(findBookletTarget('book', chapters, '#book--charter--missing'), null)
  assert.equal(findBookletTarget('book', chapters, '#%E0%A4%A'), null)
})
test('relative source-document links stay inside the booklet; external links untouched', () => {
  assert.equal(resolveChapterHref('book', chapters, '01-Founding-Charter.md'), '#book--charter')
  assert.equal(resolveChapterHref('book', chapters, './01-Founding-Charter.md#article-c1-establishment-and-purpose'), '#book--charter--article-c1-establishment-and-purpose')
  assert.equal(resolveChapterHref('book', chapters, 'https://example.org/01-Founding-Charter.md'), null)
})
