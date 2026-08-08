// ── Counterpart mock data ─────────────────────────────────────────────
// 100% synthetic. Fictional company "Verso" (B2B collaboration SaaS,
// EU customer base). The feature request, the questions and the spec
// below are invented for demonstration.

export type Category = 'scope' | 'failure' | 'ownership' | 'edge' | 'metric' | 'non-goal'
export type AnswerKind = 'answer' | 'partial' | 'unknown'

export const COMPANY = 'Verso'

export const BRIEF = {
  request: 'Let customers pay by SEPA direct debit.',
  from: 'VP Sales, in a Slack thread',
  context:
    'Raised after three EU deals asked for it during procurement. No further detail was given, and none was asked for.',
}

export const ALT_BRIEFS = [
  'Add offline mode to the mobile app.',
  'Let users share a dashboard with a public link.',
  'Add an AI summary to the weekly report.',
]

export const CATEGORY_LABEL: Record<Category, string> = {
  scope: 'Scope',
  failure: 'Failure mode',
  ownership: 'Ownership',
  edge: 'Edge case',
  metric: 'Success metric',
  'non-goal': 'Non-goal',
}

export interface Option {
  id: string
  label: string
  kind: AnswerKind
  /** What the interrogator says back after this answer. */
  reply: string
}

export interface Question {
  id: string
  category: Category
  blocking: boolean
  question: string
  why: string
  options: Option[]
}

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    category: 'scope',
    blocking: true,
    question: 'Is this for new subscriptions only, or can existing card customers switch to SEPA?',
    why: 'These are two different projects. One is a checkout change. The other is a migration that has to survive a billing-cycle boundary — which is where proration and double-charge bugs live.',
    options: [
      {
        id: 'q1a',
        label: 'New subscriptions only. Existing customers in a later phase.',
        kind: 'answer',
        reply: 'Good. I will put existing-customer migration in non-goals explicitly, so nobody assumes it is included.',
      },
      {
        id: 'q1b',
        label: 'Both, at launch.',
        kind: 'answer',
        reply: 'Then the spec needs a migration section covering mid-cycle switches. That roughly doubles the estimate — worth knowing now rather than in sprint planning.',
      },
      { id: 'q1c', label: 'I have not decided.', kind: 'unknown', reply: 'Noted as an open decision. It changes the size of the project, so it blocks estimation.' },
    ],
  },
  {
    id: 'q2',
    category: 'failure',
    blocking: true,
    question:
      'SEPA settlement takes up to five business days. What is the account state between the mandate being signed and the money arriving?',
    why: 'Every payment method with a settlement delay forces this decision. If the spec does not make it, engineering will — usually by granting full access, which is how you end up offering a five-day free trial you never approved.',
    options: [
      { id: 'q2a', label: 'Full access immediately.', kind: 'answer', reply: 'Understood. I will note the exposure: a failed first collection means service was already consumed.' },
      { id: 'q2b', label: 'Restricted access until settlement clears.', kind: 'answer', reply: 'Then I need to know what "restricted" means concretely. I will flag it as a sub-decision.' },
      {
        id: 'q2c',
        label: 'I do not know — Finance would need to weigh in.',
        kind: 'unknown',
        reply: 'That is the honest answer, and it is more useful than a guess. Recording it as an open decision with Finance as owner.',
      },
    ],
  },
  {
    id: 'q3',
    category: 'failure',
    blocking: true,
    question:
      'A direct debit can be reversed by the payer up to eight weeks after collection, with no reason required. What happens to an account that has already consumed eight weeks of service?',
    why: 'This is the one that surprises teams. It is not a payment failure at checkout — it is a clawback against a fully onboarded, actively used account.',
    options: [
      { id: 'q3a', label: 'Suspend immediately and start dunning.', kind: 'answer', reply: 'Clear. I will write the suspension trigger and the notification sequence into the acceptance criteria.' },
      { id: 'q3b', label: 'Grace period of 7 days, then suspend.', kind: 'answer', reply: 'Noted. I will specify what the account can and cannot do during the grace period.' },
      {
        id: 'q3c',
        label: 'We would suspend — but Finance owns the dunning sequence and I have not seen it.',
        kind: 'partial',
        reply: 'Half a decision. I will write the suspension behaviour as agreed and mark the dunning sequence as an open dependency.',
      },
    ],
  },
  {
    id: 'q4',
    category: 'ownership',
    blocking: true,
    question:
      'When a SEPA payment fails, who owns the recovery — Billing, Support, or the account owner? And who is allowed to lift a suspension?',
    why: 'Ownership questions have no technical answer, which is exactly why specs skip them. They resurface three weeks after launch as an escalation nobody has the authority to resolve.',
    options: [
      { id: 'q4a', label: 'Billing owns recovery. Support can lift a suspension.', kind: 'answer', reply: 'Then Support needs a permission that does not exist yet. Adding it to scope.' },
      { id: 'q4b', label: 'Support owns both.', kind: 'answer', reply: 'Recorded. I will note that Billing has no visibility in that model, which usually comes back.' },
      {
        id: 'q4c',
        label: 'I do not know.',
        kind: 'unknown',
        reply: 'Recording it. This one has no engineering dependency, so it will not block the build — it will block the launch.',
      },
    ],
  },
  {
    id: 'q5',
    category: 'scope',
    blocking: false,
    question:
      'SEPA covers 36 countries. Your entity holds a creditor identifier for two of them. Which countries are in scope at launch?',
    why: 'The regulatory footprint is almost always narrower than the marketing footprint, and the gap is usually discovered in QA by an engineer with a test IBAN.',
    options: [
      { id: 'q5a', label: 'France and Germany only.', kind: 'answer', reply: 'Then the country selector needs to hide SEPA elsewhere, rather than fail after the mandate is signed. Writing that as a criterion.' },
      { id: 'q5b', label: 'All SEPA countries.', kind: 'answer', reply: 'That requires creditor identifiers we do not hold. Flagging it as a legal dependency before development starts.' },
      { id: 'q5c', label: 'I do not know.', kind: 'unknown', reply: 'Recording it. Legal can answer this in a day, and it changes the checkout UI.' },
    ],
  },
  {
    id: 'q6',
    category: 'edge',
    blocking: false,
    question:
      'What if the mandate is signed by someone who is not an account admin — a finance controller with no seat? Do they need an account to sign?',
    why: 'The person who signs the mandate is rarely the person who uses the product. If they need a seat, you have just added a licence cost to your own checkout.',
    options: [
      { id: 'q6a', label: 'A limited billing-contact role, no product access, no licence cost.', kind: 'answer', reply: 'Good — that is a new role, so it belongs in scope rather than being assumed. Adding a user story.' },
      { id: 'q6b', label: 'No account at all — signature by emailed link.', kind: 'answer', reply: 'Simpler to build, harder to audit. I will note the audit-trail trade-off in the risks section.' },
      { id: 'q6c', label: 'I do not know.', kind: 'unknown', reply: 'Recording it. This one is cheap to decide and expensive to discover late.' },
    ],
  },
  {
    id: 'q7',
    category: 'metric',
    blocking: false,
    question: 'What number would make this a success in 90 days — and what number would make you roll it back?',
    why: 'A goal without a rollback threshold is a wish. The second number is the one that gets negotiated away later, so it has to be written down before anyone is attached to the launch.',
    options: [
      {
        id: 'q7a',
        label: '25% of new EU subscriptions on SEPA. Roll back above a 4% failed-payment rate.',
        kind: 'answer',
        reply: 'Both numbers recorded, including the rollback. That second one is the one that will matter.',
      },
      { id: 'q7b', label: 'No target yet.', kind: 'unknown', reply: 'Recording it. Without it there is no way to tell whether this worked, only whether it shipped.' },
    ],
  },
  {
    id: 'q8',
    category: 'non-goal',
    blocking: false,
    question: 'Should refunds also go out over SEPA credit transfer, or do refunds stay on the current manual process?',
    why: 'The refund path is the most reliably forgotten half of a payment feature, and it is the half your finance team will ask about on day one.',
    options: [
      { id: 'q8a', label: 'Out of scope. Refunds stay manual for now.', kind: 'answer', reply: 'Explicit non-goal. That sentence will save you a conversation in the launch review.' },
      { id: 'q8b', label: 'In scope.', kind: 'answer', reply: 'Then this is a second payment integration, not an extension of the first. Sizing it separately.' },
      { id: 'q8c', label: 'I do not know.', kind: 'unknown', reply: 'Recording it. Finance will decide this for you if you do not.' },
    ],
  },
]

