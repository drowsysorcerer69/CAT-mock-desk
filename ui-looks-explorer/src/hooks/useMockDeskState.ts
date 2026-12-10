import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  SAMPLE_QUESTIONS,
  type ExamId,
  type LookId,
  type QuestionStatus,
  type ScreenId,
} from '../data/mockDeskData'

export interface DeskState {
  look: LookId
  screen: ScreenId
  exam: ExamId
  viewport: 'desktop' | 'mobile'
  showLibBadges: boolean
  cmdOpen: boolean
  historyOpen: boolean
  calcOpen: boolean
  candidateName: string
  // Exam console state
  curQIdx: number
  answers: Record<string, number | string | null>
  marked: Record<string, boolean>
  visited: Record<string, boolean>
  secSecondsLeft: number
  // AI-native interactive state
  drillApproved: 'pending' | 'approved' | 'dismissed'
  aiPromptHistory: Array<{ role: 'user' | 'ai'; text: string }>
}

export function useMockDeskState() {
  const [look, setLook] = useState<LookId>('editorial')
  const [screen, setScreen] = useState<ScreenId>('home')
  const [exam, setExam] = useState<ExamId>('CAT')
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop')
  const [showLibBadges, setShowLibBadges] = useState<boolean>(true)
  const [cmdOpen, setCmdOpen] = useState<boolean>(false)
  const [historyOpen, setHistoryOpen] = useState<boolean>(false)
  const [calcOpen, setCalcOpen] = useState<boolean>(false)
  const [candidateName, setCandidateName] = useState<string>('Aryaman')

  const [curQIdx, setCurQIdx] = useState<number>(0)
  const [answers, setAnswers] = useState<Record<string, number | string | null>>({
    q1: 1,
    q3: null,
  })
  const [marked, setMarked] = useState<Record<string, boolean>>({
    q3: true,
  })
  const [visited, setVisited] = useState<Record<string, boolean>>({
    q1: true,
    q2: true,
    q3: true,
  })
  const [secSecondsLeft, setSecSecondsLeft] = useState<number>(38 * 60 + 42)
  const [drillApproved, setDrillApproved] = useState<'pending' | 'approved' | 'dismissed'>('pending')
  const [aiPromptHistory, setAiPromptHistory] = useState<Array<{ role: 'user' | 'ai'; text: string }>>([])

  // Live exam timer when on exam screen
  useEffect(() => {
    if (screen !== 'exam') return
    const id = window.setInterval(() => {
      setSecSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(id)
  }, [screen])

  // Cmd+K / Ctrl+K shortcut for cmdk
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const currentQuestion = SAMPLE_QUESTIONS[curQIdx]

  const getQuestionStatus = (qId: string): QuestionStatus => {
    const ans = answers[qId]
    const hasAns = ans !== undefined && ans !== null && String(ans).trim() !== ''
    const isMk = !!marked[qId]
    const isVis = !!visited[qId]
    if (hasAns && isMk) return 'mkans'
    if (isMk) return 'mk'
    if (hasAns) return 'ans'
    if (isVis) return 'na'
    return 'none'
  }

  const goToQuestion = (idx: number) => {
    const bounded = Math.max(0, Math.min(SAMPLE_QUESTIONS.length - 1, idx))
    const q = SAMPLE_QUESTIONS[bounded]
    setVisited((v) => ({ ...v, [q.id]: true }))
    setCurQIdx(bounded)
  }

  const setAnswer = (qId: string, val: number | string | null) => {
    setVisited((v) => ({ ...v, [qId]: true }))
    setAnswers((prev) => ({ ...prev, [qId]: val }))
  }

  const saveAndNext = () => {
    const q = currentQuestion
    const val = answers[q.id]
    const hasAns = val !== undefined && val !== null && String(val).trim() !== ''
    toast.success(hasAns ? `Q${q.num} saved` : `Moved to Q${Math.min(SAMPLE_QUESTIONS.length, q.num + 1)}`, {
      description: hasAns ? `${q.sec} · ${q.topic}` : 'Marked as visited',
    })
    goToQuestion(curQIdx + 1 < SAMPLE_QUESTIONS.length ? curQIdx + 1 : 0)
  }

  const markAndNext = () => {
    const q = currentQuestion
    setMarked((m) => ({ ...m, [q.id]: true }))
    setVisited((v) => ({ ...v, [q.id]: true }))
    toast('Marked for review', {
      description: `Q${q.num} (${q.sec}) added to review palette`,
    })
    goToQuestion(curQIdx + 1 < SAMPLE_QUESTIONS.length ? curQIdx + 1 : 0)
  }

  const clearResponse = () => {
    const q = currentQuestion
    setAnswers((prev) => ({ ...prev, [q.id]: null }))
    setMarked((m) => ({ ...m, [q.id]: false }))
    toast('Response cleared', { description: `Q${q.num} reset` })
  }

  const submitSection = () => {
    toast.success('Mock attempt submitted', {
      description: 'Opening Post-Test Analysis & AI Mentor',
    })
    setScreen('analysis')
  }

  const sendAiPrompt = (promptText: string) => {
    const trimmed = promptText.trim()
    if (!trimmed) return
    const reply =
      trimmed.toLowerCase().includes('dilr') || trimmed.toLowerCase().includes('set')
        ? 'In DILR Set 1 (Tournaments), notice 4 draws out of 15 matches means 11 decisive games → total points = 11×3 + 4×2 = 41. Locking that invariant in 30 seconds avoids brute-forcing tables.'
        : trimmed.toLowerCase().includes('qa') || trimmed.toLowerCase().includes('time')
          ? 'In QA, Q5 (Time & Work) and Q6 (Quadratics) averaged 48s in top-99%ile attempts. Doing a 90-second scan at minute 0 prevents leaving easy TITA questions unseen.'
          : 'Based on AIMCAT 2418, prioritizing 2 easy DILR sets + 8 high-confidence QA problems boosts your projected score from 94 to 112 (+1.4%ile).'
    setAiPromptHistory((h) => [...h, { role: 'user', text: trimmed }, { role: 'ai', text: reply }])
  }

  return {
    look,
    setLook,
    screen,
    setScreen,
    exam,
    setExam,
    viewport,
    setViewport,
    showLibBadges,
    setShowLibBadges,
    cmdOpen,
    setCmdOpen,
    historyOpen,
    setHistoryOpen,
    calcOpen,
    setCalcOpen,
    candidateName,
    setCandidateName,
    curQIdx,
    currentQuestion,
    answers,
    marked,
    visited,
    secSecondsLeft,
    getQuestionStatus,
    goToQuestion,
    setAnswer,
    saveAndNext,
    markAndNext,
    clearResponse,
    submitSection,
    drillApproved,
    setDrillApproved,
    aiPromptHistory,
    sendAiPrompt,
  }
}

export type MockDeskController = ReturnType<typeof useMockDeskState>
