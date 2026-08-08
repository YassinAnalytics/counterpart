import { createContext, useContext, useRef, useState, type ReactNode } from 'react'
import { DECISION_TEMPLATES, QUESTIONS, optionById, type OpenDecision } from './data'

interface AppState {
  answers: Record<string, string>
  answer: (qid: string, oid: string) => void
  reset: () => void
  toast: string | null
  showToast: (msg: string) => void
  /** Questions answered with "I don't know" or a partial answer. */
  openDecisions: OpenDecision[]
  unknownCount: number
  answeredCount: number
}

const Ctx = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [toast, setToast] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>()

  const showToast = (msg: string) => {
    setToast(msg)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 3500)
  }

  const openDecisions = QUESTIONS.filter((q) => {
    const oid = answers[q.id]
    if (!oid) return false
    const kind = optionById(q.id, oid)?.kind
    return kind === 'unknown' || kind === 'partial'
  }).map((q) => DECISION_TEMPLATES[q.id])

  const unknownCount = openDecisions.length

  return (
    <Ctx.Provider
      value={{
        answers,
        answer: (qid, oid) => setAnswers((a) => ({ ...a, [qid]: oid })),
        reset: () => setAnswers({}),
        toast,
        showToast,
        openDecisions,
        unknownCount,
        answeredCount: Object.keys(answers).length,
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp outside provider')
  return ctx
}
