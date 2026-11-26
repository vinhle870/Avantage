# Test Plan

**Plan ID:** TP-20261119-001
**Project:** Avantage Plus v2 — Dealer portal, the five quote products' Generate Contract ("check-out") pages: the VIN, the error count on each card, hidden inputs shown on error, the "Product summary" and the owner / co-owner fields (Jira AP-2550)
**Version:** 1.0
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2550_requirements-analysis.md (Gate A approved by the independent qa-reviewer, R1 round 2, rule A3 — nothing posted)
**Total requirements:** 6 (REQ-001 to REQ-006)

---

## 1. Test Objectives

Testing for this cycle aims to:

1. Verify that the four description bullets of AP-2550 — its only acceptance criteria, because the acceptance-criteria field is empty — hold on each of the five products' Generate Contract pages: Extended Warranty, Esthetic Protection, GAP, Creditor Insurance and Roadside Protection (Q-001, Q-002).
2. Confirm that an empty VIN (vehicle identification number) is refused on every page with an error at the VIN and no contract (REQ-001), and that a VIN changed on the page is saved on the inventory vehicle when the contract is generated (REQ-002, Q-003).
3. Confirm that after a refused submit every card holding an error shows a count equal to the errors inside it (REQ-003), and that an input hidden behind a toggle — the VIN behind "Vehicle details" — comes back expanded with its error visible, without any click (REQ-004).
4. Confirm that each product's contract fields sit in the right-hand summary section (REQ-005, Q-007) and that the owner values — and the co-owner values on a GAP or Creditor quote with a co-applicant — can be changed on the page, the owner changes reaching the quote's client when the contract is generated (REQ-006).
5. Record, without judging, what the ticket leaves open or what no Story defines: the section's heading (Q-008), what the page offers once a contract exists (Q-010), the Extended Warranty delivery date's section (Q-015), the error wording (Q-005), the count's form and the no-error state (Q-006), VIN format rules (Q-004) and whether co-owner changes reach the co-applicant (Q-009). Above all, detect a contract that can be issued with no VIN or with a VIN or owner that the dealer corrected but the system lost, because these errors reach the insurer and cannot be fixed afterwards from the page.

---

## 2. Scope

### 2.1 In Scope

Every requirement is judged on the five products' own Generate Contract pages, reached from the
product row's "⋯" menu on the quote page (Q-001, Answered).

| Requirement | Feature | Test Types |
|---|---|---|
| REQ-001 | The VIN is required: an empty VIN is refused with an error at the VIN and no contract and no invoice are created, on all five pages | Functional · Negative · Regression · UI |
| REQ-002 | The VIN can be changed on the page, and the changed VIN is saved on the inventory vehicle when the contract is generated (AP-2544 AC, Q-003) | Functional · Edge-case · Regression · UI |
| REQ-003 | After a refused submit, every card holding at least one error shows a count equal to the number of errors inside it | Functional · Negative · UI |
| REQ-004 | An input hidden when the page opens (the VIN behind "Vehicle details") is shown expanded with its error after a refused submit, without any click | Functional · Negative · UI |
| REQ-005 | Each product's contract fields sit in the right-hand summary section: Extended Warranty — warranty start date (editable) and warranty sale price; Esthetic — Program Term, Start Date, End date, Selected protection products, Total; Roadside — Purchase date and Delivery date; GAP / Creditor — content recorded | Functional · UI · Regression |
| REQ-006 | The owner values (and the co-owner values on a GAP or Creditor quote with a co-applicant) can be changed on every product page before generation; changed owner values reach the quote's client on generation (AP-2545 AC) | Functional · Edge-case · Regression · UI |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The quote checkout page `/quote/{id}/checkout` | It belongs to AP-2551, AP-2559, AP-2560, AP-2562, AP-2567 and AP-2568 (Q-001, Q-011). No case judges it; if an executor lands there, what it shows is recorded only. |
| The heading text "Product summary" versus "Program Summary" | AP-2550's own words read two ways (Q-008) and other tickets contradict it (Q-013). The section's content is judged under both readings; the heading is recorded word for word and fails only if no right-hand summary section exists. |
| The Extended Warranty "Vehicle delivery date" placement | AP-2503 and AP-2544 contradict each other (Q-015). Its section is recorded, never judged. |
| Editing the owner after a contract exists | "Always" reads two ways (Q-010). Judged before generation; after generation, what each product offers is recorded only (AP2550_013). |
| VIN format rules, re-decoding a changed VIN, the error wording, the count's look and the no-error state | No Story defines them (Q-004, Q-005, Q-006 — Accepted). They are recorded and accepted; only an objective fault fails. |
| Whether a changed co-owner value reaches the co-applicant | No Story defines it (Q-009, Accepted). Recorded; a value lost or altered on the page itself still fails. |
| Contract PDFs and the warranty contract preview | Known bugs AP-2512, AP-2539 (PDFs answer HTTP 500) and AP-2563 (no preview). No case opens a PDF. |
| Vehicle 915, vehicles 1370–1377, the AP-2544 VINs `2T1BURHE0NC544NNN` and any vehicle, client, quote or contract of another ticket | REQ-002 rewrites the inventory vehicle's VIN and REQ-006 rewrites the quote's client. Every case builds its own vehicle, client and quote. |
| Performance, accessibility and French wording | The ticket names none of them. Cases run in English (`?_locale=en`). |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Scope | Responsible |
|---|---|---|
| System Testing | End-to-end dealer flow in the browser — add an inventory vehicle, build a client and quote on it, add one product (and a financing and co-applicant where needed), open that product's Generate Contract page, submit it invalid and valid, and read the vehicle, client and quote back | QA Agent |
| Integration Testing | Not a separate level. The calls to Chubb (GAP, Creditor) and AutoShield (Roadside) are judged only by their visible effect — a contract number on the quote page | QA Agent |
| Regression Testing | Each product still generates its contract after the check-out changes: warranty and Esthetic (invoice), GAP and Creditor (Chubb contract number), Roadside (AutoShield contract number) | QA Agent |

