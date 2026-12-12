---
name: growth-review
description: Run a weekly growth review against the founder's targets, summarize what changed, and decide what to do next week. Use for weekly metrics reviews, growth check-ins, or "how did we do this week".
---

# Weekly growth review

Goal: a 20-minute review that ends with three decisions for next week.

## Steps

1. **Read context.** Load `growth/profile.md` (targets and north-star metric), `growth/experiments.md` (running tests), and the last entry in `growth/decisions.md` if it exists.
2. **Collect this week's numbers.** Ask for: the north-star metric, the primary metric for each running experiment, revenue or pipeline, and churn or refunds. If the founder gives a number without a period, ask for the period.
3. **Compare to targets.** For each metric: actual, target, change versus last week, and status (on track, at risk, off track).
4. **Experiments.** For each running experiment, apply its kill criteria. Say whether it continues, stops, or needs more data. Do not change criteria during review.
5. **Find the one bottleneck.** Name the single stage of the funnel that limits growth this week, with the evidence.
6. **Choose three decisions** for next week, each with an owner (the founder), a deadline, and the metric it should move.
7. **Log it**: append a dated entry to `growth/decisions.md` with the numbers, the bottleneck, and the three decisions.

## Output

- A short scorecard table (metric, actual, target, change, status)
- Experiment verdicts
- The bottleneck and its evidence
- Three decisions with owner, deadline, and metric

## Rules

- If data is missing, mark the metric "no data" and do not estimate it.
- Keep the review to one page of output.
