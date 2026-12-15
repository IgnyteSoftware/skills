---
name: prototype
description: Use when asked for a prototype, mockup, clickable demo, or to show how a proposed screen, interaction or workflow could work, including exploratory alternatives.
---

# Prototype

Show the finished experience a person would get if they chose this idea. A
throwaway idea can still get a full-fidelity mock. Honour explicit requests for
a wireframe, static image, isolated component or narrower study. For a non-UI
prototype, demonstrate the behaviour with realistic inputs, results and limits.

## Choose what to show

Identify the decision and the task someone will try. When brainstorming or when
different approaches could change the decision, show two or three distinct ways
to complete that task. For example, compare tracing connections on a map with
browsing linked columns. A colour change alone won't answer a navigation question.
When the direction is settled, show one complete version.

Give each option the same realistic scenario, starting context and finish line.
Let the reviewer switch or open them separately and reset the scenario. Keep
comparison controls and design commentary outside the product. Render the
approach you recommend, including any proposed combination of options.

## Build the whole experience

Use the design skill. For an existing product, inspect a neighbouring screen,
its layout and components, and the data relationships. Reuse the actual shell,
assets, type, tokens and controls where practical. Otherwise reproduce them,
including active navigation, page hierarchy, spacing and responsive behaviour.
For a new product, establish a coherent setting for the task.

Start where the user would enter. Make the primary path work through its result
and the next meaningful action, including back or cancel with context preserved.
An explorer should let someone find a record, follow a relationship, open its
destination and return. A success screen with a dead primary button stops early.
Keep unrelated destinations out of scope and make any simulated limits clear.

Use representative volumes, long labels and awkward real relationships. Include
the loading, empty, error and recovery states that affect the decision. Make them
reachable with local fixtures. Stub writes and external effects. Keep the artifact
in task scratch or an isolated worktree, separate from production changes.

## Verify and deliver

- Inspect each rendered option after assets load. Compare the whole screen with
  the product at the same size. For responsive web, check a real desktop width
  (e.g. 1440px), both sides of the navigation breakpoint and a narrow phone.
  A 728px chat preview can hide the entire desktop navigation.
- Exercise each primary path from entry through completion and return. Try
  dense data and recovery. Check keyboard focus, scrolling, clipping and state
  after switching options. Fix failures and inspect the result again.
- Show the prototype and give direct access at its intended size. If the inline
  viewer changes the layout or theme, also supply a standalone working artifact.
  Leave it available for review. Explain the decisive tradeoff, your recommendation,
  what is simulated and any checks you couldn't perform.