### 3.2 Test Types

| Type | Approach | Tools |
|---|---|---|
| Functional | Open each product page, check the summary section's content, change the VIN and the owner (and co-owner) values, generate the contract and read the saved values back | Playwright MCP (`browser`) |
| Negative | Empty the VIN on each page and submit; empty several fields in several cards at once and read every card's count; empty a co-owner field | Playwright MCP |
| Edge-case | A refused submit after the VIN was changed (the typed VIN must not be lost); correcting one error and resubmitting (the counts follow the remaining errors); the pages after a contract exists (record only) | Playwright MCP |
| UI / Visual | One screenshot of each page as it opens, and one after each refused submit with the cards and counts in view | Playwright MCP screenshots |
| Regression | One generated contract per product, read back on the quote page | Playwright MCP |
| API | Not used — the project tests through the UI only; the network lines of a failing request are saved as evidence | — |

**Judging rules every case follows** (from the analysis' answered, accepted and open questions and this batch's design rules):

- **Error count (REQ-003):** on every card that holds at least one error after a refused submit, a count must be shown and must equal the number of error messages inside that card. A card with an error and no count fails; a wrong number fails. What a card without errors shows (nothing or "0") and the count's look are recorded (Q-006).
- **Hidden input (REQ-004):** an input that sat behind a collapsed toggle when the page opened must be visible, with its error, on the page that comes back — no click allowed before the check. Where nothing was hidden (for example the VIN always shown), REQ-004 is recorded "not applicable on this page", not passed or failed.
- **Product summary (REQ-005, Q-008):** the listed contract fields must be in the right-hand summary section, whatever its heading ("Product summary", "Product Summary" or "Program Summary"); the heading is recorded word for word and fails only if no such section exists. The Extended Warranty vehicle delivery date and the In service date are never judged here (Q-015; AP-2544 places the In service date in the vehicle card).
- **Owner editing (REQ-006, Q-010):** judged on every product page before generation — every owner value the case changes must accept the change, inline or through a card control. After a contract exists, what each page offers is recorded only.
- **Record-only and record-and-accept steps (Q-004, Q-005, Q-006, Q-008, Q-009, Q-010, Q-015):** they record what the build shows and fail **only** on an objective fault — an error page, an HTTP 5xx, a value lost, a value shown that differs from the one entered, a value nobody entered — or where AP-2550's own text states a different result.
- **Setup steps** are met by the saved state (the record exists with its values), never by flash wording; flash text is recorded, never judged.
- **A product row with no "Generate Contract" in its "⋯" menu:** record it with a screenshot and type the product's contract address. The case is BLOCKED only if that address also fails to open the page; an error page or HTTP 5xx there is a FAIL.
- **Known defects:** a setup step stopped by a filed bug is BLOCKED naming it; a fault at the step under test is a FAIL that Gate C links to the existing bug (AP-2555, AP-2556, AP-2563, AP-2538, AP-2554, AP-2532, AP-2512, AP-2539). AP-2545's AP2545_011 links a missing error count to the AP-2550 bug, so a missing count found here is filed by this run.

