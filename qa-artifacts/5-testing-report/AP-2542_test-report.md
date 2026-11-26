# Test Execution Report

**Report ID:** TR-20261119-001
**Project:** AP (Avantage Plus v2)
**Test Cycle:** AP-2542 bug re-test — "Opening the "Send compliance documents" form returns HTTP 500 on Dev for every creditor-form setup and both entry points" — run folder no-sprint (QA batch 2026-11-19)
**Application version:** Not known — the application does not show a build number; tested on Dev as deployed on 2026-11-19
**Environment:** Dev (https://v2dev.garantieavantageplus.ca)
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Reporter Skill (stlc-worker)

---

## Verdict

> # ❌ FAIL — Not Ready for Release

**Rationale:** None of the 4 test cases passed (0%, the threshold is 90%), and the Critical defect under re-test, AP-2542, is still present on Dev — the fix is not effective.

---

## Executive Summary

This was a re-test of AP-2542, a bug where dealers could not open the "Send compliance documents" form, which they use to e-mail the insurance compliance documents to a client. The bug was moved to QA on 2026-11-18 as ready to check. On Dev, the form still fails in exactly the same way: clicking the button leaves a window stuck on "Loading...", and opening the form's page directly shows a technical-error page. All 4 test cases failed — both places a dealer can start from, the direct page, and two different dealer insurance setups — so no dealer can send these documents today, and there is no workaround. The bug goes back to the developer. The developer's two questions from 2026-11-06 about the Dev server's error log and a PDF-tool setting are still unanswered and are repeated in the ticket comment. The related story AP-2502 cannot be checked until this is fixed.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 1 of 1 (the bug's Expected line — a bug re-test has no requirements analysis) |
| Total test cases | 4 |
| Passed | 0 (0%) |
| Failed | 4 (100%) |
| Blocked | 0 |
| Skipped | 0 |
| **Pass rate** | **0% (0 of 4)** |
| Pass rate threshold | 90% |
| Threshold met? | ❌ No |

The pass rate is the share of test cases that passed, out of all cases except skipped ones: 0 ÷ (4 − 0) = 0%. The threshold is the project's `story_pass_threshold`, used because a bug re-test has no test plan of its own.

**Defect Metrics:**

| Severity | Open | Resolved | Total Found |
|---|:---:|:---:|:---:|
| Critical | 1 (AP-2542, existing — fix not effective) | 0 | 1 |
| High | 0 | 0 | 0 |
| Medium | 0 | 0 | 0 |
| Low | 0 | 0 | 0 |
| **Total** | **1** | **0** | **1** |

No new defect was found: every failure is the re-tested bug itself.

---

## Exit Criteria Assessment

_The conditions we agreed had to be true before testing could be called finished,
and whether each one actually holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed | 100% | 100% (AP2542_001, 002, 004 run; 003 is Medium and was run too) | ✅ |
| Pass rate | ≥ 90% | 0% (0 of 4) | ❌ |
| Critical bugs open | 0 | 1 (AP-2542) | ❌ |
| High bugs open | ≤ 0 (a bug re-test passes only when its bug is gone) | 0 | ✅ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement we actually managed to test. A low percentage means
we cannot yet say whether that requirement works, not that it is broken._

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| AP-2542 — the "Send compliance documents" form opens with Client name and Client email, and the documents can be sent | 4 | 0 | 4 | 0 | 100% executed · 0% passed |
| **Total** | **4** | **0** | **4** | **0** | **100% executed** |

What each case covered and what happened:

