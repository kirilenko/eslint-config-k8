# [5.2.0](https://github.com/kirilenko/eslint-config-k8/compare/v5.1.0...v5.2.0) (2026-12-07)

### Features

* ship shared prettier config ([99c883b](https://github.com/kirilenko/eslint-config-k8/commit/99c883b39381d4aebe4b625610c9115e88523b69))

# [5.1.0](https://github.com/kirilenko/eslint-config-k8/compare/v5.0.0...v5.1.0) (2026-12-07)

### Features

* add k8/padding-after-hanging-line rule ([9754153](https://github.com/kirilenko/eslint-config-k8/commit/9754153b5c879338246702837197d01d0f0fd596))

# [5.0.0](https://github.com/kirilenko/eslint-config-k8/compare/v4.1.0...v5.0.0) (2026-12-07)

* feat(module-boundaries)!: require module root imports ([2c18bbd](https://github.com/kirilenko/eslint-config-k8/commit/2c18bbda6beb6e95310a4ab6677acc0da4799179))

### BREAKING CHANGES

* k8/module-boundaries reports '/' and '/index' suffixes on module imports (autofixable)

# [4.1.0](https://github.com/kirilenko/eslint-config-k8/compare/v4.0.0...v4.1.0) (2026-12-02)


### Features

* add k8/module-boundaries rule ([4a46080](https://github.com/kirilenko/eslint-config-k8/commit/4a4608085282150191ce5c1411ec840c63d0405b))

# [4.0.0](https://github.com/kirilenko/eslint-config-k8/compare/v3.0.4...v4.0.0) (2026-11-09)


* feat!: switch from eslint-plugin-react to @eslint-react/eslint-plugin ([2d17245](https://github.com/kirilenko/eslint-config-k8/commit/2d17245bbfd84cb87d5cf9f5c0d908626eae20e3))


### BREAKING CHANGES

* replace eslint-plugin-react with @eslint-react/eslint-plugin; react/* rule overrides no longer apply

## [3.0.4](https://github.com/kirilenko/eslint-config-k8/compare/v3.0.3...v3.0.4) (2026-11-09)


### Bug Fixes

* **deps:** widen react-refresh and simple-import-sort peer ranges ([ba59f6a](https://github.com/kirilenko/eslint-config-k8/commit/ba59f6a71d209ba5ee8d2d2ef6f7b20eddb8d31e))

## [3.0.3](https://github.com/kirilenko/eslint-config-k8/compare/v3.0.2...v3.0.3) (2026-11-09)


### Bug Fixes

* support ESLint 10 ([293f8c7](https://github.com/kirilenko/eslint-config-k8/commit/293f8c77ad46d8e7137d8d4ef0f393ced4020338))

## [3.0.2](https://github.com/kirilenko/eslint-config-k8/compare/v3.0.1...v3.0.2) (2026-11-09)


### Bug Fixes

* support monorepos in path restrictions and hooks ordering ([ddfbd35](https://github.com/kirilenko/eslint-config-k8/commit/ddfbd357392d876fff9d209a32992301af20463c))

## [3.0.1](https://github.com/kirilenko/eslint-config-k8/compare/v3.0.0...v3.0.1) (2026-11-09)


### Bug Fixes

* add node globals for JS files, typescript peer, and limit published files ([f69792c](https://github.com/kirilenko/eslint-config-k8/commit/f69792cbed7c14a179280244082ee8dc062290f5))

# [3.0.0](https://github.com/kirilenko/eslint-config-k8/compare/v2.0.0...v3.0.0) (2026-11-09)


* feat!: switch from eslint-plugin-import to eslint-plugin-import-x ([9e03bba](https://github.com/kirilenko/eslint-config-k8/commit/9e03bba5e749a537ee3109e39b217e1dbd59b295))


### BREAKING CHANGES

* replace eslint-plugin-import with eslint-plugin-import-x; rename import/* rule overrides to import-x/*

# [2.0.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.8.0...v2.0.0) (2026-11-09)


* feat!: add jsx-a11y-x accessibility rules ([540e17c](https://github.com/kirilenko/eslint-config-k8/commit/540e17cacfd59547d237071090e7eb65740d47ef))


### BREAKING CHANGES

* install eslint-plugin-jsx-a11y-x peer dependency

# [1.8.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.7.0...v1.8.0) (2026-11-09)


### Features

* enable switch-exhaustiveness-check ([7b57e28](https://github.com/kirilenko/eslint-config-k8/commit/7b57e287a254cdc06f4b2a5f868389b98369a726))

# [1.7.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.6.3...v1.7.0) (2026-11-09)


### Features

* enable type-checked and react-hooks recommended presets ([3bf49dd](https://github.com/kirilenko/eslint-config-k8/commit/3bf49ddd34619fc452e2da0eb5a6e56809d55fb7))

## [1.6.3](https://github.com/kirilenko/eslint-config-k8/compare/v1.6.2...v1.6.3) (2026-11-09)


### Bug Fixes

* **ci:** update npm for trusted publishing ([ae87de9](https://github.com/kirilenko/eslint-config-k8/commit/ae87de9a0427cf561bc01ca85f247dd15ae22683))

## [1.6.2](https://github.com/kirilenko/eslint-config-k8/compare/v1.6.1...v1.6.2) (2026-11-09)


### Bug Fixes

* **ci:** publish to npm via trusted publishing (OIDC) ([a801cfc](https://github.com/kirilenko/eslint-config-k8/commit/a801cfcbf2aa64cc7525d67db922f2862a094282))

## [1.6.1](https://github.com/kirilenko/eslint-config-k8/compare/v1.6.0...v1.6.1) (2026-07-06)


### Bug Fixes

* **deps:** bump eslint-plugin-perfectionist and semantic-release ([ef1c5b9](https://github.com/kirilenko/eslint-config-k8/commit/ef1c5b97b577b3f382d4eef88060f4d2456bb7b4))

# [1.6.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.5.4...v1.6.0) (2026-06-11)


### Features

* replace sort-keys-fix with perfectionist/sort-objects ([209de7d](https://github.com/kirilenko/eslint-config-k8/commit/209de7d1c376f8506828c6cc94b360ab84c66813))

## [1.5.4](https://github.com/kirilenko/eslint-config-k8/compare/v1.5.3...v1.5.4) (2026-05-27)


### Bug Fixes

* **ci:** use SSH deploy key for git push to bypass HTTPS push rejection ([094b4cf](https://github.com/kirilenko/eslint-config-k8/commit/094b4cf0bcbd79c246b4c1967ff9fc91e151dc01))

## [1.5.3](https://github.com/kirilenko/eslint-config-k8/compare/v1.5.2...v1.5.3) (2026-05-27)


### Bug Fixes

* **ci:** add NODE_AUTH_TOKEN for npm authentication in publish step ([e251737](https://github.com/kirilenko/eslint-config-k8/commit/e2517372ea0fb4e7c980a78b76d9bb8542ef172c))

## [1.5.2](https://github.com/kirilenko/eslint-config-k8/compare/v1.5.1...v1.5.2) (2026-05-17)


### Bug Fixes

* move react version setting to global scope ([89f7732](https://github.com/kirilenko/eslint-config-k8/commit/89f7732161c4089d301370ab3361554b6dfb2ded))

## [1.5.1](https://github.com/kirilenko/eslint-config-k8/compare/v1.5.0...v1.5.1) (2026-05-13)


### Bug Fixes

* update eslint-plugin-simple-import-sort peer dep to ^13.0.0 ([0bc7fd2](https://github.com/kirilenko/eslint-config-k8/commit/0bc7fd2a4a657a72996706bcc3953a7fc1d9669c))

# [1.5.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.4.5...v1.5.0) (2026-02-10)


### Features

* support ESLint 10 ([833a8eb](https://github.com/kirilenko/eslint-config-k8/commit/833a8eb8287830c0cc069229a6cbdc19af9a20f5))

## [1.4.5](https://github.com/kirilenko/eslint-config-k8/compare/v1.4.4...v1.4.5) (2026-01-12)


### Bug Fixes

* update paths to internal packages ([dd4ef67](https://github.com/kirilenko/eslint-config-k8/commit/dd4ef670a81fd4ad3a16b1fff5e4f24ef53eef04))

## [1.4.4](https://github.com/kirilenko/eslint-config-k8/compare/v1.4.3...v1.4.4) (2026-01-11)


### Bug Fixes

* update globals to v17 ([de72201](https://github.com/kirilenko/eslint-config-k8/commit/de72201825000dde71475bd5f507de274305ce3f))

## [1.4.3](https://github.com/kirilenko/eslint-config-k8/compare/v1.4.2...v1.4.3) (2025-12-31)


### Bug Fixes

* remove eslint-plugin-react-you-might-not-need-an-effect ([c616ee7](https://github.com/kirilenko/eslint-config-k8/commit/c616ee7360bb550a7b451a9ac26a1c18514eb2fe))

## [1.4.2](https://github.com/kirilenko/eslint-config-k8/compare/v1.4.1...v1.4.2) (2025-12-31)


### Bug Fixes

* update dependencies ([b16872b](https://github.com/kirilenko/eslint-config-k8/commit/b16872ba0df471611a87f41388bda1d0757a0a05))
* update dependencies ([8689e88](https://github.com/kirilenko/eslint-config-k8/commit/8689e88cbd8c6a0a2008234257fcdd0b88c8dd05))

## [1.4.1](https://github.com/kirilenko/eslint-config-k8/compare/v1.4.0...v1.4.1) (2025-12-31)


### Bug Fixes

* update dependencies ([2a98503](https://github.com/kirilenko/eslint-config-k8/commit/2a9850351af34ac7868367df99d444a8aaad957a))

# [1.4.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.15...v1.4.0) (2025-12-21)


### Features

* remove prettier config ([13f0cb9](https://github.com/kirilenko/eslint-config-k8/commit/13f0cb99b257678adc1255bb73ad6f5ee5fbb822))

## [1.3.15](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.14...v1.3.15) (2025-11-13)


### Bug Fixes

* disable react/jsx-curly-brace-presence ([ae0ce7b](https://github.com/kirilenko/eslint-config-k8/commit/ae0ce7b9555a832307f2c20ee988ba203f358a13))

## [1.3.14](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.13...v1.3.14) (2025-11-10)


### Bug Fixes

* rollback prettier-plugin to eslint ([e8c5fa5](https://github.com/kirilenko/eslint-config-k8/commit/e8c5fa5a63914b573c00795f7c9a9aa3ee99709c))

## [1.3.13](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.12...v1.3.13) (2025-11-10)


### Bug Fixes

* remove prettier-plugin from eslint ([c20a904](https://github.com/kirilenko/eslint-config-k8/commit/c20a904f5552e02bfc9d8a1d5840a7f8b00b138b))
* remove prettier-plugin from eslint ([0a8a6d7](https://github.com/kirilenko/eslint-config-k8/commit/0a8a6d72bf3bd16121531dc4d98dc7fd3a204097))

## [1.3.12](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.11...v1.3.12) (2025-11-10)


### Bug Fixes

* react-refresh plugin ([49e6195](https://github.com/kirilenko/eslint-config-k8/commit/49e6195ee1e2d64c923e3af0a8e13be220ef82e9))

## [1.3.11](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.10...v1.3.11) (2025-11-10)


### Bug Fixes

* react-hooks plugin ([843f64c](https://github.com/kirilenko/eslint-config-k8/commit/843f64c9b774bf0f346535944365faac40e92bf3))

## [1.3.10](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.9...v1.3.10) (2025-11-10)


### Bug Fixes

* update react-refresh rule ([1025201](https://github.com/kirilenko/eslint-config-k8/commit/1025201a0b9db8a22065970c98f1450ee11f3508))

## [1.3.9](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.8...v1.3.9) (2025-10-29)


### Bug Fixes

* add test and update readme ([fccdd4a](https://github.com/kirilenko/eslint-config-k8/commit/fccdd4a5dd6be5bd0b514266e905fea58ed9c45f))

## [1.3.8](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.7...v1.3.8) (2025-10-29)


### Bug Fixes

* rename prettier.config to cjs ([b9eb55b](https://github.com/kirilenko/eslint-config-k8/commit/b9eb55bae6073bafdd5e43959549c5e39e9a0134))

## [1.3.7](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.6...v1.3.7) (2025-10-29)


### Bug Fixes

* rename prettier.config ([c6e03d3](https://github.com/kirilenko/eslint-config-k8/commit/c6e03d3c9aa4c8f19a46a47e8462e17b166351a5))

## [1.3.6](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.5...v1.3.6) (2025-10-29)


### Bug Fixes

* update readme ([536e860](https://github.com/kirilenko/eslint-config-k8/commit/536e8600c4f9b2db3be770ef4fb09d3b76f62b07))

## [1.3.5](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.4...v1.3.5) (2025-10-29)


### Bug Fixes

* use mjs ([3caae50](https://github.com/kirilenko/eslint-config-k8/commit/3caae50edf5236a92293693950e6e2309b9c682d))

## [1.3.4](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.3...v1.3.4) (2025-10-29)


### Bug Fixes

* use cjs ([8d2b958](https://github.com/kirilenko/eslint-config-k8/commit/8d2b95831236ec7c68479c275b2958616ae9bf33))

## [1.3.3](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.2...v1.3.3) (2025-10-29)


### Bug Fixes

* set module-type ([e7569ec](https://github.com/kirilenko/eslint-config-k8/commit/e7569ec3a3496f643ae19cf0ab1f7a030ff73245))

## [1.3.2](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.1...v1.3.2) (2025-10-29)


### Bug Fixes

* use cjs ([d5d8597](https://github.com/kirilenko/eslint-config-k8/commit/d5d85978b56539a78b6eb13d7fce528a336e6022))

## [1.3.1](https://github.com/kirilenko/eslint-config-k8/compare/v1.3.0...v1.3.1) (2025-10-29)


### Bug Fixes

* update readme ([48c6c0e](https://github.com/kirilenko/eslint-config-k8/commit/48c6c0ef8aab1a31f49037599a3286cd7d5e2a7c))

# [1.3.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.2.4...v1.3.0) (2025-10-29)


### Features

* update eslint to v.9 ([ed05b31](https://github.com/kirilenko/eslint-config-k8/commit/ed05b318ee789bcec34bc351a94ae27b6fb7cdd9))

## [1.2.4](https://github.com/kirilenko/eslint-config-k8/compare/v1.2.3...v1.2.4) (2025-06-11)


### Bug Fixes

* add eslint-config-prettier ([4d2ca11](https://github.com/kirilenko/eslint-config-k8/commit/4d2ca11e1156c7e6ba864ccfd09433b7826f6a1c))

## [1.2.3](https://github.com/kirilenko/eslint-config-k8/compare/v1.2.2...v1.2.3) (2025-06-11)


### Bug Fixes

* rollback tanstack plugin for query ([9ca515c](https://github.com/kirilenko/eslint-config-k8/commit/9ca515ca1d371a08d4b9e0fb12525a3d5921a83b))

## [1.2.2](https://github.com/kirilenko/eslint-config-k8/compare/v1.2.1...v1.2.2) (2025-06-11)


### Bug Fixes

* update dependencies ([35ee565](https://github.com/kirilenko/eslint-config-k8/commit/35ee565428d9460ce71351ae8b1c77f0c6f9c7c8))

## [1.2.1](https://github.com/kirilenko/eslint-config-k8/compare/v1.2.0...v1.2.1) (2025-06-02)


### Bug Fixes

* apply eslint-airbnb-config ([085c7e1](https://github.com/kirilenko/eslint-config-k8/commit/085c7e13420962b16649991762b179864131013d))

# [1.2.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.1.3...v1.2.0) (2025-06-02)


### Features

* add eslint-airbnb-config and remove prettier-plugin-astro ([621b3a8](https://github.com/kirilenko/eslint-config-k8/commit/621b3a8ec71076d18893506ef2bc697aff160012))

## [1.1.3](https://github.com/kirilenko/eslint-config-k8/compare/v1.1.2...v1.1.3) (2025-05-25)


### Bug Fixes

* split absolute and relative local-imports ([6000c2f](https://github.com/kirilenko/eslint-config-k8/commit/6000c2ff691228660d9c43196704e0c9baa358a3))

## [1.1.2](https://github.com/kirilenko/eslint-config-k8/compare/v1.1.1...v1.1.2) (2025-05-25)


### Bug Fixes

* update peer-dependencies ([c4596eb](https://github.com/kirilenko/eslint-config-k8/commit/c4596eb44e4e9ceda95b8ce4ec27aee44181ff61))

## [1.1.1](https://github.com/kirilenko/eslint-config-k8/compare/v1.1.0...v1.1.1) (2025-05-25)


### Bug Fixes

* update peer-dependencies ([3825c7e](https://github.com/kirilenko/eslint-config-k8/commit/3825c7e3c013b98a5b0ba2d9483c4e7a4b877c23))

# [1.1.0](https://github.com/kirilenko/eslint-config-k8/compare/v1.0.5...v1.1.0) (2025-05-25)


### Features

* remove airbnb config ([531678c](https://github.com/kirilenko/eslint-config-k8/commit/531678cf5a81d8e96877fa65499199fd19be1cf2))

## [1.0.5](https://github.com/kirilenko/eslint-config-k8/compare/v1.0.4...v1.0.5) (2025-05-25)


### Bug Fixes

* update typescript-eslint ([20053a5](https://github.com/kirilenko/eslint-config-k8/commit/20053a5da6c629915f7bad9a66da496b103859bb))

## [1.0.4](https://github.com/kirilenko/eslint-config-k8/compare/v1.0.3...v1.0.4) (2025-05-25)


### Bug Fixes

* update readme ([c6cf09b](https://github.com/kirilenko/eslint-config-k8/commit/c6cf09b4275bc01c79903835189cac94eb818cb4))

## [1.0.3](https://github.com/kirilenko/eslint-config-k8/compare/v1.0.2...v1.0.3) (2025-05-23)


### Bug Fixes

* update public files ([e98b96f](https://github.com/kirilenko/eslint-config-k8/commit/e98b96f4f600bab817044320d205268b15ea40cf))

## [1.0.2](https://github.com/kirilenko/eslint-config-k8/compare/v1.0.1...v1.0.2) (2025-05-22)


### Bug Fixes

* update readme ([3f25cca](https://github.com/kirilenko/eslint-config-k8/commit/3f25ccad1d1de7ecdee29466a121c543fc27e787))

## [1.0.1](https://github.com/kirilenko/eslint-config-k8/compare/v1.0.0...v1.0.1) (2025-05-22)


### Bug Fixes

* update exported files ([f785a3c](https://github.com/kirilenko/eslint-config-k8/commit/f785a3ca427793936d7f786b61c119b415e6d015))

# 1.0.0 (2025-05-22)


### Features

* create config for eslint v.8 ([7007104](https://github.com/kirilenko/eslint-config-k8/commit/7007104dfcef308bbe50864e3db9b387b69f66e5))
