---
title: "Federated knowledge"
summary: "One land from many workspaces, and the sharpest question it answers: where do teams disagree with a decision the landscape has taken?"
weight: 12
paths: ["architect"]
series: true
view: "federation"
date: 2026-11-24
tags: ["federation", "workspaces", "knowledge"]
---
Real organisations have more than one repository. Pantheon, our public dataset, has an umbrella landscape and **seven systems**, each owning its internals. Heraldry treats them as one land.

{{< insight >}}
Teams should own their knowledge locally and still be **readable together**. Federation means aggregation without centralisation.
{{< /insight >}}

An architect's recurring question is not "what do we use?" but **"who is not following what we decided?"** Federation is how the map answers it without a survey: the landscape's decisions and every team's radar sit side by side, and the gap between them shows up as a broken shield. The [last sections](#two-filters-one-glance) of this chapter show the answer; the rest explains why the map can give it.

{{< visual src="federation.png" caption="The umbrella landscape in the library: its shield is crowned in gold." >}}

## Each workspace tells its own story

A team edits its DSL, ADRs and radar entries in its own repository. Drill into a system and you read **that team's story**, with its internals, its personas and its decisions.

{{< visual src="federation-drill.webm" kind="clip" caption="Drilling from the landscape into one system's own workspace." >}}

## The umbrella tells the shared one

The landscape does not copy every story. It builds a **consolidated dataset** and decides what belongs in it.

- **Systems** are refined with their internals, so the land can be opened from the landscape down to the bastions.
- **Inner personas and interactions stay home.** Seen from the umbrella they are mostly noise. Some personas may be absent, or two products may name the same person differently. Only the umbrella can say who lives above the systems: in Pantheon, Psyche and Zeus cross several provinces, unlike the persona of a single system.
- **ADRs are listed from the umbrella**, the same principle. The landscape's chronicle holds the decisions that frame the whole; a team's own decisions live in its own workspace.

An umbrella is a point of view, not a sum. It provides its own context.

## The radar is the exception

For technologies, being exhaustive is the point, so the radar **merges everything**: the umbrella's entries plus those of every team. A technology only a team knows still appears, flagged as one the landscape has not taken a stance on.

{{< visual src="federated-radar.png" caption="Apache Spark picked in the merged radar: the guild lists which teams see it, and the right cards group twins, different technologies for one capability." >}}

Merging is only useful if it shows **where to look**. Three signals do that:

- **Seen by the teams** lists each workspace that carries the entry, with the ring it uses.
- **A broken shield** marks a technology that teams place in different rings, with the landscape's own ring beside it when it has one.
- **Twins** group technologies serving one capability, such as several message brokers across the teams.

Together they answer the questions that matter: a technology shared by siblings without maturity alignment, or one whose umbrella ring differs from what its children say. Not a report to read, a glimpse of where attention is needed.

## Two filters, one glance

Two toggles in the guild sidebar turn the merged radar into a reading of where to look.

**The shield: what the landscape has decided.** It keeps only the technologies the umbrella took a stance on. Everything else is a technology only the teams know about: no decision to follow yet.

{{< visual src="federated-decided.png" caption="Shield on, PostgreSQL picked: the landscape decided on it, and the right panel shows its ring and history." >}}

**The broken shield: where the teams are not aligned.** It keeps only the technologies that teams place in different rings. A broken shield after the name flags each one, and the entry's "Seen by the teams" list tells who sits where.

{{< visual src="federated-split.png" caption="Broken shield on, Go picked: \"Seen by the teams\" shows Lethe and Olympus, who do not place it in the same ring." >}}

**Both at once.** Combined, they keep the technologies the landscape has decided on and the teams still disagree about. That is the sharpest question the radar can ask: a decision exists, and someone is not following it.

{{< visual src="federated-both.png" caption="Both filters on, RabbitMQ picked: the landscape has decided, yet a team's radar places it in another ring." >}}

## Stable identities

Cross-workspace links need stable identifiers and consistent naming. That is a modelling discipline more than a tooling feature: the map can only join what the model names consistently.

{{< takeaway >}}
Federate the reading, not the ownership. Curate the shared story, merge the radar, and agree on identities early.
{{< /takeaway >}}
