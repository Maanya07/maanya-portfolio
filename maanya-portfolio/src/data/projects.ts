// Every kit in the vending machine.
// Sources: résumé (October 2026); the Jag AI and Jarvis source code; the DS3000 Team 17
// final report (NBA); the CS4530 Group 513 final report and final submission (SideTable;
// test counts checked against the code).
//
// To add a project: copy an entry, give it a new `id` and `slot`, fill in the fields.
// Only filled-in fields are shown: a link without a URL, an empty booklet page or a
// project with status 'draft' never appears on the site. Nothing here is invented.
// Open items live in CONTENT_TODO.md (a private checklist that is not tracked by Git).
// See CONTENT_GUIDE.md for a step-by-step walkthrough.

import type { BrickColor } from '../components/bricks/palette'
import type { SceneKey } from '../components/bricks/scenes'

export interface BookletPage {
  title: string
  paragraphs: string[]
  /** A short checklist under the paragraphs */
  bullets?: string[]
  /**
   * 'contributions' = your own work on a team project. The page gets a "My part" stamp,
   * and the kit shows a button that jumps straight to it. Write it in the first person.
   */
  kind?: 'contributions'
  /** Big numbers, drawn as brick tiles */
  stats?: { value: string; label: string }[]
  /** Small label above the stats, e.g. 'Team-wide results' */
  statsNote?: string
  /** Buttons at the bottom of the page */
  links?: ProjectLink[]
}

export interface ProjectLink {
  label: string
  /** Links without a URL are not shown */
  url: string
  /** A repository you can't share: shown as a quiet note instead of a button */
  private?: boolean
}

export interface Project {
  id: string
  /** Code on the machine, e.g. 'A1' */
  slot: string
  name: string
  /** Shorter name for the machine slot, if `name` is long */
  shortName?: string
  subtitle?: string
  /** 'draft' = kept here but hidden from the machine until it's ready */
  status: 'ready' | 'draft'
  period: string | null
  location: string | null
  /** Who built it, e.g. 'Four developers'. Leave out for solo projects. */
  team?: string
  /** Course, club or organization, e.g. 'CS4530 Software Engineering, Northeastern University' */
  affiliation?: string
  /** Visible as soon as the kit opens */
  summary: string | null
  tech: string[]
  scene: SceneKey
  sceneLabel: string
  boxColor: BrickColor
  links: ProjectLink[]
  /** The Idea, What I Built, The Result (team projects add a 'contributions' page). Empty pages are skipped. */
  booklet: BookletPage[]
}

