import styles from './AiBiFigures.module.css'

function Figure({ title, children, caption }) {
  return (
    <figure className={`not-prose ${styles.figure}`}>
      <h3 className={styles.title}>{title}</h3>
      {children}
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  )
}

export function IntelligenceRelationship() {
  return (
    <Figure title="Intelligence is not the same as authority" caption="A proposed relationship, not a prediction of how every AI system will behave. Both sides contribute to reasoning; the human retains the ability to revise the purpose and withdraw authority.">
      <div className={styles.relationship}>
        <div className={`${styles.entity} ${styles.bi}`}>
          <span className={styles.monogram} aria-hidden="true">BI</span>
          <div><strong>Biological intelligence</strong><p>Values, desires and lived experience</p><span className={styles.role}>Chooses and revises the ends</span></div>
        </div>
        <div className={styles.exchange}>
          <div className={styles.exchangeDown}><span className={styles.exchangeArrow} aria-hidden="true" /><div><strong>Direction</strong><p>Goals · constraints · permission</p></div></div>
          <div className={styles.exchangeUp}><span className={styles.exchangeArrow} aria-hidden="true" /><div><strong>Feedback</strong><p>Discovery · advice · outcomes</p></div></div>
        </div>
        <div className={`${styles.entity} ${styles.ai}`}>
          <span className={styles.monogram} aria-hidden="true">AI</span>
          <div><strong>Artificial intelligence</strong><p>Reasoning, planning and delegated action</p><span className={styles.role}>Expands the means</span></div>
        </div>
      </div>
    </Figure>
  )
}

const steps = [
  ['Human', 'Choose a purpose', 'Establish what matters and the limits of the task.'],
  ['AI', 'Explore and plan', 'Refine the problem, propose options and surface trade-offs.'],
  ['AI', 'Execute and report', 'Act within permissions; return results and evidence.'],
  ['Human', 'Evaluate and intervene', 'Accept, challenge, redirect or stop.'],
]

export function HumanControlLoop() {
  return (
    <Figure title="The human-directed feedback loop" caption="Operational autonomy is compatible with human authority only when feedback, review and intervention remain meaningful. The return path is essential: the objective is revisable.">
      <div className={styles.loop}>
        <ol className={styles.steps}>
          {steps.map(([actor, heading, description], i) => (
            <li key={heading} className={actor === 'Human' ? styles.humanStep : styles.machineStep}>
              <span className={styles.stepNumber}>{i+1}</span>
              <div><span className={styles.actor}>{actor}</span><strong>{heading}</strong><p>{description}</p></div>
            </li>
          ))}
        </ol>
        <div className={styles.returnPath} aria-label="Return to step one with a revised purpose, or stop">
          <span>Revise purpose<br />or stop</span>
        </div>
      </div>
    </Figure>
  )
}

export function ProductivityEvidence() {
  return (
    <Figure title="Better execution does not guarantee better decisions" caption="Two different studies and two different metrics; the scales are intentionally separate. These results describe particular tasks and AI systems, not general intelligence.">
      <div className={styles.evidenceGrid}>
        <section className={styles.study} aria-label="Customer support study">
          <p className={styles.studyLabel}>Customer support · 2025</p>
          <div className={`${styles.metric} ${styles.positive}`}>+15%<span>issues resolved per hour, on average</span></div>
          <div className={styles.bars} role="img" aria-label="Productivity index: baseline 100, with AI 115, on a scale from 0 to 120">
            <div><span>Baseline</span><div className={styles.barTrack}><div className={styles.baselineBar} style={{width: '83.333%'}} /></div><b>100</b></div>
            <div><span>With AI</span><div className={styles.barTrack}><div className={styles.gainBar} style={{width: '95.833%'}} /></div><b>115</b></div>
            <div className={styles.scale}><span /><div><span>0</span><span>60</span><span>120</span></div><span /></div>
          </div>
          <p className={styles.studyNote}>5,172 agents · Index, baseline = 100</p>
          <a href="https://www.gsb.stanford.edu/faculty-research/publications/generative-ai-work">Brynjolfsson, Li &amp; Raymond (2025)</a>
        </section>
        <section className={styles.study} aria-label="Consulting study">
          <p className={styles.studyLabel}>Consulting · 2023</p>
          <div className={`${styles.metric} ${styles.negative}`}>−19 pp<span>probability of a correct answer on a task outside the model’s capabilities</span></div>
          <div className={styles.deltaChart} role="img" aria-label="Change in probability of a correct answer with AI: minus 19 percentage points on a scale from minus 20 to zero">
            <div className={styles.deltaTrack}><div className={styles.lossBar} /></div>
            <div className={styles.deltaScale}><span>−20 pp</span><span>−10</span><span>0</span></div>
            <p>Change with AI compared with no AI</p>
          </div>
          <p className={styles.studyNote}>758 consultants · Percentage-point change</p>
          <a href="https://www.hbs.edu/ris/download.aspx?name=24-013.pdf">Dell’Acqua et al. (2023)</a>
        </section>
      </div>
    </Figure>
  )
}

const specialists = ['Programming', 'Illustration', 'Composition', 'Testing']

export function OnePersonStudio() {
  return (
    <Figure title="What happens when a small idea can command a whole studio?" caption="An illustrative game-production workflow, not a staffing or cost forecast. The person still sets the direction and judges the result; agents make more of the execution accessible.">
      <div className={styles.studio}>
        <div className={`${styles.entity} ${styles.bi} ${styles.studioLead}`}><span className={styles.monogram} aria-hidden="true">BI</span><div><strong>One person, one idea</strong><p>A game for their child</p></div></div>
        <div className={styles.branchLabel}><span>Delegates and reviews</span></div>
        <ul className={styles.specialists}>
          {specialists.map((name) => <li key={name}><span>AI</span><strong>{name}</strong></li>)}
        </ul>
        <div className={styles.branchLabel}><span>Integrates and iterates</span></div>
        <div className={styles.output}><strong>A playable game</strong><p>Human judgement at every revision</p></div>
      </div>
    </Figure>
  )
}

const risks = [
  {title: 'Malicious use', cause: 'A person intends harm', result: 'AI amplifies that intention', safeguard: 'Access restrictions and accountability', tone: 'misuse'},
  {title: 'Specification failure', cause: 'A person sets an incomplete objective', result: 'AI optimises the wrong thing', safeguard: 'Validation and independent review', tone: 'failure'},
  {title: 'Loss of control', cause: 'An autonomous system pursues an objective', result: 'Intervention becomes ineffective', safeguard: 'Interruptibility and revocable permissions', tone: 'control'},
]

export function ThreeRiskPaths() {
  return (
    <Figure title="Three routes to harm — only one requires malice" caption="These mechanisms can overlap. The safeguards are illustrative risk-reduction measures, not guarantees of safety.">
      <div className={styles.risks}>
        {risks.map(({ title, cause, result, safeguard, tone }) => (
          <section key={title} className={`${styles.risk} ${styles[tone]}`}>
            <h4>{title}</h4>
            <div className={styles.riskFlow}><div><span>Origin</span><strong>{cause}</strong></div><span className={styles.riskArrow} aria-hidden="true">→</span><div><span>Failure mechanism</span><strong>{result}</strong></div></div>
            <p className={styles.safeguard}><span>Risk reduction</span>{safeguard}</p>
          </section>
        ))}
      </div>
    </Figure>
  )
}
