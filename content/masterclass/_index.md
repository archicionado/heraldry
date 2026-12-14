---
title: "Master class"
kicker: "Teach with the map"
---
**Navigate the architecture you already have.** A full-day workshop (9:00 to 17:15, lunch included) for intermediate to advanced engineers and architects. The morning explores the land; the afternoon practises the cartographer's trade in the agentic era.

## Learning goals

- Read a C4 model, ADR log and tech radar as one connected body of knowledge.
- Choose the right visual encoding for a question (hierarchy, routing, comparison, time).
- Reduce mental load: scope, filter, generalise.
- Model every relationship and let the view filter, instead of thinning the model to tidy a picture.
- Take the map with you: export slides, and make it readable by everyone.
- Write records (ADRs, radar entries, dynamic views) that stay useful on a map.
- Feed and harvest from agents: give them structured, correlated context, and keep a human mental model to review what they bring back.

## Agenda

{{< visual src="agenda.svg" kind="diagram" caption="Two swimlanes, one day: demos in vert, talks in azure, exercises in tenné, discussion in gules, breaks in dashes." >}}

<details>
<summary>The agenda as a table</summary>

| Time | Block | Format |
|---|---|---|
| 9:00 | Why the blank page problem matters | talk, chapters 1 to 3 |
| 9:25 | The land: C4 as map layers, two readers | demo, chapters 4 and 5 |
| 9:55 | Hierarchy, routes and terrains | demo and pairs, chapters 6 to 9 |
| 10:30 | *Break* | |
| 10:45 | Memory: decisions, radar, federation | demo, chapters 10 to 12 |
| 11:15 | Stories: campaigns, royal progress, time | demo, chapters 13 to 15 |
| 11:45 | First exercises: first jump, chain of reasoning | exercise |
| 12:30 | *Lunch* | |
| 13:30 | Feeding the agents | talk and demo, chapter 17 |
| 14:10 | Harvesting with agents | demo, chapter 18 |
| 14:50 | *Break* | |
| 15:05 | Practice: map your own system, with your crew | exercise, chapter 20 |
| 16:20 | Teaching with the map | talk, chapter 16 |
| 16:50 | Debrief: what to take away, who can read the map? | discussion, chapters 19 and 21 |

</details>

## Exercises

1. **First jump.** Model a system you know in the DSL in 30 minutes (the conventions are in [chapter 20]({{< relref "bring-your-own-land" >}})). Which dimension jump fails first?
2. **Chain of reasoning.** Write two ADRs, the second superseding the first. Read them on the timeline.
3. **Hold audit.** Place five technologies on a radar; locate where a *hold* is still in use.
4. **Tell it twice.** Write a dynamic view; present it as a flipbook and as a live campaign.
5. **Brief the crew.** Export the chord, timeline and radar of your own system, hand them to an agent as plain files and ask it a question that crosses model, decisions and radar. Check its answer on the map.

## Materials

- Heraldry and the public [pantheon](https://github.com/archicionado/pantheon) dataset.
- This site, chapter by chapter, as pre-reading.
- A slide skeleton: one slide per block, taken from the chapter visuals.
