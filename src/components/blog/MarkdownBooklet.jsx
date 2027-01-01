import { Children, useEffect, useState } from 'react'
import {
  chapterAnchor,
  findBookletTarget,
  resolveChapterHref,
  sectionAnchor,
  slugHeading,
} from './markdownBookletNavigation.mjs'
import styles from './MarkdownBooklet.module.css'

function headingText(children) {
  return Children.toArray(children).map((child) => {
    if (typeof child === 'string' || typeof child === 'number') return String(child)
    return child.props?.children ? headingText(child.props.children) : ''
  }).join('')
}

/**
 * Render trusted, build-time MDX documents as an indexed, accessible booklet.
 * Supply stable chapter IDs, their source filenames, heading metadata and the
 * imported MDX components. No fetch, runtime Markdown parser or raw HTML needed.
 * The complete booklet is initially server-rendered (and printable without JS).
 */
export function MarkdownBooklet({
  id,
  title,
  description,
  version,
  chapters,
  downloadHref,
  downloadLabel = 'Download source documents',
}) {
  const [selection, setSelection] = useState(null)
  const [readAll, setReadAll] = useState(false)
  const activeId = selection?.chapterId ?? chapters[0]?.id

  useEffect(() => {
    const syncHash = () => {
      const located = findBookletTarget(id, chapters, window.location.hash)
      setSelection((previous) => located || previous || { chapterId: chapters[0]?.id, target: null })
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    window.addEventListener('popstate', syncHash)
    return () => {
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener('popstate', syncHash)
    }
  }, [id, chapters])

  useEffect(() => {
    if (!selection?.target) return
    // Wait until React has made the chosen chapter visible before scrolling.
    const frame = window.requestAnimationFrame(() => {
      const element = document.getElementById(selection.target)
      if (element) {
        element.focus({ preventScroll: true })
        element.scrollIntoView({ block: 'start' })
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [selection])

  function navigate(event, href) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const located = findBookletTarget(id, chapters, href)
    if (!located) return
    event.preventDefault()
    if (window.location.hash !== href) window.history.pushState(window.history.state, '', href)
    setSelection(located)
  }

  function chapterLink(chapter) {
    return '#' + chapterAnchor(id, chapter.id)
  }

  const activeIndex = chapters.findIndex((chapter) => chapter.id === activeId)

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`not-prose ${styles.booklet}`}>
      <header className={styles.cover}>
        <div>
          {version && <span className={styles.version}>{version}</span>}
          <h2 id={`${id}-title`}>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {downloadHref && <a className={styles.download} href={downloadHref} download>{downloadLabel} <span aria-hidden="true">↓</span></a>}
      </header>
      <div className={styles.reader}>
        <nav className={styles.index} aria-label={`${title} contents`}>
          <div className={styles.indexHeader}>
            <strong>Contents</strong>
            {selection && (
              <button type="button" className={styles.readMode} aria-pressed={readAll} onClick={() => setReadAll((value) => !value)}>
                {readAll ? 'Chapter view' : 'Read all'}
              </button>
            )}
          </div>
          <ol className={styles.chapters}>
            {chapters.map((chapter, i) => (
              <li key={chapter.id}>
                <a href={chapterLink(chapter)} onClick={(event) => navigate(event, chapterLink(chapter))}
                   aria-current={activeId === chapter.id ? 'location' : undefined} className={styles.chapterLink}>
                  <span className={styles.chapterNumber} aria-hidden="true">{String(i).padStart(2, '0')}</span>
                  <span>{chapter.title}</span>
                </a>
                {selection && activeId === chapter.id && chapter.sections?.length > 0 && (
                  <ul className={styles.sectionIndex}>
                    {chapter.sections.map((section) => {
                      const href = '#' + sectionAnchor(id, chapter.id, section.id)
                      return <li key={section.id}><a href={href} onClick={(event) => navigate(event, href)}>{section.title}</a></li>
                    })}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <p className={styles.indexNote}>{chapters.length} documents · original Markdown</p>
        </nav>
        <div className={styles.pages}>
          {chapters.map((chapter, i) => {
            const Content = chapter.Content
            const isHidden = Boolean(selection && !readAll && chapter.id !== activeId)
            const headings = {
              h1: ({ children, ...props }) => <h3 {...props}>{children}</h3>,
              h2: ({ children, ...props }) => <p className={styles.subtitle} {...props}>{children}</p>,
              h3: ({ children, ...props }) => (
                <h4 {...props} id={sectionAnchor(id, chapter.id, slugHeading(headingText(children)))} tabIndex={-1}>{children}</h4>
              ),
              table: (props) => <div className={styles.tableScroll}><table {...props} /></div>,
              a: ({ href, children, ...props }) => {
                const local = resolveChapterHref(id, chapters, href)
                return <a {...props} href={local || href} onClick={local ? (event) => navigate(event, local) : undefined}>{children}</a>
              },
            }
            return (
              <section className={styles.chapter} id={chapterAnchor(id, chapter.id)} tabIndex={-1}
                key={chapter.id} hidden={isHidden} aria-label={chapter.title}>
                <div className={styles.folio}>Document {i + 1} of {chapters.length} <span aria-hidden="true">·</span> {version}</div>
                <div className={styles.document}><Content components={headings} /></div>
              </section>
            )
          })}
          {selection && !readAll && (
            <nav className={styles.pagination} aria-label="Booklet page navigation">
              <div>{activeIndex > 0 && <a href={chapterLink(chapters[activeIndex - 1])} onClick={(event) => navigate(event, chapterLink(chapters[activeIndex - 1]))}><span>← Previous</span><strong>{chapters[activeIndex - 1].title}</strong></a>}</div>
              <div>{activeIndex < chapters.length - 1 && <a href={chapterLink(chapters[activeIndex + 1])} onClick={(event) => navigate(event, chapterLink(chapters[activeIndex + 1]))}><span>Next →</span><strong>{chapters[activeIndex + 1].title}</strong></a>}</div>
            </nav>
          )}
        </div>
      </div>
    </section>
  )
}
