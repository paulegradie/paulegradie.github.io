import { useEffect, useState } from 'react'

import styles from './GameMusicFeature.module.css'

const search = (artist, song) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(artist + ' ' + song)
const panel = `not-prose surface-card ${styles.referenceList} my-8 rounded-xl p-5 text-left sm:p-6`
const diagram = `not-prose ${styles.wide} ${styles.diagram}`
const tracks = [
 ['1970','Miles Davis','Bitches Brew','Electric jazz revolution'],
 ['1973','Herbie Hancock','Chameleon','Funk and synthesis'],
 ['1976','Return to Forever','Medieval Overture','Intricate melodic jazz-rock'],
 ['1977','Lee Ritenour','Captain Fingers','Melody-oriented instrumental fusion'],
 ['1979','Yellow Magic Orchestra','Rydeen','Electronic melodic expression'],
 ['1979','Casiopea','Asayake','Japanese fusion takes shape'],
 ['1979','Masayoshi Takanaka','Blue Lagoon','Bright instrumental pop'],
 ['1982','Mezzoforte','Garden Party','A documented Mega Man influence'],
 ['1985','The Square','Omens of Love','Heroic and emotional melodic fusion'],
 ['1986','The Square','Takarajima','Refined melodic writing'],
 ['1987','Toshiki Kadomatsu','Sea Line','Mature Japanese fusion'],
 ['1987','Manami Matsumae','Mega Man OST','Birth of the franchise sound'],
 ['1988','Takashi Tateishi','Mega Man 2 OST','Band-oriented chiptune'],
 ['1990','Yasuaki Fujita and Harumi Fujita','Mega Man 3 OST','Further evolution'],
 ['1991','Minae Fujii','Mega Man 4 OST','Development of the classic sound'],
 ['1992','Mari Yamaguchi','Mega Man 5 OST','The destination']
]
export function RoadToMegaMan() {
 const [done,setDone]=useState([])
 const [ready,setReady]=useState(false)
 useEffect(()=>{try { const saved=JSON.parse(localStorage.getItem('mega-man-5-listening-v1') || '[]'); if(Array.isArray(saved))setDone(saved.filter(n=>Number.isInteger(n)&&n>=0&&n<tracks.length)) }catch{} setReady(true)},[])
 useEffect(()=>{if(ready)try{localStorage.setItem('mega-man-5-listening-v1',JSON.stringify(done))}catch{}},[done,ready])
 return <section className={panel} aria-label="The road to Mega Man 5">
 <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-semibold text-ink">The road to Mega Man 5</h3><span aria-live="polite" className="text-sm text-muted">{done.length} of {tracks.length} listened</span></div>
 <progress className="my-3 h-2 w-full" aria-label="Listening progress" value={done.length} max={tracks.length}/>
 <ol className="divide-y divide-[color:var(--line)]">{tracks.map(([year,artist,song,prompt],i)=><li key={i} className="flex items-center gap-3 py-3">
 <input type="checkbox" className="h-5 w-5 shrink-0 accent-[color:var(--feature-link)]" aria-label={'Mark '+song+' as listened'} checked={done.includes(i)} onChange={e=>{const checked=e.target.checked;setDone(old=>checked?[...old,i]:old.filter(n=>n!==i))}}/>
 <span className={styles.referenceYear}>{year}</span><div className="min-w-0 flex-1"><strong className="block text-ink">{song}</strong><span className="block text-sm text-muted">{artist} · {prompt}</span></div><a className="theme-link shrink-0 text-sm" href={search(artist,song)} target="_blank" rel="noreferrer">Listen ↗</a></li>)}</ol>
 <button type="button" className="theme-link mt-3 text-sm" onClick={()=>setDone([])}>Reset progress</button>
 </section>
}
const routes = [
  {
    name: 'Jazz, funk & fusion',
    roots: 'Blues, gospel and African American jazz. Bebop, soul and funk helped shape electric jazz and jazz-rock.',
    examples: 'Miles Davis, Chick Corea and Weather Report → Casiopea and The Square',
    listenFor: 'An active bass and moving chords under a melody you can sing.',
  },
  {
    name: 'Electronic pop',
    roots: 'Japanese technopop and sophisticated instrumental pop in the 1970s and ’80s.',
    examples: 'Yellow Magic Orchestra and city pop',
    listenFor: 'Bright synthetic attacks and short, repeating figures.',
  },
  {
    name: 'Rock & anime',
    roots: 'Rock and anime theme music of the 1970s and ’80s.',
    examples: 'Guitar-driven themes and concise screen cues',
    listenFor: 'A heroic hook that establishes a scene quickly.',
  },
]