export const optionById = (qid: string, oid: string) => QUESTIONS.find((q) => q.id === qid)?.options.find((o) => o.id === oid)

/* ── The generated spec ──────────────────────────────────────────── */

export interface Story {
  id: string
  title: string
  criteria: string[]
  blockedBy?: string
}

export const STORIES: Story[] = [
  {
    id: 'VS-101',
    title: 'As a new customer in a supported country, I can choose SEPA direct debit at checkout.',
    criteria: [
      'Given I am subscribing from a supported country, when I reach payment, then SEPA direct debit is offered alongside card.',
      'Given I am subscribing from an unsupported country, when I reach payment, then SEPA is not offered at all — it is never shown and then rejected.',
      'Given I select SEPA, when I submit an IBAN that fails checksum validation, then I see a field-level error before any mandate is created.',
    ],
  },
  {
    id: 'VS-102',
    title: 'As a finance contact without a product seat, I can sign a mandate.',
    criteria: [
      'Given I receive a mandate request, when I open it, then I can sign without creating a full account.',
      'Given I sign a mandate, when it is stored, then my name, timestamp and IP are retained for the audit trail.',
      'Given I hold a billing-contact role, when I log in, then I can see invoices and nothing else.',
    ],
  },
  {
    id: 'VS-103',
    title: 'As a billing admin, I can see the state of my subscription while a collection is settling.',
    criteria: [
      'Given a mandate is signed and collection is pending, when I open billing, then I see the expected settlement date.',
      'Given a collection fails, when I open billing, then I see the reason code in plain language, not the bank code.',
    ],
    blockedBy: 'D1',
  },
  {
    id: 'VS-104',
    title: 'As billing operations, I am notified when a collected payment is reversed.',
    criteria: [
      'Given a payment is reversed within the 8-week window, when the reversal is received, then the account is flagged and the owner is notified within 1 hour.',
      'Given an account is flagged, when the suspension trigger fires, then access is restricted according to the agreed dunning sequence.',
    ],
    blockedBy: 'D2',
  },
]

