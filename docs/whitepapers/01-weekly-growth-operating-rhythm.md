# White Paper 1: A Weekly Operating Rhythm for Growth

*Ready Visuals · startup-growth plugin · Draft v0.1*

## Summary

Most early-stage founders do not lack ideas. They lack a repeatable way to decide what to do next and to learn from what they did. This paper describes a weekly operating rhythm with three parts: a scorecard against targets, a small number of experiments with written kill criteria, and three decisions for the coming week. The rhythm takes about 20 minutes once it is routine, and it creates a written record that makes later decisions easier to explain.

## The problem

Founders often work in a loop of activity without a feedback mechanism. They ship features, post content, change prices, and talk to customers, but the connection between effort and outcome is rarely written down. Three symptoms show up repeatedly:

1. **Targets are vague or absent.** "Grow revenue" cannot be checked on Monday.
2. **Changes overlap.** Several things change at once, so no one knows what worked.
3. **Decisions are not recorded.** Six weeks later, nobody remembers why the team stopped something or why it started.

## The rhythm

### 1. A north-star metric and a few supporting metrics

Choose one metric that represents the value delivered to customers, such as weekly active accounts or completed projects. Add two to four supporting metrics that feed it, such as trials started, activation rate and retention. Write the current value, the period it covers, and the target. Store them in one place the founder reads every week.

### 2. A scorecard

Each week, record the actual value for every metric next to its target and its change from last week. Mark each as on track, at risk or off track. If a value is unknown, record "no data." Do not estimate it. A missing number is useful information: it usually means the measurement is missing, and fixing that is a decision in its own right.

### 3. Experiments with written criteria

Run at most two experiments at a time. Overlapping tests make results impossible to read. Each experiment has:

- a hypothesis in the form "if we change X, metric Y will move by Z for segment S, because R"
- one primary metric and one guardrail metric that must not get worse
- a baseline, a target, and a minimum sample size or duration
- a kill criterion and a scale criterion, both written before the test starts

Changing the target after the test starts is the most common way experiments stop producing useful information.

### 4. Three decisions

End each review with three decisions for the coming week. Each decision names an owner, a deadline, and the metric it should move. Fewer than three is fine. More than three usually means none of them will get done.

## Why the rhythm works

The rhythm forces three things that founders often skip. It makes the target explicit, so a result can be judged. It separates measurement from interpretation, so a bad week is recorded before it is explained away. And it leaves a log, so the reasoning behind each decision is available when circumstances change.

## Common failure modes

- **Reviewing activity instead of outcomes.** A review that lists what was done, without the metric it was supposed to move, is a status meeting.
- **Moving the goalposts.** If the kill criterion is changed after a bad result, the experiment has been replaced by a new one. Record it as a new experiment.
- **Too many metrics.** If the scorecard has more than six lines, the founder will stop reading it.
- **Skipping the bottleneck.** A growth review should name the one stage of the funnel limiting growth this week. If every stage looks equally important, the data is not detailed enough yet.

## Using the rhythm with the plugin

The `growth-setup` skill creates the profile and log files. `growth-experiment` plans each test with its criteria. `growth-review` runs the weekly scorecard and writes the decisions into `growth/decisions.md`. The files are plain markdown, so the rhythm works without the plugin too.

## Limits

This rhythm assumes measurable outcomes. Early-stage products with no customers need the validation work in White Paper 2 first. The rhythm also does not replace judgment; it makes judgment easier to check.
