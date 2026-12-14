---
title: "Time as a lens"
summary: "What a timeline teaches us about records, usage and decision patterns."
weight: 15
paths: ["teacher"]
deeper: ["architect"]
series: true
view: "time"
date: 2026-11-24
tags: ["time", "history", "patterns"]
---
Architecture is rarely *a state*. It is a *trajectory*. Nearly every dataset in the toolkit has a date: ADRs, radar entries, campaign moves. Time is the common thread, and the best way to correlate them.

{{< insight >}}
Date every record and relations can appear that no single list could show: a technology held the week an ADR superseded another. Today each pillar has its own timeline, decisions on one and radar movements on the other. **A single shared time axis is still to come.**
{{< /insight >}}

{{< visual src="time-both.png" caption="Two dated lenses on the same land: decisions on the timeline, radar movements in the guild panel. Not yet one view." >}}

## Three uses of time

1. **Explain the present**: why is it like this? Walk the chain of decisions.
2. **Spot patterns**: bursts, silences, reversals (see [chapter 10]({{< relref "the-expedition-log" >}})).
3. **Replay**: play a campaign, and one day replay the model at each decision (workspace diff, still open).

## What to record so time is useful

- A **date** on everything.
- The **subject** of each decision.
- **Supersession** links, so history is a graph and not a pile.
- Radar **movements**, not only the current ring.

## Time and trust

Dated, linked records are also easier to audit and to teach from. A learner can follow a real chain of reasoning instead of a final diagram.

{{< visual src="time-replay.webm" kind="clip" caption="Scrubbing the campaign slider: time as navigation." >}}

{{< takeaway >}}
If a record has no date, it has no place on the map.
{{< /takeaway >}}
