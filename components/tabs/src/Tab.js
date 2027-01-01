import { LitElement, html } from 'lit';

let tabCounter = 0;

export class AwcTab extends LitElement {
  static get properties() {
    return {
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
