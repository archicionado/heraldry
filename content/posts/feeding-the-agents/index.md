---
title: "Feeding the agents"
summary: "Why plain, structured text files are the best ground for AI agents, and two tracks to take Heraldry further."
weight: 17
paths: []
deeper: ["architect", "teacher", "engineer"]
series: true
view: "agents"
date: 2026-11-25
tags: ["ai", "agents", "mcp", "structured data"]
---
Agents are now part of the crew. What they can do for architecture depends less on the model than on **what we hand them to read**.

## Two tracks to start with

1. **An MCP server on top of Heraldry.** Heraldry already consolidates the model, the decisions and the radar into one dataset. An [MCP](https://modelcontextprotocol.io/) server could expose that dataset, so an agent asks one portal for consolidated architecture material instead of crawling repositories. *This is a direction, not a feature: nothing of it exists yet.*
2. **Steal the concepts, then improve them.** Two ideas travel well without any of our code:
   - **Decrease the mental load of deciding.** Correlate the sources, filter dynamically, keep the hierarchy in sight.
   - **Produce the marketing assets.** When the map, the timeline and the tour are one export away, nobody outside the guild needs to ask for "an architecture slide" for their deck.

We built a toolkit to fill the gap. Use its facilities, or get inspired by its mindset. Both are fine.

{{< insight >}}
Both tracks rest on the same bet: **architecture knowledge kept as structured text files in a repository**.
{{< /insight >}}

## Bread for agents

An agent reads text, follows references and checks its own work. Our sources are made for that:

| Source | What an agent gets |
|---|---|
| C4 workspace (DSL) | named elements, explicit relationships, a real hierarchy |
| ADRs (Markdown) | a templated document: front matter, status, date, links to the elements they touch |
| Radar (Markdown) | one item per file: front matter (ring, quadrant) plus rich content from a template |
| All of it in Git | history, diffs, review and a single source of truth |

Each file is small, diffable and has the same shape every time. Ask "which decisions touch this system?" and the answer is a lookup, not an interpretation.

## What agents choke on

Slides, Visio files, exported diagrams and screenshots are made for human eyes.

{{< visual src="agent-pains.svg" kind="diagram" caption="Six reasons agents struggle with pictures of a system." >}}

An agent can guess from such material, but a guess is not a fact. Worse, it will guess with confidence.

## We have seen this movie

Operations went through the same change. Logs began as free text that only a person could grep. Then came the three pillars of telemetry: **logs, metrics and traces**, with shared names and correlation identifiers. It was a game changer a few years ago, and nobody has questioned it since.

Structure did not make telemetry less human. It made it **queryable**, so tools, and now agents, could work on it. Architecture knowledge deserves the same step: from pictures about the system to data that describes it.

## Know your league

A word of caution, from Kuchiki Byakuya, captain of the 6th Division and wielder of Senbonzakura. A lesser fighter has just advised him to exploit an opening. He needs no such advice, and says so:

{{< quote label="Know your league" by="Kuchiki Byakuya" >}}
Are you telling me to exploit an opening for the likes of you? Do not speak out of your league, boy.
{{< /quote >}}

Think of the agent as the one giving advice, and of the architect as the captain. The "opening" is a gap the agent spots in the model: a container no decision explains, a technology nobody owns, an ADR that contradicts another. The agent may point at it. Whether it matters, and what to do about it, is the architect's call, made with context the files do not hold:

- Heraldry shows what the files **say**. It does not know whether they are right.
- An agent that reads the model can summarise it, cross-check it and spot gaps. It does not **decide**; that stays with the architect.
- We keep to our own league too: we are cartographers and toolmakers, not AI researchers. We make no claim about models, benchmarks or what comes next.

Our claim is small and, we think, safe: feed agents clean, structured, versioned text and they will serve you better than slides ever could.

{{< takeaway >}}
Structure is what makes knowledge usable by agents, as it did for telemetry. Keep your architecture as text, and keep your claims modest.
{{< /takeaway >}}

{{< sources >}}
- [The cartographer's trade]({{< relref "the-cartographers-trade" >}}): architects as map makers, not box drawers.
- [C4 model bootcamp](https://archicionado.github.io/c4-bootcamp/): one map, several zoom levels, one shared vocabulary.
{{< /sources >}}