export interface EdgeCase {
  situation: string
  behaviour: string
  from: string
}

export const EDGE_CASES: EdgeCase[] = [
  { situation: 'IBAN valid, but the country is out of scope', behaviour: 'SEPA is not offered; card remains the only option', from: 'Q5' },
  { situation: 'Mandate signed by a non-admin finance contact', behaviour: 'Billing-contact role created, no product access, no licence charge', from: 'Q6' },
  { situation: 'First collection fails after the mandate is signed', behaviour: 'Account state depends on open decision D1', from: 'Q2' },
  { situation: 'Payment reversed at week 7 of active use', behaviour: 'Flag, notify, then suspend per the dunning sequence', from: 'Q3' },
  { situation: 'Customer cancels the mandate at their bank without telling us', behaviour: 'Treated as a failed collection at the next cycle; no separate flow', from: 'derived' },
  { situation: 'Two mandates signed for the same account', behaviour: 'Most recent supersedes; previous is revoked and archived', from: 'derived' },
]

export interface OpenDecision {
  id: string
  question: string
  owner: string
  blocks: string
  askedAt: string
}

export const DECISION_TEMPLATES: Record<string, OpenDecision> = {
  q1: { id: 'D0', question: 'Is existing-customer migration in scope?', owner: 'Product', blocks: 'Estimation — the two options differ by roughly 2×', askedAt: 'Q1' },
  q2: { id: 'D1', question: 'What access does an account have between mandate signature and settlement?', owner: 'Finance + Product', blocks: 'VS-103 · cannot be built without it', askedAt: 'Q2' },
  q3: { id: 'D2', question: 'What is the dunning sequence after a reversal?', owner: 'Finance', blocks: 'VS-104 acceptance criteria', askedAt: 'Q3' },
  q4: { id: 'D3', question: 'Who owns recovery, and who may lift a suspension?', owner: 'Support lead + Billing', blocks: 'Launch readiness, not the build', askedAt: 'Q4' },
  q5: { id: 'D4', question: 'Which countries are in scope at launch?', owner: 'Legal', blocks: 'Checkout country logic', askedAt: 'Q5' },
  q6: { id: 'D5', question: 'Does a mandate signatory need an account?', owner: 'Product', blocks: 'VS-102', askedAt: 'Q6' },
  q7: { id: 'D6', question: 'What are the success and rollback thresholds?', owner: 'Product', blocks: 'Launch review', askedAt: 'Q7' },
  q8: { id: 'D7', question: 'Are SEPA refunds in scope?', owner: 'Finance', blocks: 'Scope boundary', askedAt: 'Q8' },
}

/** What a one-line prompt produces instead. */
export const NAIVE_PRD = `# SEPA Direct Debit — Product Requirements

## Overview
Users should be able to pay for their subscription using SEPA direct debit.

## Requirements
- The system shall support SEPA direct debit as a payment method at checkout.
- Users shall be able to sign a SEPA mandate securely.
- The system should handle payment failures gracefully.
- Appropriate error messages should be displayed to the user.
- The feature should comply with all applicable regulations.
- The solution should be scalable and maintainable.

## User Stories
- As a user, I want to pay by direct debit so that I do not have to use a card.
- As an admin, I want to manage my payment methods.

## Success Metrics
- Increased adoption of SEPA as a payment method.
- Reduced payment friction for European customers.`

export const NAIVE_PROBLEMS = [
  { phrase: 'handle payment failures gracefully', issue: 'Which failure? At checkout, at settlement, or a reversal eight weeks later? Three different behaviours, one sentence.' },
  { phrase: 'comply with all applicable regulations', issue: 'Names no regulation and no country. This is the sentence that hides the fact that nobody checked the creditor identifier.' },
  { phrase: 'As a user, I want to pay by direct debit', issue: 'Not testable. No acceptance criteria, no edge case, no failure path.' },
  { phrase: 'Increased adoption', issue: 'No baseline, no target, no rollback threshold. Unfalsifiable.' },
]

export const INTERROGATION_INTRO =
  'I am not going to write this yet. First I have eight questions, and three of them will probably be uncomfortable.'
