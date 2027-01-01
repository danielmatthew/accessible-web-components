---
'@accessible-web-components/tabs': minor
---

Fix vertical layout, nested clicks and missing panels:

- Stack the tabs beside the panel when `vertical` is set, to match how they're announced and the arrow keys that work.
- Select a tab when an element inside it, such as an icon, is clicked.
- Stop throwing an error when every tab is removed or a tab has no panel.
