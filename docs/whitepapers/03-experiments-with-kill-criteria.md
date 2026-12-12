# White Paper 3: Growth Experiments With Kill Criteria

*Ready Visuals · startup-growth plugin · Draft v0.1*

## Summary

An experiment is only useful if its result can change a decision. This paper explains how to design a growth experiment so that it can fail cleanly: one hypothesis, one primary metric, a guardrail metric, and kill and scale criteria written before the test starts. It also covers the most common ways experiments are corrupted and how to avoid them.

## The problem

Many teams run tests without deciding in advance what they will do with the result. When the result arrives, it is read in whatever direction supports the current plan. Three things usually go wrong:

1. **The target moves.** A test that was supposed to lift conversion by 10 percent is judged a success at 4 percent because the revenue number looked good.
2. **Several changes run together.** The team cannot say which change caused the outcome.
3. **Nothing is stopped.** Experiments that are not clearly failing continue indefinitely, consuming time and attention.

## Anatomy of a sound experiment

### Hypothesis

Write it as: "If we [change], then [primary metric] will [direction] by [amount] for [segment], because [reason]." The "because" matters. It names the mechanism, so a result can teach something even when the test fails.

### Primary metric

Choose one. It should be close to the value the change is meant to deliver and measurable within the test period. Metrics such as "brand awareness" are hard to test in weeks; a metric like "visitors who start onboarding" is easier.

### Guardrail metric

Choose one metric that must not get worse. For example, a price test might use conversion as the primary metric and refund rate as the guardrail. A result that raises conversion while doubling refunds is a failure.

### Baseline and target

Record the current value and the period it covers. A baseline without a period is not a baseline. Set the target as a change from the baseline, not as an absolute number that may be unreachable.

### Sample size or duration

Decide the minimum traffic or time needed before reading the result. If the traffic is too low to reach that minimum in a reasonable time, the test is not feasible as designed. Redesign it, for example by testing a larger change or a higher-traffic page.

### Kill and scale criteria

Write both before the test starts. The kill criterion says when to stop: the primary metric has moved the wrong way beyond an agreed threshold, or the guardrail has degraded. The scale criterion says when to invest more: the primary metric has moved by the target with the guardrail intact. Anything between the two is "needs more data," and the test should have a date by which that decision is made.

## Rules that keep experiments honest

- **One experiment per audience at a time** where possible. If two tests share the same users, their results interact.
- **Never change criteria mid-test.** If a new question comes up, record a new experiment.
- **Report the baseline, sample size and period** with every result. A percentage without a denominator is not evidence.
- **Read the result before deciding what it means**, and record the decision and the reason in the log, even when the reason is "stopped; the guardrail failed."

## Common failure modes

- **Peeking and stopping early.** Checking daily and stopping at the first good-looking number inflates false positives. Use the minimum sample defined before the test.
- **Novelty effects.** A change may win for a week because it is new. Note the period and look for the same pattern in a later window before scaling.
- **Survivor framing.** Reporting only the segments that improved hides the ones that got worse. Report the guardrail for every segment the test touched.
- **Confusing a win with a cause.** A metric that rose during a test may have risen for other reasons. A second test, or a holdout group, is needed to attribute it.

## The experiment log

Every experiment gets one entry with its status (planned, running, stopped, scaled, concluded), its criteria, its result, and its decision. A log of stopped experiments is as valuable as a log of wins: it stops the team from re-running a test that already failed.

## Using the method with the plugin

The `growth-experiment` skill walks through each element above and appends the entry to `growth/experiments.md` using `templates/experiment.md`. The `growth-review` skill applies the kill and scale criteria at each weekly review.

## Limits

These rules reduce bias. They do not make small samples reliable, and they do not replace a statistical test where one is needed. For tests with very low traffic, the honest answer is often that the experiment cannot answer the question, and the team should test a bigger change or learn from customers directly.
