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
Every modern team is likely to have a C4 model, a bunch of ADRs and a tech radar, or at least should. Yet even those that do struggle to answer a simple question: *why is this here, who depends on it, and what did we decide about it?* The answer exists. It is spread over three tools and a dozen browser tabs.

{{< insight >}}
The problem is not missing documentation. It is **missing navigation** between dimensions of the same architecture.
{{< /insight >}}

## A model you cannot walk through

Structurizr and its DSL are powerful: a text model, several views, one source of truth. We still love it. But once the stack grows, a view becomes a poster. You zoom, you pan, you lose context, you open another view. Themes are static: brand colours, shapes and icons are hand-maintained in the model, and changing how things look means editing the model. There is no on-the-fly switching, the way layers work in Google Earth, so live exploration stays painful. The diagram is correct and yet nobody *wants* to explore it.

{{< visual src="structurizr-pains.svg" kind="diagram" caption="What we love in Structurizr stays. What we miss is the way from one dimension to the next." >}}

## Decisions you can only read in sequence

ADRs are one of the best habits in the discipline. They are also files. To follow a decision chain you jump from markdown to markdown, holding supersession in your head. Which elements did this decision touch? Which are still affected? The ADR knows. The model does not.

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
