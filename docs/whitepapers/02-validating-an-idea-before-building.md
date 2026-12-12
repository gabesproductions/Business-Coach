# White Paper 2: Validating an Idea Before You Build It

*Ready Visuals · startup-growth plugin · Draft v0.1*

## Summary

Building is the most expensive way to learn whether an idea is worth pursuing. This paper describes a method for finding the one assumption most likely to kill a startup, designing the cheapest test for it, and deciding in advance what result means stop. The method uses no statistics that the founder cannot check, and it can usually be run in one to two weeks.

## The problem

A new idea feels most convincing before anyone has tested it. Founders then collect supporting signals, such as friends' encouragement, impressive market-size figures or a competitor's success, and treat them as validation. These signals are weak. They do not show that the specific customer has the specific problem, will change what they do today, and will pay.

## Step 1: Write the problem in one sentence

Use this form: "[customer type] struggles to [job] because [cause], and they currently [workaround]."

If the founder cannot name a current workaround, the problem may not be painful enough to pay for. That is a finding, not a failure of writing.

## Step 2: List the assumptions

Every startup rests on a small number of assumptions. Most are about four things:

- **Existence:** the customer has this problem.
- **Pain:** the problem is costly enough that they want it solved.
- **Willingness:** they will change their behavior or pay.
- **Reach:** the founder can find and sell to them at a workable cost.

Write each assumption as a statement that could be false.

## Step 3: Rank by risk

For each assumption, ask: if this is false, does the idea die? Rank the assumptions by how fatal they are and how uncertain the founder is. The top one is the test to run first. Most founders rank "they will pay" high and "the problem exists" low, which is backwards: the problem's existence is usually the first thing to test.

## Step 4: Design the cheapest test

Match the test to the assumption:

- **Existence and pain:** customer interviews. Ask about the last time the problem happened, what they did, and what it cost. Do not ask whether they would use a product.
- **Willingness:** a landing page with a real call to action, such as a waitlist that asks for a company email, or a pre-order with a refund promise. Measure the rate at which visitors take the action.
- **Reach:** a small paid or direct outreach test. Measure the cost per qualified conversation.
- **Delivery:** a manual or concierge version of the service, delivered by hand before any software is built.

## Step 5: Set the threshold before testing

Before any data comes in, write down two numbers: the result that means continue, and the result that means stop or change direction. For interviews, a threshold might be "at least seven of ten interviewees describe the problem as having cost them money or time in the last month." For a landing page, it might be "at least 5 percent of qualified visitors join the waitlist." The number is less important than the fact that it was written first.

## Step 6: Interpret the result honestly

- A passing result on a small sample is a reason to run a larger test, not a reason to build.
- A failing result is information. Check first whether the test was fair: were the right people reached, and was the offer clear?
- Mixed results usually mean the segment or the promise is wrong. Narrow the customer before changing the product.

## Common mistakes

- **Testing the solution instead of the problem.** Asking "would you use this?" invites polite yes answers.
- **Counting friends and family.** They are not a representative sample.
- **Using AI-generated market sizes as evidence.** A market-size figure without a source is an assumption.
- **Building the product to test it.** A product is the most expensive test available.

## Using the method with the plugin

The `validate-idea` skill takes a founder through steps 1 to 5 and saves the plan in `growth/experiments.md`. It flags any claim that lacks a source as unverified.

## Limits

This method tests whether a problem is real and whether a specific customer will act. It does not guarantee that the business will be profitable, which depends on the unit economics in White Paper 3 and on execution the method cannot measure.
