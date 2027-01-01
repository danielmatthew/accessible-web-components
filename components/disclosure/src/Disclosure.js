import { LitElement, html, css } from 'lit';

export class DisclosureMenu extends LitElement {
  static get properties() {
    return {
      label: { type: String },
      expanded: { type: Boolean, reflect: true },
    };
  }

  static get styles() {
    return css`
      button {
        display: flex;
        align-items: center;
      }

      button:after {
        content: '';
        border-bottom: 1px solid #000;
        border-right: 1px solid #000;
        height: 0.5em;
        margin-left: 0.75em;
        width: 0.5em;
        transform: rotate(45deg);
      }

      button[aria-expanded='true']:after {
        transform: rotate(-90deg);
      }
    `;
  }

  constructor() {
    super();

    this.label = 'My button label';
    this.expanded = false;
  }

  render() {
    return html`
      <button
        type="button"
        aria-expanded="${this.expanded ? 'true' : 'false'}"
        aria-controls="content"
        @click="${this._onClick}"
      >
        ${this.label}
      </button>
      <div id="content" ?hidden="${!this.expanded}">
        <slot name="content"></slot>
      </div>
    `;
  }

  _onClick() {
    this.expanded = !this.expanded;
  }
}
