export type LookId = 'editorial' | 'tactile' | 'luminous' | 'ai-native'
export type ScreenId = 'home' | 'exam' | 'analysis'
export type ExamId = 'CAT' | 'XAT' | 'CMAT' | 'GATE'

export interface LookMeta {
  id: LookId
  name: string
  tagline: string
  vibe: string
  bestFor: string
  libraries: string[]
  accent: string
  isDark: boolean
}

export const LOOKS: LookMeta[] = [
  {
    id: 'editorial',
    name: '1. Editorial Paper & Ink',
    tagline: 'Calm academic typography & Swiss clarity',
    vibe: 'Warm alabaster paper, serif reading passages, hairline rules, tabular numerals',
    bestFor: 'Long 2-hour mock sessions with zero visual fatigue',
    libraries: ['shadcn/ui', 'Base UI', 'Radix', 'NumberFlow', 'Recharts', 'cmdk', 'Sonner'],
    accent: '#1D4ED8',
    isDark: false,
  },
  {
    id: 'tactile',
    name: '2. Tactile Glass & Motion',
    tagline: 'Spring physics, RareUI orbs & Vaul sheets',
    vibe: 'Squircle cards, shared-element Motion pills, swipeable Android sheets, haptic micro-interactions',
    bestFor: 'Android APK phone experience & daily mistake revision',
    libraries: ['RareUI', 'Vaul', 'Motion', 'Sonner', 'NumberFlow', 'Base UI'],
    accent: '#6D28D9',
    isDark: false,
  },
  {
    id: 'luminous',
    name: '3. Luminous Bento & Spotlight',
    tagline: 'Obsidian focus studio with Magic UI & Aceternity',
    vibe: 'Dark-mode Bento grid, animated Border Beam, Aceternity spotlight & floating dock, 21st.dev metrics',
    bestFor: 'Late-night study & high-impact dashboard analytics',
    libraries: ['Magic UI', 'Aceternity UI', '21st.dev', 'Motion', 'NumberFlow', 'Recharts'],
    accent: '#38BDF8',
    isDark: true,
  },
  {
    id: 'ai-native',
    name: '4. AI-Native Study Desk',
    tagline: 'Beautiful UI agentic primitives & mentor workflow',
    vibe: 'Thinking states, tool-call chips, approval cards, pace diff tables & streaming prompt bar',
    bestFor: 'Post-mock AI analysis, mistake notebook & targeted drill generation',
    libraries: ['Beautiful UI', 'shadcn/ui', 'Base UI', 'cmdk', 'NumberFlow', 'Recharts'],
    accent: '#0F766E',
    isDark: false,
  },
]

export interface ExamConfig {
  id: ExamId
  name: string
  full: string
  pattern: string
  marking: string
}

export const EXAMS: Record<ExamId, ExamConfig> = {
  CAT: {
    id: 'CAT',
    name: 'CAT',
    full: 'Common Admission Test',
    pattern: '3 sections · 66 questions · 120 min · sectional timing',
    marking: '+3 correct · −1 wrong MCQ · no negative on TITA',
  },
  XAT: {
    id: 'XAT',
    name: 'XAT',
    full: 'Xavier Aptitude Test',
    pattern: '4 sections · 95 questions · 180 min · Part 1 timer',
    marking: '+1 correct · −0.25 wrong · −0.10 beyond 12 unattempted',
  },
  CMAT: {
    id: 'CMAT',
    name: 'CMAT',
    full: 'Common Management Admission Test',
    pattern: '5 sections · 100 questions · 180 min · free navigation',
    marking: '+4 correct · −1 wrong · no unattempted penalty',
  },
  GATE: {
    id: 'GATE',
    name: 'GATE BT',
    full: 'GATE Biotechnology',
    pattern: '3 sections · 65 questions · 180 min',
    marking: '+1 / +2 marks · −1/3 / −2/3 negative on MCQ',
  },
}

export interface PaperCategory {
  id: 'full' | 'sectional' | 'topic' | 'drill'
  name: string
  desc: string
  papers: number
  attempts: number
  avgPct: number
}

export const PAPER_CATEGORIES: PaperCategory[] = [
  { id: 'full', name: 'Full syllabus', desc: 'Complete 3-section timed CAT papers', papers: 14, attempts: 9, avgPct: 68 },
  { id: 'sectional', name: 'Sectional', desc: 'Single section · 40 minute clock', papers: 22, attempts: 15, avgPct: 74 },
  { id: 'topic', name: 'Topic-wise', desc: 'Targeted VA/RC, DILR & QA sets', papers: 18, attempts: 11, avgPct: 81 },
  { id: 'drill', name: 'Speed drills', desc: '10-minute high-focus sprint sets', papers: 12, attempts: 8, avgPct: 77 },
]

export interface ExamQuestion {
  id: string
  num: number
  sec: 'VARC' | 'DILR' | 'QA'
  type: 'mcq' | 'tita'
  topic: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  marks: number
  neg: number
  passageTitle?: string
  passage?: string
  text: string
  options?: string[]
  correct: number | string
  idealSec: number
}

