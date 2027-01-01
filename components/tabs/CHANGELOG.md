# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 1.0.0

### Major Changes

- ac6b43f: Move `role="tablist"` and `aria-orientation` from `<awc-tabs>` to an element inside it that wraps only the tabs, so panels are no longer children of the tablist. `<awc-tabs>` no longer sets `aria-labelledby` on itself; use the new `label` attribute to name the tablist.

### Minor Changes

- ac6b43f: Upgrade from `lit-element` 2 to `lit` 3, and add an `exports` map. Only `index.js` and the `awc-*.js` element definitions can now be imported.
- ac6b43f: Fix vertical layout, nested clicks and missing panels:
  
  - Stack the tabs beside the panel when `vertical` is set, to match how they're announced and the arrow keys that work.
  - Select a tab when an element inside it, such as an icon, is clicked.
  - Stop throwing an error when every tab is removed or a tab has no panel.

### Patch Changes

- ac6b43f: Stop taking focus when the page loads or tabs are added. Focus now moves only after a click or key press.

## 0.3.0 (2020-08-29)

* feat: add disclosure widget (#26) ([b16b449](https://github.com/danielmatthew/accessible-web-components/commit/b16b449)), closes [#26](https://github.com/danielmatthew/accessible-web-components/issues/26)
* feat(alert): publish alert (#25) ([58cedac](https://github.com/danielmatthew/accessible-web-components/commit/58cedac)), closes [#25](https://github.com/danielmatthew/accessible-web-components/issues/25)
* chore(release): publish ([e9800cb](https://github.com/danielmatthew/accessible-web-components/commit/e9800cb))
* chore(release): publish ([78d410c](https://github.com/danielmatthew/accessible-web-components/commit/78d410c))
* chore(tabs): revert version number ([157b959](https://github.com/danielmatthew/accessible-web-components/commit/157b959))





## <small>0.2.2 (2020-08-23)</small>

* chore(tabs): revert version number ([157b959](https://github.com/danielmatthew/accessible-web-components/commit/157b959))





## 0.3.0 (2020-08-23)

* feat(alert): publish alert (#25) ([58cedac](https://github.com/danielmatthew/accessible-web-components/commit/58cedac)), closes [#25](https://github.com/danielmatthew/accessible-web-components/issues/25)





## <small>0.2.1 (2020-07-27)</small>

* docs: update tabs readme and demo ([9e61ae3](https://github.com/danielmatthew/accessible-web-components/commit/9e61ae3))





## 0.2.0 (2020-07-22)

* feat(tabs): add support for orientation (#24) ([3965132](https://github.com/danielmatthew/accessible-web-components/commit/3965132)), closes [#24](https://github.com/danielmatthew/accessible-web-components/issues/24)





## <small>0.1.7 (2020-07-18)</small>

* chore(tabs): fix test ([f731074](https://github.com/danielmatthew/accessible-web-components/commit/f731074))





## <small>0.1.6 (2020-07-18)</small>

* fix(tabs): revert changes to panel/tab counters ([253453c](https://github.com/danielmatthew/accessible-web-components/commit/253453c))
* fix(tabs): tablist is labelled by selected tab ([c2d2a3b](https://github.com/danielmatthew/accessible-web-components/commit/c2d2a3b))
* chore: sort versioning ([797cb75](https://github.com/danielmatthew/accessible-web-components/commit/797cb75))
* chore(deps): bump lodash from 4.17.15 to 4.17.19 (#20) ([a87efb8](https://github.com/danielmatthew/accessible-web-components/commit/a87efb8)), closes [#20](https://github.com/danielmatthew/accessible-web-components/issues/20)
* chore(tabs): add test coverage (#22) ([ad9e297](https://github.com/danielmatthew/accessible-web-components/commit/ad9e297)), closes [#22](https://github.com/danielmatthew/accessible-web-components/issues/22)
* chore(tabs): update es-dev-server script ([f314cca](https://github.com/danielmatthew/accessible-web-components/commit/f314cca))





## 0.0.0-alpha.5 (2020-07-15)

* fix(tabs): remove UP/DOWN handling ([214ac42](https://github.com/danielmatthew/accessible-web-components/commit/214ac42)), closes [#18](https://github.com/danielmatthew/accessible-web-components/issues/18)
* chore: use `main` branch ([e11c483](https://github.com/danielmatthew/accessible-web-components/commit/e11c483))
* chore(tabs): add badge to readme ([ff5c9c3](https://github.com/danielmatthew/accessible-web-components/commit/ff5c9c3))
* chore(tabs): update keywords ([0827f4d](https://github.com/danielmatthew/accessible-web-components/commit/0827f4d))





## 0.0.0-alpha.4 (2020-07-14)

* chore(deps): bump npm from 6.14.5 to 6.14.6 in /components/tabs (#15) ([625257a](https://github.com/danielmatthew/accessible-web-components/commit/625257a)), closes [#15](https://github.com/danielmatthew/accessible-web-components/issues/15)
* chore(tabs): add usage instructions to readme ([1dcabc7](https://github.com/danielmatthew/accessible-web-components/commit/1dcabc7))
* chore(tabs): convert todos into issues ([1bc4ef7](https://github.com/danielmatthew/accessible-web-components/commit/1bc4ef7))





## 0.0.0-alpha.3 (2020-07-12)

* chore(tabs): add publishConfig ([b13a07c](https://github.com/danielmatthew/accessible-web-components/commit/b13a07c))





## 0.0.0-alpha.2 (2020-07-12)

* fix(tabs): use correct naming scheme ([0cbf049](https://github.com/danielmatthew/accessible-web-components/commit/0cbf049))
* chore: add npm-run-all ([51c0ff4](https://github.com/danielmatthew/accessible-web-components/commit/51c0ff4))





## 0.0.0-alpha.1 (2020-07-12)

* chore: update privacy and versions ([cde0868](https://github.com/danielmatthew/accessible-web-components/commit/cde0868))
* chore: update scripts ([af5afba](https://github.com/danielmatthew/accessible-web-components/commit/af5afba))
* chore(lerna): bootstrap and hoist dependencies ([44900e0](https://github.com/danielmatthew/accessible-web-components/commit/44900e0))
* chore(lerna): rename components directory ([b0b283a](https://github.com/danielmatthew/accessible-web-components/commit/b0b283a))
* chore(tabs): install es-dev-server ([7319b4a](https://github.com/danielmatthew/accessible-web-components/commit/7319b4a))
* refactor: the linter abides ([eae6715](https://github.com/danielmatthew/accessible-web-components/commit/eae6715))
