# Prompt: Generate release note bullets from Jira text

<!--
  Purpose: Convert Jira issue text (summary, description, acceptance criteria)
           into clean, customer-facing release note bullets.
  Placeholders: {jira_text}, {product}, {version}, {audience}
  Output: Markdown bullet list
  Last reviewed: 2026-05-14
-->

## User prompt template

```
You are writing release note bullets for a technical documentation team.

Product: {product}
Version / release: {version}
Audience: {audience}

Jira issue text (summary, description, acceptance criteria):
---
{jira_text}
---

Generate customer-facing release note bullets.

Requirements:
- Write from the customer's perspective: what they can now do, or what changed.
- Start each bullet with a past-tense verb (e.g. "Added", "Fixed", "Improved",
  "Removed", "Changed").
- One bullet per distinct change. Do not combine unrelated changes.
- Do not include internal Jira IDs, sprint names, or developer names.
- Do not promise future functionality; only describe what is delivered.
- Use plain language suitable for administrators and end users.
- If the source text mentions a UI path or field name, include it using
  backtick formatting (e.g. `Set Up HCM > Absence Types`).
- Flag any item where the change has a breaking impact with: ⚠ BREAKING CHANGE

Format:
## What's new in {product} {version}

- (bullet)
- (bullet)

## Assumptions
- (list, or "None")

## Questions for SME
- (list, or "None")
```

## Example output

```markdown
## What's new in PeopleSoft HCM 9.2 Update Image 47

- Added support for partial-day absence requests in the employee self-service portal.
- Fixed an issue where accrual balances did not update after a retroactive
  hire-date change.
- Improved performance of the **Absence Forecast** calculation for employees
  with more than 10 years of service history.

## Assumptions
- "Retroactive hire-date change" refers to the HR administrator correcting
  a hire date in the Job Data component.

## Questions for SME
- Does the partial-day absence feature require a new absence type configuration,
  or does it work with existing types?
```