### 3.3 Test Execution Method

All test cases are executed by the **stlc-manual-executor** skill through the project's bound `browser` provider, **Playwright MCP** (`mcp__playwright__*`, registry `qa-artifacts/qa-config/tools.md` §1, state `active`). The AI agent:
- Drives the browser step by step on the Dev environment (registry `execution_env`)
- Takes screenshots as evidence
- Records PASS / FAIL / BLOCKED per step and per test case

Bugs are filed and the ticket is updated through the `tracker` provider, **Jira** (CLI wrapper, state `active`). The `notify` group is `disabled`; nothing in this plan needs it.

---

## 4. Entry Criteria

_What has to be ready before testing can usefully start. Starting before these are
in place produces results nobody can trust._

All conditions below must be met before test execution begins:

- [x] Requirements analysis approved at Gate A (R1 round 2, rule A3 — no Blocking question open)
- [ ] The Dev dealer portal answers and the shared dealer account (dealer 1380) can sign in — checked by the environment health check before execution
- [ ] `AP2550_TestCases_*.md` exist and passed Gate B (R2 by the orchestrator's qa-reviewer)
- [ ] The `browser` capability is `active` and its provider responds (preflight)
- [ ] No other ticket's execution is using the shared dealer account at the same time (Wave 2 runs one ticket at a time)
- [ ] AP-2543 Q-001 (whether Dev calls AutoShield production) has not been answered "production" — otherwise the two Roadside cases that generate or may generate a contract stay BLOCKED

---

## 5. Exit Criteria

_What has to be true before we can say testing is finished and the release is safe
to consider. If any box is unticked, testing is not done._

Testing is considered complete when:

- [ ] Every test case has a result other than `Not Run`
- [ ] Test pass rate ≥ **90%** over all cases except `SKIPPED` (registry `story_pass_threshold`) — below that, a tenth or more of the check-out behaviour is unproven or broken, which is too much for pages that issue legal contracts
- [ ] Zero **Critical** bugs open, and no **High** bug filed or linked by this run left open — a High bug here means a contract issued without a VIN, or with a VIN or owner the dealer corrected but the system lost
- [ ] Every FAIL is filed as a bug or linked to an existing one
- [ ] `qa-artifacts/5-testing-report/AP-2550_test-report.md` has been written with a verdict line
- [ ] The AP-2550 ticket carries the result comment, including the open questions Q-008, Q-010, Q-013, Q-014 and Q-015

---

## 6. Suspension & Resumption Criteria

_When we stop testing partway through because carrying on would waste time, and
what has to be fixed before we pick it back up._

### Suspend testing when:
- The Dev dealer portal cannot be reached, or sign-in fails, for more than **30 minutes**
- More than **30%** of test cases are BLOCKED by one defect (for example the inventory add form or the quote client form failing for every case)
- A Critical bug stops further execution
- Any page, message or contract detail shows that Dev calls the AutoShield **production** server (AP-2543 Q-001) — the Roadside cases stop at once and every AutoShield id created is reported

### Resume testing when:
- The blocking issue is fixed on Dev and its fix has been confirmed
- The environment has answered normally for at least **15 minutes**
- The suspended cases are re-run from their first step, on new records (case number + 100)

---

## 7. Test Environment

| Component | Details |
|---|---|
| **Application URL** | Dev (v2dev) dealer portal — the URL in the `env` source's "Dev Environment" section |
| **Browser** | Chromium (Playwright MCP default), viewport 1280 × 800 |
| **OS** | Windows 11 (the QA workstation that drives the browser) |
| **Application version** | Not known — Dev shows no build number; AP-2550's pull request merged on 2026-11-06 and was deployed to `develop` the same day; the ticket is in QC since 2026-11-18 |
| **Screenshot path** | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2550/` |
| **Bug tracker** | Jira, project AP — bound in `qa-artifacts/qa-config/tools.md` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer account | The shared Dev dealer account (dealer 1380, "Test QA staging") | Read from the `env` source at run time; never written into an artifact |
| Inventory vehicles | One new Toyota Corolla per case, VIN `2T1BURHE0NC550NNN` (`NNN` = case number): Year 2023 / 12000 km for warranty, Esthetic, GAP and Creditor cases; Year 2022 / 15000 km for Roadside cases (AutoShield offers its tiers for that vehicle on Dev). Vehicle Price `18000`, Cylinders `4`, Engine size `1.8` | Created in each case's first `[Pre-Condition]` step at `/vehicle/new/edit/PASSENGER` |
| Clients and quotes | One client per quote: First name `Check`, Last name `Ux2550-NNN`, email `client.stage.2550NNN@yopmail.com` (fresh, never used before 2026-11-19); quote vehicle Price `22000` | `[Pre-Condition]` step from the vehicle's "Create quote" action |
| Financing (GAP, Creditor, and the multi-card error case) | Date of birth `1985-06-15`, Financing, `25000`, Residual `0`, Monthly, `60` months, `6.99` %, first financing company listed | `[Pre-Condition]` step at `/quote/{id}/financing` |
| Co-applicant (GAP, Creditor cases) | First name `Coowner`, Last name `Coapp2550-NNN`, Date of birth `1987-03-20`, Address `301 Rue Test`, City `Montréal`, Province Québec, Postal code `H2X 1Y4`, Phone `514-555-0551` | `[Pre-Condition]` step through the quote page Financing card's "Add co-applicant" |
| Products | Warranty: first program and term offered, Sale price `1500`. Esthetic: first term, first enabled option. GAP: TGGAP, English, Tax exempt No, term `60`. Creditor: English, Tax exempt No, PM30, Life Decreasing 60 Borrower. Roadside: Toyota / Corolla, first tier, Policy Sale price `250` | `[Pre-Condition]` step on the quote |
| Changed VINs | `2T1BURHE0NC5509NN` (`NN` = case number), held by no vehicle before the run | Typed in the case that changes the VIN |
| Changed owner values | Last name `Ux2550-NNN-Edit`, City `Laval`; co-owner Last name `Coapp2550-NNN-Edit` | Typed on the contract page |
| Values needed to submit (not under test) | Warranty — Financing company "Avantage Plus Testing" if listed, else the first; pre-filled Start Date kept. Esthetic — Financing company "AutoCapital Canada" if listed, else the first. Roadside — Stock number `STK2550NNN`, Home phone `514-555-0550` (dashed), In service date `2022-06-01` | Typed on the contract page |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. `stlc-testcase-designer` reads this
table instead of re-deriving it, and puts Static values in the Execution Context, Dynamic
values in a `[Pre-Condition]` step, and Configuration values in a change-then-restore pair._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login (dealer 1380) | Static | None applied | Named in the Execution Context, resolved from `env` at run time |
| Inventory vehicle | Dynamic | Q3 — REQ-002 rewrites its VIN, so it is consumed; Q1 — it does not exist yet | Created in the case's first `[Pre-Condition]` step with all its values; never vehicle 915, 1370–1377 or an AP-2544 VIN |
| Client and quote | Dynamic | Q1 — they do not exist; Q3 — REQ-006 rewrites the client | Created in a `[Pre-Condition]` step with the values written in |
| Financing | Dynamic | Q1 — needed by GAP and Creditor | Created in a `[Pre-Condition]` step |
| Co-applicant | Dynamic | Q2 — the co-owner card exists only because the co-applicant was added; Q3 — the case edits it | Created in a `[Pre-Condition]` step with its values |
| Product on the quote | Dynamic | Q3 — generating the contract consumes it (the "⋯" menu disappears) | Created in a `[Pre-Condition]` step |
| Client inbox `client.stage.2550NNN@yopmail.com` | Dynamic | Q4 — one per case | New number per case; no case sends mail |
| Generated contracts | Dynamic | Q1, Q3 | Created by the case under test; GAP and Creditor call Chubb (about 6 s), Roadside calls AutoShield (20–30 s), warranty and Esthetic create an invoice. Nothing is cancelled afterwards |
| Dealer configuration (Esthetic terms, Chubb forms, roadside tiers, financing companies) | Static | None applied — no case changes it | Read only |

**Cost of the dynamic data.** Each case adds one inventory vehicle, one client and one quote (AP2550_013
adds none — it reads the quotes of AP2550_006 – _010). The five generating cases (AP2550_006 – _010) add
one contract each: two with an invoice, two at Chubb's test service, one at AutoShield's. A refusal that
unexpectedly succeeds in AP2550_001 – _005, _011, _012 or _014 would add one more contract; the executor
records it. Nothing is removed: the `cleanup` source is missing. Vehicles are never shared between cases,
because a submit may rewrite the VIN.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| The ticket has no acceptance-criteria field; the four bullets are the criteria | High | Medium | Each case cites the bullet word for word; anything beyond the bullets comes from a quoted Story or is recorded only |
| What a card without errors shows and how the count looks are not defined (Q-006) | High | Low | Only the cards holding errors are judged, and only on the number; the rest is recorded. The impact is low because the error messages themselves still show under the fields |
| On Dev the VIN was hidden behind "Vehicle details" on three pages and always shown on GAP / Creditor (2026-11-15); AP-2544 may have changed that | Medium | Medium | Each case records whether the VIN was hidden when the page opened; REQ-004 is judged only where it was. The impact is medium because a hidden, unexpanded error leaves the dealer stuck on a refused page |
| Heading "Product summary" vs "Program Summary" across tickets (Q-008, Q-013); AP-2555 depends on the answer | High | Low | Content judged under both readings; heading recorded |
| A changed VIN or owner rewrites a shared record | Medium | High | Only records built by this ticket are used; vehicle 915, 1370–1377 and AP-2544's vehicles are never opened at a contract page |
| The Esthetic page shows the inventory price (AP-2556), the no-financing warranty needs a financing company (AP-2532), roadside financing not pre-filled (AP-2554) | High | Low | None of these is a step under test here; the warranty cases pick a financing company, so AP-2532 does not decide any result. A setup step stopped by one is BLOCKED naming it |
| The warranty page answers HTTP 500 for an empty Start Date | Medium | Medium | No case empties the Start Date; the multi-card error case empties only the VIN, owner fields and the Financing company |
| A new Toyota Corolla may be offered no Esthetic term or warranty program on Dev | Medium | Medium | Same vehicle as AP-2544 used; if a product is not offered, the case is BLOCKED "test data not on Dev", never FAIL |
| Roadside contracts call AutoShield while AP-2543 Q-001 (production or test server) is open | Low | High | Record every AutoShield contract id and App Number; stop the Roadside cases at once if Dev is seen calling production |
| Chubb or AutoShield test services unavailable | Low | Medium | A 5xx from the outside service before the step under test is BLOCKED (environment) after one retry; a 5xx at the step under test is a FAIL |
| Playwright MCP unreachable | Low | High | Run the preflight before Wave 2 starts; reconnect if needed |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (done, Gate A approved) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan design | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review (Wave 1, no browser) | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 of the 2026-11-19 batch | Execution | Manual test execution via Playwright MCP on Dev | stlc-manual-executor |
| After execution | Reporting | Bug filing or linking, test report | stlc-bug-reporter, stlc-test-reporter |
| After reporting | Closure | AP-2550 result comment and status (Gate D) | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent (stlc-worker) | Plan, design, execute, file bugs and report for AP-2550 |
| qa-reviewer subagent | Decide every gate independently (R1–R4) |
| Developer | Fix defects; confirm fixes before re-test |
| Product Owner (Nicolas-Eric Tain) | Answer the open questions Q-008, Q-010, Q-013, Q-014 and Q-015; confirm the judged scope |

---

## 12. Sign-off Checklist

- [ ] Test objectives reviewed by Product Owner
- [x] Scope agreed — judged scope is the five products' Generate Contract pages (Q-001, approved at Gate A)
- [ ] Environment confirmed available and stable (health check before Wave 2)
- [ ] Entry criteria verified before execution
- [x] Exit criteria thresholds agreed (pass rate ≥ 90%, registry `story_pass_threshold`)
- [ ] Risk mitigations acknowledged by team
