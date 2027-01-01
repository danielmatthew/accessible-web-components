import { fixture, html, expect, elementUpdated, nextFrame } from '@open-wc/testing';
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
      <button aria-expanded="false" type="button">My button label</button>
      <slot hidden name="content"></slot>
    `);
  });

  it('should pass an automated accessibility test', async () => {
    const el = await fixture(markup);

    await elementUpdated(el);

    await expect(el).to.be.accessible();
  });

  it('links the button to its content', async () => {
    const el = await fixture(markup);

    await nextFrame();

    const content = el.querySelector('[slot="content"]');

    expect(content.id).to.not.equal('');
    expect(el.shadowRoot.querySelector('button').getAttribute('aria-controls')).to.equal(
      content.id,
    );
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
