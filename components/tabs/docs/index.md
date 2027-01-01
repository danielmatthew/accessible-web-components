---
title: Tabs
summary: A set of tabs that shows one panel of content at a time.
pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
examples:
  - file: horizontal.html
    title: Horizontal tabs
    description: Place each panel directly after its tab.
  - file: vertical.html
    title: Vertical tabs
    description: Add the vertical attribute to stack the tabs beside the panel.
---

## Keyboard

Moving to a tab also selects it.

| Key             | Action                                    |
| --------------- | ----------------------------------------- |
| `Tab`           | Moves to the selected tab, then the panel |
| `Left`, `Right` | Moves to the previous or next tab         |
| `Up`, `Down`    | The same, when the tabs are vertical      |
| `Home`, `End`   | Moves to the first or last tab            |

## Accessibility

- The component sets the `tablist`, `tab` and `tabpanel` roles, and links each tab to its panel with `aria-controls` and `aria-labelledby`.
- Set `label` to give the group of tabs an accessible name.
- Only the selected tab is in the tab order, so keyboard users can get past the group in one step.
