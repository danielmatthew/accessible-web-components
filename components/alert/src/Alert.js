import { html, LitElement, css } from 'lit';

/**
 * A short, important message, announced by screen readers when it appears.
 */
export class AwcAlert extends LitElement {
  static get properties() {
    return {
      /** The alert's text */
      message: {
        type: String,
      },
      /** A title shown in bold before the message */
      // eslint-disable-next-line lit/no-native-attributes -- published API
      title: {
        type: String,
      },
    };
  }

  static get styles() {
    return css`
      :host {
        display: block;
      }

      .alert__title {
        font-weight: bold;
      }
    `;
  }

  render() {
    return html` <div role="alert">
      ${this.title ? html`<span class="alert__title">${this.title}</span>` : null}
      <p class="alert__message">${this.message}</p>
    </div>`;
  }
}