export const SAMPLE_QUESTIONS: ExamQuestion[] = [
  {
    id: 'q1',
    num: 1,
    sec: 'VARC',
    type: 'mcq',
    topic: 'RC Inference',
    difficulty: 'Medium',
    marks: 3,
    neg: 1,
    passageTitle: 'Passage 1 · Urban Microclimates & Albedo',
    passage:
      'For decades, municipal planners treated urban heat islands largely as a surface-material problem: paint rooftops white, widen asphalt corridors with tree canopies, and reflect incoming solar radiation back into the upper atmosphere. Recent aerodynamic field studies, however, reveal a counterintuitive wrinkle. In dense mid-latitude cities with narrow street canyons, increasing surface albedo without altering street-level ventilation can bounce shortwave radiation horizontally onto pedestrian facades and glass towers, raising mean radiant temperature at sidewalk height even as satellite thermal sensors record cooler rooftops.\n\nConsequently, climate architects now distinguish between roof-scale radiative cooling and canyon-scale thermal comfort. A reflective coating that improves a building’s net energy balance may inadvertently intensify thermal stress for commuters below unless paired with permeable ground surfaces and night-flush wind corridors.',
    text: 'Which of the following best explains the "counterintuitive wrinkle" described by the author in the passage?',
    options: [
      'Satellite thermal sensors fail to detect cooling improvements on glass-clad skyscrapers.',
      'Higher rooftop reflectivity can redirect radiation downward or sideways into street canyons, warming pedestrians despite cooler roofs.',
      'Tree canopies trap warm air inside narrow street canyons during mid-latitude winters.',
      'Permeable ground surfaces reduce the net energy efficiency of white rooftop coatings.',
    ],
    correct: 1,
    idealSec: 95,
  },
  {
    id: 'q2',
    num: 2,
    sec: 'VARC',
    type: 'tita',
    topic: 'Para Jumbles (TITA)',
    difficulty: 'Medium',
    marks: 3,
    neg: 0,
    passageTitle: 'Passage 1 · Urban Microclimates & Albedo',
    passage:
      'For decades, municipal planners treated urban heat islands largely as a surface-material problem: paint rooftops white, widen asphalt corridors with tree canopies, and reflect incoming solar radiation back into the upper atmosphere. Recent aerodynamic field studies, however, reveal a counterintuitive wrinkle. In dense mid-latitude cities with narrow street canyons, increasing surface albedo without altering street-level ventilation can bounce shortwave radiation horizontally onto pedestrian facades and glass towers, raising mean radiant temperature at sidewalk height even as satellite thermal sensors record cooler rooftops.',
    text: 'Type the 4-digit sequence (e.g. 2413) that forms a coherent paragraph:\n1. Yet this very abundance eroded the scarcity signals that once guided editorial curation.\n2. Early digital archives promised effortless access to every out-of-print monograph.\n3. Readers now spend more energy filtering noise than engaging with primary arguments.\n4. In response, small thematic digests have re-emerged as trusted intermediaries.',
    correct: '2134',
    idealSec: 80,
  },
  {
    id: 'q3',
    num: 3,
    sec: 'DILR',
    type: 'mcq',
    topic: 'Games & Tournaments',
    difficulty: 'Hard',
    marks: 3,
    neg: 1,
    passageTitle: 'Data Set · Six-Team Round-Robin League',
    passage:
      'Six B-school teams — Alpha, Beta, Gamma, Delta, Epsilon, and Zeta — played a single round-robin futsal tournament where each pair met exactly once. A win earned 3 points, a draw earned 1 point each, and a loss earned 0 points.\n\nClues:\n• Alpha finished unbeaten with 11 points, winning against both Beta and Zeta.\n• Exactly four matches in the entire tournament ended in draws.\n• Gamma scored 7 points and lost only to Alpha and Beta.\n• Delta and Epsilon finished with identical point totals and never drew against each other.',
    text: 'How many matches did Beta win in the tournament?',
    options: ['1 match', '2 matches', '3 matches', 'Cannot be uniquely determined'],
    correct: 2,
    idealSec: 150,
  },
  {
    id: 'q4',
    num: 4,
    sec: 'DILR',
    type: 'tita',
    topic: 'Scheduling & Routes (TITA)',
    difficulty: 'Medium',
    marks: 3,
    neg: 0,
    passageTitle: 'Data Set · Six-Team Round-Robin League',
    passage:
      'Six B-school teams — Alpha, Beta, Gamma, Delta, Epsilon, and Zeta — played a single round-robin futsal tournament where each pair met exactly once. A win earned 3 points, a draw earned 1 point each, and a loss earned 0 points.\n\nClues:\n• Alpha finished unbeaten with 11 points, winning against both Beta and Zeta.\n• Exactly four matches in the entire tournament ended in draws.',
    text: 'What is the total sum of points scored by all six teams combined across the 15 matches? (Type integer)',
    correct: '41',
    idealSec: 70,
  },
  {
    id: 'q5',
    num: 5,
    sec: 'QA',
    type: 'mcq',
    topic: 'Time & Work',
    difficulty: 'Easy',
    marks: 3,
    neg: 1,
    text: 'Two automated printing presses P and Q can finish printing a mock-paper batch together in 12 hours. P works alone for 4 hours and stops; Q then finishes the remaining batch in 22 hours. How many hours would P alone take to print the entire batch?',
    options: ['18 hours', '20 hours', '24 hours', '30 hours'],
    correct: 2,
    idealSec: 85,
  },
  {
    id: 'q6',
    num: 6,
    sec: 'QA',
    type: 'tita',
    topic: 'Algebra · Quadratics (TITA)',
    difficulty: 'Medium',
    marks: 3,
    neg: 0,
    text: 'If the roots of x² − kx + 36 = 0 are distinct positive integers, how many distinct integer values can k take? (Type integer)',
    correct: '4',
    idealSec: 75,
  },
]