export function MusicLineage() {
  return (
    <figure className={diagram}>
      <h3>Three routes into the sound</h3>
      <ul className={styles.mapLegend} aria-label="Line styles">
        <li><span aria-hidden="true" /> Documented game chronology</li>
        <li><span aria-hidden="true" /> Musical comparisons</li>
      </ul>
      <ol className={styles.mapRoutes} aria-label="Musical traditions compared in the article">
        {routes.map(({ name, roots, examples, listenFor }) => (
          <li key={name}>
            <h4>{name}</h4>
            <p>{roots}</p>
            <p className={styles.routeExamples}>{examples}</p>
            <p>{listenFor}</p>
          </li>
        ))}
      </ol>
      <div className={styles.mapJoin} aria-hidden="true" />
      <ol className={styles.mapTimeline} aria-label="Capcom game chronology">
        <li>
          <span>1987–1991</span>
          <strong>Mega Man 1–4</strong>
          <p>Capcom’s earlier scores establish the series’ musical vocabulary.</p>
        </li>
        <li className={styles.mapDestination}>
          <span>1992</span>
          <strong>Mega Man 5</strong>
          <p>Mari Yamaguchi · memorable lead, active accompaniment, compact form</p>
        </li>
      </ol>
      <div className={styles.mapAfter}>
        <strong>Later retro-electronic echoes</strong>
        <p>Synthwave, bitpop and later chiptune share some of its aesthetic. Chiptune already existed before 1992.</p>
      </div>
      <figcaption className={styles.diagramCaption}>
        The colored routes mark audible similarities. Yamaguchi’s personal listening and direct influences are undocumented here.
      </figcaption>
    </figure>
  )
}

const chordLoop = [
  ['Am7', 'i7', 'Longing'],
  ['Fmaj7', 'VImaj7', 'Warmth'],
  ['G', 'VII', 'Momentum'],
  ['Em7', 'v7', 'Reflection'],
]

const keyboardChords = [
  ['C major', [0, 4, 7], 'Bright, stable', 'C, E, G'],
  ['Cmaj7', [0, 4, 7, 11], 'Dreamy, bittersweet', 'C, E, G, B'],
  ['Cmaj9', [0, 4, 7, 11, 14], 'Expansive', 'C, E, G, B, D'],
  ['Cm9', [0, 3, 7, 10, 14], 'Melancholic', 'C, E♭, G, B♭, D'],
]

const heldMelody = [
  ['Cmaj7', 'Major third', 'Warm'],
  ['Am7', 'Perfect fifth', 'Wistful'],
  ['Fmaj7', 'Major seventh', 'Dreamlike'],
  ['Dm9', 'Major ninth', 'Unresolved'],
]

const whiteKeys = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
const blackKeys = [[1, 32], [3, 64], [6, 128], [8, 160], [10, 192], [13, 256], [15, 288]]

function PianoKeys({ notes }) {
  const fill = (note, fallback) => {
    if (!notes.includes(note)) return fallback
    return note >= 10 ? 'var(--game-action)' : 'var(--game-line)'
  }

  return (
    <svg viewBox="0 0 320 60" className="w-full" aria-hidden="true">
      {whiteKeys.map((note, index) => (
        <g key={note}>
          <rect x={index * 32 + 1} y="1" width="30" height="58" rx="2" fill={fill(note, '#f1ecdf')} />
          {notes.includes(note) && <circle cx={index * 32 + 16} cy="48" r="3" fill="var(--game-night)" />}
        </g>
      ))}
      {blackKeys.map(([note, x]) => (
        <g key={note}>
          <rect x={x - 9} y="1" width="18" height="35" rx="1" fill={fill(note, '#17223d')} stroke="#17223d" />
          {notes.includes(note) && <circle cx={x} cy="26" r="3" fill="var(--game-night)" />}
        </g>
      ))}
    </svg>
  )
}

function ChordCards({ chords, melody }) {
  return (
    <ol className={styles.chordGrid}>
      {chords.map(([chord, role, feeling]) => (
        <li key={chord}>
          {melody && <span className={styles.heldNote}>Melody {melody}</span>}
          <strong>{chord}</strong>
          <span>{role}</span>
          <small>{feeling}</small>
        </li>
      ))}
    </ol>
  )
}

