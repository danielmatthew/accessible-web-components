# accessible-web-components

[![CI](https://github.com/danielmatthew/accessible-web-components/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/danielmatthew/accessible-web-components/actions/workflows/ci.yml)

---

A series of [Lit](https://lit.dev)-powered web components, covering widgets described by the [WAI-ARIA Authoring Practices 1.1](https://www.w3.org/TR/wai-aria-practices/).

[Adrian Roselli warns against cribbing the widgets wholesale](https://adrianroselli.com/2020/07/aria-grid-as-an-anti-pattern.html#Layout)…

> I need to take this opportunity to stress that the ARIA Authoring Practices are not a specification nor standard. They are a [Working Group Note](https://www.w3.org/2018/Process-20180201/#WGNote). They are [not production ready](https://www.w3.org/TR/wai-aria-practices-1.1/#browser_and_AT_support)

…hence this project.

## Packages

This is a monorepo: each package lives under `components/<component>`.

[![Published on npm](https://img.shields.io/npm/v/@accessible-web-components/tabs.svg)](https://www.npmjs.com/package/@accessible-web-components/tabs) [@accessible-web-components/tabs](/components/tabs)

## Development

You'll need Node 26 and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm exec playwright install chromium firefox webkit

pnpm start               # serve the demos
pnpm docs:start          # serve the docs site
pnpm test                # test every package in all three browsers
pnpm test --group tabs   # test one package
pnpm lint
```

## Docs site

The [docs site](https://danielmatthew.github.io/accessible-web-components/) is built with [Eleventy](https://www.11ty.dev) from `docs/`, and deployed to GitHub Pages when a change reaches `main`.

Every package in `components/` gets a page, built from files in its own folder:

- `docs/index.md`: the page's `title`, `summary`, ARIA `pattern` link and list of `examples`, followed by any guidance, such as keyboard controls
- `docs/examples/*.html`: the examples, each shown live and as code. Any `id` has to be unique across the component's examples
- `docs/examples/styles.css`: optional styles for the examples, also shown on the page
- `src/`: the API tables, generated from Lit's `static get properties()` and JSDoc comments. Describe slots, events and CSS hooks with `@slot`, `@fires`, `@csspart` and `@cssprop` on the class

To add a component, create `docs/index.md` and its examples, and define its elements in `awc-<component>.js`. The build fails if either file is missing, or if an element or public property has no description.

## Releasing

Versions and changelogs are managed with [Changesets](https://changesets.dev).

1. Run `pnpm changeset` alongside your change and commit the file it creates.
2. When your change reaches `main`, the [Release workflow](/.github/workflows/release.yml) opens or updates a "chore: release packages" PR with the new versions and changelogs.
3. Merge that PR to publish to npm, tag the release and create GitHub releases.

Publishing uses npm [trusted publishing](https://docs.npmjs.com/trusted-publishers). A new package has to be published by hand once, then given a trusted publisher on npm that points to `release.yml`.
