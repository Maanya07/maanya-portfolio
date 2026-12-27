// Research projects on the /research page. One object = one folder in the filing tray.
// Only fields with real information are shown; leave anything unknown out.
// See CONTENT_GUIDE.md ("Add a research project" and "Add a research paper PDF").
// Open items live in CONTENT_TODO.md (a private checklist that is not tracked by Git).

import type { BrickColor } from '../components/bricks/palette'

export interface ResearchPerson {
  name: string
  /** e.g. 'Faculty advisor' */
  role?: string
  /** Optional profile link (personal site, LinkedIn, Google Scholar). The name becomes a link. */
  profileUrl?: string
}

/** A link in the Research materials row */
export interface ResearchMaterial {
  label: string
  url: string
  /** Small line under the label, e.g. the file name */
  detail?: string
  /** code = repository (blue), paper = the finished paper (red), anything else = a paper document */
  kind: 'code' | 'paper' | 'document'
}

/** A titled block on the research sheet. Give it paragraphs, bullets, or both. */
export interface ResearchSection {
  title: string
  paragraphs?: string[]
  bullets?: string[]
  /** Small label under the title, e.g. 'Historical associations, not forecasts' */
  note?: string
}

export interface ResearchProject {
  /** Used in the address: /research?project=<id> */
  id: string
  title: string
  subtitle?: string
  /**
   * Everyone who wrote the study, in byline order. Shown as an author line under the title,
   * all names with equal weight. Two or more authors also label the file "Collaborative research".
   */
  authors: ResearchPerson[]
  /** One line, shown under the authors, e.g. 'Disrupt Quantitative Research Team · Northeastern University' */
  affiliation: string
  timeline?: string
  /** Shown once, on the stamp at the top of the file */
  status: string
  question?: string
  /** Paragraphs; add once the paper has an abstract */
  abstract?: string[]
  /** Shown in order: e.g. Why it matters, Data, Method, Key findings, Limitations */
  sections?: ResearchSection[]
  /**
   * Your own part of a collaborative study, shown under "My contributions". Write it in the first
   * person ("I"); write everything else (question, sections) as "we", the shared work.
   */
  contributions?: { paragraphs?: string[]; bullets: string[] }
  areas?: string[]
  tools?: string[]
  /** Repository, documents, the paper, a poster or slides */
  materials?: ResearchMaterial[]
  advisors?: ResearchPerson[]
  publications?: { citation: string; url?: string }[]
  presentations?: { title: string; venue?: string; date?: string; url?: string }[]
  /** Folder tab color (defaults to tan) */
  folder?: BrickColor
}

const REPO = 'https://github.com/Maanya07/Quant-Research'

