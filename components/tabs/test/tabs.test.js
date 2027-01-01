/* eslint lit-a11y/role-has-required-aria-attrs: "off" -- the fallback roles are replaced on upgrade */
import { fixture, html, expect, elementUpdated, nextFrame } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import '../awc-tabs.js';

describe('awc-tabs', () => {
  // Compared here because a failed assertion on DOM elements hangs while chai prints them
  const hasFocus = el => document.activeElement === el;
  const tablist = el => el.shadowRoot.querySelector('[role="tablist"]');

  const markup = html`
    <awc-tabs>
      <awc-tab role="heading" slot="tab">Tab</awc-tab>
      <awc-panel role="region" slot="panel">Panel</awc-panel>
    </awc-tabs>
  `;

  it('should initialise its markup correctly', async () => {
    const el = await fixture(markup);

    await elementUpdated(el);

    expect(el).dom.to.equal(`
      <awc-tabs>
        <awc-tab
          aria-controls="awc-panel-generated-1"
          aria-selected="true"
          id="awc-tab-generated-1"
          role="tab"
          selected=""
          slot="tab"
          tabindex="0">
          Tab
        </awc-tab>
        <awc-panel
          aria-labelledby="awc-tab-generated-1"
          id="awc-panel-generated-1"
          role="tabpanel"
          slot="panel">
          Panel
        </awc-panel>
      </awc-tabs>
    `);
  });

  it('has a static shadow-dom', async () => {
    const el = await fixture(html` <awc-tabs></awc-tabs> `);

    expect(el).shadowDom.to.equal(`
      <div role="tablist" aria-orientation="horizontal">
        <slot name="tab"></slot>
      </div>
      <slot name="panel"></slot>
    `);
  });

  it('should pass an automated accessibility test', async () => {
    const el = await fixture(markup);

    await elementUpdated(el);

    await expect(el).to.be.accessible();
  });

  it('names the tablist from its label', async () => {
    const el = await fixture(html`<awc-tabs label="Account settings"></awc-tabs>`);

    expect(tablist(el).getAttribute('aria-label')).to.equal('Account settings');
  });

  describe('aria-orientation', () => {
    const noOrientationMarkup = html`
      <awc-tabs>
        <awc-tab role="heading" slot="tab"></awc-tab>
        <awc-panel role="region" slot="panel"></awc-panel>
      </awc-tabs>
    `;

    const verticalOrientationMarkup = html`
      <awc-tabs vertical>
        <awc-tab role="heading" slot="tab"></awc-tab>
        <awc-panel role="region" slot="panel"></awc-panel>
      </awc-tabs>
    `;

    it('should be horizontal if attribute omitted', async () => {
      const el = await fixture(noOrientationMarkup);

      await elementUpdated(el);

      expect(tablist(el).getAttribute('aria-orientation')).to.equal('horizontal');
    });

    it('should report vertical if attribute is applied', async () => {
      const el = await fixture(verticalOrientationMarkup);

      await elementUpdated(el);

      expect(tablist(el).getAttribute('aria-orientation')).to.equal('vertical');
    });

    it('should update when vertical changes', async () => {
      const el = await fixture(noOrientationMarkup);

      el.vertical = true;
      await elementUpdated(el);

      expect(tablist(el).getAttribute('aria-orientation')).to.equal('vertical');
    });
  });

  describe('selection', () => {
    const tabsMarkup = vertical => html`
      <awc-tabs ?vertical="${vertical}">
        <awc-tab slot="tab">One</awc-tab>
        <awc-panel slot="panel">First</awc-panel>
        <awc-tab slot="tab">Two</awc-tab>
        <awc-panel slot="panel">Second</awc-panel>
        <awc-tab slot="tab">Three</awc-tab>
        <awc-panel slot="panel">Third</awc-panel>
      </awc-tabs>
    `;

    const expectSelected = async (el, index) => {
      await nextFrame();

      const tabs = [...el.querySelectorAll('awc-tab')];
      const panels = [...el.querySelectorAll('awc-panel')];
      const only = (on, off) => tabs.map((_, i) => (i === index ? on : off));

      expect(tabs.map(tab => tab.selected)).to.deep.equal(only(true, false));
      expect(tabs.map(tab => tab.getAttribute('aria-selected'))).to.deep.equal(
        only('true', 'false'),
      );
      expect(tabs.map(tab => tab.getAttribute('tabindex'))).to.deep.equal(only('0', '-1'));
      expect(panels.map(panel => panel.hidden)).to.deep.equal(only(false, true));
    };

    it('selects the first tab by default', async () => {
      const el = await fixture(tabsMarkup(false));

      await expectSelected(el, 0);
    });

    it('selects a tab when an element inside it is clicked', async () => {
      const el = await fixture(tabsMarkup(false));
      const tab = el.querySelectorAll('awc-tab')[1];
      tab.innerHTML = '<span><b>Two</b></span>';

      tab.querySelector('b').click();

      await expectSelected(el, 1);
      expect(hasFocus(tab)).to.equal(true);
    });

    it('selects the first tab when the selected one is removed', async () => {
      const el = await fixture(tabsMarkup(false));
      const tab = el.querySelectorAll('awc-tab')[1];
      tab.click();
      await expectSelected(el, 1);

      tab.nextElementSibling.remove();
      tab.remove();

      await expectSelected(el, 0);
    });

    it('recovers after every tab is removed', async () => {
      const el = await fixture(tabsMarkup(false));

      el.replaceChildren();
      await nextFrame();

      el.innerHTML = '<awc-tab slot="tab">New</awc-tab><awc-panel slot="panel">New</awc-panel>';
      await expectSelected(el, 0);
    });

    it('allows a tab without a panel', async () => {
      const el = await fixture(html`
        <awc-tabs>
          <awc-tab slot="tab">One</awc-tab>
          <awc-panel slot="panel">First</awc-panel>
          <awc-tab slot="tab">Two</awc-tab>
        </awc-tabs>
      `);
      const [first, second] = el.querySelectorAll('awc-tab');
      const panel = el.querySelector('awc-panel');
      await nextFrame();

      expect(first.selected).to.equal(true);
      expect(panel.hidden).to.equal(false);
      expect(second.hasAttribute('aria-controls')).to.equal(false);

      second.click();

      expect(second.selected).to.equal(true);
      expect(panel.hidden).to.equal(true);
    });

    it('leaves focus alone until the user interacts', async () => {
      const input = await fixture(html`<input aria-label="Name" />`);
      input.focus();

      const el = await fixture(tabsMarkup(false));
      await expectSelected(el, 0);
      expect(hasFocus(input)).to.equal(true);

      el.insertAdjacentHTML(
        'beforeend',
        '<awc-tab slot="tab">Four</awc-tab><awc-panel slot="panel">Fourth</awc-panel>',
      );
      await expectSelected(el, 0);
      expect(hasFocus(input)).to.equal(true);
    });

    it('respects an initially selected tab', async () => {
      const el = await fixture(html`
        <awc-tabs>
          <awc-tab slot="tab">One</awc-tab>
          <awc-panel slot="panel">First</awc-panel>
          <awc-tab slot="tab" selected>Two</awc-tab>
          <awc-panel slot="panel">Second</awc-panel>
        </awc-tabs>
      `);

      await expectSelected(el, 1);
    });

    it('selects and focuses a tab on click', async () => {
      const el = await fixture(tabsMarkup(false));
      const tab = el.querySelectorAll('awc-tab')[1];

      tab.click();

      await expectSelected(el, 1);
      expect(hasFocus(tab)).to.equal(true);
    });

    [
      { vertical: false, next: 'ArrowRight', previous: 'ArrowLeft' },
      { vertical: true, next: 'ArrowDown', previous: 'ArrowUp' },
    ].forEach(({ vertical, next, previous }) => {
      it(`supports the keyboard when ${vertical ? 'vertical' : 'horizontal'}`, async () => {
        const el = await fixture(tabsMarkup(vertical));
        const tabs = el.querySelectorAll('awc-tab');

        await nextFrame();
        tabs[0].focus();

        // Each key press in turn, with the tab it should land on
        const steps = [
          [next, 1],
          ['End', 2],
          [next, 0],
          [previous, 2],
          ['Home', 0],
        ];

        for (const [press, index] of steps) {
          await sendKeys({ press });
          await expectSelected(el, index);
          expect(hasFocus(tabs[index])).to.equal(true);
        }
      });
    });
  });

  describe('layout', () => {
    const rects = async vertical => {
      const el = await fixture(html`
        <awc-tabs ?vertical="${vertical}">
          <awc-tab slot="tab">One</awc-tab>
          <awc-panel slot="panel">First</awc-panel>
          <awc-tab slot="tab">Two</awc-tab>
          <awc-panel slot="panel">Second</awc-panel>
        </awc-tabs>
      `);
      await nextFrame();

      return [...el.querySelectorAll('awc-tab, awc-panel:not([hidden])')]
        .sort((a, b) => a.localName.localeCompare(b.localName))
        .map(node => node.getBoundingClientRect());
    };

    it('places tabs in a row above the panel by default', async () => {
      const [panel, one, two] = await rects(false);

      expect(two.top).to.equal(one.top);
      expect(two.left).to.be.at.least(one.right);
      expect(panel.top).to.be.at.least(one.bottom);
    });

    it('stacks tabs beside the panel when vertical', async () => {
      const [panel, one, two] = await rects(true);

      expect(two.left).to.equal(one.left);
      expect(two.top).to.be.at.least(one.bottom);
      expect(panel.top).to.equal(one.top);
      expect(panel.left).to.be.at.least(one.right);
    });
  });
});
