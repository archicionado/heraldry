---
title: "Bring your own land"
summary: "What to put in a repository so Heraldry can read it: the model, the decisions, the radar, and the few fields that link them."
weight: 20
paths: ["engineer"]
deeper: ["architect"]
series: true
view: "adoption"
date: 2026-12-10
tags: ["adoption", "dsl", "adr", "radar", "conventions"]
---
Everything in these tales runs on a dataset you can bring yourself. There is no import wizard and no database to fill: Heraldry reads **three kinds of files that already live in a repository**, and joins them. This chapter is the checklist.

{{< insight >}}
What matters is the **format**, not the folder names. If a file has the right shape, Heraldry reads it wherever your team keeps it.
{{< /insight >}}

## The three pillars, as files

| Pillar | File | Shape |
|---|---|---|
| **Model** | `workspace.dsl` | a C4 model in the Structurizr DSL: people, systems, containers, components, relationships |
| **Decisions** | one `.md` per ADR, in an `adrs` folder | Markdown with a front matter header |
| **Radar** | one `.md` per technology, in a `radar` folder, one sub-folder per dated edition | Markdown with a front matter header |

A workspace is simply those three side by side. The pantheon dataset has the same layout at the root and in each of its seven systems.

## The model

The DSL is the source of truth for elements and relationships. Three things pay off immediately:

- **Technology on containers and components.** It is what the radar links to, and what the technology lens of the [chord]({{< relref "trade-routes" >}}) reads.
- **A technology on relationships.** A channel or standard (`HTTPS`, `AMQP`, `OIDC`) is what the protocols lens reads. Relationships without one show up as *untyped*, which is also useful.
- **Every relationship, even the boring ones.** Do not drop the link to the telemetry collector or the identity provider to keep a diagram tidy: the chord copes with hubs, and a missing link is only visible if the others are there ([chapter 7]({{< relref "trade-routes" >}})).
- **Shape, colour and icon from your styles.** They carry into the land, so [a database looks like a database]({{< relref "the-land" >}}).

## The decisions

Give each ADR a small front matter header and the timeline and the links get reliable:

```yaml
---
title: Use heraldic vocabulary in the scene contract
index: 10
status: Accepted
date: 2026-11-27
author: romain.vasseur
technologies: [Three.js, Blazor Server]
subject: Heraldry.Web        # the one element the decision is about
concerns: [SceneContract]    # elements the decision changes
impacts: [Heraldry.Fnd]      # elements it affects without changing them
# ADR numbers (index); omit a key when empty
# supersedes: [3]
# superseded-by: [12]
# related: [2, 5]
---
```

`supersedes`, `superseded-by` and `related` are optional and take ADR numbers (the `index`). They are what draws the [arcs of the timeline]({{< relref "the-expedition-log" >}}). When `subject`, `concerns`, `impacts` or `technologies` are declared, they are authoritative for that ADR, and the timeline reads straight from the file: the subject is the lane, concerns are filled dots, impacts are hollow dots. (`elements` still works as an alias for `concerns`.) When they are absent, Heraldry falls back to finding the names in the text, which is cheaper to write and sometimes wrong. The repository ships a reader-first template, `_adrs/template.md`, to start from.

## The radar

One file per technology, with the ring and quadrant in the header:

```yaml
---
title: "Three.js"
ring: "trial"
quadrant: "staples"
tags: [frontend, 3d]
---
```

Put each edition in a dated folder (the pantheon uses `_radar/2026-09-21/…`), and the entry's [journey]({{< relref "the-radar" >}}) is built from the editions it appears in. An optional `capability` key groups technologies that serve the same purpose, which is how [twins]({{< relref "federated-knowledge" >}}) appear.

## What links them

Heraldry links by **name**, the same way across the three pillars:

- an element in the model is linked to the ADRs that name it,
- a technology declared on an element is linked to the radar entry of that name,
- an ADR that names a technology, or declares it, is linked to that entry, and the entry lists the ADRs back.

That is why [consistent naming](#naming-is-the-modelling-discipline) matters more than any tool.

## Several teams, one land

For a landscape, point each system of the umbrella at its own workspace with a `url` in the DSL (the pantheon uses `url "olympus/workspace.dsl"`). Each team keeps its own model, ADRs and radar; the umbrella reads them. The [federation chapter]({{< relref "federated-knowledge" >}}) explains what is merged and what stays home. The `url` can also be a GitHub link to the team's repository or folder (the second pantheon sample uses `url "https://github.com/archicionado/pantheon/tree/main/asphodel"`): Heraldry downloads it, keeps it for ten minutes, and falls back to the last copy if GitHub is unreachable. Only github.com is understood, and a change merged there is picked up on a later reload once the cache has expired, not live like a local file.

{{< quote label="Not standard Structurizr" >}}
A relative `url` such as `olympus/workspace.dsl` is a Heraldry convention. The Structurizr DSL only accepts an absolute HTTPS URL there, and any other Structurizr tool will reject or ignore the relative form. Keep it if you want the umbrella to follow local folders; use a full GitHub link if the workspace must stay valid for plain Structurizr.
{{< /quote >}}

## Opening it

In the library, drop or pick a `.dsl` together with its sibling `.md`, `.json`, `.svg` and `.png` files. When you run Heraldry from the repository, the sample workspaces under `_samples` (and Heraldry's own model in `_archi`) appear in the top bar, and editing a `.dsl`, `.md` or `.json` reloads the scene live.

## Naming is the modelling discipline

The map can only join what the model names the same way. Three habits do most of the work:

1. **One name per element and per technology**, everywhere: in the DSL, in the ADRs, in the radar.
2. **Declare, do not rely on prose**, when an ADR is about an element or a technology.
3. **Date everything**: ADRs, radar editions, campaigns. A record without a date has no place on the [timeline]({{< relref "time-as-a-lens" >}}).

## Your first jump

Start small and see where the chain breaks:

1. Model one system you know in the DSL, with technologies on its containers.
2. Add two ADRs, the second superseding the first, and declare their elements.
3. Place the technologies on a radar.
4. Open it, and try to go from a container to its decisions, and from a decision to its radar entry.

The first jump that fails tells you which name or field is missing. That is the exercise of the [master class]({{< relref "/masterclass" >}}), and the quickest way to know whether your repository is ready for the map.

{{< takeaway >}}
Bring text files with stable names, dates and a few declared links. Heraldry will do the rest; and when it cannot, the gap it shows is a gap in the model.
{{< /takeaway >}}