export const research: ResearchProject[] = [
  {
    // Source: github.com/Maanya07/Quant-Research (spec.md signed 2026-11-30, docs/results.md,
    // docs/data_checks.md). Contributions: commit history and spec.md section 15 task owners.
    // Authors: in the order spec.md lists them.
    id: 'bond-etf-discounts',
    title: 'Understanding Bond ETF Discounts',
    subtitle: 'How the gap between a bond ETF’s price and the value of its holdings closes',
    authors: [{ name: 'Om Patel' }, { name: 'Maanya Jagannathan' }],
    affiliation: 'Disrupt Quantitative Research Team · Northeastern University',
    timeline: 'Fall 2026',
    status: 'Manuscript in preparation',
    question:
      "When a bond exchange-traded fund trades below its net asset value, how does the gap close? Does the ETF's market price recover, or does the reported value of its underlying assets adjust downward?",
    sections: [
      {
        title: 'Why it matters',
        paragraphs: [
          'A bond ETF trades on an exchange all day, but many of the bonds it holds trade rarely. In stressed markets its price can fall below its net asset value (NAV), the reported value of those bonds. The gap can close in two ways: the ETF price recovers, or the NAV falls to meet it.',
          'Earlier research (Shim and Todorov, 2021) studied this for 2017 to 2020. We extended the sample through November 2026 to include the 2022 rate shock, compared credit stress in 2020 with rate stress in 2022, added municipal bond funds and used only free, public data.',
        ],
      },
      {
        title: 'Data',
        bullets: [
          'Ten iShares bond ETFs covering Treasury, investment-grade, high-yield, municipal and emerging-market bonds.',
          'Daily closing prices, NAV and distributions from January 2015 to November 2026.',
          'Public sources only: iShares NAV histories, Yahoo Finance prices (through yfinance) and the SIFMA bond-market holiday calendar.',
          '256 large-discount events: the first day of each episode in which a fund closed at least 0.25% below its NAV.',
        ],
      },
      {
        title: 'Method',
        bullets: [
          'We wrote down the definitions, event rules and analysis plan in a signed specification, with a dated change log for every later change.',
          'For each event, we split the narrowing of the gap over the next five trading days into the part that came from the ETF price and the part that came from NAV.',
          'We compared events by fund type, discount size, how quickly the discount formed and market conditions: calm periods, 2020 credit stress and 2022 rate stress.',
          'We summarized groups with medians, aggregate shares and calendar-week bootstrap intervals, alongside regressions with clustered, Newey-West and Driscoll-Kraay standard errors.',
          'We checked the pipeline against published work: our same-day link between NAV and price returns for Treasury funds (0.95) matches Shim and Todorov (0.94).',
        ],
      },
      {
        title: 'Key findings',
        note: 'Historical associations in the 2015–2026 sample, not forecasts',
        bullets: [
          'Across the 192 events whose gap narrowed by at least a quarter, we found that the ETF price and NAV each did roughly half of the narrowing over five trading days.',
          'In calm markets, the ETF price rising did most of the work.',
          'In the 2022 rate selloff, NAV falling did most of the work while the ETF price also fell, though the intervals for this group include zero.',
          'Fund type, discount size and how the discount formed did not reliably separate the groups.',
          'Our data checks traced a sudden calming of Treasury-fund gaps on January 11, 2021 to a likely change in bond pricing time (3pm to 4pm), so we flagged earlier Treasury events outside the 2020 stress window and left them out of the summaries.',
        ],
      },
      {
        title: 'Limitations',
        bullets: [
          'We did not run an out-of-sample test, so the results do not measure forecasting accuracy.',
          'Stress periods are thin: the 2020 credit-stress estimates rest on seven calendar weeks.',
          'NAV and closing prices are not recorded at exactly the same moment.',
          'All the funds we studied come from one issuer, iShares, and our muni results rest on two funds.',
        ],
      },
    ],
    contributions: {
      paragraphs: ['I worked on the data pipeline, the analysis and the written results.'],
      bullets: [
        'Collected and validated the daily NAV data for the funds.',
        'Built the event pipeline to match the specification and implemented the event outcomes, regressions and robustness checks.',
        'Produced the results tables and figures and wrote the results document.',
        'Added the price-share robustness summaries and the exploratory dollar-outcome analysis.',
        'Applied the Treasury timing treatment in the final rerun and added Newey-West standard errors alongside Driscoll-Kraay.',
        'Made the pipeline reproducible: offline by default, with pinned package versions and documented run steps.',
      ],
    },
    areas: ['Quantitative Finance', 'Fixed Income', 'Financial Markets', 'Econometrics'],
    tools: ['Python', 'pandas', 'NumPy', 'SciPy', 'Matplotlib', 'yfinance', 'unittest'],
    materials: [
      { kind: 'code', label: 'GitHub repository', detail: 'Maanya07/Quant-Research', url: REPO },
      { kind: 'document', label: 'Methodology', detail: 'spec.md', url: `${REPO}/blob/main/spec.md` },
      { kind: 'document', label: 'Results & analysis', detail: 'docs/results.md', url: `${REPO}/blob/main/docs/results.md` },
      { kind: 'document', label: 'Data validation', detail: 'docs/data_checks.md', url: `${REPO}/blob/main/docs/data_checks.md` },
    ],
    folder: 'blue',
  },
]
