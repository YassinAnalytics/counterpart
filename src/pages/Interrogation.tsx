import { ArrowRight, HelpCircle, Loader2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CATEGORY_LABEL, QUESTIONS, optionById } from '../data'
import { useApp } from '../store'

export default function Interrogation() {
  const { answer, answers } = useApp()
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [thinking, setThinking] = useState(false)
  const [showWhy, setShowWhy] = useState(false)
  const navigate = useNavigate()
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const q = QUESTIONS[i]
  const isLast = i === QUESTIONS.length - 1
  const chosen = picked ? optionById(q.id, picked) : null

  const choose = (oid: string) => {
    if (picked) return
    setPicked(oid)
    answer(q.id, oid)
    setThinking(true)
    timers.current.push(setTimeout(() => setThinking(false), 800))
  }

  const next = () => {
    if (isLast) {
      navigate('/prd')
      return
    }
    setPicked(null)
    setShowWhy(false)
    setI((n) => n + 1)
  }

  return (
    <div className="fade-in">
      {/* progress */}
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5">
          {QUESTIONS.map((qq, n) => {
            const done = answers[qq.id]
            const kind = done ? optionById(qq.id, done)?.kind : null
            return (
              <div
                key={qq.id}
                title={`Question ${n + 1}`}
                className={`h-1 w-8 rounded-full ${
                  n === i
                    ? 'bg-neutral-900 dark:bg-neutral-100'
                    : kind === 'unknown' || kind === 'partial'
                      ? 'bg-amber-400'
                      : kind
                        ? 'bg-neutral-300 dark:bg-neutral-600'
                        : 'bg-neutral-150 bg-neutral-100 dark:bg-neutral-800'
                }`}
              />
            )
          })}
        </div>
        <span className="mono text-[11.5px] text-neutral-400 dark:text-neutral-500">
          {i + 1} / {QUESTIONS.length}
        </span>
      </div>

      <div key={q.id} className="question-in mt-12">
        <div className="flex items-center gap-3">
          <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            {CATEGORY_LABEL[q.category]}
          </span>
          {q.blocking && (
            <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-400">
              blocking
            </span>
          )}
        </div>

        <h1 className="mt-4 max-w-3xl text-[28px] font-medium leading-[1.25] tracking-tight">{q.question}</h1>

        <button
          onClick={() => setShowWhy((s) => !s)}
          className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-200"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          {showWhy ? 'Hide' : 'Why I am asking'}
        </button>
        {showWhy && (
          <p className="fade-in mt-2 max-w-2xl border-l-2 border-neutral-200 pl-4 text-[13.5px] leading-relaxed text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
            {q.why}
          </p>
        )}

        <div className="mt-9 space-y-2.5">
          {q.options.map((o) => {
            const isPicked = picked === o.id
            const dim = picked && !isPicked
            return (
              <button
                key={o.id}
                onClick={() => choose(o.id)}
                disabled={!!picked}
                className={`block w-full rounded-xl border p-4 text-left text-[14.5px] leading-snug transition-all ${
                  isPicked
                    ? o.kind === 'answer'
                      ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                      : 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-200'
                    : dim
                      ? 'border-neutral-200 text-neutral-300 dark:border-neutral-800 dark:text-neutral-700'
                      : 'border-neutral-200 hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600'
                }`}
              >
                {o.label}
                {o.kind !== 'answer' && !picked && (
                  <span className="ml-2 text-[11px] uppercase tracking-wide text-amber-600 dark:text-amber-400">
                    {o.kind === 'partial' ? 'partial' : 'unresolved'}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {picked && (
          <div className="mt-8">
            {thinking ? (
              <div className="flex items-center gap-2 text-[13.5px] text-neutral-400 dark:text-neutral-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Counterpart is considering that…
              </div>
            ) : (
              <div className="fade-in">
                <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
                    Counterpart
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-neutral-800 dark:text-neutral-100">
                    {chosen?.reply}
                  </p>
                </div>
                <button
                  onClick={next}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                >
                  {isLast ? 'Write the spec' : 'Next question'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
