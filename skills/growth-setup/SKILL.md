---
name: growth-setup
description: Set up the growth workspace in the current project by creating the growth folder, the founder profile, and the decision and experiment logs. Use when the user says set up growth, start growth tracking, or the growth folder is missing.
---

# Set up the growth workspace

Goal: create the plain-markdown files the other skills read and write, without overwriting anything that exists.

## Steps

1. **Check first.** If `growth/profile.md` already exists, stop and show the user what is there. Do not overwrite.
2. **Create the folder** `growth/` in the current project, with subfolders `updates/` and `launches/`.
3. **Ask the founder** (keep it short, one message):
   - Company or product name, and one sentence describing it
   - Target customer and the problem they have
   - Current stage: idea, pre-revenue, early revenue, or growing
   - Current north-star metric and its value, if any
   - Top two goals for the next quarter
   - Constraints: budget, time per week, team size
4. **Write `growth/profile.md`** from `templates/profile.md`, filling in the answers. Leave unknown fields as "unknown" rather than guessing.
5. **Create empty logs** `growth/experiments.md` and `growth/decisions.md` from their templates, if missing.
6. **Confirm** the files created and suggest the next skill: `validate-idea` if the product is pre-revenue, `growth-review` if it has customers.

## Rules

- Never store API keys, passwords, bank details, or personal identifiers in these files.
- Keep everything in plain markdown so the founder can read and edit it in any editor.
