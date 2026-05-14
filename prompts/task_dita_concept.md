# Prompt: Generate a DITA concept topic

<!--
  Purpose: Turn raw source text into a well-formed DITA concept topic.
  Placeholders: {source_text}, {product}, {audience}
  Output: DITA XML fragment (concept.dtd)
  Last reviewed: 2026-05-14
-->

## User prompt template

```
You are writing a DITA concept topic for the following product and audience.

Product: {product}
Audience: {audience}

Source text (notes, Jira description, or meeting extract):
---
{source_text}
---

Generate a complete, well-formed DITA concept topic using concept.dtd.

Requirements:
- Include a meaningful <title> that describes the idea, not the tool.
- Write a <shortdesc> of 1–2 sentences summarizing the concept.
- Use <conbody> with <p> for prose, <section> with <title> for logical groupings,
  and <dl> / <ul> for lists where appropriate.
- Do not include procedural steps (no <steps>). If the source text contains
  procedures, note them in Questions for SME.
- Use DITA phrase-level elements where appropriate:
  <uicontrol>, <codeph>, <filepath>, <varname>, <userinput>, <systemoutput>.
- The topic id must use underscores (e.g. absence_management_overview).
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
<!DOCTYPE concept PUBLIC "-//OASIS//DTD DITA Concept//EN" "concept.dtd">
<concept id="absence_management_overview">
  <title>Absence management overview</title>
  <shortdesc>Absence management provides a centralized framework for
  configuring leave policies and recording employee absences.</shortdesc>
  <conbody>
    <p>...</p>
  </conbody>
</concept>
```