| TC ID | What it checks | Result | Where it failed |
|---|---|:---:|---|
| AP2542_001 | Re-test — from Insurance Quick Quote, the form opens and the documents are sent (dealer 1380's usual GC6201 forms) | ❌ FAIL | Step 2: `GET /compliance-documents/send?redirectUrl=/quick-insurance-quote` → HTTP 500; window stuck on "Loading..." |
| AP2542_002 | Re-test — from quote 6567's details page, the form opens with the client email filled in and sends | ❌ FAIL | Step 2: the same request with `redirectUrl=/quote/6567/details&clientEmail=…` → HTTP 500; window stuck on "Loading..." |
| AP2542_003 | Regression — the form opened directly by its address still rejects empty and malformed input | ❌ FAIL | Step 1 (the direct load, which is the step under test even though it is tagged `[Pre-Condition]`): HTTP 500 and the French "Erreur" page; the input checks could not be reached |
| AP2542_004 | Configuration — the form opens with only the GC960S:S30 creditor form, and with none | ❌ FAIL | Steps 2 and 3: HTTP 500 "Erreur" page for both setups. Step 5 is FAIL only on its last clause (steps 2 and 3 answered 500); **the restore of dealer 1380 that step 5 verifies fully passed** — account AP0001 with GC6201MQ:PM30, GC6201MQ:PM50 and AVPG:TGGAP, and the dealer Form drop-down back to PM30/PM50 |

**Coverage note.** The ticket's Note also lists a "GC6201 + GC960" creditor-form setup. That setup is covered by AP2502_003 in the AP-2502 story re-test, not by this ticket's cases (AP2542_001 runs the GC6201 baseline; AP2542_004 runs GC960 only and no form).

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| BUG-001 | Fix not effective — the "Send compliance documents" form still answers HTTP 500 on Dev from both entry points, on direct load and for every creditor-form setup | Critical | P1 | AP-2542 | [AP-2542](https://garantieavantageplus.atlassian.net/browse/AP-2542) (existing, re-tested) | Open — re-test failed |

Gate C (decided by the independent qa-reviewer, R3 round 1): file no new bug; all four failures are recorded against AP-2542 as "fix not effective" (pipeline routing §4, bug re-test flow). Correct-cases was skipped because no failure was judged "not a bug".

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirements Analysis | Not produced — skipped for a bug re-test; the requirement is `requirements/AP-2542-opening-the-send-compliance-documents-form.md` | 2026-11-19 |
| Test Plan | Not produced — skipped for a bug re-test | — |
| Test Cases | `qa-artifacts/3-test-cases/AP2542_TestCases_001-004.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2542_2026-11-19.md` | 2026-11-19 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2542_bug-report.md` | 2026-11-19 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2542/` (7 PNG, 5 TXT) | 2026-11-19 |
| Ticket comment draft (s7) | `qa-artifacts/5-testing-report/comments/comment_AP-2542_2026-11-19.md` — posted unchanged by update-ticket after R4 | 2026-11-19 |
| Review record | `qa-artifacts/7-reviews/AP-2542_review.md` | 2026-11-19 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2542_test-report.md` | 2026-11-19 |

---

## Risks and Observations

- **The fix never seems to have reached Dev.** No comment on AP-2542 describes a fix. Ken Nguyen wrote "looks like it's still not working" on 2026-11-05, and Minh Lưu wrote on 2026-11-06 that he cannot reproduce the 500 locally, asking for the last CRITICAL lines of `src/app/var/log/prod.log` on Dev right after opening the form and whether `QPDF_PATH` is set in Dev's `.env`. Neither question has been answered, and the behaviour is identical to 2026-11-03 and 2026-11-15. The failure may be Dev-specific (server log or a missing PDF tool setting), which only someone with Dev server access can confirm.
- **AP-2502 is blocked by this bug.** The story AP-2502 (QC) depends on this form; its re-test in this batch cannot pass while AP-2542 fails.
- **Evidence note (reviewer F-1).** The AP2542_004 step-2 and step-3 screenshots are near-identical "Erreur" pages. Which creditor setup was active at each is proven by the save times in `AP2542_004-step2-3-network-Nov19.txt` and by the reopened admin values written in the execution log, not by the images themselves.
- **Test-case labelling (reviewer F-2).** AP2542_003 step 1 is tagged `[Pre-Condition]`, but it is the step under test (the direct load of the form); its HTTP 500 is correctly a FAIL, not BLOCKED. The tag should be removed when the case is next revised.
- **Restore verified (reviewer F-3).** AP2542_004 step 5 is FAIL only because its last clause re-states that steps 2 and 3 should have answered HTTP 200. The dealer 1380 restore it verifies fully passed, and the reviewer re-confirmed it on Dev at 04:12Z.
- **Test data left on Dev:** none. No email was sent, no compliance-log row was created (newest Log ID still 24), no quote was created; dealer 1380's creditor forms were changed twice and restored.

---

## Recommendations

1. Send AP-2542 back to Minh Lưu (In Progress) — the fix is not on Dev.
2. Ken Nguyen (or whoever has Dev server access) should answer Minh Lưu's 2026-11-06 questions: post the last CRITICAL lines of `src/app/var/log/prod.log` on Dev right after opening `/compliance-documents/send`, and confirm `QPDF_PATH` is set in Dev's `.env` (`which qpdf` returns a path).
3. Once a fix is deployed to Dev, re-run AP2542_001–004 (`AP-2542 --from execute`), then the AP-2502 re-test, which depends on this form.
4. When AP2542_TestCases_001-004.md is next revised, drop the `[Pre-Condition]` tag from AP2542_003 step 1, and in AP2542_004 capture the reopened admin page after each setup Save so each failure image has a matching setup image.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL | _(automated)_ | 2026-11-19 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | Minh Lưu | Pending | | |
| Product Owner | Ken Nguyen | Pending | | |
