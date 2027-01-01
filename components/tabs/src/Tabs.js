import { LitElement, html, css, nothing } from 'lit';

const KEYCODE = {
  DOWN: 40,
  LEFT: 37,
  RIGHT: 39,
  UP: 38,
  HOME: 36,
  END: 35,
};

/**
 * @param { HTMLElement } tab
 * @returns { HTMLElement | null } The panel directly after the tab, if there is one
 */
const panelForTab = tab => {
  const next = tab.nextElementSibling;
  return next?.matches('awc-panel') ? next : null;
};

/**
 * Groups tabs with their panels, and shows one panel at a time.
 *
 * @slot tab - The `<awc-tab>` elements
 * @slot panel - The `<awc-panel>` elements, each placed directly after its tab
 */
export class AwcTabs extends LitElement {
  static get properties() {
    return {
      /** The accessible name for the group of tabs */
      label: {
        type: String,
      },
      /** Stacks the tabs beside the panel, and adds the up and down arrow keys */
      vertical: {
        type: Boolean,
        reflect: true,
      },
    };
  }

  constructor() {
    super();

    this._onSlotChange = this._onSlotChange.bind(this);

    this.vertical = false;
  }

  firstUpdated() {
    this._tabSlot = this.shadowRoot.querySelector('slot[name=tab]');
    this._panelSlot = this.shadowRoot.querySelector('slot[name=panel]');

    this._tabSlot.addEventListener('slotchange', this._onSlotChange);
    this._panelSlot.addEventListener('slotchange', this._onSlotChange);
  }

  static get styles() {
    return css`
      :host {
        display: flex;
        flex-wrap: wrap;
      }

      [role='tablist'] {
        display: flex;
        flex-wrap: wrap;
      }

      ::slotted(awc-panel) {
        flex-basis: 100%;
      }

      :host([vertical]) {
        flex-wrap: nowrap;
      }

      :host([vertical]) [role='tablist'] {
        flex-direction: column;
        flex-shrink: 0;
        flex-wrap: nowrap;
      }

      :host([vertical]) ::slotted(awc-panel) {
        flex: 1;
        min-width: 0;
      }
    `;
  }

  render() {
    return html`
      <div
        role="tablist"
        aria-label="${this.label || nothing}"
        aria-orientation="${this.vertical ? 'vertical' : 'horizontal'}"
      >
        <slot name="tab"></slot>
      </div>
      <slot name="panel"></slot>
    `;
  }

  /**
   * Groups tabs and panels; ensures only a single tab is active
   */
  connectedCallback() {
    super.connectedCallback();

    this.addEventListener('keydown', this._onKeyDown);
    this.addEventListener('click', this._onClick);
  }

  /**
   * Removes event listeners added when component was mounted
   */
  disconnectedCallback() {
    super.disconnectedCallback();

    this.removeEventListener('keydown', this._onKeyDown);
    this.removeEventListener('click', this._onClick);
  }

  /**
   * Called whenever an element is added or removed from one of the shadow DOM slots
   */
  _onSlotChange() {
    this._linkPanels();
  }

  _linkPanels() {
    const tabs = this._allTabs();

    tabs.forEach(tab => {
      const panel = panelForTab(tab);

      if (!panel) {
        tab.removeAttribute('aria-controls');
        return;
      }

      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-labelledby', tab.id);
    });

    if (tabs.length === 0) {
      this.reset();
      return;
    }

    this._selectTab(tabs.find(tab => tab.selected) || tabs[0]);
  }

  /**
   * @returns { Array } All panels
   */
  _allPanels() {
    return Array.from(this.querySelectorAll('awc-panel'));
  }

  /**
   * @returns { Array } All tabs
   */
  _allTabs() {
    return Array.from(this.querySelectorAll('awc-tab'));
  }

  _prevTab() {
    const tabs = this._allTabs();

    const newIdx = tabs.findIndex(tab => tab.selected) - 1;

    return tabs[(newIdx + tabs.length) % tabs.length];
  }

  _firstTab() {
    const tabs = this._allTabs();
    return tabs[0];
  }

  _lastTab() {
    const tabs = this._allTabs();
    return tabs[tabs.length - 1];
  }

  _nextTab() {
    const tabs = this._allTabs();
    const newIdx = tabs.findIndex(tab => tab.selected) + 1;

    return tabs[newIdx % tabs.length];
  }

  reset() {
    const tabs = this._allTabs();
    const panels = this._allPanels();

    tabs.forEach(tab => {
      const currentTab = tab;

      currentTab.selected = false;

      return currentTab;
    });

    panels.forEach(panel => {
      const currentPanel = panel;

      currentPanel.hidden = true;

      return currentPanel;
    });
  }

  _selectTab(newTab) {
    const selectedTab = newTab;

    this.reset();

    selectedTab.selected = true;

    const newPanel = panelForTab(selectedTab);

    if (newPanel) {
      newPanel.hidden = false;
    }
  }

  _onKeyDown(event) {
    if (event.target.getAttribute('role') !== 'tab') {
      return;
    }

    if (event.altKey) {
      return;
    }

    let newTab;

    if (this.vertical) {
      switch (event.keyCode) {
        case KEYCODE.LEFT:
        case KEYCODE.UP:
          newTab = this._prevTab();
          break;

        case KEYCODE.RIGHT:
        case KEYCODE.DOWN:
          newTab = this._nextTab();
          break;

        case KEYCODE.HOME:
          newTab = this._firstTab();
          break;

        case KEYCODE.END:
          newTab = this._lastTab();
          break;

        default:
          return;
      }
    } else {
      switch (event.keyCode) {
        case KEYCODE.LEFT:
          newTab = this._prevTab();
          break;

        case KEYCODE.RIGHT:
          newTab = this._nextTab();
          break;

        case KEYCODE.HOME:
          newTab = this._firstTab();
          break;

        case KEYCODE.END:
          newTab = this._lastTab();
          break;

        default:
          return;
      }
    }

    event.preventDefault();
    this._selectTab(newTab);
    newTab.focus();
  }

  _onClick(event) {
    // The click may land on an element inside the tab, such as an icon
    const tab = event.target.closest('awc-tab');

    if (!tab) {
      return;
    }

    this._selectTab(tab);
    tab.focus();
  }
}
