# Counterpart

**The questions before the spec.**

You don't ask it to write a PRD. It interrogates you first — the way a senior PM would — and only
then writes the spec, the user stories, the acceptance criteria and the edge cases. The questions you
can't answer become the most valuable section of the document.

> ⚠️ This is a **front-end demo**. The company ("Verso"), the feature request and the generated spec
> are synthetic. Nothing here describes a real product or a real payment integration.

## The idea

Hand a one-line request to any assistant — *"let customers pay by SEPA direct debit"* — and you get a
fluent specification back in nine seconds. It will contain the phrase **"handle payment failures
gracefully"**.

That sentence is not a requirement. It's the place where a decision should have been, and it's why
the feature gets re-specified twice during the build.

Counterpart inverts the relationship. Eight questions, each with a stated reason for asking:

| | Question | Why it's asked |
|---|---|---|
| Scope | New subscriptions only, or can existing card customers switch? | Two different projects. One is a checkout change; the other is a migration across a billing-cycle boundary. |
| Failure | What's the account state between mandate signature and settlement, five days later? | If the spec doesn't decide, engineering will — usually by granting full access, which is a five-day free trial nobody approved. |
| Failure | A direct debit can be reversed up to 8 weeks later, no reason required. What happens to an account that already consumed 8 weeks? | It's not a payment failure, it's a clawback against a fully onboarded account. |
| Ownership | Who owns recovery, and who may lift a suspension? | Ownership questions have no technical answer, which is why specs skip them and escalations find them. |

…and four more on geography, mandate signatories, success/rollback thresholds, and refunds.

## The output

The spec puts **open decisions at the top, not the bottom**. Every question answered with "I don't
know" becomes a numbered decision with an owner, what it blocks, and the question number it came
from — and the user stories that depend on it are visibly marked *blocked by D1*.

There's also a toggle that shows what the same one-line request produces **without** the
interrogation, side by side with what each of its sentences is hiding. The closing line writes itself:

> Both documents took about the same amount of the model's time. One contains 10 testable criteria,
> 6 edge cases and 3 named open decisions with owners. The other contains the word "gracefully".

## Known limits

- The question set here is hand-written for one feature. A real version needs question *families*
  selected by feature type — a payment feature, a permissions change and an AI feature have
  different failure modes.
- It cannot know your organisation. "Who owns recovery" is answerable only by someone who knows your
  org chart, and the tool can only insist that somebody answers it.
- Eight questions is a deliberate ceiling. Interrogation has a fatigue curve, and question fifteen
  gets a worse answer than question three.
- A spec with zero open decisions is not a triumph. It usually means the questions weren't hard enough.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5178.

## Stack

Vite · React · TypeScript · Tailwind CSS · lucide-react. No backend, no API keys, no tracking.
