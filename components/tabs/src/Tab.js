import { LitElement, html } from 'lit';

let tabCounter = 0;

/**
 * A tab, which shows the panel directly after it when selected.
 *
 * @slot - The tab's label
 */
export class AwcTab extends LitElement {
  static get properties() {
    return {
      /** Whether the tab is selected; the first tab is selected if none are */
      selected: { type: Boolean, reflect: true },
    };
  }

  constructor() {
    super();

    this.selected = false;
  }

  connectedCallback() {
    super.connectedCallback();

    this.setAttribute('role', 'tab');

    if (!this.id) {
      tabCounter += 1;
      this.id = `awc-tab-generated-${tabCounter}`;
    }
  }

  updated() {
    this.setAttribute('aria-selected', String(this.selected));
    this.setAttribute('tabindex', this.selected ? '0' : '-1');
  }

  render() {
    return html`<slot></slot>`;
  }
}