export const projects: Project[] = [
  {
    id: 'jag-ai',
    slot: 'A1',
    name: 'Jag AI',
    subtitle: 'RAG-based personal assistant',
    status: 'ready',
    period: 'Jan 2026 – Present',
    location: 'Boston, MA',
    summary:
      'A RAG-based personal assistant that integrates Microsoft 365 data to generate daily email and calendar summaries and support natural-language document search.',
    // Résumé stack, plus Pinecone, Sentence Transformers, Gemini, and MSAL confirmed in the source (backend/app.py)
    tech: ['React', 'Flask', 'Python', 'Microsoft Graph API', 'MSAL', 'Pinecone', 'Sentence Transformers', 'Gemini 2.5 Flash'],
    scene: 'assistant',
    sceneLabel: 'Brick desk computer showing an email and its summary, next to a desk calendar',
    boxColor: 'blue',
    // Public repository, checked December 2026.
    links: [{ label: 'GitHub', url: 'https://github.com/Maanya07/jag-ai' }],
    booklet: [
      {
        title: 'The Idea',
        paragraphs: [
          'Turn Microsoft 365 data into daily email and calendar summaries, and make documents searchable in natural language.',
        ],
      },
      {
        title: 'What I Built',
        paragraphs: [
          'Built a RAG-based personal assistant integrating Microsoft 365 data to generate daily email and calendar summaries and support natural-language document search.',
          'Implemented OAuth2 authentication and token-refresh logic through Microsoft Graph API to maintain secure, persistent access to personal data.',
          // From the repo (backend/app.py)
          'Under the hood, a Flask backend signs in with Microsoft through MSAL, pulls recent Outlook messages from Graph, embeds them with the all-MiniLM-L6-v2 sentence-transformer, and stores the vectors in Pinecone. Questions are answered by Gemini 2.5 Flash, using the closest matches as context.',
        ],
      },
    ],
  },
  {
    id: 'jarvis',
    slot: 'A2',
    name: 'Jarvis',
    subtitle: 'Local voice assistant',
    status: 'ready',
    // From the repository's commit dates (Mar 12–13, 2026).
    period: 'Mar 2026',
    location: null,
    summary:
      'A voice assistant that runs on the laptop: it listens through the microphone, transcribes speech with Whisper, replies with Llama 3 through Ollama, and answers out loud.',
    // All confirmed in the source (brain.py)
    tech: ['Python', 'Whisper', 'Ollama', 'Llama 3', 'SpeechRecognition'],
    scene: 'voice',
    sceneLabel: 'Brick studio microphone on a stand, with sound waves and a speech bubble',
    boxColor: 'sky',
    // No public repository, so no link.
    links: [],
    booklet: [
      {
        title: 'The Idea',
        paragraphs: ['A hands-free assistant with a dry, Jarvis-style personality that keeps its answers to one short sentence.'],
      },
      {
        title: 'What I Built',
        paragraphs: [
          'A listen, transcribe, think, speak loop in Python: SpeechRecognition captures audio from the microphone, a local Whisper base model transcribes it, Llama 3 through Ollama writes the reply, and the macOS say command speaks it.',
          'A system prompt sets the persona and the length limit. Listening times out after 5 seconds of silence and caps each phrase at 10 seconds, so background noise does not freeze it. Saying “quit” or “shut down” powers it off.',
        ],
      },
    ],
  },
  {
    id: 'finance-tracker',
    slot: 'A3',
    name: 'Personal Finance Tracker',
    shortName: 'Finance Tracker',
    subtitle: 'Spring Boot REST API',
    status: 'ready',
    period: 'Dec 2025 – Feb 2026',
    location: 'Manila, Philippines',
    summary:
      'A Java Spring Boot application exposing RESTful APIs for financial transactions, backed by a normalized PostgreSQL schema.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs'],
    scene: 'register',
    sceneLabel: 'Brick cash register printing a receipt, beside a stack of coins',
    boxColor: 'yellow',
    // No link until the repository holds the finished project.
    links: [],
    booklet: [
      {
        title: 'The Idea',
        paragraphs: ['A backend for recording and managing financial transactions through a REST API.'],
      },
      {
        title: 'What I Built',
        paragraphs: [
          'Developed a Java Spring Boot application exposing RESTful APIs, supporting full CRUD operations with Spring Data JPA.',
          'Designed a normalized PostgreSQL schema with indexed queries and validation rules; separated application logic using a Controller-Service-Repository architecture.',
        ],
      },
      {
        title: 'The Result',
        paragraphs: ['Handles 300+ financial transactions with full CRUD support.'],
      },
    ],
  },
  {
    id: 'nba-stats',
    slot: 'B1',
    name: 'NBA Stat Models',
    subtitle: 'Playmaking Analytics',
    status: 'ready',
    period: 'Nov 2025 – Dec 2025',
    location: 'Boston, MA',
    // Team and course from the DS3000 Team 17 final report.
    team: 'Four students',
    affiliation: 'DS3000 Foundations of Data Science, Northeastern University',
    summary:
      'An analysis of 54 years of NBA season data, using assist-to-turnover metrics to evaluate generational changes in playmaking efficiency.',
    tech: ['Python', 'Pandas', 'scikit-learn'],
    scene: 'hoop',
    sceneLabel: 'Brick basketball hoop and ball beside a rising bar chart',
    boxColor: 'red',
    links: [],
    booklet: [
      {
        title: 'The Idea',
        paragraphs: ['Evaluate how playmaking efficiency has changed across generations of NBA play.'],
      },
      {
        title: 'The Analysis',
        paragraphs: [
          'Cleaned and normalized 54 years of NBA season data and engineered assist-to-turnover metrics.',
          'Modeled nonlinear league-wide trends using polynomial regression.',
        ],
      },
      {
        title: 'The Result',
        paragraphs: ['The polynomial regression model achieved an R-squared value of 0.54.'],
      },
    ],
  },
  {
    // Started as GameNite in the workshop; finished as SideTable.
    id: 'sidetable',
    slot: 'B2',
    name: 'SideTable',
    subtitle: 'Multiplayer gaming platform',
    status: 'ready',
    period: 'Fall 2026',
    location: 'Boston, MA',
    team: 'Four developers',
    affiliation: 'CS4530 Software Engineering, Northeastern University',
    summary:
      'SideTable is a multiplayer web application that brings turn-based games, social interaction and player customization together. Players can join public or private poker tables, challenge friends or an AI opponent to Mancala, and earn coins to personalize their gaming experience.',
    tech: ['TypeScript', 'React', 'Node.js', 'Express', 'Socket.IO', 'Keyv', 'Vitest', 'Playwright'],
    scene: 'sideTable',
    sceneLabel:
      'Brick game room: a green poker table with playing cards, red and blue chip stacks and a small Mancala board, beside a side table holding a monitor with a game on screen and a stack of gold coins',
    boxColor: 'green',
    links: [
      { label: 'Live demo', url: 'https://fa26-fp-group-513.onrender.com/login' },
      // Course repository under the neu-cs4530 organization.
      { label: 'Source code', url: '', private: true },
    ],
    booklet: [
      {
        title: 'The Idea',
        paragraphs: [
          'We wanted to make playing games online feel more social. SideTable gives players a place to join games, interact with friends, participate in discussions and customize their experience through in-game rewards.',
        ],
      },
      {
        title: 'What We Built',
        paragraphs: [
          "As a team of four, we extended an existing multiplayer gaming platform with Texas Hold'em, Mancala with an AI opponent, an in-game currency system and a cosmetics shop.",
          'Players can participate in public and private games, earn coins, preview cosmetics and personalize their profiles and game pieces.',
        ],
      },
      {
        title: 'My Contributions',
        kind: 'contributions',
        paragraphs: [
          'I worked across the frontend and backend, primarily developing the Shop experience and player customization features.',
        ],
        bullets: [
          'Implemented server-side purchasing logic with balance validation, ownership checks and atomic currency deductions.',
          'Built the Shop interface, including live cosmetic previews, ownership filters and equipment controls.',
          'Integrated customizable game piece themes.',
          'Contributed to authentication-related UI and player profiles.',
          'Developed unit and end-to-end tests for purchasing and user interactions.',
          'Contributed to technical documentation and release preparation.',
        ],
      },
      {
        title: 'Engineering Challenges',
        paragraphs: [
          'One of the more interesting challenges was maintaining a consistent player inventory and coin balance throughout the purchasing process.',
          'The purchase flow needed to prevent duplicate purchases, reject insufficient balances and ensure that players received the items they paid for.',
          'I also worked on allowing players to preview cosmetics without changing their saved appearance until they explicitly chose to equip an item.',
        ],
      },
      {
        title: 'Testing',
        paragraphs: ["Testing was an important part of our development process. Our team's final release passed:"],
        // Team-wide figures from the final submission: Vitest (client 796, server 747, shared 52;
        // 2,750 of 2,879 branches) and Playwright (95 tests).
        statsNote: 'Team-wide results',
        stats: [
          { value: '1,595', label: 'unit tests' },
          { value: '95', label: 'end-to-end tests' },
          { value: '≈95.5%', label: 'branch coverage' },
        ],
      },
      {
        title: 'Try It',
        paragraphs: [
          'SideTable is deployed on Render. Create an account to join a poker table, play Mancala against the AI and spend your coins in the Shop.',
        ],
        links: [{ label: 'Open SideTable', url: 'https://fa26-fp-group-513.onrender.com/login' }],
      },
    ],
  },
  {
    id: 'solar-storm',
    slot: 'B3',
    name: 'Solar Storm Classifier',
    shortName: 'Solar Storm',
    status: 'draft',
    period: null,
    location: null,
    summary: null,
    tech: [],
    scene: 'satellite',
    sceneLabel: 'Brick satellite on a stand, with the sun sending out flares',
    boxColor: 'orange',
    links: [],
    booklet: [],
  },
]
