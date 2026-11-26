# Test Execution Report

**Report ID:** TR-20261123-AP2543
**Project:** Avantage Plus v2 — Dealer portal, AP-2543: Voiding a quote's Roadside protection
**Test Cycle:** AP-2543 single-ticket STLC run, run folder no-sprint, batch 2026-11-23 (Wave 2 slot 6)
**Application version:** Not known — the Dev site does not show a build number.
**Tested on: Dev** — `https://v2dev.garantieavantageplus.ca` (registry `execution_env: Dev`)
**Date:** 2026-11-23
**Prepared by:** QA Agent — Test Reporter Skill (stlc-worker, stage report)

> **Draft mode.** No Jira write was made in this run. There is one comment to post: the story
> comment draft `qa-artifacts/5-testing-report/comments/AP-2543_story-comment_2026-11-23.md`,
> which also carries Q-001. The earlier Q-001 follow-up draft `comments/AP-2543_comment_2026-11-23.md`
> is superseded (R4 F-2) and must not be posted.

---

## Verdict

> # ❌ FAIL — Not Ready (no defect found; the void is untested)

**Rationale:** 5 of 9 test cases passed (55.6%), below the 90% threshold and the 80% conditional floor. No case failed and no bug was found. The four blocked cases are the void itself and the screens that follow it, and they cannot run until Q-001 confirms that a void sent from Dev reaches only the AutoShield test server. The story's purpose, voiding a contract, is therefore unproven. The verdict says the story is not ready to release; it does not say a defect was found.

---

## Executive Summary

QA tested the new way for a dealer to void a quote's Roadside protection (AutoShield) contract. The test covered six requirements with nine test cases on the Dev environment. Five cases passed, none failed, and four were blocked.

What works today:
- The contract number on the quote page is a red link that opens the new contract page.
- That page is titled "Roadside protection contract".
- It offers "Cancel" while the contract is open.
- "Cancel" asks for confirmation in a modal with "Submit" and "No".
- Leaving the modal by "No", Escape or a click outside changes nothing.
- A contract address under the wrong quote, or an unknown contract id, gets a "page not found" page, not an error page.

What was not tested:
- The void itself was not tested. QA must not press "Submit" until a developer or the reporter confirms that Dev calls only the AutoShield test server (Q-001, Blocking). Q-001 has a reply (comment 19606), but it reads two ways and has not been confirmed by the developer or the reporter, so it stays open.
- The check of what a paid or voided contract offers was also blocked. No such contract exists on Dev, and making a voided one needs Q-001 first.

The story stays in QC.

---

## Test Metrics

| Metric | Value |
|---|:---:|
| Requirements covered | 6 of 6 designed; REQ-001 to REQ-004 tested, REQ-005 and REQ-006 blocked |
| Total test cases | 9 |
| Passed | 5 (55.6%) |
| Failed | 0 (0%) |
| Blocked | 4 (004, 006, 007, 008) |
| Skipped | 0 |
| Not run | 0 |
| **Pass rate** | **55.6% (5 of 9; SKIPPED excluded, none)** |

---

## Exit Criteria Assessment

_The conditions the test plan (§5) set for calling testing finished, and whether each one holds. Anything marked ❌ is a reason not to ship yet._

| Criterion | Target | Actual | Met? |
|---|---|---|:---:|
| All High-priority TCs executed (PASS, FAIL or BLOCKED with a named reason) | 100% | 100% — 6 High cases: 001, 002, 005 PASS; 004, 006, 007 BLOCKED with named reasons | ✅ |
| Pass rate | ≥ 90% | 55.6% (5 of 9) | ❌ |
| Critical bugs open | 0 | 0 | ✅ |
| High bugs open from this run | 0 | 0 | ✅ |
| Every FAIL filed, linked or dismissed | Yes | No FAIL (Gate C skipped, R3) | ✅ |
| No Blocking question open | 0 | 1 — Q-001 (which AutoShield server Dev voids at) | ❌ |
| Test report generated | Yes | Yes | ✅ |

---

## Requirement Coverage

_How much of each requirement was actually tested. A low percentage means we cannot yet say whether that requirement works, not that it is broken._

Each case is counted once, under its main requirement.

