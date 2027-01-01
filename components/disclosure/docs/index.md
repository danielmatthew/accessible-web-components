---
title: Disclosure
summary: A button that shows and hides a section of content.
pattern: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
examples:
  - file: basic.html
    title: Basic disclosure
  - file: expanded.html
    title: Expanded from the start
    description: Add the expanded attribute to show the content when the page loads.
---

## Keyboard

| Key              | Action                                         |
| ---------------- | ---------------------------------------------- |
| `Space`, `Enter` | Shows or hides the content, when on the button |

## Accessibility

- The button's `aria-expanded` reflects whether the content is showing.
- The button's `aria-controls` points to the element wrapping the content.
- Always set `label`, and keep it the same in both states: `aria-expanded` already tells screen reader users which one they're in.
