# Test Plan

**Plan ID:** TP-20261103-AP2504
**Project:** Avantage Plus v2 — Dealer portal, GAP and creditor insurance "Generate Contract" pages `/quote/{quoteId}/insurance/create-contract/gap` and `/quote/{quoteId}/insurance/create-contract` (Jira AP-2504)
**Version:** 2.0
**Date:** 2026-11-03 · **Revised:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2504_requirements-analysis.md (re-checked 2026-11-19, Gate A rule A2 by reviewer R1 round 2)

**Revisions:**

| Date | Version | Change | Reason |
|---|---|---|---|
| 2026-11-03 | 1.0 | First plan | — |
| 2026-11-19 | 2.0 | Objectives, test types, data and risks re-written for the points the delivered check-out Stories redesign: card names and order ("Vehicle information" above "Owner information", "Product summary"), the collapsed "Financing information" card with "More", the vehicle card read-only except the VIN, errors shown in the vehicle or client card, and landing on the quote details after submit. Kept: the entry from the GAP and Creditors row actions, the two addresses, the two columns of AC 2, AP2504_002 BLOCKED on Q-001. Added: Q-014 record of the quote-level check-out route; the new client-form consent box; fresh inboxes per run | Requirements analysis re-check of 2026-11-19 (batch decision D-3), reviewed R1 round 1 and round 2 |

---

## 1. Test Objectives

- Verify that the GAP insurance row's "Generate Contract" action on a dealer quote opens a dedicated page in the same tab at `/quote/{quoteId}/insurance/create-contract/gap`, not a modal, and that the same address opened directly loads that page (REQ-001 criteria 1 – 2). The quote-level "Generate Contract" in the quote page header, which leads to `/quote/{id}/checkout` (AP-2551 / AP-2567), is a separate route: its address is recorded (Q-014), and AP-2504 is not judged on it.
- Verify that the page shows, in a left column, the cards "Vehicle information" (above) and "Owner information", "Co-owner information" only when the quote has a co-applicant, and "Financing information"; and, in a right column, the "Product summary" with a "Generate Contract" button (REQ-002: AC 2's two columns, with the card names of AP-2544 and AP-2550).
- Verify that the vehicle, owner, co-owner and financing values are pre-filled from the quote; that the financing card shows a collapsed summary whose detail opens with "More" and cannot be changed; that every vehicle value is read-only except the VIN; and that owner and co-owner fields can be edited (REQ-003: AC 3, refined by AP-2544, AP-2546 and AP-2550).
- Verify that submitting valid values creates the GAP contract and lands on the quote details, and that an owner value edited on the page reaches the quote's client; verify that an emptied required owner field is refused with the error inside the owner card and no contract (REQ-004: AC 4, refined by AP-2562, AP-2545, AP-2559, AP-2560, AP-2550).
- Verify that the Creditors insurance row's "Generate Contract" action opens `/quote/{quoteId}/insurance/create-contract` in the same tab with the same standard cards, and still creates the creditor contract (REQ-005).

---

## 2. Scope

_Testing levels and types are glossed in §3. "Regression" means re-checking something that
worked before this change, to make sure the change did not break it._

### 2.1 In Scope

| Requirement | Test Types |
|---|---|
| REQ-001 — GAP row action opens the dedicated page at the GAP address | Functional, UI, Regression |
| REQ-002 — Two columns, standard card names, co-owner card only with a co-applicant | UI, Functional, Edge-case |
| REQ-003 — Pre-fill, collapsed read-only financing, vehicle read-only except the VIN | Functional, UI, Negative, Edge-case |
| REQ-004 — Submit creates the GAP contract and lands on the quote details; invalid value refused in its card | Functional, Regression, Negative |
| REQ-005 — Creditor insurance at its own address, same standard cards, contract still created | Functional, Regression, UI |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The quote-level check-out flow `/quote/{id}/checkout` (header "Generate Contract", Steps 1 – 4, step redirects on an invalid value) | It is the separate route of AP-2551 / AP-2567, tested by their own runs in this batch. AP-2504 only records its address (Q-014) |
| The internal route name `quote-insurance-create-contract` | Not observable in the browser; only the address is |
| GAP and creditor premiums, rates and the Chubb quote itself | Belong to AP-2499 / AP-2405; this story starts from a quote that already holds a GAP or creditor quote |
| The GAP / creditors **add** modal and its defects AP-2526, AP-2527, AP-2528 | Belong to AP-2499. Setup avoids the modal by opening `/quote/{id}/financing`, `/quote/{id}/gap-insurance` and `/quote/{id}/insurance` as pages; a case whose setup is stopped by one of these bugs is BLOCKED naming it |
| Changing the VIN on the contract page and its save to the vehicle (AP-2544) | Every quote is built on the shared vehicle 915; a changed VIN would be saved to that shared record. The VIN is judged editable but never changed; AP-2544's own run tests the save |
| The content and wording of the contract PDF and the invoice amounts | The story says they "stay unchanged" and gives no new rule; they are recorded, not judged (Q-008, Q-009) |
| French UI wording | Not mentioned by the story; judgements are made in English |
| Narrow screen widths | No width is named; judged at 1280 × 800 only |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Description | Responsible |
|---|---|---|
| System Testing | End-to-end checks of the dealer quote and the GAP / creditor contract pages in a real browser, from building the quote to the created contract | QA Agent |
| Regression | Contract creation from the redesigned pages, compared with the GAP and creditor results recorded on 2026-11-03 (`domain`, quote-creation.md, AP-2504 section) | QA Agent |

### 3.2 Test Types

| Type | Approach |
|---|---|
| Functional | Follow each acceptance criterion step by step on a quote the case builds itself the same day |
| UI | Check the two columns and the cards each one holds, by their headings and order |
| Negative | Try to type into every financing value and every vehicle value other than the VIN (none may change); empty the owner's last name before submit and check the error appears inside the owner card and no contract is made |
| Edge-case | A quote with and without a co-applicant (Q-004, Q-012); a quote whose GAP contract already exists (Q-010) |
| Regression | After submit, a contract exists for the quote and the dealer lands on the quote details; the creditor flow still creates its contract |

**How each kind of expected result is judged.**

- **Judged** — what AP-2504's own text states (the GAP and creditor addresses, same tab, no
  modal, the two columns, pre-fill, read-only financing, a contract is created), and what a
  delivered check-out Story states on a point it redesigns (card names and order, collapsed
  financing with "More", vehicle read-only except the VIN, owner and co-owner editable,
  error inside the vehicle or client card with an error count, landing on the quote details,
  the quote's client updated after a successful contract).
- **Record-and-accept** — the points of an `Accepted` question (Q-002, Q-003, Q-004, Q-005
  field list, Q-008 message / invoice / PDF place, Q-010, Q-012, Q-013, Q-014). The step
  records what the build shows and passes. It fails **only** on an objective fault (an error
  page, an HTTP 5xx, a value lost or different from the one entered, a value nobody entered)
  or where AP-2504's acceptance-criteria text states a different result. A value that is
  merely different from the one seen on 2026-11-03 is **never** a failure.
- **Blocked** — AC 1 as written (the Extended Warranty row) stays BLOCKED on Q-001
  (Blocking, Open) until the author answers.
- **Withdrawn route (Q-014, batch decision D-3)** — if the build no longer offers the
  per-row "Generate Contract" or one of the two addresses no longer opens the contract page
  (for example it redirects to `/quote/{id}/checkout`), the conflict with the description
  is recorded, **no bug is filed**, and the case is set BLOCKED naming D-3 / Q-014 — never
  PASS. An error page or HTTP 5xx on either address is still an objective fault.
- **A point owned by a check-out Story** (a card heading, the "More" label, the VIN-only
  vehicle edit, the error count) that fails is a FAIL here; at Gate C it is first compared
  with the bugs filed by that Story's own run in this batch (AP-2544, AP-2546, AP-2550,
  AP-2559, AP-2560), so one defect is not filed twice.

