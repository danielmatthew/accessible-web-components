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
pnpm test                # test every package in all three browsers
pnpm test --group tabs   # test one package
pnpm lint
```

## Releasing

Versions and changelogs are managed with [Changesets](https://changesets.dev).

1. Run `pnpm changeset` alongside your change and commit the file it creates.
2. Run `pnpm run version` to update versions and changelogs, then commit.
3. Run `pnpm release` to publish, then `git push --follow-tags`.
