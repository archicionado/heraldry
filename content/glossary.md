---
title: "Glossary"
summary: "Every term used in the tales, in plain words."
view: "glossary"
date: 2026-12-18
---
## The things Heraldry reads

**[ADR (Architecture Decision Record)](https://adr.github.io).** A short document describing one decision: the context, the options, what was chosen and why. When a new decision replaces an earlier one, the new one *supersedes* the old one (supersession): the old one becomes stale but stays in the history, marked as superseded, so you can still see why things changed.

**[C4 model](https://c4model.com).** The C4 model is an *abstraction-first* approach to sketching architecture. A good architecture documentation gives every stakeholder the level of information they need, and C4 does it by zooming in level by level, from the whole system down to its parts. The [C4 Bootcamp](https://archicionado.github.io/c4-bootcamp/) teaches it step by step.

**DSL (domain-specific language).** A small language built for one narrow job, instead of a general-purpose language like Python or C#. SQL for querying databases and regular expressions for matching text are DSLs. Structurizr has its own: a plain text format to declare people, systems, containers and the relationships between them, which you can version like code.

**Federation.** Several teams keeping their own workspaces and sharing them, so the pieces can be read together without one central owner.

**[Structurizr](https://structurizr.com).** A tool for the code-first approach to the C4 model: you write the model as text and generate the diagrams from it. The text is the single source of truth. Heraldry reads it.

**[Tech radar](https://www.thoughtworks.com/radar).** A list of technologies, each placed in a ring, to surface maturity. The rings are usually *adopt* (use it), *trial* (try it on a real project), *assess* (look into it) or *hold* (avoid for new work).

**Workspace.** The files Heraldry loads for one system: its model, its decisions and its radar entries.

## The map

{{< glossary >}}
{{< /glossary >}}

## The views

**Campaign.** A guided tour through the map: a sequence of views with a story, which you can replay or export as slides.

**Chord view.** A circle with the elements on its rim and a ribbon between each pair that is connected. It shows who talks to whom at a glance.

**Dimension.** One kind of information about the same system: its structure, its decisions, its technologies, its history.

**Sunburst.** Nested rings, one per level, showing how a system breaks down into parts.

