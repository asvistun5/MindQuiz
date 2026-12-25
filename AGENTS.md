---
name: code-style
description: Project coding conventions for HTML, CSS, JavaScript and Python, plus the project's JS helper API. Apply to every code-writing or editing task.
---

# Code Style

Core principle: write the shortest, cleanest, most optimized code that works. Reuse what the project already has (helpers, utility classes, color palette) instead of inventing new things.

## Universal rules

- Never write comments (Python, JS, CSS, HTML).
- No duplication: extract repeated logic into a variable or function.
- Prefer concise idioms: arrow functions, destructuring, `?.`, `??`, early returns, comprehensions.
- Do not add abstractions, options, or handling that the task does not need.

### Project API

## Python

- Follow the universal rules. Prefer the standard library and built-ins (`any`, `all`, `zip`, `dict.get`, f-strings) over hand-written loops.