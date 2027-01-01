import Image from 'next/image'
import styles from './CicFigures.module.css'

function Figure({ title, children, caption }) {
  return <figure className={`not-prose ${styles.figure}`}><h3>{title}</h3>{children}<figcaption>{caption}</figcaption></figure>
}

export function CicIllustration({ file, alt, caption }) {
  return <figure className={`not-prose ${styles.illustration}`}>
    <Image src={`/articles/2027/a-civilisation-without-a-messiah/${file}`} alt={alt} width={1672} height={941} loading="lazy" sizes="(min-width: 1024px) 56rem, 90vw" />
    <figcaption>{caption} · Original AI-generated editorial illustration.</figcaption>
  </figure>
}

export function BreedingExperiment() {
  return <Figure title="The experiment succeeded at creating power, not at controlling it" caption="A simplified reading of the Bene Gesserit's intended final cross and Jessica's deviation. The political outcome was not genetically guaranteed.">
    <div className={styles.parentage}>
      <div className={styles.node}><span>House Atreides</span><strong>Duke Leto</strong></div>
      <div className={styles.node}><span>Harkonnen ancestry</span><strong>Lady Jessica</strong></div>
    </div>
    <div className={styles.connector} aria-hidden="true">↓</div>
    <div className={styles.twoColumns}>
      <div className={`${styles.branch} ${styles.cool}`}><small>Planned trajectory</small><strong>Atreides daughter + Feyd-Rautha</strong><span className={styles.arrow} aria-hidden="true">↓</span><p>Intended Kwisatz Haderach</p><span>More time for selection and conditioning; control remains unproven.</span></div>
      <div className={`${styles.branch} ${styles.warm}`}><small>Actual trajectory</small><strong>Paul Atreides</strong><span className={styles.arrow} aria-hidden="true">↓</span><p>Prescient emperor</p><span>Independent political power and the momentum of a messianic movement.</span></div>
    </div>
  </Figure>
}

export function IntelligenceSovereignty() {
  return <Figure title="Intelligence can be distributed without distributing away responsibility" caption="Three different questions. A system can be vastly more capable at understanding or forecasting events without possessing the authority to decide what should be done.">
    <div className={styles.threeColumns}>
      {[
        ['Intelligence', 'What is possible?', 'Research, engineering, scientific discovery', 'cool'],
        ['Prediction', 'What may happen?', 'Simulation, uncertainty, competing forecasts', 'neutral'],
        ['Legitimate authority', 'What may we do?', 'Consent, rights, law, accountable judgement', 'warm'],
      ].map(([name, question, text, tone]) => <div className={`${styles.branch} ${styles[tone]}`} key={name}><small>{name}</small><strong>{question}</strong><span>{text}</span></div>)}
    </div>
    <div className={styles.rule}>Capability is not a source of authorisation.</div>
  </Figure>
}

