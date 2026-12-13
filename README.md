# startup-growth: AI startup validation and growth skills for Claude Code

**startup-growth** is a free, open-source Claude Code plugin for founders. It helps you validate a startup idea, plan growth experiments with clear kill criteria, run a weekly growth review, check pricing, draft investor updates and plan product launches. Your goals and decisions live in plain markdown files in your own project, so you can read, edit and version them.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Why use it

- **Validate before you build.** Find the riskiest assumption in your idea and the cheapest test for it.
- **Run growth experiments that can fail cleanly.** Every test gets one hypothesis, one primary metric, a guardrail and kill criteria written before it starts.
- **Review growth every week in 20 minutes.** A scorecard against your targets, experiment verdicts and three decisions for next week.
- **Keep a written record.** Decisions and experiment results stay in your project, so you can see why you did what you did.
- **Stay in control of your data.** Everything is local markdown. Nothing is sent anywhere.

## Skills

| Skill | What it does |
|---|---|
| `/growth-setup` | Creates the `growth/` workspace and your founder profile |
| `/validate-idea` | Pressure-tests an idea and designs the cheapest test for its riskiest assumption |
| `/growth-experiment` | Plans one experiment with hypothesis, metrics, sample size and kill and scale criteria |
| `/growth-review` | Weekly scorecard, experiment verdicts, the bottleneck and three decisions |
| `/pricing-check` | Unit economics, up to three price options and a pricing test |
| `/investor-update` | Drafts a monthly investor or stakeholder update and saves it for you to send |
| `/launch-checklist` | Launch plan with owners, dates, a readiness gate and day-7 and day-30 reviews |

A session-start hook reads `growth/profile.md` and `growth/experiments.md` when they exist, so Claude starts each session with your targets and running tests.

## Quick start

**1. Install Claude Code and Node.js.** The session-start hook uses Node.js.

**2. Install the plugin.** In a Claude Code session, add this repo as a plugin marketplace, then install the plugin:

```
/plugin marketplace add gabesproductions/Business-Coach
/plugin install startup-growth@startup-growth-marketplace
```

To try it from a local clone without installing, start Claude Code with the plugin folder:

```
claude --plugin-dir path/to/Business-Coach
```

If a command isn't recognized, update Claude Code and check the [plugin install docs](https://code.claude.com/docs/en/plugins/install).

**3. Set up your workspace.** In your project folder, run:

```
/growth-setup
```

Claude asks a few questions and writes `growth/profile.md`.

**4. Start working.** Try `/validate-idea` on a new idea, or `/growth-review` once you have customers and numbers.

## FAQ

### What is startup-growth?

A set of Claude Code skills that help founders run the work of early-stage growth: testing ideas, running experiments, reviewing metrics, pricing, investor updates and launches. It is a plugin for [Claude Code](https://docs.claude.com/claude-code).

### Is it free?

Yes. The code is MIT-licensed, so you can use, modify and redistribute it, including commercially, with the copyright notice kept.

### Does it send my data anywhere?

No. The plugin reads and writes files only inside the `growth/` folder of your project. It stores no credentials. The session-start hook is short and read-only, so you can check it yourself in `hooks/session-start.js`.

### Does it work without customers yet?

Yes. Start with `/validate-idea` and `/growth-experiment`. The weekly review needs numbers, and it marks any missing metric as "no data" rather than guessing.

### Does Claude make up numbers?

It is designed not to. The skills mark missing values as missing, flag unsourced market claims as unverified, and do not change experiment targets after a test starts. You still need to check the outputs against your own data.

### Can I use it for something other than startups?

The method works for any small team running growth experiments, such as a side project, a small service business or a product team. The templates assume a product with customers, so you may need to adapt the labels.

## Your data

Everything lives in `growth/` in your project, as markdown:

- `growth/profile.md`: company, customer, goals and north-star metric
- `growth/experiments.md`: experiment log with kill and scale criteria
- `growth/decisions.md`: weekly review entries
- `growth/updates/`: investor update drafts
- `growth/launches/`: launch checklists

## Method and white papers

The reasoning behind the skills is written up in [docs/whitepapers](docs/whitepapers/README.md):

1. [A Weekly Operating Rhythm for Growth](docs/whitepapers/01-weekly-growth-operating-rhythm.md)
2. [Validating an Idea Before You Build It](docs/whitepapers/02-validating-an-idea-before-building.md)
3. [Growth Experiments With Kill Criteria](docs/whitepapers/03-experiments-with-kill-criteria.md)

## Design rules

- One primary metric per experiment, plus a guardrail. Kill and scale criteria are written before the test starts.
- Missing numbers stay missing. Nothing is estimated silently.
- Investor updates are drafted and saved, never sent.

## Contributing

Issues and pull requests are welcome. Good first contributions are a new skill for a specific playbook, a template, a tutorial or a fix to a white paper. Keep skills to one job, with a clear output and explicit rules.

## Keywords

startup validation, growth experiments, weekly growth review, startup metrics, north-star metric, kill criteria, pricing strategy, investor update template, launch checklist, founder tools, Claude Code plugin, AI for startups

## License

MIT. See [LICENSE](LICENSE). Copyright (c) 2026 Ready Visuals.
