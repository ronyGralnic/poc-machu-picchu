# Engineering practices

What this repository practises, and why. Each item is something a reviewer can check in the
repository history or settings.

## Planning: Issues, labels, milestone, board

- Every change starts as an **Issue** from a template (`feature` or `bug`) with acceptance
  criteria. Blank Issues are disabled, so nothing skips the template.
- Labels: `type: feature`, `type: bug`, `type: chore`, `type: docs`, `area: sim`, `area: ui`,
  `area: infra`.
- All Issues for the first release sit in the **`v1.0.0` milestone**.
- A **GitHub Projects** board (Todo → In progress → In review → Done) shows where each Issue
  is.

_Why:_ the history should explain itself. A reader can go from any line of code to the
commit, to the PR, to the Issue that says why it exists.

## Branches

One branch per Issue, named `<type>/<issue-number>-<short-slug>`, e.g.
`feat/3-hold-engine`. Branches are deleted after merge.

## Commits: Conventional Commits

`<type>(<scope>): <summary>` — types used here: `feat`, `fix`, `test`, `refactor`, `docs`,
`chore`, `ci`, `build`. Small, logical commits: each one builds and passes tests on its own
(the one exception is a deliberately failing test that is fixed in the very next commit).

_Why:_ readable history, and later an automatic changelog and version numbers.

## Pull requests

The PR template asks for `Closes #N`, how the change was tested, and the Definition of
Done. PRs are merged with a merge commit so the per-commit history stays visible.

## Definition of Done

A change is done when:

1. every acceptance criterion in its Issue is met;
2. new logic has unit tests, and CI is green;
3. a UI change was checked by hand in a browser, light and dark, wide and narrow;
4. README, ENGINEERING.md or an ADR is updated if behaviour or a decision changed;
5. it was reviewed, and every blocking review comment is resolved.

## Continuous integration

`.github/workflows/ci.yml` runs on every PR and on `main`: `npm ci`, lint (ESLint +
Prettier), type check, unit tests, build. The same commands run locally.

## Branch protection on `main`

- Require a pull request before merging.
- Require the `lint · typecheck · test · build` check to pass, with the branch up to date.
- Block force pushes and deletion.

## Code review

Reviews use [Conventional Comments](https://conventionalcomments.org/) labels (`issue`,
`suggestion`, `nitpick`, `praise`, `question`) with `(blocking)` or `(non-blocking)`. A
blocking comment is answered with a fix commit in the same PR before merging.