| Requirement | Test Cases | Passed | Failed | Blocked | Coverage |
|---|:---:|:---:|:---:|:---:|:---:|
| REQ-001 — Contract number links to the contract page | 1 (001) | 1 | 0 | 0 | 100% |
| REQ-002 — Contract page title and status read | 2 (002, 003) | 2 | 0 | 0 | 100% |
| REQ-003 — "Cancel" offered only for `OPEN_` statuses | 1 (004) | 0 | 0 | 1 | 0% |
| REQ-004 — "Cancel" opens the confirmation modal | 2 (005, 009) | 2 | 0 | 0 | 100% |
| REQ-005 — "Submit" voids and records the void | 2 (006, 008) | 0 | 0 | 2 | 0% |
| REQ-006 — Quote page shows "Cancelled" | 1 (007) | 0 | 0 | 1 | 0% |
| **Total** | **9** | **5** | **0** | **4** | **55.6%** |

REQ-003 item 1 ("Cancel" offered for an `OPEN_` status) was also proven inside AP2543_002 and 005. What is untested is items 2 and 3: "Cancel" unavailable after a void, and what other statuses offer.

### Test case results

| TC ID | Title | Result | Note |
|---|---|:---:|---|
| AP2543_001 | Contract number is a red link to the contract page | ✅ PASS | Red "Contract #2822" with an external-link icon; same tab |
| AP2543_002 | Open contract's page title and "Cancel" | ✅ PASS | "Roadside protection contract"; "Cancel" enabled; OPEN_SUBMITTED shown |
| AP2543_003 | Wrong quote or unknown contract id | ✅ PASS | Both answer 404 "Page non trouvée"; quote A's contract unchanged |
| AP2543_004 | What a non-`OPEN_` contract offers instead of "Cancel" | 🚫 BLOCKED | Test data not on Dev (Q-004); a `CANCELED_VOID` contract needs a void (Q-001). Re-run with 006's voided contract once Q-001 is settled |
| AP2543_005 | "Cancel" opens a modal with "Submit"; "No" keeps the contract | ✅ PASS | "Cancel contract — Are you sure you want to cancel this contract?"; nothing posted |
| AP2543_006 | "Submit" voids the contract | 🚫 BLOCKED | Q-001 — no "Submit" on Dev yet |
| AP2543_007 | Quote page marks the voided contract "Cancelled" | 🚫 BLOCKED | Q-001 — needs a voided contract |
| AP2543_008 | Second "Submit" from a stale tab | 🚫 BLOCKED | Q-001 — presses "Submit" twice |
| AP2543_009 | Escape and an outside click keep the contract open | ✅ PASS | Both close the modal; nothing posted |

---

## Defect Summary

| Bug ID | Title | Severity | Priority | Requirement | Tracker | Status |
|---|---|:---:|:---:|---|---|:---:|
| — | No defect found | — | — | — | — | — |

No new bug was found and no existing bug was linked. Gate C was skipped because no case failed (qa-reviewer R3 round 1, APPROVE).

---

## Outcome plan (Gate D, rule §3.1 — for qa-reviewer R4; draft only)

- **AP-2543 stays in QC and is not moved to Ready for release. The assignee stays Ken Nguyen.**
  - The pass-rate check fails: 5 ÷ (9 − 0 SKIPPED) = 55.6%, below `story_pass_threshold` 90.
  - The blocking-question check fails: Q-001 (Blocking) is still Open.
  - The stopping-bug check holds: no bug was filed or linked.
  - `story_fail_status` is "—", so the status does not change.
- **Story result comment:** drafted in `comments/AP-2543_story-comment_2026-11-23.md`, not posted. It starts with a `JIRA ACTION` line.
  - It lists all 9 cases: 5 passed, plus 004 (Q-004 and Q-001) and 006–008 (Q-001) as blocked.
  - It mentions Minh Lưu, the reporter Nicolas-Eric Tain (confirmed in Jira) and Ken Nguyen.
  - Its *Questions:* block carries Q-001 (Blocking, with a "*No screenshot yet:*" line, because it is about the environment set-up), Q-002 and Q-004. Q-002 and Q-004 each have a highlighted screenshot. The Q-004 image is contract 2697's page with Status Code OPEN_SUBMITTED outlined in red (R4 F-1).
  - It is the only comment to post. The earlier Q-001 follow-up draft `comments/AP-2543_comment_2026-11-23.md` is marked superseded and must not be posted (R4 F-2).
  - It records the two out-of-scope observations.
- **Bugs:** none to file, comment on or move.
- **Automation gate:** not met (55.6% < 90%), so there is no s8.

---

## Test Artifacts

