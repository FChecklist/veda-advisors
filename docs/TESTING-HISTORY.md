# Testing history: veda-advisors

Last updated 17 Dec 2026.

Repository: FChecklist/veda-advisors (default branch `main`, not archived). Repo HEAD when this file was written: `988464e16cb6b8c43d77d5872b1bffe356751ba6`.

## 1. Scope and sources

- **Window:** 18 Oct 2026 to 17 Dec 2026. GitHub run times are UTC and were filtered by their UTC date.
- **Master note:** https://github.com/FChecklist/ops-register/blob/docs/testing-60-days-2026-12-17/portfolio/TESTING-COMMON-2026-12-17.md (this repo is in section 14, "Other repositories"; it is the only repo with a CodeQL run in the window).
- **Registry:** no `tests.csv` row exists for this repo in the window.
- **CI source:** GitHub Actions run list collected 17 Dec 2026 (269 runs fetched, 39 in window).
- **Repo test commands:** `package.json` has no test script. Section 7 lists the scripts that exist.

## 2. Dated test and check runs

Counts are workflow runs, not test cases. Test case counts are `unverified`.

| Date (UTC) | Layer | What | Count or result | Commit | Source |
|---|---|---|---|---|---|
| 2026-11-02 13:58 | security (static analysis) | "CodeQL Security Scan" (`codeql.yml`), latest run, branch `main` | success. In window: 3 of 3 passed (19 Oct to 2 Nov 2026) | 988464e16cb6b8c43d77d5872b1bffe356751ba6 | https://github.com/FChecklist/veda-advisors/actions/runs/41457683517 |
| 2026-12-14 05:58 | dependency update job (not a test) | "Dependabot Updates", latest run, branch `main` | failure. In window: 9 of 36 passed, 27 failed (19 Oct to 14 Dec 2026) | 988464e16cb6b8c43d77d5872b1bffe356751ba6 | https://github.com/FChecklist/veda-advisors/actions/runs/49223475754 |

Layers not recorded for this repo in the window (unit, integration, e2e, browser/UI, API, performance, independent audit, live smoke check): none in the sources. Lint and type-check steps exist in `ci.yml`, but no `ci.yml` run is in the window (see section 6).

## 3. CI run counts per workflow (in window)

| Workflow | Runs in window | success | failure | cancelled or skipped | Oldest to newest (UTC) |
|---|---|---|---|---|---|
| Dependabot Updates (GitHub-managed) | 36 | 9 | 27 | 0 | 2026-10-19 to 2026-12-14 |
| CodeQL Security Scan (`codeql.yml`) | 3 | 3 | 0 | 0 | 2026-10-19 to 2026-11-02 |
| **Total** | **39** | **12** | **27** | **0** | |

The run list shows no in-window runs for `ci.yml`, `ai-dispatch.yml` or `sentinel.yml`.

## 4. Latest run per workflow

| Workflow | Date and time (UTC) | Branch | Commit | Result | Run URL |
|---|---|---|---|---|---|
| Dependabot Updates | 2026-12-14 05:58 | main | 988464e16cb6b8c43d77d5872b1bffe356751ba6 | failure | https://github.com/FChecklist/veda-advisors/actions/runs/49223475754 |
| CodeQL Security Scan | 2026-11-02 13:58 | main | 988464e16cb6b8c43d77d5872b1bffe356751ba6 | success | https://github.com/FChecklist/veda-advisors/actions/runs/41457683517 |

## 5. Known failures and flaky results

- **"Dependabot Updates": 27 of 36 runs failed** (19 Oct to 14 Dec 2026). The master note (section 14) describes these as dependency update jobs, not tests. The cause of each failure is `unverified`; no job log was read. The latest run on 14 Dec 2026 failed.
- **Flaky results:** none recorded in the sources. GitHub re-run history is not exposed by the run list, so reruns are not counted.
- **Owner-named failures (master note section 15):** none for this repo.

## 6. Gaps and open owner steps

- **No test script.** `package.json` has no `test` script, and `vitest.config.ts` and `playwright.config.ts` are not wired to any script there. No unit, integration, e2e or browser test run is recorded for this repo in the window.
- **CI steps that cannot fail.** `ci.yml` ends its lint, type-check and unit-test steps with `|| echo` warnings, so those steps report success even when the tool fails. No `ci.yml` run is in the window, so this has no effect on the window's records, but it means a future green `ci.yml` run would not prove the code is lint-clean or type-correct.
- **Security.** CodeQL is the only security scan recorded for this repo, with three runs between 19 Oct and 2 Nov 2026. No run is recorded after 2 Nov 2026. Its results are not in the sources read for this file. No SAST, DAST or pen-test record exists beyond CodeQL.
- **Performance.** No performance or load record exists for this repo in the window.
- **Independent audit.** None is recorded in the master note (sections 16 and 21) for this repo. The repo has an `AGENTS.md`, `SENTINEL.md` and `docs/governance/HEALTH.md`; these were not read as test records.
- **Owner steps (master note section 19):** none of T1 to T5, M1 to M7, A1, A2 or A6 names this repo.

## 7. How to run each suite

From the repo root (commands from `package.json`):

- **Dev server:** `bun run dev` (runs `next dev -p 3000`).
- **Lint:** `bun run lint` (runs `eslint .`). This is the only check script that exists.
- **Build:** `bun run build` (runs `next build`). Not a test.
- **Start the built app:** `bun run start`. Not a test.
- **Database (not tests):** `bun run db:push`, `bun run db:generate`, `bun run db:migrate`, `bun run db:reset`. `db:reset` deletes data and must not be run as a test step.
- **Tests:** none can be run through `package.json`. `ci.yml` calls `bun run test --passWithNoTests`, which has no script to run. Playwright and Vitest config files exist, but their commands are not defined.

## 8. Links

- Master note: https://github.com/FChecklist/ops-register/blob/docs/testing-60-days-2026-12-17/portfolio/TESTING-COMMON-2026-12-17.md
