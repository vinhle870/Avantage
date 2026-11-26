# Test Plan

**Plan ID:** TP-20261119-AP2545
**Project:** Avantage Plus v2 — Dealer portal, the "Owner information" card on the five products' Generate Contract pages (Jira AP-2545)
**Version:** 1.1
**Date:** 2026-11-19
**Prepared by:** QA Agent — Test Plan Designer Skill
**Based on:** qa-artifacts/1-requirements-analysis/AP-2545_requirements-analysis.md (Gate A rule A3 by reviewer, R1 round 1, 2026-11-19T05:02:13Z — minors F-1 and F-2 applied below)

---

## 1. Test Objectives

- Verify that on each of the five products' Generate Contract pages — Extended Warranty, Esthetic Protection, GAP, Creditor Insurance and Roadside Protection — the owner card is headed **"Owner information"** (REQ-001).
- Verify that the card holds the same inputs as the quote's client form `/quote/{id}/client` of the same quote on the same build, of the same kind (a select stays a select), pre-filled with the client's values and editable; an input the client form has but the card lacks fails, and an input the card has but the client form lacks (for example a GAP/Creditor "Date of birth" or a Roadside "Tax exemption band") fails (REQ-002, Q-003, Q-004, Q-005).
- Verify that "Indian status certificate", "Drivers license", the FORM-L25 confirmation checkbox and the "Send a copy of the privacy policy to the client's email address" checkbox are not shown in the card on any of the five pages (REQ-003, Q-002).
- Verify that a successful contract generation writes the owner values edited on the card back to the quote's client, and that the client's values for the four items the card does not show are the same just after generation as just before it (REQ-004, reviewer R1 F-1).
- Record what the build does where no Story decides: label wording and order (Q-006), which inputs are required (Q-007, second part), whether a refused generation changes the client (Q-008) and the phone format on the Roadside page (Q-009).

---

## 2. Scope

_Testing levels and types are explained in §3. "Regression" means re-checking something
that worked before this change, to make sure the change did not break it._

### 2.1 In Scope

| Requirement | Test Types |
|---|---|
| REQ-001 — The owner card is headed "Owner information" on all five Generate Contract pages | Functional, UI, Regression |
| REQ-002 — The card holds the client form's inputs, pre-filled and editable, and nothing the client form lacks | Functional, UI, Edge-case, Regression |
| REQ-003 — Indian status certificate, Drivers license and the two checkboxes are not shown | Functional, UI |
| REQ-004 — A successful generation updates the quote's client; values the card does not show are kept | Functional, Negative, Edge-case, Regression |

### 2.2 Out of Scope

| Item | Reason |
|---|---|
| The quote checkout page `/quote/{id}/checkout` and its "Client" card | It belongs to AP-2551, AP-2560, AP-2561, AP-2562 and AP-2567, which have their own runs (Q-001). No case opens it; if a product's row link leads there, the address is recorded only |
| The GAP and creditor "Co-owner information" card | AP-2545 names only the "Owner information" card. Recorded only if seen; no case adds a co-applicant |
| The vehicle card (AP-2544), financing card (AP-2546) and product summary (AP-2550) | Separate Stories. Their headings are only landmarks; a product-specific field removed from the owner card is recorded where it appears (Q-005) |
| Label wording, input order and required marks | No Story defines them (Q-006, Q-007 second part) — recorded and accepted, never judged |
| Contract PDFs, invoices and premiums | Not changed by AP-2545. Known bugs AP-2512 (Esthetic PDF 500), AP-2539 (Chubb PDFs 500) and AP-2563 (no warranty contract preview) are not re-judged; no case opens a PDF |
| The tax effect of the Indian status certificate (AP-900) | Entered in the client section, which keeps it (Q-010, Info) |
| French UI wording and narrow screens | Not mentioned by the Story; judged in English at 1280 × 800 |

---

## 3. Test Strategy

### 3.1 Test Levels

| Level | Description | Responsible |
|---|---|---|
| System Testing | End-to-end checks in a real browser: build a client and quote, add one product, open its Generate Contract page from the product row, compare the owner card with the client form, then generate the contract and read the client form again | QA Agent |
| Regression | The contract is still created from each page, and the client update seen on the warranty page on 2026-11-15 (`domain`, quote-creation.md line 695) holds on all five pages | QA Agent |

### 3.2 Test Types

| Type | Approach |
|---|---|
| Functional | One "card" case and one "update" case per product, each on a quote the case builds itself the same day |
| UI | Read the card heading, every input and its kind, and look for the four hidden items, also inside any collapsed part of the card |
| Negative | Empty the owner's last name on the warranty page and submit: the error must show inside the owner card with an error count, and no contract is created |
| Edge-case | An input empty on the client (Company) is filled on the card and must reach the client; a select (Province) is changed on the card; a second product's page on the same quote must pre-fill the values the first generation saved |
| Regression | Each update case creates its product's contract and lands back on the quote page |