| Artifact | Location | Generated on |
|---|---|---|
| Requirement capture | `requirements/AP-2543-voiding-a-quotes-roadside-protection.md` | 2026-11-19 (appended 2026-11-23) |
| Requirements Analysis | `qa-artifacts/1-requirements-analysis/AP-2543_requirements-analysis.md` | 2026-11-19 (re-run 2026-11-23) |
| Test Plan | `qa-artifacts/2-test-plan/AP-2543_test-plan.md` | 2026-11-19 |
| Test Cases | `qa-artifacts/3-test-cases/AP2543_TestCases_001-005.md`, `AP2543_TestCases_006-009.md` | 2026-11-19 (results 2026-11-23) |
| Review findings | `qa-artifacts/3-test-cases/AP2543_ReviewFindings_2026-11-19.md` | 2026-11-19 |
| Execution Log | `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2543_2026-11-23.md` | 2026-11-23 |
| Bug Report | `qa-artifacts/5-testing-report/AP-2543_bug-report.md` | 2026-11-23 |
| Screenshots | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2543/` (14 PNG + 6 TXT) | 2026-11-23 |
| Comment drafts | `qa-artifacts/5-testing-report/comments/AP-2543_story-comment_2026-11-23.md`, `AP-2543_comment_2026-11-23.md` (Q-001 follow-up — superseded, do not post) | 2026-11-23 |
| Review record | `qa-artifacts/7-reviews/AP-2543_review.md` | 2026-11-19 / 2026-11-23 |
| **This Report** | `qa-artifacts/5-testing-report/AP-2543_test-report.md` | 2026-11-23 |

---

## Risks and Observations

- **The void is unproven (Q-001, Blocking).** Nothing shows yet that "Submit" voids the contract at AutoShield, records who voided it and when, shows the success message, the cancellation info and the red badge, or marks the quote page. Q-001 has two parts: the server ("it’s the test API") and real coverage ("No, if the void API call fails, an error should be thrown and the contract is not cancelled."). The reply in comment 19606 answered both, but the "No" reads two ways and the reply has not been confirmed by the developer or the reporter, so Q-001 stays open. The story comment asks Minh Lưu to confirm. Supporting, but not an answer: every generated contract's documents sit in the AutoShield test storage container `autoshieldcontarinertest`.
- **No non-`OPEN_` contract on Dev (Q-004).** All 19 Roadside contracts for dealer 1380 read OPEN_SUBMITTED. A paid status is set by AutoShield, not by the portal. So the rule "Cancel is unavailable after a void" (AC 4) and what other statuses offer (Q-003) stay unchecked until 006 voids a contract.
- **Layout (Q-002, Judgement, Open).** The page keeps the AutoShield field list, including "Status Code". It has no "Details" tab, "Quote" button or "Open PDF in new tab" button from mock-up A2. AC 2 fixes only the title and the "Cancel" rule, so this was recorded and not judged.
- **Observations outside this ticket's scope** (record only, for the QA lead to route; duplicate search 2026-11-23: no open bug found):
  - Each generated contract's PDF is titled "Protection Hasards Routiers ILLIMITÉ — Contrat de service", while the product is "Protection Hasards PNEU + ROUE", Tier "Standard".
  - The quote page shows "Delivery date: Nov 22, 2026", one day earlier than the value saved in the vehicle step. That saved value, 2026-11-23, is stated in the execution log only.
- **Cosmetic, not filed:** the "page not found" page is in French even with `?_locale=en`.
- **Stale design facts (R3 F-3):** the add-roadside form no longer has a Make/Model step, and Generate Contract takes 6–7 s. These go into the Execution Context at the next design pass. No result changes.
- **Test data left on Dev:**
  - Quotes 6942, 6944–6948 on vehicle 915.
  - **Open** AutoShield contracts 2822, 2823, 2824, 2825 and 2826. Other tickets must not void them.
  - Quote 6947 has a product only.

---

## Recommendations

1. Post the one story comment, which carries Q-001. Minh Lưu or Nicolas-Eric Tain must confirm in a comment that a void from Dev reaches only the AutoShield test server.
2. Once Q-001 is settled, re-run analyze, plan and design for AP2543_006–008 (R1 2026-11-23). Then execute 006–008, and re-run 004 on 006's voided contract.
3. At that design pass, apply R3 F-3: refresh both Execution Contexts (no Make/Model step, 6–7 s Generate Contract, status displayed). Also apply the carried R2 round 2 F-1 and F-2 minors.
4. The QA lead routes the two out-of-scope observations (PDF title, delivery date) to the contract-generation and quote stories.

---

## Sign-off

| Role | Name | Decision | Signature | Date |
|---|---|:---:|:---:|---|
| QA Agent | QA Agent (Automated) | FAIL — Not Ready (no defect; void untested) | _(automated)_ | 2026-11-23 |
| QA Lead | Vinh Le - QC | Pending | | |
| Development Lead | Minh Lưu | Pending | | |
| Product Owner | Nicolas-Eric Tain | Pending | | |
