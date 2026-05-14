# Prompt: Generate a DITA task topic

<!--
  Purpose: Turn procedural source text into a well-formed DITA task topic.
  Placeholders: {source_text}, {product}, {audience}
  Output: DITA XML fragment (task.dtd)
  Last reviewed: 2026-05-14
-->

## User prompt template

```
You are writing a DITA task topic for the following product and audience.

Product: {product}
Audience: {audience}

Source text (notes, Jira description, or meeting extract):
---
{source_text}
---

Generate a complete, well-formed DITA task topic using task.dtd.

Requirements:
- Title must describe the user's goal in the form "Verb + object"
  (e.g. "Configure an absence type", "Generate a payroll report").
- Write a <shortdesc> of 1–2 sentences.
- Use <prereq> for any prerequisites.
- Use <context> for brief background (2–3 sentences max; no procedures here).
- Use <steps> with one <cmd> per <step>. Each <cmd> starts with an imperative verb.
- Use <info> within a step for clarifying information not in the command itself.
- Use <stepresult> when the UI confirms an action.
- Use <result> after <steps> for the overall outcome.
- Use <postreq> for follow-up tasks if needed.
- Use DITA phrase-level elements: <uicontrol>, <menucascade>, <filepath>,
  <userinput>, <varname>, <codeph>.
- Do not include conceptual explanations as steps. Move background to <context>.
- The topic id must use underscores (e.g. configure_absence_type).
- Begin with: <!-- AI-GENERATED DRAFT — review before publishing -->

After the XML, provide:
## Assumptions
- (list)

## Questions for SME
- (list)
```

## Example output (abbreviated)

```xml
<!-- AI-GENERATED DRAFT — review before publishing -->
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE task PUBLIC "-//OASIS//DTD DITA Task//EN" "task.dtd">
<task id="configure_absence_type">
  <title>Configure an absence type</title>
  <shortdesc>Add a new absence type and set its accrual rules and
  eligibility criteria.</shortdesc>
  <taskbody>
    <prereq><p>You must have the HCM Administrator role.</p></prereq>
    <steps>
      <step><cmd>Navigate to <menucascade>...</menucascade>.</cmd></step>
    </steps>
  </taskbody>
</task>
```
