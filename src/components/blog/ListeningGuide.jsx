import { useId, useState } from 'react'

export function ListeningGuide({ title, tracks }) {
  const id = useId()
  const [selected, setSelected] = useState(0)
  const track = tracks[selected]

  return (
    <section aria-labelledby={id} className="not-prose surface-card my-8 rounded-2xl p-5 text-left sm:p-6">
      <h3 id={id} className="font-display text-xl font-semibold text-ink">{title}</h3>
      <label htmlFor={`${id}-track`} className="mt-4 block text-sm font-semibold text-ink">
        Choose an excerpt
      </label>
      <select
        id={`${id}-track`}
        value={selected}
        onChange={(event) => setSelected(Number(event.target.value))}
        className="mt-2 w-full rounded-lg border border-[color:var(--line)] bg-white p-2 text-sm text-ink dark:bg-slate-900"
      >
        {tracks.map(({ label }, index) => <option key={label} value={index}>{label}</option>)}
      </select>
      <p aria-live="polite" className="my-3 text-sm leading-relaxed text-muted">{track.prompt}</p>
      <audio key={track.src} aria-label={track.label} controls preload="none" className="w-full">
        <source src={track.src} type={track.src.endsWith('.mp3') ? 'audio/mpeg' : 'audio/ogg'} />
      </audio>
      <a href={track.href} className="theme-link mt-3 inline-block text-sm font-semibold">
        Open the excerpt on WiKirby
      </a>
    </section>
  )
}

export function youtubeWatchUrl({ videoId, start = 0 }) {
  return `https://www.youtube.com/watch?v=${videoId}&t=${start}s`
}

export function YouTubePlayer({ videoId, title, start = 0, end }) {
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&start=${start}${end ? `&end=${end}` : ''}`

  return (
    <iframe
      title={title}
      src={embedUrl}
      className="aspect-video w-full rounded-xl bg-slate-950"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  )
}

export function ListeningVideo({ videoId, title, start = 0, end, caption }) {
  const [playing, setPlaying] = useState(false)

  return (
    <figure className="my-8">
      {playing ? (
        <YouTubePlayer videoId={videoId} title={title} start={start} end={end} />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="surface-card w-full rounded-xl p-4 text-left font-semibold text-ink hover:underline"
        >
          Play {title}
        </button>
      )}
      <figcaption>
        {caption}{' '}
        <a href={youtubeWatchUrl({ videoId, start })}>Watch on YouTube</a>.
      </figcaption>
    </figure>
  )
}
