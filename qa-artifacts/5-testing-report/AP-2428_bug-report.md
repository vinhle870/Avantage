# Bug Report

> **Filed in Jira 2026-11-26** (drafts posted on the QA's request): BUG-005 (AP2428_006) → **AP-2581** (Low). Story comment 19609. Read "pending — draft" / "BUG-x (draft)" below as these keys.

**Project:** Avantage Plus v2 — Dealer portal, AP-2428: Dealer Permaplate Contract
**Report ID:** BR-20261123-001
**Test Cycle:** AP-2428 single-ticket STLC run, run folder no-sprint, batch 2026-11-23. 16 test cases executed on **Dev** on 2026-11-23: 9 PASS, 3 FAIL, 4 BLOCKED (after the R3 park of AP2428_007).
**Date:** 2026-11-23
**Reported by:** QA Agent — Bug Reporter Skill (stlc-worker, stage file-bugs)
**Source:** qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2428_2026-11-23.md · qa-artifacts/3-test-cases/AP2428_TestCases_*.md · Gate C decisions in qa-artifacts/7-reviews/AP-2428_review.md (section "R3 — 2026-11-23 — round 1")

**Environment: Dev** — `https://v2dev.garantieavantageplus.ca`.

> **DRAFT MODE — nothing in this report has been posted to Jira.** The session's permission
> check denies Jira writes. Every tracker action below is a **draft awaiting the QA's post**,
> saved under `qa-artifacts/5-testing-report/comments/`. The new bug has no key yet; it is
> written as "pending — draft" until the QA files it.

| Metric | Value |
|---|:---:|
| FAILs in this run | 3 (AP2428_005, AP2428_006, AP2428_010) |
| New defects | 1 (BUG-005, Low) — draft, not filed |
| Existing bugs re-confirmed | 2 (AP-2512 High, AP-2555 Medium) — draft comments |
| Existing bugs no longer reproducing | 2 (AP-2513, AP-2514) — draft comments, no status change |
| Existing bug left untouched | 1 (AP-2515 — AP2428_007 parked, see below) |
| Tracker tickets created | 0 (draft mode) |

**Gate C decisions (by reviewer — qa-reviewer R3 round 1, 2026-11-23T12:31:00Z, PARK scoped to AP2428_007, findings 0/1/5):**
- **AP2428_005 → rule C2:** comment on the existing AP-2555 ("Owner identification" heading).
- **AP2428_006 → rule C3, then reviewer rule E2:** file a new bug, linked *relates to* AP-2515 (the same Product Summary, but a different fault). No open bug names how the options are displayed (15 search phrasings, listed in the review record).
- **AP2428_010 → rule C2:** comment on the existing AP-2512 (PDF HTTP 500), also naming AP2428_012, which it blocks.
- **AP2428_007 → no Gate C decision.** It is parked as BLOCKED by an author conflict: AP-2428 AC 1 says "Cost Price", sibling Story AP-2506 AC 2 says "Total", and the page shows "Total". Rule C1 was rejected. AP-2515 gets no comment and no status change until the author answers. The question goes into the story comment draft.

---

## Defect Summary

| Bug ID | TC ID | Title | Severity | Priority | Tracker Ticket | Status |
|---|---|---|:---:|:---:|---|:---:|
| BUG-005 | AP2428_006 (step 4) | [BUG-005][AP2428_006] — Esthetic protection contract page lists "Selected protection products" as a bullet list instead of a table | Low | P3 (`low`) | pending — draft (`comments/AP-2428_newbug-006_2026-11-23.md`) | Draft — awaiting the QA's post |
| BUG-001 | AP2428_010 (steps 2, 4); blocks AP2428_012 | Downloading a Permaplate contract PDF returns an HTTP 500 error page on Dev | High | P1 | [AP-2512](https://garantieavantageplus.atlassian.net/browse/AP-2512) — draft comment `comments/AP-2512_comment_2026-11-23.md` | Open (Backlog) — still reproduces |
| — | AP2428_005 (step 4) | Owner card headed "Owner identification" instead of "Owner information" | Medium | P2 | [AP-2555](https://garantieavantageplus.atlassian.net/browse/AP-2555) — draft comment `comments/AP-2555_comment_2026-11-23.md` | Open (Backlog) — still reproduces |
| BUG-002 | AP2428_005 | "Other name on file" not prefilled with the client's company | Medium | P2 | [AP-2513](https://garantieavantageplus.atlassian.net/browse/AP-2513) — draft comment `comments/AP-2513_comment_2026-11-23.md` | Backlog — **not reproduced** 2026-11-23 |
| BUG-003 | AP2428_005 | Province is a free-text box instead of a drop-down | Medium | P2 | [AP-2514](https://garantieavantageplus.atlassian.net/browse/AP-2514) — draft comment `comments/AP-2514_comment_2026-11-23.md` | Backlog — **not reproduced** 2026-11-23 |
| BUG-004 | AP2428_007 (BLOCKED) | No "Cost Price" label; the cost is shown as "Total" | Low | P3 | [AP-2515](https://garantieavantageplus.atlassian.net/browse/AP-2515) | Backlog — untouched (author conflict) |

---

## Bug Details

---

### BUG-005 — Esthetic protection contract page lists "Selected protection products" as a bullet list instead of a table

| Field | Value |
|---|---|
| **Bug ID** | BUG-005 |
| **Test Case** | AP2428_006 (FAIL at step 4) |
| **Requirement** | AP-2428 REQ-004 — "Selected protection products — Table with all the selected options" |
| **Severity** | Low — every selected option is shown; only the display form differs from the story |
| **Priority** | P3 — canonical `low` |
| **Environment** | Dev `https://v2dev.garantieavantageplus.ca` · Dealer portal, dealer 1380 · Chromium (Playwright) · app version not exposed |
| **Tracker Ticket** | **pending — draft.** Draft file `qa-artifacts/5-testing-report/comments/AP-2428_newbug-006_2026-11-23.md`. To file: Bug, priority Low, assignee Minh Lưu (`bug_new_assign`), labels qa-agent / stlc-automated, links Relates → AP-2428 and Relates → AP-2515 |
| **Status** | Draft — awaiting the QA's post |
| **First found** | 2026-11-23 (the 2026-11-02 run saw the same list, but its case only recorded it) |
| **Reproducibility** | Always — quote 6914; the same layout appears on every contract page opened in this run (quotes 6916–6919) |

**Summary:**
On Dev, the Product Summary of the Esthetic protection contract page shows "Selected protection products" as a bulleted list (`<ul>` with one `<li>` per option), not as the table the ticket asks for.

**Steps to Reproduce:**
1. Sign in to the Dealer portal at `https://v2dev.garantieavantageplus.ca/login` as the QA dealer (dealer 1380).
2. Open `/quote/6914/details`. This quote has Esthetic protection "10 ans" with three options saved.
3. On the Esthetic protection row click **⋯** → **Generate Contract** (`/quote/6914/permaplate-create-contract`).
4. Look at "Selected protection products" in the Product Summary.

**Expected Result:** a table with all the selected options. The AC says: "Selected protection products — Table with all the selected options".

**Actual Result:** a bulleted list of three names: Antirouille – Rust+Sound (combo), Peinture – Céramique + Graphene, Extra care (5 ans couverture ). There is no table and there are no column headings.

**Evidence (files to attach):**

| Type | Path |
|---|---|
| Screenshot (embed) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_006-step4-SelectedProductsBulletList_Nov23_fail.png` — Product Summary with the list outlined in red |
| Screenshot (context, optional) | `qa-artifacts/4-execution-results/screenshots/no-sprint/AP-2428/AP2428_001-step5-ContractPageSections_Nov23_pass.png` — the full contract page |

**Notes:**
- This relates to AP-2515 (missing "Cost Price" in the same Product Summary) but is not a duplicate of it.
- Q-009 is Accepted for the columns only (option names, no prices). Only the AC word "Table" is judged.

---

### Existing bugs — draft comments

| Bug | Case | What the draft says | Draft file |
|---|---|---|---|
| AP-2512 (High, Backlog) | AP2428_010; blocks AP2428_012 | Still reproduces on Dev 2026-11-23: `GET /quote/6914/permaplate-contract-download` → HTTP 500 (PNA-0000000031). Same for PNA-0000000032 on quote 6917. The contract page only embeds this download, so it also blocks AP2428_012 | `comments/AP-2512_comment_2026-11-23.md` (attach `AP2428_010-step2-PdfDownloadHttp500_Nov23_fail.png` and both network .txt files) |
| AP-2555 (Medium, Backlog) | AP2428_005 | Still reproduces: the owner card is headed "Owner identification", not "Owner information", on quote 6914; every value is correct | `comments/AP-2555_comment_2026-11-23.md` (attach `AP2428_005-step4-OwnerIdentificationHeading_Nov23_fail.png`) |
| AP-2513 (Backlog) | AP2428_005 | Not reproduced on Dev 2026-11-23 (quote 6914): the Company field is prefilled with "Garage Test 2428 Inc". No status change | `comments/AP-2513_comment_2026-11-23.md` (same screenshot) |
| AP-2514 (Backlog) | AP2428_005 | Not reproduced on Dev 2026-11-23 (quote 6914): Province is a drop-down with "Québec" selected. No status change | `comments/AP-2514_comment_2026-11-23.md` (same screenshot) |
| AP-2515 (Backlog) | AP2428_007 | **No action.** AP2428_007 is BLOCKED by the author conflict between "Cost Price" and "Total" | — |

The earlier BUG-001 to BUG-004 details (AP-2512 to AP-2515, filed 2026-11-02) are in the
git history of this file and in the tickets themselves.

---

## Defect Distribution

| Severity | Count (open, reproducing this run) | Affected TCs |
|---|:---:|---|
| Critical | 0 | — |
| High | 1 (AP-2512) | AP2428_010, AP2428_012 (blocked) |
| Medium | 1 (AP-2555) | AP2428_005 |
| Low | 1 (BUG-005, draft) | AP2428_006 |

---

## Defects by Requirement

| Requirement | Bugs | Bug IDs |
|---|:---:|---|
| REQ-003 — Owner information prefilled from the client | 1 | AP-2555 (AP-2513 and AP-2514 no longer reproduce) |
| REQ-004 — Program summary | 1 | BUG-005 (draft) |
| REQ-005 — Program Summary prices | 0 judged | AP-2515 is parked; AP2428_007 is BLOCKED by the author conflict |
| REQ-007 — Contract PDF download | 1 | AP-2512 |

---

## Ticket Update Log

> _(Appended by **stlc-ticket-updater** skill. Do not edit manually.)_

| Bug ID | Ticket | Action | New Status | Updated on |
|---|---|---|---|---|
| BUG-001 | AP-2512 | Created by stlc-bug-reporter (s5) | Backlog | 2026-11-02 |
| BUG-002 | AP-2513 | Created by stlc-bug-reporter (s5) | Backlog | 2026-11-02 |
| BUG-003 | AP-2514 | Created by stlc-bug-reporter (s5) | Backlog | 2026-11-02 |
| BUG-004 | AP-2515 | Created by stlc-bug-reporter (s5) | Backlog | 2026-11-02 |
| BUG-005 | pending — draft | Draft written (s5, 2026-11-23). Not filed: Jira writes denied | — | 2026-11-23 |
| — | AP-2512, AP-2555, AP-2513, AP-2514 | Comment drafts written (2026-11-23). Not posted: Jira writes denied | unchanged | 2026-11-23 |
