---
title: "The expedition log"
summary: "Reading an ADR timeline: stars on a date axis, lanes per element, supersession arcs."
weight: 10
paths: ["architect"]
series: true
view: "timeline"
date: 2026-11-24
tags: ["adr", "timeline", "decisions"]
---
ADRs are logs of an expedition: each records where we turned and why. Read as files, they are a pile of pages. Read on a time axis, they become a **journey**.

{{< visual src="timeline.svg" kind="export" caption="The ADR timeline: stars on a date axis, a lane per element." >}}

{{< insight >}}
The value of an ADR is not one decision, it is **the pattern across decisions**: pace, clusters, reversals, orphans.
{{< /insight >}}

## How to read it

- **Stars** on the horizontal axis are decisions, placed by date and coloured by status.
- **Lanes** are elements. Each ADR declares its `subject` in its front matter, the one element it is about, and that is its lane, marked by the star. Elements it changes (`concerns`) are filled dots on their own lane, joined by a solid line. Elements it only affects (`impacts`) are hollow dots, joined by a dotted line.
- **Dashed arcs** are supersession: this decision replaced that one.
- Click a lane to focus the element in the land; open a star to read the scroll.

## What patterns say

| Pattern | Reading |
|---|---|
| A cluster of stars on one lane | a system under change, or under debate |
| Long silence | stability, or a team that stopped recording |
| Many superseded arcs | decisions made too early, or spikes that never happened |
| A star with no lane | an orphan: a decision that no element carries |

## Both directions

From an element, you see its decisions. From a decision, you see its blast radius. The timeline is the bridge: it explains *why the land looks like this today*.

{{< visual src="timeline-focus.webm" kind="clip" caption="Click a lane: the land focuses the element and its scrolls light up." >}}

{{< takeaway >}}
Write ADRs with the timeline in mind: a date, a subject, the elements touched, what it supersedes. The log pays interest.
{{< /takeaway >}}

{{< sources >}}
- [Architecture Advice Process](https://archicionado.com/p/architecture-advice-process/): decide fast, by asking those who know and those affected.
{{< /sources >}}
