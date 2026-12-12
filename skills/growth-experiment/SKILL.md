---
name: growth-experiment
description: Plan a single growth experiment with a hypothesis, metric, target, duration and kill criteria. Use when the user wants to test a marketing, acquisition, activation, retention or pricing change.
---

# Plan a growth experiment

Goal: one experiment, one metric, one decision. No experiment runs without a written kill criterion.

## Steps

1. **Read context.** Check `growth/profile.md` for the current north-star metric and `growth/experiments.md` for running or recent experiments. Warn if more than two experiments are already running; overlapping tests make results unreadable.
2. **Hypothesis** in this form: "If we [change], then [metric] will [direction] by [amount] for [segment], because [reason]."
3. **Metric**: exactly one primary metric, plus one guardrail metric that must not get worse (for example, conversion up but refunds up is a fail).
4. **Baseline and target**: current value (with the period it was measured over) and the target. If no baseline exists, the first step is to measure it.
5. **Sample and duration**: how many users or days are needed. If the traffic is too low to reach a conclusion in a reasonable time, say so and propose a different test.
6. **Kill criteria** and **scale criteria**: what result means stop, and what result means invest more. Set both before starting.
7. **Log it**: append to `growth/experiments.md` with status `planned`, using `templates/experiment.md`.

## Output

- Hypothesis, primary metric, guardrail metric
- Baseline, target, sample size, duration
- Kill and scale criteria
- Next action with a date

## Rules

- Never change the target or criteria after the experiment starts. If the founder wants to, record a new experiment instead.
- Do not report "results" without the baseline, sample size, and period.
