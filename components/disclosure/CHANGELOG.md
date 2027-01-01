# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 1.0.0

### Minor Changes

- ac6b43f: Add an `expanded` property and attribute, and remove unused menu methods that never worked.
- ac6b43f: Upgrade from `lit-element` 2 to `lit` 3, and add an `exports` map. Only `index.js` and the `awc-*.js` element definitions can now be imported.

### Patch Changes

- ac6b43f: Point the button's `aria-controls` at an element inside the component, so the reference resolves. The component no longer changes the `id` of your slotted content.
- ac6b43f: Rename the package from `@accessible-web-components/dropdown` to `@accessible-web-components/disclosure`. The `awc-disclosure` element is unchanged.

## 1.0.0-rc.2 (2020-08-29)

* feat: add disclosure widget (#26) ([b16b449](https://github.com/danielmatthew/accessible-web-components/commit/b16b449)), closes [#26](https://github.com/danielmatthew/accessible-web-components/issues/26)
* chore: rename dropdown => disclosure ([b581f0b](https://github.com/danielmatthew/accessible-web-components/commit/b581f0b))
* chore: update privacy and versions ([cde0868](https://github.com/danielmatthew/accessible-web-components/commit/cde0868))
* chore(deps): bump lodash from 4.17.15 to 4.17.19 (#20) ([a87efb8](https://github.com/danielmatthew/accessible-web-components/commit/a87efb8)), closes [#20](https://github.com/danielmatthew/accessible-web-components/issues/20)
* chore(deps): bump npm from 6.14.5 to 6.14.6 in /components/disclosure (#16) ([90cd5db](https://github.com/danielmatthew/accessible-web-components/commit/90cd5db)), closes [#16](https://github.com/danielmatthew/accessible-web-components/issues/16)
* chore(release): publish %s ([c328c5f](https://github.com/danielmatthew/accessible-web-components/commit/c328c5f))
* chore(tabs): add test coverage (#22) ([ad9e297](https://github.com/danielmatthew/accessible-web-components/commit/ad9e297)), closes [#22](https://github.com/danielmatthew/accessible-web-components/issues/22)





## 0.0.0-alpha.1 (2020-07-12)

* chore: rename dropdown => disclosure ([b581f0b](https://github.com/danielmatthew/a11y-patterns/commit/b581f0b))
* chore: update privacy and versions ([cde0868](https://github.com/danielmatthew/a11y-patterns/commit/cde0868))