### 3.3 Test Execution Method

All manual test cases are executed by **stlc-manual-executor** through the project's
bound `browser` provider, **playwright** (`mcp__playwright__*`, state `active` in
`qa-artifacts/qa-config/tools.md` §1). Bugs and the result comment go through the
`tracker` provider, **jira** (CLI wrapper `tools/jira-cli/jira.sh`, state `active`). The
`notify` group is `disabled`, so no notification is sent. Screenshots go under
`qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2504/`.

---

## 4. Entry Criteria

_Entry criteria are the conditions that must hold before execution starts._

- [x] AP-2504 is in QC (canonical `ready_for_qa`), assigned to the QA account since 2026-11-18.
- [x] The requirements analysis has been through Gate A — rule A2 by reviewer (R1 round 2, 2026-11-19): one Blocking question (Q-001) on REQ-001 only, already asked in comments 19460 and 19533; nothing new posted.
- [ ] The test cases are re-designed and reviewed (`AP2504_TestCases_*.md`, Gate B).
- [ ] The **Dev** environment (`execution_env: Dev`) is reachable and the shared dealer account (dealer 1380, from the `env` source's Dev section) can log in — checked by the environment health check before Wave 2.
- [ ] Dealer 1380 on Dev can save a financing and a GAP quote (checked in the first case's pre-condition; if not, every case is BLOCKED, not FAIL).

## 5. Exit Criteria

_Exit criteria are the conditions that must hold before testing of this story counts as done._

- [ ] Every test case has a status other than `Not Run`.
- [ ] Every FAIL is filed, linked to an existing bug, or dismissed with a quoted reason (Gate C).
- [ ] Pass rate ≥ 90 % (registry `story_pass_threshold`), no open stopping bug, and Q-001 answered, for the story to move to Ready for release. With Q-001 open, AP2504_002 stays BLOCKED, so the best possible rate this cycle is 10 of 11 (90.9 %) and the story still cannot move — the unanswered Blocking question alone stops it.
- [ ] `AP-2504_test-report.md` is written and the result comment is posted on AP-2504.

## 6. Suspension & Resumption Criteria

### Suspend testing when:

- Dev or the dealer login fails twice in a row, or returns HTTP 5xx before the step under test.
- No GAP quote can be saved on a fresh quote (financing or GAP page refuses or errors), so no case can reach the page.
- Generating a GAP contract returns an error on two different quotes — every remaining submitting case would hit the same defect.

### Resume testing when:

- The environment answers again and a login succeeds.
- A GAP quote can be saved again.
- The submit defect is fixed and deployed.

---

## 7. Test Environment

| Component | Details |
|---|---|
| Application URL | **Dev** (v2dev) dealer portal — base URL from the `env` source's "Dev Environment" section |
| Login | The shared dealer account (dealer 1380) from the `env` source; the password is read there at run time and never written into an artifact |
| Browsers | Chromium through playwright, viewport 1280 × 800 |
| Test data | Created per case — see §8 |
| Bug tracker | jira (`tracker`, CLI) |
| Screenshot path | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2504/` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account, dealer 1380 | `env` source (Dev section) |
| Vehicle 915 | Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km — the shared Dev test vehicle (`test-data`). Only read: every quote is created **from** it via **Create quote**. Its VIN is never changed on a contract page (AP-2544 would save the change to the vehicle) | Static |
| Quote with client | Entered from `/vehicle/915/details` → **Create quote** (`/quote/new/client?fromVehicleId=915`) — never the bare `/quote` entry, which returns HTTP 500 on a quote with no vehicle. The client form's consent box now reads "I confirm that I have provided a copy of FORM-L25, …" and its Save lands on `/quote/{id}/details` (`domain`, 2026-11-15) | `[Pre-Condition]` step, one fresh quote per case or per named reuse |
| Client inbox and last name | `client.stage.2504NNN.{MMDD}@yopmail.com` and last name `Owner2504-NNN-{MMDD}` — `NNN` = case number, `{MMDD}` = execution date. The plain `client.stage.2504NNN` inboxes were used on 2026-11-03 | Per case |
| Financing on the quote | Date of birth `1985-06-15` (never left empty — an empty date of birth turns into today's date on Dev), Province Québec, Type "Financing", base amount `25000`, residual `0`, Monthly, term `60`, rate `6.99`, first financing company listed — saved on the old page `/quote/{id}/financing` (works on Dev) so the setup does not go through the GAP / creditors add modal | `[Pre-Condition]` step |
| GAP quote | `/quote/{id}/gap-insurance` opened as a page: Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get Quote** (flash "GAP insurance quote saved successfully") | `[Pre-Condition]` step, same day as any submit |
| Creditor quote | `/quote/{id}/insurance` opened as a page: Language "English", Tax exempt "No", Form "Monthly Premium PM30", Life "Decreasing" / `60` / "Borrower" → **Get Quote** (flash "Chubb insurance quote saved successfully") | `[Pre-Condition]` step (REQ-005 cases only) |
| Co-applicant | First name `Coowner`, last name `Coapp2504`, date of birth `1987-03-20`, address `200 Rue Test`, city `Montréal`, province Québec, postal code `H2X 1Y4`, phone `5145550203` — through the Financing card's **"Add co-applicant"** link (modal `/quote/{id}/financing/co-applicant`, `domain` 2026-11-03, Q-012 Accepted) | `[Pre-Condition]` step |
| Owner value edited before submit | Owner Work phone `5145550277` (AP2504_007 only), to check that a successful contract updates the quote's client (AP-2545) | In the case's steps |
| Quotes and contracts of other tickets (e.g. 6276, 6533–6544, 6557–6566, 6703–6711, 6856–6857) and the 2026-11-03 AP-2504 quotes | Reserved for their tickets or already consumed | **Not used** |

### 8.1 Test Data Classification

_Decided once here, and inherited by every test case. Classified with the decision
procedure in `stlc-testcase-designer` Step 4: the first "yes" among (1) does not exist yet,
(2) assertions depend on creation-time values, (3) consumed by the run, (4) one instance per
run, (5) shared configuration the case changes._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle 915 | Static | None applied — its VIN, make, model, year and mileage are recorded in `test-data`, and no case changes it | Named in Execution Context; the pre-fill checks compare with the `test-data` values |
| Quote and client | Dynamic | Q1 — does not exist yet; Q2 — pre-fill assertions depend on the client values | Created per case via `fromVehicleId=915`. About 2 minutes, no third party |
| Financing | Dynamic | Q2 — the financing pre-fill and read-only checks depend on its values | Added per case on `/quote/{id}/financing` |
| GAP quote / creditor quote | Dynamic | Q1 — needed before the action exists; it calls Chubb's quote service (third party, a few seconds) | Added per case. A Chubb quote older than 10 days cannot be contracted, so it is always made the same day |
| Co-applicant | Dynamic | Q2 — the co-owner pre-fill depends on its values | Added only in the co-owner case |
| Generated GAP / creditor contract and any invoice | Dynamic | Q3 — consumed; created by the submit cases. Calls Chubb's contract service (third party, ~6–8 s) | Left on Dev; every contract number, quote id and invoice id is listed in the execution log |

A quote that has not been submitted may be reused by the read-only cases of the same
run (layout, pre-fill and read-only checks never change it); the case still spells out how
to build one when it is absent. A submitted quote is never reused for a pre-submit check.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| The build has withdrawn the per-row "Generate Contract" or an address in favour of the quote-level check-out (Q-014). Likely because the check-out Stories are all delivered; impact high because REQ-001 and REQ-005 could then not be judged | Medium | High | Recorded under D-3, no bug filed, the case BLOCKED naming D-3 / Q-014 — never PASS. An error page on either address stays an objective fault |
| The check-out Stories (AP-2544 – AP-2567) are themselves only in QC and unverified, so a card point may still be missing or half-done. High likelihood because their own runs start in this batch | High | Medium | A card point that fails is a FAIL here; Gate C first looks for the bug filed by that Story's run, so the defect is filed once |
| Chubb's external contract service fails or refuses the quote (e.g. "Contract date entered was at least 10 days older than the original quote date"). Outside the team's control | Medium | High | Fresh GAP quote the same day; the full banner text is recorded; an error before the step under test is BLOCKED; a refusal that names the test data (VIN, dealer set-up, quote date) is BLOCKED "Chubb refused test data" |
| The setup path's known bugs AP-2526, AP-2527, AP-2528 (GAP / creditors add modal) | High | Medium | Setup opens `/quote/{id}/financing`, `/quote/{id}/gap-insurance` and `/quote/{id}/insurance` as pages, not the modal; a setup stopped by one of the bugs is BLOCKED naming it |
| Both Chubb contract PDFs returned HTTP 500 on Dev (bug AP-2539, High, Backlog) | High | Medium | PDF responses are recorded (Q-009) and linked to AP-2539 at Gate C; not counted as an AP-2504 regression, as decided at R3 on 2026-11-03 |
| The raw financing codes `FREQUENCY_MONTHLY` / `TYPE_FINANCING` (bug AP-2538, Backlog) may still show in the redesigned financing card | Medium | Medium | AP2504_006 re-checks it on the collapsed card; a raw code is a FAIL of the pre-fill step, linked to AP-2538 at Gate C (rule C2) |
| Each submit leaves a real Chubb contract on the shared dealer account (no `cleanup` source) | High | Medium | Only three cases submit (007, 011 and 009 when 007 did not create one); ids are logged |
| A changed VIN would be saved to the shared vehicle 915 (AP-2544) | Low | High | No case changes the VIN; the negative case empties the owner's last name, not the VIN |
| playwright unreachable | Low | High | Browser preflight before s4 |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements re-check (Gate A — A2 by reviewer) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan re-design (this version) | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case re-design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 | Execution | Manual test execution on Dev via playwright | stlc-manual-executor |
| Wave 2 | Reporting | Bug reporting + test report | stlc-bug-reporter, stlc-test-reporter |
| Wave 2 | Closure | Story comment and status per Gate D | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Run the STLC skills and write every artifact |
| QA Reviewer (stlc-qa-reviewer) | Approve gates A–D in place of the QA lead (`gate_mode: reviewer`) |
| Developer | Fix defects |
| Product Owner (Nicolas-Eric Tain) | Answer Q-001 (Blocking) and confirm the record-only points |

---

## 12. Sign-off Checklist

- [x] Every requirement REQ-001 – REQ-005 is in scope with its test types
- [x] Entry and exit criteria are stated
- [x] Test data is classified and its cost stated
- [x] Risks have mitigations
- [x] Providers named from the registry (jira, playwright; notify disabled)
- [ ] Reviewed by QA Lead (reviewer mode — Gate B covers the cases)
