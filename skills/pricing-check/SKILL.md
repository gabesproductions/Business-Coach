---
name: pricing-check
description: Review or propose a price and offer for a product, with the reasoning, the test to run, and the metrics that would show it works. Use for pricing decisions, packaging, discounts, or "should we raise prices".
---

# Pricing check

Goal: a price the founder can test in a week, with the economics written down.

## Steps

1. **Read context.** Check `growth/profile.md` for the product, current price, costs, and customer segments.
2. **Unit economics**: gross margin per customer, customer acquisition cost if known, and payback period. If a number is missing, ask for it. Do not invent costs.
3. **Value check**: what does the customer get, and what do they pay today to solve the same problem (alternatives, time, or staff)? Price relative to that, not to competitors alone.
4. **Options**: give at most three concrete options (for example, keep, raise for new customers only, or add a tier), each with expected effect on conversion, revenue per customer, and churn.
5. **Test**: propose one way to test it (new-customer-only price, A/B landing page, or survey with willingness-to-pay questions). Name the sample, duration, and threshold.
6. **Kill criteria**: conversion drop beyond what the margin gain covers, or refund or churn increase. Write them down before the test.
7. **Log it**: add the decision and test to `growth/experiments.md` using `templates/experiment.md`.

## Output

- Unit economics summary (flag any assumptions)
- Up to three options with trade-offs
- Recommended test with thresholds

## Rules

- Revenue per customer and margin matter more than conversion alone. Always show both.
- Do not recommend a price increase for existing customers without a notice period and a churn plan.