export function IntelligenceNetworks() {
  return <Figure title="Two architectures for advanced intelligence" caption="Plurality is meaningful only if ownership, infrastructure, dependencies and methods differ. Many interfaces to one model are still one point of failure.">
    <div className={styles.twoColumns}>
      <div className={styles.networkPanel}>
        <svg viewBox="0 0 240 160" role="img" aria-label="One dominant AI controls all peripheral nodes">
          {[[-50,-48],[0,-65],[50,-48],[67,0],[50,48],[0,65],[-50,48],[-67,0]].map(([x,y],i)=><g key={i}><line x1="120" y1="80" x2={120+x} y2={80+y} stroke="#b97052" strokeWidth="1.5"/><circle cx={120+x} cy={80+y} r="9" fill="#b97052"/></g>)}
          <circle cx="120" cy="80" r="23" fill="#a95037"/><text x="120" y="85" fill="#fff" fontSize="13" textAnchor="middle" fontWeight="700">AI</text>
        </svg>
        <strong>Single intelligence</strong><p>One centre controls advice and coordination.</p>
      </div>
      <div className={styles.networkPanel}>
        <svg viewBox="0 0 240 160" role="img" aria-label="Distributed humans and AIs linked across independent networks">
          {[[0,1],[0,2],[0,4],[1,2],[1,3],[2,3],[2,4],[2,5],[3,5],[4,5]].map(([a,b],i)=>{const pts=[[52,35],[175,35],[115,75],[188,113],[50,122],[123,140]];return <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#609b91" strokeWidth="1.5"/>})}
          {[[52,35],[175,35],[115,75],[188,113],[50,122],[123,140]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i%2===0?18:11} fill={i%2===0?'#217b75':'#9aafac'}/>{i%2===0&&<text x={x} y={y+4} fill="#fff" fontSize="10" textAnchor="middle" fontWeight="700">AI</text>}</g>)}
        </svg>
        <strong>Collective intelligence</strong><p>Independent systems and people check one another.</p>
      </div>
    </div>
  </Figure>
}

export function ConstitutionalArchitecture() {
  return <Figure title="A constitution is the control plane, not the model" caption="Democratic institutions authorise action. AI supplies analysis and bounded execution. Independent courts and auditors can interrupt unlawful action; they do not report to the intelligence they review.">
    <div className={styles.architecture}>
      <div className={`${styles.node} ${styles.warm}`}><strong>People and member states</strong><span>Sovereignty, values, ratified consent</span></div>
      <div className={styles.connector} aria-hidden="true">↓</div>
      <div className={`${styles.node} ${styles.neutral}`}><strong>Founding Charter</strong><span>Rights · jurisdiction · permitted powers</span></div>
      <div className={styles.connector} aria-hidden="true">↓</div>
      <div className={styles.threeColumns}>
        <div className={`${styles.branch} ${styles.cool}`}><small>Intelligence</small><strong>Competing assessments</strong><span>Evidence, alternatives, critique</span></div>
        <div className={`${styles.branch} ${styles.warm}`}><small>Authority</small><strong>Assembly + Council</strong><span>Citizens’ Panel scrutiny, law, budget</span></div>
        <div className={`${styles.branch} ${styles.neutral}`}><small>Independent oversight</small><strong>Court + auditors</strong><span>Rights, legality, remedies</span></div>
      </div>
      <div className={styles.connector} aria-hidden="true">↓</div>
      <div className={`${styles.node} ${styles.cool}`}><strong>Executive and bounded automation</strong><span>Execute scoped mandates; record consequences</span></div>
      <div className={styles.rule}>Results → independent evaluation → public correction and revised mandate</div>
    </div>
  </Figure>
}

export function SafetyLiveness() {
  return <Figure title="Freedom and effectiveness are independent requirements" caption="Conceptual design space, not empirical measurements. A society can fail through repression, incapacity, or both. The target is strong collective capability and strong individual freedom.">
    <div className={styles.matrixOuter}>
      <div className={styles.verticalAxis}>Collective effectiveness ↑</div>
      <div className={styles.matrix}>
        <div className={styles.warm}><small>High capacity · low freedom</small><strong>Effective tyranny</strong><span>Power without liberty</span></div>
        <div className={styles.target}><small>High capacity · high freedom</small><strong>Commonwealth</strong><span>Power with liberty</span></div>
        <div className={styles.failure}><small>Low capacity · low freedom</small><strong>Failed state</strong><span>Neither power nor liberty</span></div>
        <div className={styles.neutral}><small>Low capacity · high freedom</small><strong>Political paralysis</strong><span>Freedom without capacity</span></div>
      </div>
      <div className={styles.horizontalAxis}>Individual freedom →</div>
    </div>
  </Figure>
}

const decisionSteps = [
  ['Identify', 'Citizen, scientist or representative raises a problem.'],
  ['Analyse', 'Independent intelligence generates competing solutions and estimates.'],
  ['Challenge', 'Adversarial review exposes assumptions, rights costs and disagreement.'],
  ['Authorise', 'Human bodies approve the legal mandate, budget and limits.'],
  ['Execute', 'Public administration acts under scoped, revocable permissions.'],
  ['Evaluate', 'Independent review measures results; public institutions revise or stop.'],
]
export function DecisionPipeline() {
  return <Figure title="From a problem to a lawful, revisable intervention" caption="Decision deadlines force consideration, not automatic approval. The more consequential the action, the stronger the authorisation, accountability and review.">
    <ol className={styles.steps}>{decisionSteps.map(([name, desc],i)=><li key={name}><span className={styles.stepNumber}>{i+1}</span><div><strong>{name}</strong><p>{desc}</p></div></li>)}</ol>
    <div className={styles.rule}>Feedback is mandatory. No mandate renews itself.</div>
  </Figure>
}

export function EmergencyLifecycle() {
  return <Figure title="Coordination can increase temporarily; sovereignty cannot" caption="Proposed initial parameters: seven days of prespecified immediate authority, renewals of at most thirty days, and enhanced approvals after ninety cumulative days. Absolute rights and review never disappear.">
    <div className={styles.lifecycle}>
      {[
        ['Normal', 'Standing law', 'Local autonomy & routine mandates', 'neutral'],
        ['Coordinated', 'Ordinary legislation', 'Cross-border shared programmes', 'cool'],
        ['Emergency', 'Limited activation', 'Specific permissions; independent renewal', 'warm'],
        ['Recovery', 'Automatic expiry', 'Restore normal powers; audit & remedy', 'neutral'],
      ].map(([name, label, desc, tone])=><div className={`${styles.branch} ${styles[tone]}`} key={name}><small>{label}</small><strong>{name}</strong><span>{desc}</span></div>)}
    </div>
    <div className={styles.rule}>The institution receiving emergency powers cannot renew them by itself.</div>
  </Figure>
}

export function FederationModel() {
  return <Figure title="A federation with conditional interoperability" caption="Political membership is not operational trust. Even a member must meet assurance and access requirements. Civilian exchange remains possible with non-members without providing critical infrastructure access.">
    <div className={styles.membership}>
      <div className={`${styles.branch} ${styles.cool}`}><small>Constitutional members</small><strong>Shared rights and binding obligations</strong><span>Representation, collective programmes and review; limited federal jurisdiction.</span></div>
      <div className={`${styles.branch} ${styles.neutral}`}><small>Associate partners</small><strong>Specific cooperative agreements</strong><span>Science, health, trade and disaster coordination; no sovereign vote or general access.</span></div>
      <div className={`${styles.branch} ${styles.warm}`}><small>Non-members</small><strong>Independent states</strong><span>Peaceful cooperation where possible; targeted, reviewable responses to hostile conduct.</span></div>
    </div>
  </Figure>
}