export type QuestionStatus = 'none' | 'na' | 'ans' | 'mk' | 'mkans'

export const SUBJECT_TRENDS = [
  { mock: 'SIM 1', VARC: 54, DILR: 48, QA: 58, overall: 54 },
  { mock: 'SIM 2', VARC: 62, DILR: 52, QA: 61, overall: 59 },
  { mock: 'SIM 3', VARC: 59, DILR: 60, QA: 65, overall: 62 },
  { mock: 'SIM 4', VARC: 68, DILR: 58, QA: 70, overall: 66 },
  { mock: 'SIM 5', VARC: 72, DILR: 64, QA: 68, overall: 69 },
  { mock: 'AIM 18', VARC: 76, DILR: 69, QA: 74, overall: 73 },
]

export const TOPIC_LOSSES = [
  { topic: 'Time & Work', section: 'QA', lost: 9, accuracy: 50, avgSec: 168, idealSec: 95, verdict: 'Weak' as const },
  { topic: 'Games & Tournaments', section: 'DILR', lost: 8, accuracy: 55, avgSec: 192, idealSec: 140, verdict: 'Weak' as const },
  { topic: 'Para Jumbles (TITA)', section: 'VARC', lost: 6, accuracy: 60, avgSec: 112, idealSec: 85, verdict: 'Fair' as const },
  { topic: 'RC Inference', section: 'VARC', lost: 4, accuracy: 78, avgSec: 94, idealSec: 95, verdict: 'Strong' as const },
  { topic: 'Geometry · Circles', section: 'QA', lost: 3, accuracy: 83, avgSec: 88, idealSec: 95, verdict: 'Strong' as const },
]

export const ATTEMPT_HISTORY = [
  { id: 'a1', title: 'AIMCAT 2418 · Full Syllabus', exam: 'CAT', date: 'Today, 00:40', score: 94, max: 198, percentile: 97.8, accuracy: 79, duration: '118m' },
  { id: 'a2', title: 'VARC Sectional Drill #09', exam: 'CAT', date: 'Yesterday, 21:15', score: 42, max: 72, percentile: 96.4, accuracy: 82, duration: '39m' },
  { id: 'a3', title: 'SIMCAT 14 · Full Syllabus', exam: 'CAT', date: '06 Dec, 18:30', score: 86, max: 198, percentile: 95.9, accuracy: 75, duration: '120m' },
  { id: 'a4', title: 'DILR Sets · Tournaments & Grids', exam: 'CAT', date: '04 Dec, 14:10', score: 33, max: 60, percentile: 94.2, accuracy: 73, duration: '38m' },
  { id: 'a5', title: 'XAT 2025 Decision Making', exam: 'XAT', date: '01 Dec, 19:50', score: 21.5, max: 28, percentile: 98.1, accuracy: 84, duration: '44m' },
]

export const SECTION_PACE_DIFF = [
  { section: 'VARC', yourScore: '36 / 72', yourPace: '1m 32s / Q', topperPace: '1m 28s / Q', delta: '+4s', status: 'On pace' },
  { section: 'DILR', yourScore: '27 / 60', yourPace: '2m 18s / Q', topperPace: '1m 52s / Q', delta: '+26s', status: '2 time sinks' },
  { section: 'QA', yourScore: '31 / 66', yourPace: '1m 54s / Q', topperPace: '1m 35s / Q', delta: '+19s', status: '3 easy misses' },
]

export const AI_THINKING_STEPS = [
  'Scanning 66 responses across VARC, DILR, and QA',
  'Comparing question time against section ideal pace (109s / Q)',
  'Detected 4 time sinks (> 1.75× ideal) costing 11m 40s with 0 marks',
  'Flagging 3 easy QA questions never visited in final 6 minutes',
]

export const AI_STREAM_TEXT =
  'Your AIMCAT 2418 score (94/198, ~97.8%ile) is held back by **time allocation in DILR and QA**, not concept depth. You spent 7m 12s on one Games & Tournaments set before abandoning it blank, which left 3 easy Arithmetic questions unseen in QA. Cutting sunk-cost sets at the 4-minute mark recovers ~12 marks immediately.'
