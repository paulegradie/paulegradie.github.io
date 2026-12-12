const descriptions = {
  'game-music-lineage-analyses':
    'The history you can hear in video game music, from a single cue to the composers, games, and arrangements that carried it forward.',
}

export function getArticleSeriesSlug(title) {
  return title.toLowerCase().match(/[a-z0-9]+/g)?.join('-') ?? ''
}

export function orderSeriesArticles(articles) {
  return [...articles].sort((a, b) => {
    const partA = Number.isFinite(a.seriesPart) ? a.seriesPart : Infinity
    const partB = Number.isFinite(b.seriesPart) ? b.seriesPart : Infinity

    return partA === partB
      ? a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug)
      : partA - partB
  })
}

export function groupArticleSeries(articles) {
  const groups = new Map()

  for (const article of articles) {
    if (!article.series) continue
    const group = groups.get(article.series) ?? []
    group.push(article)
    groups.set(article.series, group)
  }

  return [...groups].map(([title, entries]) => {
    const slug = getArticleSeriesSlug(title)

    return {
      slug,
      title,
      description: descriptions[slug] ?? '',
      articles: orderSeriesArticles(entries),
    }
  })
}
