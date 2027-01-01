import { LitElement, html, css } from 'lit';

let panelCounter = 0;

/**
 * The content for the tab directly before it.
 *
 * @slot - The panel's content
 */
export class AwcPanel extends LitElement {
  static get styles() {
    return css`
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }
    `;
  }

  connectedCallback() {
    super.connectedCallback();

    this.setAttribute('role', 'tabpanel');

    if (!this.id) {
      panelCounter += 1;
      this.id = `awc-panel-generated-${panelCounter}`;
    }
  }

  render() {
    return html`<slot></slot>`;
  }
}