**How each kind of expected result is judged.**

- **Judged** — the ticket's own words and the Answered questions: the heading "Owner
  information"; the same inputs as `/quote/{id}/client`, pre-filled (Q-003) and editable
  (Q-004); no input the client form lacks (Q-005); the four items absent (Q-002); the error
  shown inside the owner card with a count (Q-007 first part, AP-2550); the client updated
  after a successful generation (AC 2).
- **Hidden values kept (REQ-004, reviewer R1 F-1).** The client's Indian status certificate,
  Drivers license and the two checkbox states are read on `/quote/{id}/client` **just before**
  the case opens the Generate Contract page and **just after** the generation. A change
  between those two readings fails; nothing else does. If the privacy-policy checkbox is
  shown unticked in both readings although it was ticked at creation, it is a send action
  that is not stored — recorded, not a failure.
- **Record-and-accept** — the points of an Accepted question or an undefined part of an
  Answered one: label wording and order (Q-006), which inputs are required (Q-007 second
  part), the client after a refused submit (Q-008), the Roadside phone format (Q-009). The
  step records what the build shows and passes. It fails only on an objective fault (an
  error page, an HTTP 5xx, a value lost or different from the one entered, a value nobody
  entered) or where AP-2545's acceptance-criteria text says otherwise. A value that only
  differs from one seen on an earlier date is never a failure.
- **Setup steps** are met by the saved state the step names (a row with a price and a "⋯"
  menu, a heading with the quote id), never by the exact wording of a flash message. Flash
  text is recorded, never judged.
- **Row menu without "Generate Contract".** Record it with a screenshot, type the product's
  contract address and continue. The case is BLOCKED (no bug) only if the typed address
  does not open the contract page either. An error page or HTTP 5xx on the address is a FAIL.
- **Known bugs** — an Esthetic heading "Owner identification" is a FAIL linked to AP-2555;
  a province option spelled "Nanavut" is shared by both forms and is linked to AP-2490, not
  counted against AP-2545. A setup stopped by a filed bug is BLOCKED naming it (AP-2512,
  AP-2539, AP-2563 are not met by any step, since no case opens a PDF).

### 3.3 Test Execution Method

All manual test cases are executed by **stlc-manual-executor** through the project's bound
`browser` provider, **playwright** (`mcp__playwright__*`, state `active` in
`qa-artifacts/qa-config/tools.md` §1). The result comment goes through the `tracker`
provider, **jira** (CLI wrapper `tools/jira-cli/jira.sh`, state `active`). The `notify`
group is `disabled`, so no notification is sent. Screenshots go under
`qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/`.

---

## 4. Entry Criteria

_Entry criteria are the conditions that must hold before execution starts._

