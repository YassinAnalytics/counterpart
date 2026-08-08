import { ArrowRight, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ALT_BRIEFS, BRIEF, COMPANY, INTERROGATION_INTRO, QUESTIONS } from '../data'
import { useApp } from '../store'

export default function Brief() {
  const { reset, answeredCount } = useApp()

  return (
    <div className="fade-in">
      <div className="text-[11.5px] uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
        {COMPANY} · inbound feature request
      </div>

      <div className="mt-6 border-l-2 border-neutral-900 pl-6 dark:border-neutral-100">
        <Quote className="h-4 w-4 text-neutral-300 dark:text-neutral-700" />
        <p className="mt-2 text-[30px] font-medium leading-tight tracking-tight">{BRIEF.request}</p>
        <div className="mt-3 text-[13px] text-neutral-500 dark:text-neutral-400">
          {BRIEF.from} — {BRIEF.context}
        </div>
      </div>

      <div className="mt-12 max-w-2xl">
        <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-200">
          Hand that sentence to any assistant and you will get a specification back in nine seconds. It will be fluent,
          well structured, and it will contain the phrase{' '}
          <span className="bg-amber-100 px-1 dark:bg-amber-500/20">"handle payment failures gracefully"</span>.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-200">
          That sentence is not a requirement. It is the place where a decision should have been, and the reason the
          feature will be re-specified twice during the build.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-200">
          Counterpart does the opposite. It refuses to write anything until it has interrogated you the way a senior PM
          would — and the questions you cannot answer become the most valuable part of the document.
        </p>
      </div>

      <div className="mt-10 rounded-xl border border-neutral-900 p-6 dark:border-neutral-100">
        <div className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
          Counterpart
        </div>
        <p className="mt-2 text-[19px] font-medium leading-snug">{INTERROGATION_INTRO}</p>
        <Link
          to="/interrogation"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
        >
          {answeredCount > 0 ? 'Start over' : `Begin — ${QUESTIONS.length} questions`}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12">
        <div className="text-[11.5px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
          Other requests in the queue
        </div>
        <div className="mt-3 space-y-2">
          {ALT_BRIEFS.map((b) => (
            <div
              key={b}
              className="flex items-center justify-between rounded-lg border border-neutral-200 px-4 py-3 text-[14px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400"
            >
              {b}
              <span className="text-[11px] uppercase tracking-wide text-neutral-300 dark:text-neutral-600">
                not in this demo
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
