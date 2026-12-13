import { createContext, useContext, useId, useState } from 'react'

import { YouTubePlayer, youtubeWatchUrl } from './ListeningGuide'
import styles from './GameMusicFeature.module.css'

const FeaturedPlayback = createContext(null)

export function GameMusicPlayback({ children }) {
  const [activePlayer, setActivePlayer] = useState(null)

  return (
    <FeaturedPlayback.Provider value={{ activePlayer, setActivePlayer }}>
      {children}
    </FeaturedPlayback.Provider>
  )
}

function TrackPlayer({ track }) {
  const id = useId()
  const { activePlayer, setActivePlayer } = useContext(FeaturedPlayback)
  const playing = activePlayer === id
  const panelId = `${id}-media`

  return (
    <div className={styles.trackPlayer}>
      <button
        type="button"
        className={styles.playButton}
        aria-expanded={playing}
        aria-controls={panelId}
        onClick={() => setActivePlayer(playing ? null : id)}
      >
        <span aria-hidden="true" className={styles.playIcon} />
        {playing ? 'Close player' : track.action ?? `Play ${track.title}`}
      </button>
      <div id={panelId} hidden={!playing} className={styles.playerMedia}>
        {playing && (track.videoId ? (
          <YouTubePlayer {...track} />
        ) : (
          // Native controls let the reader replay the short excerpt.
          // eslint-disable-next-line jsx-a11y/media-has-caption
          <audio aria-label={track.title} src={track.src} controls autoPlay />
        ))}
      </div>
      <p className={styles.credit}>
        {track.credit}{' '}
        <a href={track.href ?? youtubeWatchUrl(track)}>
          {track.videoId ? 'Watch on YouTube' : 'Open on WiKirby'}
        </a>.
      </p>
    </div>
  )
}

export function GameMusicHero({ feature, children }) {
  const { image, track } = feature

  return (
    <header className={styles.hero}>
      <div className={styles.heroCopy}>
        {children}
        <p className={styles.heroCue}>{track.cue}</p>
        <TrackPlayer track={track} />
      </div>
      <figure className={styles.artwork}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} fetchPriority="high" />
        <figcaption>
          {image.credit}, via <a href={image.href}>{image.source}</a>.
        </figcaption>
      </figure>
    </header>
  )
}

export function GameMusicPlaylist({ title, tracks }) {
  const id = useId()
  const [selected, setSelected] = useState(0)
  const track = tracks[selected]

  return (
    <section className={`not-prose ${styles.wide} ${styles.playlist}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className={styles.playlistBody}>
        <fieldset className={styles.trackList}>
          <legend className="sr-only">Choose a recording to compare</legend>
          {tracks.map(({ title, artist }, index) => (
            <label key={title}>
              <input type="radio" name={id} checked={index === selected} onChange={() => setSelected(index)} />
              <span className={styles.trackNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span><strong>{title}</strong><small>{artist}</small></span>
            </label>
          ))}
        </fieldset>
        <div className={styles.trackDetail}>
          <div aria-live="polite">
            <h4>{track.title}</h4>
            <p>{track.cue}</p>
          </div>
          <TrackPlayer key={selected} track={track} />
        </div>
      </div>
    </section>
  )
}
