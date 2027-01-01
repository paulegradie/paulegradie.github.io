import { MarkdownBooklet } from './MarkdownBooklet'
import Document0 from '@/content/proposals/cic-v0.1/00-README.md'
import Document1 from '@/content/proposals/cic-v0.1/01-Founding-Charter.md'
import Document2 from '@/content/proposals/cic-v0.1/02-Institutional-Organic-Act.md'
import Document3 from '@/content/proposals/cic-v0.1/03-Decision-and-Emergency-Act.md'
import Document4 from '@/content/proposals/cic-v0.1/04-Artificial-Intelligence-Act.md'
import Document5 from '@/content/proposals/cic-v0.1/05-Membership-and-External-Relations-Act.md'
import Document6 from '@/content/proposals/cic-v0.1/06-Ratification-and-Conformance-Schedule.md'

const chapters = [
  {
    id: "introduction",
    title: "Introduction and reading order",
    source: "00-README.md",
    Content: Document0,
    sections: [
    ],
  },
  {
    id: "charter",
    title: "Founding Charter",
    source: "01-Founding-Charter.md",
    Content: Document1,
    sections: [
      {"id": "article-c1-establishment-and-purpose", "title": "Article C1 — Establishment and purpose"},
      {"id": "article-c2-sovereignty-and-supremacy", "title": "Article C2 — Sovereignty and supremacy"},
      {"id": "article-c3-enumerated-powers-and-subsidiarity", "title": "Article C3 — Enumerated powers and subsidiarity"},
      {"id": "article-c4-fundamental-rights", "title": "Article C4 — Fundamental rights"},
      {"id": "article-c5-limits-remedies-and-rights-conflicts", "title": "Article C5 — Limits, remedies and rights conflicts"},
      {"id": "article-c6-democracy-and-participation", "title": "Article C6 — Democracy and participation"},
      {"id": "article-c7-intelligence-and-public-administration", "title": "Article C7 — Intelligence and public administration"},
      {"id": "article-c8-public-capacity-and-collective-effectiveness", "title": "Article C8 — Public capacity and collective effectiveness"},
      {"id": "article-c9-emergency-powers", "title": "Article C9 — Emergency powers"},
      {"id": "article-c10-financial-integrity", "title": "Article C10 — Financial integrity"},
      {"id": "article-c11-membership-and-external-relations", "title": "Article C11 — Membership and external relations"},
      {"id": "article-c12-amendment-interpretation-and-entry", "title": "Article C12 — Amendment, interpretation and entry"},
    ],
  },
  {
    id: "institutions",
    title: "Institutional Organic Act",
    source: "02-Institutional-Organic-Act.md",
    Content: Document2,
    sections: [
      {"id": "section-i1-people-s-assembly", "title": "Section I1 — People's Assembly"},
      {"id": "section-i2-council-of-members", "title": "Section I2 — Council of Members"},
      {"id": "section-i3-citizens-panel", "title": "Section I3 — Citizens' Panel"},
      {"id": "section-i4-executive-council", "title": "Section I4 — Executive Council"},
      {"id": "section-i5-constitutional-court", "title": "Section I5 — Constitutional Court"},
      {"id": "section-i6-independent-oversight", "title": "Section I6 — Independent oversight"},
      {"id": "section-i7-budget-and-continuity", "title": "Section I7 — Budget and continuity"},
    ],
  },
  {
    id: "decisions",
    title: "Decision and Emergency Act",
    source: "03-Decision-and-Emergency-Act.md",
    Content: Document3,
    sections: [
      {"id": "section-d1-legal-decision-classes", "title": "Section D1 — Legal decision classes"},
      {"id": "section-d2-standard-mandate", "title": "Section D2 — Standard mandate"},
      {"id": "section-d3-decision-lifecycle-and-liveness", "title": "Section D3 — Decision lifecycle and liveness"},
      {"id": "section-d4-individual-decisions-and-challenge", "title": "Section D4 — Individual decisions and challenge"},
      {"id": "section-d5-operating-conditions", "title": "Section D5 — Operating conditions"},
      {"id": "section-d6-emergency-authorisation-and-expiry", "title": "Section D6 — Emergency authorisation and expiry"},
      {"id": "section-d7-recovery-and-remedy", "title": "Section D7 — Recovery and remedy"},
    ],
  },
  {
    id: "ai",
    title: "Artificial Intelligence Act",
    source: "04-Artificial-Intelligence-Act.md",
    Content: Document4,
    sections: [
      {"id": "section-a1-public-ai-and-legal-responsibility", "title": "Section A1 — Public AI and legal responsibility"},
      {"id": "section-a2-intelligence-assembly-and-plurality", "title": "Section A2 — Intelligence Assembly and plurality"},
      {"id": "section-a3-permissions-and-separation-of-control", "title": "Section A3 — Permissions and separation of control"},
      {"id": "section-a4-assurance-and-change-control", "title": "Section A4 — Assurance and change control"},
      {"id": "section-a5-privacy-citizen-autonomy-and-political-integrity", "title": "Section A5 — Privacy, citizen autonomy and political integrity"},
      {"id": "section-a6-independence-and-continuity", "title": "Section A6 — Independence and continuity"},
      {"id": "section-a7-incidents-and-enforcement", "title": "Section A7 — Incidents and enforcement"},
    ],
  },
  {
    id: "membership",
    title: "Membership and External Relations Act",
    source: "05-Membership-and-External-Relations-Act.md",
    Content: Document5,
    sections: [
      {"id": "section-m1-participation-statuses", "title": "Section M1 — Participation statuses"},
      {"id": "section-m2-accession", "title": "Section M2 — Accession"},
      {"id": "section-m3-member-obligations-and-shared-capacity", "title": "Section M3 — Member obligations and shared capacity"},
      {"id": "section-m4-compliance-and-suspension", "title": "Section M4 — Compliance and suspension"},
      {"id": "section-m5-voluntary-withdrawal", "title": "Section M5 — Voluntary withdrawal"},
      {"id": "section-m6-external-cooperation-and-adversarial-conduct", "title": "Section M6 — External cooperation and adversarial conduct"},
      {"id": "section-m7-collective-security-and-peace", "title": "Section M7 — Collective security and peace"},
    ],
  },
  {
    id: "ratification",
    title: "Ratification and Conformance Schedule",
    source: "06-Ratification-and-Conformance-Schedule.md",
    Content: Document6,
    sections: [
      {"id": "part-r1-entry-into-force", "title": "Part R1 — Entry into force"},
      {"id": "part-r2-initial-parameters-proposed", "title": "Part R2 — Initial parameters (proposed)"},
      {"id": "part-r3-constitutional-invariants", "title": "Part R3 — Constitutional invariants"},
      {"id": "part-r4-acceptance-tests-minimum", "title": "Part R4 — Acceptance tests (minimum)"},
      {"id": "part-r5-performance-dashboard", "title": "Part R5 — Performance dashboard"},
      {"id": "part-r6-unresolved-design-questions", "title": "Part R6 — Unresolved design questions"},
    ],
  },
]

export function CicProposal() {
  return (
    <MarkdownBooklet
      id="cic-proposal"
      title="Constitutional Intelligence Commonwealth"
      version="Proposal · v0.1"
      description="The complete model charter and six supporting documents. Choose an instrument or article to read it in place."
      chapters={chapters}
      downloadHref="/articles/2027/a-civilisation-without-a-messiah/Constitutional_Intelligence_Commonwealth_v0.1.zip"
      downloadLabel="Download Markdown ZIP"
    />
  )
}