- [x] AP-2545 is in QC (canonical `ready_for_qa`); its pull request is merged (2026-11-06).
- [x] The requirements analysis passed Gate A — rule A3 by reviewer (R1 round 1, 2026-11-19): no Blocking + Open question, nothing posted.
- [ ] The test cases are designed and reviewed (`AP2545_TestCases_*.md`, Gate B).
- [ ] The **Dev** environment (`execution_env: Dev`) answers and the shared dealer account (dealer 1380, `env` source, Dev section) can log in — the environment health check before Wave 2.
- [ ] Dealer 1380 on Dev can still save each product on a quote built from vehicle 915 (checked in each case's own pre-condition; a product that cannot be saved makes that case BLOCKED, not FAIL).

## 5. Exit Criteria

_Exit criteria are the conditions that must hold before testing of this story counts as done._

- [ ] Every test case has a status other than `Not Run`.
- [ ] Every FAIL is filed, linked to an existing bug (AP-2555, AP-2490 or another found at Gate C) or dismissed with a quoted reason.
- [ ] Pass rate ≥ 90 % (registry `story_pass_threshold`) with no open stopping bug, for the story to move to Ready for release. Because the Esthetic heading bug AP-2555 is still in Backlog, AP2545_003 is expected to FAIL; with 12 cases, one FAIL leaves at most 91.7 %, and a second FAIL drops the run below the threshold.
- [ ] `AP-2545_test-report.md` is written and the result comment is posted on AP-2545.

## 6. Suspension & Resumption Criteria

### Suspend testing when:

- Dev or the dealer login fails twice in a row, or returns HTTP 5xx before the step under test.
- A quote cannot be built from vehicle 915 (the client form or the quote page errors), so no case can reach a contract page.
- The same product's contract generation fails on two different quotes for a reason outside AP-2545 (for example a third-party refusal) — the remaining cases of that product would hit the same wall.
- Dev is found to send roadside contracts to AutoShield **production** (AP-2543 Q-001 is open): stop every roadside submit and report it.

### Resume testing when:

- The environment answers and a login succeeds.
- A quote can be built again.
- The generation defect or third-party refusal is cleared.

---

## 7. Test Environment

| Component | Details |
|---|---|
| Application URL | **Dev** (v2dev) dealer portal — base URL from the `env` source's "Dev Environment" section |
| Login | The shared dealer account (dealer 1380) from the `env` source; the password is read there at run time and never written into an artifact |
| Browsers | Chromium through playwright, viewport 1280 × 800 |
| Test data | Created per case — see §8 |
| Bug tracker | jira (`tracker`, CLI) |
| Screenshot path | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2545/` |

---

## 8. Test Data Requirements

| Data | Description | Setup method |
|---|---|---|
| Dealer login | Shared dealer account, dealer 1380 | `env` source (Dev section) |
| Vehicle 915 | Ford Focus 2008, VIN `1FAHP35NX8W239204`, 5000 km (`test-data`). Only the source of each new quote via **Create quote**. Its VIN is never changed on a contract page (AP-2544 saves a typed VIN to the vehicle) | Static |
| Client and quote | `/vehicle/915/details?_locale=en` → **Create quote** → `/quote/new/client?fromVehicleId=915`; never the bare `/quote` entry (HTTP 500 on a quote with no vehicle). Every client input is filled, including Indian status certificate and Drivers license, so the comparison and the "kept" check have values. **Phones in the dashed form `514-555-0NNN`** for every case, because AutoShield refuses an undashed Home phone (Dev 2026-11-07) | `[Pre-Condition]` step, one quote per case |
| Client inbox and last name | `client.stage.2545NNN@yopmail.com` and last name `Owner2545-NNN` (`NNN` = case number 001–012). Fresh numbers; a re-run adds 100 (`2545101`…) | Per case |
| Extended warranty | Vehicle 915 offers one program on Dev, "Automation Test Program" 20m/20000km; Sale price `1500`. Generation needs a Financing company in the product summary ("AutoCapital Canada") | `[Pre-Condition]` step |
| Esthetic protection | Product "10 ans" (the only one linked to dealer 1380), option "Antirouille – Rust+Sound (combo)"; Financing company "AutoCapital Canada" at generation | `[Pre-Condition]` step |
| Financing (GAP and Creditor) | `/quote/{id}/financing`: Date of birth `1985-06-15` (never empty — Dev turns an empty one into today's date), Province Québec, Type "Financing", Net amount `25000`, Residual `0`, Monthly, Term `60`, Rate `6.99`, Financing company "AutoCapital Canada" | `[Pre-Condition]` step |
| GAP quote | `/quote/{id}/gap-insurance?_locale=en` as a page: Rate table "TGGAP", Language "English", Tax exempt "No", Gap Term `60` → **Get Quote** (calls Chubb) | `[Pre-Condition]` step, same day as the submit |
| Creditor quote | `/quote/{id}/insurance?_locale=en` as a page: Language "English", Tax exempt "No", Form "Monthly Premium PM30", Life "Decreasing" / `60` / "Borrower" → **Get Quote** (calls Chubb) | `[Pre-Condition]` step, same day as the submit |
| Roadside product | Red **+** on the Roadside Protection row: Make "Ford", Model "Focus", Year `2008` → **Continue**; tier "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$", Policy Sale price `250` → **Save**. At generation: Stock number `STK2545-NNN`, In service date `2008-06-01` (same year as the vehicle) | `[Pre-Condition]` step |
| Owner values edited on the card | Last name `Owner2545-NNN-Edit`, Company `Compagnie2545` (empty on the client), Address `250 Rue Modifiee`, City `Laval`, Work phone `514-555-3NNN`; Province Québec → Ontario and Postal code `K1A 0B1` on the warranty case AP2545_002 only | In the update cases' steps |
| Other tickets' clients, quotes and contracts (e.g. AP-2504, AP-2518, AP-2543, AP-2544 records; roadside contracts 2697, 2698, 2782, 2793, 2794) | Reserved or consumed | **Not used** |

### 8.1 Test Data Classification

_Decided once here and inherited by every test case. Classified with the decision procedure
in `stlc-testcase-designer` Step 4: the first "yes" among (1) does not exist yet, (2)
assertions depend on creation-time values, (3) consumed by the run, (4) one instance per run,
(5) shared configuration the case changes._

| Data item | Class | Deciding question | Handling |
|---|---|---|---|
| Dealer login | Static | None applied | Named in Execution Context, resolved from `env` |
| Vehicle 915 | Static | None applied — read only, never changed | Named in Execution Context |
| Client and quote | Dynamic | Q1 — does not exist; Q2 — the pre-fill and update checks depend on the client values; Q3 — owner edits change the client | Created per case. About 2 minutes, no third party |
| Product on the quote (warranty, Esthetic, roadside) | Dynamic | Q1 — needed before the row's Generate Contract exists | Added per case. Roadside "Continue" calls AutoShield for the tiers (a few seconds) |
| Financing, GAP quote, creditor quote | Dynamic | Q1; the Chubb quote calls Chubb (third party, a few seconds) | Added per case, always the same day as the submit |
| Generated contract (and invoice for warranty / Esthetic) | Dynamic | Q3 — consumed by the update cases | Left on Dev. Warranty and Esthetic: no third party. GAP and creditor: Chubb contract service (~6–8 s). Roadside: AutoShield (~20–30 s, established Dev flow) — every contract id is listed in the execution log |

A "card" case never submits, so its quote is not reused by an update case (the update case
needs its own client values read just before generation). No case reuses another ticket's data.

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|:---:|:---:|---|
| The Esthetic heading is still "Owner identification" (AP-2555, Backlog). Likely because the bug is not fixed; medium impact because only the heading is wrong | High | Medium | AP2545_003 judges it and links AP-2555 at Gate C; the input checks in the same case are still recorded step by step |
| Product-specific owner inputs remain (GAP/Creditor Date of birth, Roadside Tax exemption band) or client inputs are missing (Roadside Work phone, GAP/Creditor Company) — all seen on Dev before 2026-11-19 | Medium | High | The card cases compare input by input against the same quote's client form, in both directions (Q-005); where a removed field now appears is recorded |
| A field Chubb or AutoShield needs (owner date of birth, phone format) moved off the owner card, so generation is refused for a reason outside AP-2545 | Medium | High | The update steps fill any empty required field the page shows (values in the case); a third-party refusal naming the test data is BLOCKED, not FAIL; the full message is recorded |
| AutoShield on Dev may be wired to production (AP-2543 Q-001 open) | Low | High | Only AP2545_010 creates a roadside contract; its id is logged; testing stops if production is detected |
| Owner edits change the quote's client | High | Medium | Every case creates its own client and quote; no other ticket's client is opened |
| The "Send a copy of the privacy policy" checkbox may be an action, not a stored value (AP-1922) | Medium | Low | Compared only between the readings just before and just after generation; an unticked state in both is recorded (R1 F-1) |
| playwright unreachable | Low | High | Browser preflight before s4 |

---

## 10. Test Schedule

| Day | Phase | Activity | Skill |
|---|---|---|---|
| 2026-11-19 | Analysis | Requirements analysis (Gate A — A3 by reviewer) | stlc-requirements-analyst |
| 2026-11-19 | Planning | Test plan (this document) | stlc-test-plan-designer |
| 2026-11-19 | Design | Test case design and peer review | stlc-testcase-designer, stlc-testcase-reviewer |
| Wave 2 | Execution | Manual test execution on Dev via playwright | stlc-manual-executor |
| Wave 2 | Reporting | Bug reporting and test report | stlc-bug-reporter, stlc-test-reporter |
| Wave 2 | Closure | Story comment and status per Gate D | stlc-ticket-updater |

---

## 11. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Agent | Run the STLC skills and write every artifact |
| QA Reviewer (stlc-qa-reviewer) | Approve gates A–D in place of the QA lead (`gate_mode: reviewer`) |
| Developer | Fix defects |
| Product Owner (Nicolas-Eric Tain) | Confirm the record-only points (Q-006 – Q-009) in the s7 story comment |

---

## 12. Sign-off Checklist

- [x] Every requirement REQ-001 – REQ-004 is in scope with its test types
- [x] Entry and exit criteria are stated
- [x] Test data is classified and its cost stated
- [x] Risks have mitigations
- [x] Providers named from the registry (jira, playwright; notify disabled)
- [ ] Reviewed by QA Lead (reviewer mode — Gate B covers the cases)

## Revisions

| Date | Version | Change | Reason |
|---|---|---|---|
| 2026-11-19 | 1.1 | §8 "Owner values edited on the card": Work phone `514-555-0NN9` → `514-555-3NNN`; Postal code `H7N 1A1` removed — Postal code `K1A 0B1` edited only in AP2545_002 | Align the plan with the test cases and `test-data` — qa-reviewer R2 round 1 F-3 |
