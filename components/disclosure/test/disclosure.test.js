import { fixture, html, expect, elementUpdated } from '@open-wc/testing';
import '../awc-disclosure.js';

describe('awc-disclosure', () => {
  const markup = html`
    <awc-disclosure>
      <div slot="content" id="my-content">Hidden content</div>
    </awc-disclosure>
  `;

  it('has a static shadow-dom', async () => {
    const el = await fixture(html` <awc-disclosure></awc-disclosure> `);

    expect(el).shadowDom.to.equal(`
      <button aria-controls="content" aria-expanded="false" type="button">My button label</button>
      <div hidden id="content">
        <slot name="content"></slot>
      </div>
    `);
  });

  it('should pass an automated accessibility test', async () => {
    const el = await fixture(markup);

    await elementUpdated(el);

    await expect(el).to.be.accessible();
  });

  it('links the button to the element that wraps its content', async () => {
    const el = await fixture(markup);
    const button = el.shadowRoot.querySelector('button');
    const controlled = el.shadowRoot.getElementById(button.getAttribute('aria-controls'));

    expect(controlled.contains(el.querySelector('[slot="content"]').assignedSlot)).to.equal(true);
  });

  it('toggles its content when the button is clicked', async () => {
    const el = await fixture(markup);
    const button = el.shadowRoot.querySelector('button');
    const content = el.querySelector('[slot="content"]');

    expect(content.checkVisibility()).to.equal(false);

    button.click();
    await elementUpdated(el);

    expect(button.getAttribute('aria-expanded')).to.equal('true');
    expect(content.checkVisibility()).to.equal(true);

    button.click();
    await elementUpdated(el);

    expect(button.getAttribute('aria-expanded')).to.equal('false');
    expect(content.checkVisibility()).to.equal(false);
  });
});
