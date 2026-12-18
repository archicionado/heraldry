---
title: "The blank page problem"
summary: "Why diagrams, ADRs and radars each tell the truth, and still leave us lost."
weight: 1
paths: ["architect", "teacher", "engineer"]
series: true
view: "story"
date: 2026-11-24
tags: ["architecture", "c4", "structurizr", "adr", "radar"]
---
Picture a new joiner asking a simple question about your software: *why is this here, who depends on it, and what did we decide about it?* The answer exists, but it lives in three places: a set of architecture diagrams, a folder of decision records, and a list of approved technologies. Finding it means opening three tools and a dozen browser tabs.

Those three have names, and you will meet them throughout these tales:

- **A C4 model** is a way to draw software architecture at four zoom levels, from the whole system down to its parts. **Structurizr** is a tool for the code-first approach: you write that model as text and generate the diagrams from it.
- **ADRs** (Architecture Decision Records) are short documents that note one decision: what was chosen, why, and what was rejected.
- **A tech radar** is a list of technologies sorted into maturity rings, so a team knows what it recommends.

You do not need to know any of them already. This chapter explains why they leave us lost, which is where Heraldry starts. The [glossary]({{< relref "glossary" >}}) lists every term in one place.

{{< insight >}}
The problem is not missing documentation. It is **missing navigation** between dimensions of the same architecture.
{{< /insight >}}

## A model you cannot walk through

Structurizr and its DSL are powerful: one source of truth, several views. We still love it. But once the stack grows, a view becomes a poster. You zoom, you pan, you lose context, you open another view. Themes are static: brand colours, shapes and icons are hand-maintained in the model, and changing how things look means editing the model. There is no on-the-fly switching, the way layers work in Google Earth, so live exploration stays painful. The diagram is correct and yet nobody *wants* to explore it.

{{< visual src="structurizr-pains.svg" kind="diagram" caption="What we love in Structurizr stays. What we miss is the way from one dimension to the next." >}}

## Decisions you can only read in sequence

ADRs are one of the best habits in the discipline. They are also files. To follow a decision chain you jump from markdown to markdown, holding supersession (which decision replaced which) in your head. Which elements did this decision touch? Which are still affected? The ADR knows. The model does not.

{{< visual src="adr-pains.svg" kind="diagram" caption="What we love in ADRs stays. What we miss is the link between a decision and the rest." >}}

## A radar with a life of its own

The tech radar says *adopt*, *trial*, *assess*, *hold*. The model says which container uses which technology. Correlating the two is a manual task, done now and then and soon forgotten.

{{< visual src="radar-pains.svg" kind="diagram" caption="What we love in the radar stays. What we miss is a link we can follow or correlate." >}}

## The cost of silos

Each silo is up to date. Taken together, they are disconnected. Moving from one dimension to another (from a container to its decisions, from a decision to the technologies it picked) is manual work, so it is skipped. Insight that needs three tabs does not happen in a meeting.

{{< visual src="dimensions-chord.svg" kind="diagram" caption="What a unified dataset makes possible: one chord per question that crosses model, decisions, radar, time and journeys." >}}

## What we wanted instead

A single engine that **aggregates** the sources, **correlates** them, and lets you **move** between dimensions without changing tool. Not another diagram generator: a place you travel through.

| We had | We wanted |
|---|---|
| Static views | A land to explore at any zoom |
| ADRs as files | Decisions placed in time and on the model |
| A radar with a life of its own | Technologies as facilities of the land |
| One reader profile | Architect and engineer, same engine |

{{< takeaway >}}
Before adding another diagram, ask: which *dimension jump* does my audience fail to make today? Build for that jump.
{{< /takeaway >}}

{{< sources >}}
- [The cartographer's trade]({{< relref "the-cartographers-trade" >}}): the metaphor behind this series.
- [Architecture Advice Process](https://archicionado.com/p/architecture-advice-process/): decide fast, by asking those who know and those affected.
- [C4 model bootcamp](https://archicionado.github.io/c4-bootcamp/): one map, several zoom levels, one shared vocabulary.
{{< /sources >}}
