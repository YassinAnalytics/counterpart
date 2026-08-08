import { AlertTriangle, ArrowLeft, Check, Send, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  BRIEF,
  COMPANY,
  EDGE_CASES,
  NAIVE_PRD,
  NAIVE_PROBLEMS,
  QUESTIONS,
  STORIES,
  optionById,
} from '../data'
import { useApp } from '../store'

export default function Prd() {
  const { answers, openDecisions, answeredCount, showToast } = useApp()
  const [showNaive, setShowNaive] = useState(false)
  const [pushed, setPushed] = useState(false)

  if (answeredCount === 0) return <Navigate to="/" replace />

  const answered = QUESTIONS.filter((q) => answers[q.id])
  const resolved = answered.filter((q) => optionById(q.id, answers[q.id])?.kind === 'answer').length
  const inScopeCountries = answers['q5'] === 'q5b' ? 'all SEPA countries' : 'France and Germany'
  const migrationInScope = answers['q1'] === 'q1b'

  return (
    <div className="fade-in">
      <Link
        to="/interrogation"
        className="inline-flex items-center gap-1.5 text-[12.5px] text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to the questions
      </Link>

      <div className="mt-5 flex items-start justify-between gap-8">
        <div>
          <div className="text-[11.5px] uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
            {COMPANY} · product requirements
          </div>
          <h1 className="mt-2.5 text-[30px] font-medium leading-tight tracking-tight">SEPA direct debit at checkout</h1>
          <p className="mt-2 text-[13px] text-neutral-500 dark:text-neutral-400">
            Written from {answered.length} answers · {resolved} decided · {openDecisions.length} left open on purpose
          </p>
        </div>
        <button
          onClick={() => {
            setPushed(true)
            showToast(`Pushed to Jira — ${STORIES.length} stories, ${EDGE_CASES.length} edge cases, ${openDecisions.length} open decisions as blockers`)
          }}
          disabled={pushed}
          className={`mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-medium transition-colors ${
            pushed
              ? 'bg-emerald-600 text-white'
              : 'bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900'
          }`}
        >
          {pushed ? <Check className="h-3.5 w-3.5" /> : <Send className="h-3.5 w-3.5" />}
          {pushed ? 'Pushed to Jira' : 'Push to Jira'}
        </button>
      </div>

      {/* ── Open decisions first, on purpose ─────────────────────── */}
      {openDecisions.length > 0 && (
        <div className="mt-9 rounded-xl border-2 border-amber-400 dark:border-amber-500/50">
          <div className="flex items-start gap-3 border-b border-amber-200 bg-amber-50 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <h2 className="text-[17px] font-medium text-amber-900 dark:text-amber-200">
                {openDecisions.length} open decision{openDecisions.length > 1 ? 's' : ''} — at the top, not the bottom
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-amber-800/90 dark:text-amber-100/80">
                These are the questions you could not answer. A generated spec would have written a confident sentence
                over each one. They are the most valuable part of this document, so they are the first thing in it.
              </p>
            </div>
          </div>
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {openDecisions.map((d) => (
              <div key={d.id} className="flex items-start gap-4 p-5">
                <span className="mono mt-0.5 shrink-0 rounded bg-neutral-900 px-1.5 py-0.5 text-[11px] font-bold text-white dark:bg-neutral-100 dark:text-neutral-900">
                  {d.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] font-medium leading-snug">{d.question}</div>
                  <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-neutral-500 dark:text-neutral-400">
                    <span>
                      Owner: <span className="text-neutral-800 dark:text-neutral-200">{d.owner}</span>
                    </span>
                    <span>
                      Blocks: <span className="text-neutral-800 dark:text-neutral-200">{d.blocks}</span>
                    </span>
                    <span className="mono text-neutral-400 dark:text-neutral-600">asked at {d.askedAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {openDecisions.length === 0 && (
        <div className="mt-9 rounded-xl border border-emerald-300 bg-emerald-50 p-5 dark:border-emerald-500/40 dark:bg-emerald-500/10">
          <p className="text-[14px] leading-relaxed text-emerald-900 dark:text-emerald-200">
            You answered all eight questions without hedging. That is unusual — and worth a second look before this goes
            to engineering. In practice a payment feature of this size leaves two or three decisions with Finance and
            Legal, and a spec with zero open questions is more often a spec whose author has not asked them yet.
          </p>
        </div>
      )}

      {/* ── The spec ─────────────────────────────────────────────── */}
      <div className="mt-12 space-y-10">
        <section>
          <h2 className="text-[11.5px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">Context</h2>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-neutral-700 dark:text-neutral-200">
            "{BRIEF.request}" — {BRIEF.context} Three EU deals raised SEPA during procurement; card is currently the only
            payment method. This document covers the checkout path for {inScopeCountries}.
          </p>
        </section>

        <section>
          <h2 className="text-[11.5px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            In scope / out of scope
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
              <div className="text-[12px] font-medium text-neutral-800 dark:text-neutral-100">In scope</div>
              <ul className="mt-2 space-y-1.5 text-[13.5px] text-neutral-600 dark:text-neutral-300">
                <li>SEPA as a payment option at checkout, {inScopeCountries}</li>
                <li>Mandate signature, storage and audit trail</li>
                <li>Billing-contact role for non-admin signatories</li>
                <li>Reversal handling and suspension trigger</li>
                {migrationInScope && <li>Migration of existing card customers</li>}
              </ul>
            </div>
            <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
              <div className="text-[12px] font-medium text-neutral-800 dark:text-neutral-100">Explicitly out of scope</div>
              <ul className="mt-2 space-y-1.5 text-[13.5px] text-neutral-600 dark:text-neutral-300">
                {!migrationInScope && <li>Migration of existing card customers — later phase</li>}
                <li>Refunds over SEPA credit transfer — refunds stay manual</li>
                <li>Countries outside the current creditor identifier</li>
                <li>Invoice redesign</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-[11.5px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            User stories &amp; acceptance criteria
          </h2>
          <div className="mt-3 space-y-4">
            {STORIES.map((s) => {
              const blocked = s.blockedBy && openDecisions.some((d) => d.id === s.blockedBy)
              return (
                <div
                  key={s.id}
                  className={`rounded-xl border p-5 ${
                    blocked ? 'border-amber-300 dark:border-amber-500/40' : 'border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="mono mt-0.5 shrink-0 text-[11.5px] text-neutral-400 dark:text-neutral-500">
                      {s.id}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-medium leading-snug">{s.title}</div>
                      {blocked && (
                        <div className="mt-2 inline-flex items-center gap-1.5 rounded border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-400">
                          <AlertTriangle className="h-3 w-3" />
                          blocked by {s.blockedBy}
                        </div>
                      )}
                      <ul className="mt-3 space-y-2">
                        {s.criteria.map((c, i) => (
                          <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                            <span className="mono mt-0.5 shrink-0 text-[10px] text-neutral-300 dark:text-neutral-600">
                              AC{i + 1}
                            </span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section>
          <h2 className="text-[11.5px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">Edge cases</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-neutral-300 dark:border-neutral-700">
                  <th className="pb-2 text-[11px] uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
                    Situation
                  </th>
                  <th className="pb-2 text-[11px] uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
                    Specified behaviour
                  </th>
                  <th className="w-20 pb-2 text-right text-[11px] uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
                    From
                  </th>
                </tr>
              </thead>
              <tbody>
                {EDGE_CASES.map((e, i) => (
                  <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800/70">
                    <td className="py-2.5 pr-6 text-[13.5px] text-neutral-800 dark:text-neutral-100">{e.situation}</td>
                    <td className="py-2.5 pr-6 text-[13.5px] text-neutral-600 dark:text-neutral-300">{e.behaviour}</td>
                    <td className="mono py-2.5 text-right text-[11.5px] text-neutral-400 dark:text-neutral-500">
                      {e.from}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* ── The comparison ───────────────────────────────────────── */}
      <div className="mt-14 border-t border-neutral-200 pt-10 dark:border-neutral-800">
        <button
          onClick={() => setShowNaive((s) => !s)}
          className="text-[13.5px] font-medium text-neutral-900 underline underline-offset-4 dark:text-neutral-100"
        >
          {showNaive ? 'Hide' : 'Show'} what the same one-line request produces without the interrogation
        </button>

        {showNaive && (
          <div className="fade-in mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
                Generated from the one-liner
              </div>
              <pre className="mono mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-[12px] leading-relaxed text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                {NAIVE_PRD}
              </pre>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
                What each sentence is hiding
              </div>
              <div className="mt-3 space-y-3">
                {NAIVE_PROBLEMS.map((p, i) => (
                  <div key={i} className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
                    <div className="mono text-[12px] text-amber-700 dark:text-amber-400">"{p.phrase}"</div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {p.issue}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[14px] leading-relaxed text-neutral-800 dark:text-neutral-100">
                Both documents took about the same amount of the model's time. One of them contains{' '}
                {STORIES.reduce((s, x) => s + x.criteria.length, 0)} testable criteria, {EDGE_CASES.length} edge cases and{' '}
                {openDecisions.length} named open decisions with owners. The other contains the word "gracefully".
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