export function HarmonyFigures() {
  return (
    <>
      <figure className={diagram}>
        <h3>Four chords in A minor</h3>
        <ChordCards chords={chordLoop} />
        <figcaption className={styles.diagramCaption}>
          Repeat from Am7. This loop illustrates a harmonic idea, with subjective descriptions of how each chord feels.
        </figcaption>
      </figure>
      <figure className={diagram}>
        <h3>What the extra notes do</h3>
        <ul className={styles.keyLegend}>
          <li><span aria-hidden="true" /> Triad notes</li>
          <li><span aria-hidden="true" /> Sevenths and ninths</li>
        </ul>
        <ul className={styles.keyboardGrid}>
          {keyboardChords.map(([name, notes, description, pitches]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{description} · {pitches}</span>
              <PianoKeys notes={notes} />
            </li>
          ))}
        </ul>
        <figcaption className={styles.diagramCaption}>
          Adding sevenths and ninths changes the chord’s color. The NES can imply these notes over time.
        </figcaption>
      </figure>
      <figure className={diagram}>
        <h3>Same note, different harmony</h3>
        <ChordCards chords={heldMelody} melody="E" />
        <figcaption className={styles.diagramCaption}>
          The melody remains on E while the harmony changes its function.
        </figcaption>
      </figure>
    </>
  )
}

const waves = [
  {
    name: 'Pulse 1', role: 'Lead melody', color: 'var(--game-line)',
    description: 'A sharp enough edge to read through the mix.',
    path: 'M0 26 V6 H15 V26 H30 V6 H45 V26 H60 V6 H75 V26 H90 V6 H105 V26 H120',
  },
  {
    name: 'Pulse 2', role: 'Harmony, counterpoint or echo', color: '#99b9ff',
    description: 'An answer, another harmony note, or an arpeggio.',
    path: 'M0 26 V6 H7 V26 H30 V6 H37 V26 H60 V6 H67 V26 H90 V6 H97 V26 H120',
  },
  {
    name: 'Triangle', role: 'Bassline', color: '#cdafff',
    description: 'A separate low line that can redirect the harmony.',
    path: 'M0 26 L15 6 L30 26 L45 6 L60 26 L75 6 L90 26 L105 6 L120 26',
  },
  {
    name: 'Noise', role: 'Percussion', color: 'var(--game-action)',
    description: 'Percussive attacks and rhythmic definition.',
    path: 'M0 10 L5 29 L10 8 L15 17 L20 4 L25 28 L30 9 L35 25 L40 5 L45 29 L50 16 L55 3 L60 29 L65 9 L70 16 L75 23 L80 5 L85 27 L90 8 L95 25 L100 12 L105 29 L110 4 L115 25 L120 13',
  },
  {
    name: 'DMC', role: 'Sample playback', color: '#f8ac96',
    description: 'Sample playback available to the sound driver.',
    path: 'M0 27 H8 V17 H16 V5 H24 V10 H32 V21 H40 V28 H48 V20 H56 V8 H64 V12 H72 V22 H80 V26 H88 V16 H96 V22 H104 V28 H112 V18 H120',
  },
]

export function NesWaveforms() {
  return (
    <figure className={diagram}>
      <h3>Inside the NES sound engine</h3>
      <p className={styles.diagramCaption}>Ricoh 2A03 audio processing unit</p>
      <dl className={styles.waveList}>
        {waves.map(({ name, role, description, path, color }) => (
          <div key={name} style={{ '--wave-color': color }}>
            <dt>{name}</dt>
            <dd>
              <svg viewBox="0 0 120 32" aria-hidden="true">
                <path d={path} stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              <span><strong>{role}</strong>{description}</span>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className={styles.diagramCaption}>
        Schematic waveforms and typical scoring roles. This figure explains the hardware. The roles can change during a piece.
      </figcaption>
    </figure>
  )
}

export function AlbumListening({ entries }) {
  return (
    <ul className={panel}>
      {entries.map(([year, artist, song, album, description]) => (
        <li key={song} className="border-b border-[color:var(--line)] py-4 first:pt-0 last:border-0 last:pb-0">
          <p className={styles.referenceYear}>{year} · {artist}</p>
          <strong className="mt-1 block text-ink">{song}</strong>
          <p className="text-sm italic text-muted">{album}</p>
          <p className="my-2 text-sm text-muted">{description}</p>
          <a href={search(artist, song)} className="text-sm">Listen on YouTube ↗</a>
        </li>
      ))}
    </ul>
  )
}
