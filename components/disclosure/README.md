# Disclosure

A button that shows and hides a section of content, following the [disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/).

## Operation

- The button's `aria-expanded` reflects whether the content is showing
- The button's `aria-controls` points to the element wrapping the content
- Space/Enter: show or hide the content

## Usage

```js
import '@accessible-web-components/disclosure/awc-disclosure.js';
```

```html
<awc-disclosure label="Delivery details">
  <p slot="content">Orders arrive within three days.</p>
</awc-disclosure>
```

- `label`: the button's text
- `expanded`: whether the content is showing; add the attribute to show it from the start
