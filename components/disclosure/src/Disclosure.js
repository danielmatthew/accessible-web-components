import { LitElement, html, css, nothing } from 'lit';

let contentCounter = 0;

export class DisclosureMenu extends LitElement {
  static get properties() {
    return {
      label: { type: String },
      expanded: { type: Boolean, reflect: true },
      _contentId: { state: true },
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
        aria-controls="${this._contentId ?? nothing}"
        @click="${this._onClick}"
      >
        ${this.label}
      </button>
      <slot name="content" ?hidden="${!this.expanded}" @slotchange="${this._onSlotChange}"></slot>
    `;
  }

  _onClick() {
    this.expanded = !this.expanded;
  }

  _onSlotChange(event) {
    const [content] = event.target.assignedElements({ flatten: true });

    if (content && !content.id) {
      contentCounter += 1;
      content.id = `awc-disclosure-content-${contentCounter}`;
    }

    this._contentId = content?.id;
  }
}
