---
'@accessible-web-components/disclosure': patch
---

Point the button's `aria-controls` at an element inside the component, so the reference resolves. The component no longer changes the `id` of your slotted content.
