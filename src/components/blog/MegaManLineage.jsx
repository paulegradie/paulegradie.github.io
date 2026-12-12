import { useEffect, useState } from 'react'

const search = (artist, song) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(artist + ' ' + song)
const panel = 'not-prose surface-card my-8 rounded-2xl p-5 text-left sm:p-6'
const colors = ['#638ac5','#57988a','#b49354','#927ab7']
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
 <progress className="my-3 h-2 w-full accent-teal-600" value={done.length} max={tracks.length}/>
 <ol className="divide-y divide-[color:var(--line)]">{tracks.map(([year,artist,song,prompt],i)=><li key={i} className="flex items-center gap-3 py-3">
 <input type="checkbox" className="h-5 w-5 shrink-0 accent-teal-600" aria-label={'Mark '+song+' as listened'} checked={done.includes(i)} onChange={e=>{const checked=e.target.checked;setDone(old=>checked?[...old,i]:old.filter(n=>n!==i))}}/>
 <span className="text-xs tabular-nums text-muted">{year}</span><div className="min-w-0 flex-1"><strong className="block text-ink">{song}</strong><span className="block text-sm text-muted">{artist} · {prompt}</span></div><a className="theme-link shrink-0 text-sm" href={search(artist,song)} target="_blank" rel="noreferrer">Listen ↗</a></li>)}</ol>
 <button type="button" className="theme-link mt-3 text-sm" onClick={()=>setDone([])}>Reset progress</button>
 </section>
}
function Node({title,sub,color}){return <div className="rounded-xl border p-3 text-center" style={{borderColor:color,backgroundColor:color+'15'}}><strong className="block text-ink">{title}</strong><span className="block text-xs text-muted">{sub}</span></div>}
function Arrow(){return <div aria-hidden="true" className="py-2 text-center text-xl text-muted">↓</div>}
export function MusicLineage({deep=false}){return <figure className={panel}>
 {deep && <><Node title="Blues, gospel and African-American jazz" sub="Early 20th century onward" color={colors[2]}/><Arrow/><div className="grid grid-cols-3 gap-2">{['Bebop','Soul & funk','Rock'].map(t=><Node key={t} title={t} sub="1940s–70s" color={colors[2]}/>)}</div><Arrow/><Node title="Electric jazz and jazz-rock fusion" sub="Miles Davis · Chick Corea · Weather Report" color={colors[1]}/><Arrow/></>}
 <div className="grid gap-2 sm:grid-cols-3"><Node title="Jazz fusion" sub="1970s–80s" color={colors[1]}/><Node title="Electronic pop" sub="1970s–80s" color={colors[3]}/><Node title="Rock & anime" sub="1970s–80s" color={colors[2]}/></div><Arrow/>
 <Node title="Japanese fusion & sophisticated pop" sub="T-Square · Casiopea · YMO · City pop" color={colors[1]}/><Arrow/>
 <Node title="Capcom’s musical language" sub="Mega Man 1–4 (1987–1991)" color={colors[0]}/><Arrow/><Node title="Mega Man 5 (1992)" sub="Mari Yamaguchi" color={colors[0]}/><Arrow/><Node title="Later retro-electronic music" sub="Chiptune · Synthwave · Bitpop (overlapping aesthetics)" color={colors[3]}/>
 <figcaption className="mt-4 text-sm text-muted">Conceptual genealogy, not a proven chain of direct influences on Yamaguchi personally. Chiptune also existed before 1992.</figcaption></figure>}
