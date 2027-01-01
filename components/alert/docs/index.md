---
title: Alert
summary: A short, important message that screen readers announce without moving focus.
pattern: https://www.w3.org/WAI/ARIA/apg/patterns/alert/
examples:
  - file: on-demand.html
    title: Alert shown after an action
    description: Add the alert to the page when there's something to say. Screen readers announce it as it appears.
  - file: title.html
    title: Alert with a title
---

## Accessibility

- The message is rendered inside an element with `role="alert"`, which is an assertive live region: it interrupts whatever the screen reader is saying. Keep alerts short, and save them for messages that matter.
- Alerts don't take focus, and shouldn't contain anything that needs it. If someone has to respond, use a dialog.
- Don't remove an alert on a timer: people may need longer to read it.
