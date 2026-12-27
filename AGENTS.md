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

## CSS

- Compact rules, one declaration per line, same property order in every rule.
- Selector order, general to specific: global, base elements, components, children, states, pseudo-classes, pseudo-elements. A state rule goes right after its component's base rule.
- Use the project's color palette and existing utility classes. Never introduce new colors when a matching one exists.
- Write colors as literal hex/rgba values from the palette below. No CSS variables unless truly needed.
- Class names: see HTML section.
- Avoid `!important` and arbitrary `z-index` values (`999999`); use small values (`1`, `2`).

### Property order

Skip unused properties. Keep related ones adjacent (all border props together, all background props together, `user-select` next to `-webkit-user-select`).

1. `opacity`
2. `visibility`
3. `display`
4. `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `align-content`
5. `position`
6. `pointer-events`
7. `top`, `right`, `bottom`, `left`
8. `float`, `clear`
9. `filter`
10. `font-family`
11. `font-size`
12. `font-weight`
13. `line-height`
14. `text-align`
15. `text-wrap`
16. `content`
17. `color`
18. `background`, `background-color`, `background-image`, `background-size`, `background-position`
19. `backdrop-filter`
20. `width`, `min-width`, `max-width`
21. `height`, `min-height`, `max-height`
22. `padding`
23. `margin`
24. `border`, `border-radius`
25. `outline`
26. `box-shadow`
27. `box-sizing`
28. `animation`
29. `user-select`, `-webkit-user-select`
30. `transform`
31. `transition`
32. `overflow`
33. `cursor`
34. `z-index`
35. `gap`