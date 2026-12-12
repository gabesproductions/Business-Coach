# startup-growth

Open-source Claude Code skills for startup validation and growth. Keep your goals, experiments and weekly decisions in plain markdown files in your project, and let Claude help you run the work.

## What's included

| Skill | Use it for |
|---|---|
| `growth-setup` | Create the `growth/` workspace and your founder profile |
| `validate-idea` | Pressure-test an idea and design the cheapest test |
| `growth-experiment` | Plan one experiment with hypothesis, metric and kill criteria |
| `growth-review` | Weekly scorecard, experiment verdicts and three decisions |
| `pricing-check` | Unit economics, price options and a pricing test |
| `investor-update` | Monthly update draft, saved for you to send |
| `launch-checklist` | Launch plan with owners, dates and a readiness gate |

A session-start hook reads `growth/profile.md` and `growth/experiments.md` in your project, if they exist, so Claude starts with your targets and running tests.

## Install

Requires [Claude Code](https://docs.claude.com/claude-code) and Node.js (used by the session-start hook).

From a clone of this repo, point Claude Code at the plugin folder for a local test:

```powershell
claude --plugin-dir "D:\Projects\startup-growth-plugin"
```

To install from GitHub once this repo is published, add it as a marketplace and install the plugin with Claude Code's `/plugin` command. The exact commands depend on your Claude Code version; check the current plugin docs.

## Start

In your project folder, run:

```
/growth-setup
```

Claude asks a few questions and writes `growth/profile.md`. Then try `/validate-idea` or `/growth-review`.

## Your data

Everything lives in `growth/` in your project, as markdown:

- `growth/profile.md`: company, customer, goals, north-star metric
- `growth/experiments.md`: experiment log with kill criteria
- `growth/decisions.md`: weekly review entries
- `growth/updates/`: investor update drafts
- `growth/launches/`: launch checklists

The plugin only reads and writes files inside `growth/`. It does not send anything anywhere, and it does not store credentials. Check the hook in `hooks/session-start.js`; it is short and read-only.

## White papers

The method behind the skills is written up in [docs/whitepapers](docs/whitepapers/README.md):

1. [A Weekly Operating Rhythm for Growth](docs/whitepapers/01-weekly-growth-operating-rhythm.md)
2. [Validating an Idea Before You Build It](docs/whitepapers/02-validating-an-idea-before-building.md)
3. [Growth Experiments With Kill Criteria](docs/whitepapers/03-experiments-with-kill-criteria.md)

## Design rules

- One metric per experiment, plus a guardrail. Kill and scale criteria are written before the test starts.
- Claude marks missing numbers as missing rather than estimating them.
- Investor updates are drafted and saved, never sent.

## Contributing

Issues and pull requests are welcome. Good first contributions: a new skill for a specific playbook, a template, or a tutorial. Keep skills to one job, with a clear output and explicit rules.

## License

MIT. See [LICENSE](LICENSE). Copyright (c) 2026 Ready Visuals.
