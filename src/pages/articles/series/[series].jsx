import Head from 'next/head'
import Link from 'next/link'

import gameMusicStyles from '@/components/blog/GameMusicFeature.module.css'
import { gameMusicFeatures } from '@/lib/gameMusicFeatures'
import { SimpleLayout } from '@/components/SimpleLayout'
import { groupArticleSeries } from '@/lib/articleSeries'
import { getArticlesProps } from '@/lib/getArticlesProps'
import { formatDate } from '@/lib/formatDate'

export default function SeriesPage({ series }) {
  const intro = series.description || `Read the articles in ${series.title} in order.`

  return (
    <>
      <Head>
        <title>{series.title} - Paul Gradie</title>
        <meta name="description" content={intro} />
      </Head>
      <SimpleLayout title={series.title} intro={intro}>
        <Link className="theme-link text-sm font-semibold" href="/articles#series">
          Browse all series
        </Link>
        <ol className="mt-6 max-w-3xl space-y-4">
          {series.articles.map((article) => {
            const art = gameMusicFeatures[article.gameMusicTheme]?.image

            return (
              <li
                key={article.slug}
                className={`surface-card rounded-2xl p-5 sm:p-6 ${art ? gameMusicStyles.seriesCard : ''}`}
                data-game-music={art ? article.gameMusicTheme : undefined}
              >
                <div className={art ? gameMusicStyles.seriesCardArt : undefined}>
                  {art && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={art.src} alt="" width={art.width} height={art.height} loading="lazy" />
                  )}
                  <div>
                    <div className="eyebrow-label flex flex-wrap gap-x-3">
                      {Number.isFinite(article.seriesPart) && <span>Part {article.seriesPart}</span>}
                      <time dateTime={article.date}>{formatDate(article.date)}</time>
                    </div>
                    <h2 className="mt-2 font-display text-2xl text-ink">
                      <Link className="theme-link" href={`/articles/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{article.description}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </SimpleLayout>
    </>
  )
}

export async function getStaticPaths() {
  const { props } = await getArticlesProps()

  return {
    paths: groupArticleSeries(props.articles).map(({ slug }) => ({ params: { series: slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const { props } = await getArticlesProps()
  const series = groupArticleSeries(props.articles).find(({ slug }) => slug === params.series)

  return series ? { props: { series } } : { notFound: true }
}
