---
type: wayfinder:grilling
status: closed
blocked_by: []
assignee: petretiandrea
---
## Question
What lint, format and type-check tooling does the React project use? Cover the ESLint flat config (given the `typescript-eslint` limit that pins TypeScript to ~6.0.2), the formatter, strictness of the TS config, pre-commit hooks if any, and the npm scripts the CI and PR template call. Tests and visual checks are already decided in the build slices ticket.

## Resolution
Facts found: today the repo has only an ESLint 6 config inside `package.json` (`plugin:vue/essential`, `babel-eslint`), with no formatter, hooks, tests or `.editorconfig`. Live versions: ESLint 10.17, `typescript-eslint` 8.76 (supports TypeScript <6.1), `eslint-plugin-react-hooks` 7.1.1, Prettier 3.10, Vitest 5.1, Playwright 1.66; Biome 2.6 and oxlint/oxfmt exist but lack type-aware TypeScript rules and the React hooks rules.

Decided with the user (all recommendations accepted):
- **Linter and formatter:** ESLint 10 (flat config) with `typescript-eslint`, `eslint-plugin-react-hooks` and `eslint-plugin-jsx-a11y`, plus Prettier 3.
- **TypeScript:** pinned at `~6.0.2`, `strict` on, plus `noUncheckedIndexedAccess` and `verbatimModuleSyntax`. The type check is `react-router typegen && tsc --noEmit`.
- **Scripts:** `dev`, `build`, `preview`, `typecheck`, `lint`, `format`, `format:check`, `test` (Vitest), `test:e2e` (Playwright: JS-off and screenshot checks) and `check` (typecheck, lint, format check and unit tests). CI and the PR template call `check` and `build`.
- **Hooks:** none (no husky or lint-staged). CI is the gate.
- **Package manager and Node:** npm with the existing `package-lock.json`, and `.nvmrc` on Node 26.
- **Style and layout:** Prettier defaults with `printWidth: 100` and an `.editorconfig`; unit tests live beside their code as `*.test.ts`; Playwright tests live in `e2e/`.

## Amendment (found while building slice 1)
`eslint-plugin-jsx-a11y` 6.10.2 only supports ESLint up to 9, so the project uses ESLint 9.39 (every planned plugin supports it) instead of 10. Revisit when jsx-a11y supports ESLint 10; Renovate will surface it.
