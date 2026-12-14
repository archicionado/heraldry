---
title: "Harvesting with agents"
summary: "Agents capture what was discussed, Heraldry aggregates it for humans, and curated data flows back to the agents."
weight: 18
paths: []
deeper: ["architect", "teacher", "engineer"]
series: true
view: "agents"
date: 2026-11-25
tags: ["ai", "agents", "workflow", "harness"]
---
The previous chapter was about **feeding** agents with structured text. This one is about the other direction: what agents **bring back**.

## The trade, with a new pair of hands

[The cartographer's trade]({{< relref "the-cartographers-trade" >}}) is a practice: a C4 model, ADRs and a radar, kept next to the code and evolved with it. Its loop is *plan, execute, capture*. Capture is the step people skip, because no budget line pays for it.

This is where agents earn their place in the daily work. They turn **prompts, plans and executed actions into architecture artifacts**: a decision recorded as an ADR, a new container added to the model, a technology placed on the radar.

{{< insight >}}
AI changes the resolution of the map, not its purpose. Architecture stays a servant function, in service of the decision-makers and never above them.
{{< /insight >}}

## A loop in three moves

| Move | Who | What happens |
|---|---|---|
| **Capture** | agents, with humans | what was discussed, weighed and decided is written down as model, ADR and radar files, in the repository |
| **Aggregate** | Heraldry | the files are read, linked and shown as one consolidated land that a human can explore |
| **Serve back** | Heraldry, then agents | a curated, consolidated dataset is offered again, so the next agent starts from what the team already knows |

Each lap makes the next one better. The agent no longer starts from a blank page, and the human no longer rebuilds the picture from scattered files.

## Where humans stay in charge

- **Capture is a draft.** A person reads what the agent wrote, corrects it and merges it, like any other pull request.
- **The map shows disagreement.** When the model, a decision and the radar say different things, aggregation makes that visible. It does not settle it.
- **Curation is a choice.** What is served back to agents is what the team has reviewed, not everything an agent ever produced.

## A harness to build upon

Put together, these pieces look like a promising **architecture harness**: text files as the source of truth, agents to harvest them, a map to make them readable, and a curated feed to close the loop. Nothing in it is tied to our dataset or our tools. Take the whole, take one piece, or build your own on the same idea.

{{< quote label="A reminder" by="Kuchiki Byakuya" >}}
Do not speak out of your league, boy.
{{< /quote >}}

The reminder goes to the agents in this loop. They harvest, draft and propose; they do not decide what enters the record. That stays with the humans who review it. And we keep to our own league as well: Heraldry today reads and shows the files. The harvesting loop and the serve-back step are **directions we believe in, not features we ship**.

{{< takeaway >}}
Let agents do the capturing, let the map do the showing, and let humans do the deciding. Then hand the reviewed result back to the agents.
{{< /takeaway >}}

{{< sources >}}
- [The cartographer's trade]({{< relref "the-cartographers-trade" >}}): architects as map makers, not box drawers.
- [The Architecture Advice Process](https://archicionado.com/p/architecture-advice-process/): decide fast, by asking those who know and those affected.
{{< /sources >}}
