export function slugHeading(value) {
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function chapterAnchor(bookletId, chapterId) {
  return `${bookletId}--${chapterId}`
}

export function sectionAnchor(bookletId, chapterId, sectionId) {
  return `${chapterAnchor(bookletId, chapterId)}--${sectionId}`
}

export function findBookletTarget(bookletId, chapters, hash) {
  let target
  try {
    target = decodeURIComponent(String(hash || '').replace(/^#/, ''))
  } catch {
    return null
  }
  for (const chapter of chapters) {
    const base = chapterAnchor(bookletId, chapter.id)
    if (target === base) return { chapterId: chapter.id, target }
    if (chapter.sections?.some((section) => target === sectionAnchor(bookletId, chapter.id, section.id))) {
      return { chapterId: chapter.id, target }
    }
  }
  return null
}

export function resolveChapterHref(bookletId, chapters, href = '') {
  const [path, fragment] = href.split('#', 2)
  const chapter = chapters.find((entry) => entry.source === path || `./${entry.source}` === path)
  if (!chapter) return null
  const section = chapter.sections?.find((entry) => entry.id === fragment)
  return '#' + (section
    ? sectionAnchor(bookletId, chapter.id, section.id)
    : chapterAnchor(bookletId, chapter.id))
}