const chords=[['C major',[0,4,7],'Bright, stable'],['Cmaj7',[0,4,7,11],'Dreamy, bittersweet'],['Cmaj9',[0,4,7,11,14],'Expansive'],['Cm9',[0,3,7,10,14],'Melancholic']]
export function HarmonyFigures(){return <>
 <figure className={panel}><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{['Am7','Fmaj7','G','Em7'].map((c,i)=><div key={c} className="text-center"><Node title={c} sub={['i7','VImaj7','VII','v7'][i]} color={colors[i]}/><p className="mt-2 text-sm text-muted">{['Longing','Warmth','Momentum','Reflection'][i]}</p></div>)}</div><div className="mt-2 text-center text-muted">↶ repeat</div><figcaption className="text-sm text-muted">Illustrative A minor loop, not a transcription; emotional labels are subjective.</figcaption></figure>
 <figure className={panel}>{chords.map(([name,notes,desc])=><div key={name} className="mb-5"><div className="mb-2 flex flex-wrap justify-between gap-2"><strong className="text-ink">{name}</strong><span className="text-sm text-muted">{desc}</span></div><svg viewBox="0 0 320 66" className="w-full" role="img" aria-label={name+' highlighted piano keys'}>{[0,2,4,5,7,9,11,12,14,16].map((n,i)=><rect key={n} x={i*32+1} y="1" width="30" height="64" rx="2" fill={notes.includes(n)?colors[0]:'#fafafa'} stroke="#888"/>)}{[[1,32],[3,64],[6,128],[8,160],[10,192],[13,256],[15,288]].map(([n,x])=><rect key={n} x={x-10} y="1" width="20" height="39" rx="2" fill={notes.includes(n)?colors[0]:'#222'} stroke="#555"/>)}</svg></div>)}<figcaption className="text-sm text-muted">Adding sevenths and ninths changes the harmonic color. The NES can imply these notes over time.</figcaption></figure>
 <figure className={panel}><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[['Cmaj7','Major third','Warm'],['Am7','Perfect fifth','Wistful'],['Fmaj7','Major seventh','Dreamlike'],['Dm9','Major ninth','Unresolved']].map(([c,r,m],i)=><div key={c} className="text-center"><div className="mb-2 text-lg font-bold text-ink">E</div><Node title={c} sub={r} color={colors[i]}/><span className="text-sm text-muted">{m}</span></div>)}</div><figcaption className="mt-3 text-sm text-muted">The melody remains on E while the harmony changes its function.</figcaption></figure></>}
const waves=[['Pulse 1','Lead melody','M0 26 V6 H15 V26 H30 V6 H45 V26 H60 V6 H75 V26 H90 V6 H105 V26 H120'],['Pulse 2','Harmony, counterpoint, echo','M0 26 V6 H7 V26 H30 V6 H37 V26 H60 V6 H67 V26 H90 V6 H97 V26 H120'],['Triangle','Bassline','M0 26 L15 6 L30 26 L45 6 L60 26 L75 6 L90 26 L105 6 L120 26'],['Noise','Percussion','M0 10 L5 29 L10 8 L15 17 L20 4 L25 28 L30 9 L35 25 L40 5 L45 29 L50 16 L55 3 L60 29 L65 9 L70 16 L75 23 L80 5 L85 27 L90 8 L95 25 L100 12 L105 29 L110 4 L115 25 L120 13'],['DMC','Sample playback','M0 27 H8 V17 H16 V5 H24 V10 H32 V21 H40 V28 H48 V20 H56 V8 H64 V12 H72 V22 H80 V26 H88 V16 H96 V22 H104 V28 H112 V18 H120']]
export function NesWaveforms(){return <figure className={panel}><h3 className="text-xl font-semibold text-ink">Inside the NES sound engine</h3><p className="mb-4 text-sm text-muted">Ricoh 2A03 audio processing unit</p>{waves.map(([name,role,path],i)=><div key={name} className="grid grid-cols-[5rem_1fr] items-center gap-3 py-2 sm:grid-cols-[7rem_7rem_1fr]"><div><strong className="block text-ink">{name}</strong><span className="text-xs text-muted">Channel {i+1}</span></div><svg viewBox="0 0 120 32" className="w-full max-w-36" aria-hidden="true"><path d={path} stroke={colors[i%4]} strokeWidth="2" fill="none"/></svg><span className="col-start-2 text-sm text-muted sm:col-start-auto">{role}</span></div>)}<figcaption className="mt-3 text-sm text-muted">Schematic waveforms and typical roles, not captured game audio.</figcaption></figure>}
export function AlbumListening({entries}){return <div className={panel}>{entries.map(([year,artist,song,album,description])=><div key={song} className="flex gap-4 border-b border-[color:var(--line)] py-4 last:border-0"><div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[color:var(--line)] text-xl text-muted">♫</div><div><strong className="text-ink">{artist} — {song} ({year})</strong><p className="text-sm italic text-muted">{album}</p><p className="my-2 text-sm text-muted">{description}</p><a className="theme-link text-sm" href={search(artist,song)}>Listen on YouTube ↗</a></div></div>)}</div>}
