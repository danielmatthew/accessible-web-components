---
'@accessible-web-components/tabs': major
---

Move `role="tablist"` and `aria-orientation` from `<awc-tabs>` to an element inside it that wraps only the tabs, so panels are no longer children of the tablist. `<awc-tabs>` no longer sets `aria-labelledby` on itself; use the new `label` attribute to name the tablist.
