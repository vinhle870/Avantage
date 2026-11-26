# Harness defect audit — 2026-11-24 (proposals, NOT applied)

Source: `scaffold-skill` Defect mode (`defect-audit.md` D1–D4), run on every
`harness_defect:` line and every orchestrator note/correction in
`qa-artifacts/.pipeline/_batch-2026-11-19.md` (11 lines) and
`qa-artifacts/.pipeline/_batch-2026-11-23.md` (37 lines). The evidence is the review records
under `qa-artifacts/7-reviews/{KEY}_review.md` that each line cites.

**Nothing below has been applied.** Each fix needs the QA's agreement (QA_AGENTS.md →
*Skill Defect Rule*, step 4). Repairing the records each group lists is a separate decision.
`git status -- .claude` is clean: no harness file has changed since commit 796cafe
(2026-11-15), so the 11 proposals in `_harness-audit-2026-11-15.md` are also still open. Five
of them caused repeat defects in these two batches (see §15).

Line numbers are as of 2026-11-24.

---

## 0. Summary

48 lines, deduplicated into **14 root-cause groups**.

| # | Group | Main cause | Files touched by the fix |
|---|---|---|---|
| 1 | `not_developers` is used to judge answers, with no delegation or addressee rule | missing · conflict | `qa-config/tools.md`, analyst SKILL.md, pipeline routing.md, pipeline template.md, qa-agent routing.md |
| 2 | A sibling or later Story that contradicts the ticket's AC has no rule. Conflicts are deferred to Gate C; questions are scoped by ticket; no numbering after Gate A | missing · no-check | analyst SKILL.md, pipeline routing.md (Gate C), qa-reviewer checklists.md §1/§3 |
| 3 | Reporter verdict words do not map to WORKER RESULT, and ignore Gate D's stopping bug | conflict · missing | test-reporter SKILL.md, pipeline template.md, agents/stlc-worker.md |
| 4 | Story comment §4.1: no Observations slot; cap and images for re-referenced questions; vague record-only exclusion; Gate A follow-up vs story comment | vague · missing | pipeline template.md §4.1, pipeline routing.md (Gate A follow-up) |
| 5 | Bug shape: "cite the AC" vs checklist 4.7; no rule for linking to another run's draft bug or grouping one AC across pages | conflict · missing | tracker-manage-child-ticket template.md, bug-reporter SKILL.md, pipeline routing.md (Gate C) |
| 6 | Gate C1 and checklist 3.9 define "who may say not a bug" in opposite ways | conflict | qa-reviewer checklists.md |
| 7 | Manual-executor evidence and log rules (6 sub-defects) | conflict · missing · vague | executor SKILL.md, executor template.md, providers/playwright.md, agents/stlc-worker.md, pipeline routing.md, checklists.md |
| 8 | Next Move blocks write `.session-state.md`; `stlc-worker` forbids it | conflict · stale | ticket-scope.md, 9 STLC SKILL.md files, scaffold-skill (create.md, checklist.md, SKILL.md) |
| 9 | Test-case design: data for negative cases; document fingerprints; record-and-accept wording | missing · no-check · conflict | testcase-designer SKILL.md, qa-reviewer checklists.md §2 |
| 10 | Credentials: the fill tool echoes passwords; no section line range; five agents printed env lines | missing · vague | mcp-tools.md §5, agents/stlc-worker.md, agents/qa-reviewer.md, providers/playwright.md |
| 11 | Jira: no `tracker.resolve_user` row; no draft mode when the permission check denies writes | missing | providers/jira.md, pipeline routing.md §5, qa-agent SKILL.md |
| 12 | Orchestrator brief vs §4.1 ("list all N cases"); SKIPPED in a bug re-test; comment-draft path conflict | conflict · stale · missing | qa-reviewer checklists.md 4.5, qa-agent routing.md §3.2, pipeline routing.md §3.2, pipeline template.md §4.2, tracker-manage-child-ticket template.md, ticket-scope.md |
| 13 | Analyst Impact test has no row for a test-data or environment-safety question | missing | analyst SKILL.md Step 3b |
| 14 | Not harness defects: orchestrator log errors and a stale automation locator | — | none (records only) |

### Decisions needed from the QA before the fixes can be applied

| # | Decision | Groups | Proposed default |
|---|---|---|---|
| D1 | Does a comment by a `not_developers` person (Ken Nguyen) count as an answer when a developer delegated the question to him? (This is D1 of 2026-11-15, still open.) | 1, 6 | No. Delegation hands over the reply, not the authority. The answer counts once a developer or the reporter confirms it. This is the AP-2543 R1 ruling. |
| D2 | Does a later Story supersede an older AC only when it is delivered? Which Jira statuses count as delivered? (This is D2 of 2026-11-15.) | 2 | Supersede only when created later, in `Deploy to staging` or later, **and** the Story redesigns the element (see group 2). |
| D3 | Whom do question comments tag? | 1, 4 | The reporter. Add the developer (§3.3 walk) when the reporter is in `not_developers`. Re-referenced questions tag the same people as the original post. |
| D4 | Ticket verdict words | 3 | Use PASS, FAIL and BLOCKED, the same as WORKER RESULT. Keep CONDITIONAL PASS only for standalone reporter runs with no Gate D. |
| D5 | Evidence date tag | 7 | `_{MonDD}` (e.g. `_Nov23`) before the result suffix, as the batches already do. |
| D6 | Jira writes were denied by the session permission check. Whether to allow them is a settings decision for the QA. This audit proposes only a harness *draft mode* and does not change any permission. | 11 | — |

---

## 1. `not_developers` decides whose answer counts, with no delegation or addressee rule

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: not_developers is defined for bug re-assignment, but it is used to
 judge answers; there is no rule for delegation or for whom to tag
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.57/60, l.66/69, l.178/181. AP-2543: Minh Lưu (19605) delegated Q-001
            to Ken Nguyen, and Ken answered in 19606. The analyst could not decide, and R1
            ruled ad hoc (AP-2543_review.md l.101, l.122). Tags on question comments varied:
            AP-2428 tagged Ken + Minh (reporter Ken is in not_developers). AP-2504 copied
            AP-2428's addressee (R4 F-3, AP-2504_review.md l.412). AP-2544 R4 E-2 removed
            Minh. Briefs then added Minh again on AP-2559, AP-2560 and AP-2562.
 CAUSES     conflict — qa-config/tools.md:87 defines not_developers only as "Skipped when
              finding the developer to re-assign a failed bug to"; analyst SKILL.md:63-65,
              pipeline routing.md:57-61 (R1/R2) and :278 (C1) use it as an answer filter
            missing  — no file covers a developer delegating a question to a not_developers
              person
            missing  — no addressee rule. Pipeline template.md:142 has a bare "{{[~accountid:…]}}".
              routing.md:235 (follow-up only) says "each person the original questions were
              addressed to; the reporter when none was". The Gate A comment (routing.md:181-192)
              has no mention line at all.
 FIX        1. qa-config/tools.md:87 (QA-owned row) —
              before: "| `not_developers` | `qa_account`, `Ken Nguyen` — people who triage or
                release but never fix. Skipped when finding the developer to re-assign a failed
                bug to |"
              after:  "| `not_developers` | `qa_account`, `Ken Nguyen` — people who triage or
                release but never fix. Used twice: (1) skipped when finding the developer to
                re-assign a failed bug to (routing §3.3); (2) their comments never answer a QA
                question or state intended behaviour on their own (analyst Step 3b, Gate C1,
                intake R1). A delegated reply counts only after a developer or the reporter
                confirms it in a comment |"
            2. analyst SKILL.md:63-65 —
              before: "- **`Answered`** only when a sentence in the capture, or in a ticket comment
                by someone not in the registry's `not_developers`, answers it."
              after:  "- **`Answered`** only when a sentence in the capture, or in a ticket comment
                by someone not in the registry's `not_developers`, answers it. A reply by a
                `not_developers` person, even at a developer's request, keeps the question `Open`
                until a developer or the reporter confirms it; quote both comments in the Answer
                column (`tools.md` → `not_developers`)."
            3. pipeline routing.md — new paragraph after line 192 (the single addressee rule):
              "**Addressees** — every question comment (Gate A, the follow-up, the s7 *Questions:*
                line) tags the ticket's **reporter**. When the reporter is in `not_developers`,
                also tag the developer found by §3.3. A question already posted keeps the
                addressees of its first post. Resolve each with `tracker.resolve_user`. Never
                copy addressees from another ticket."
            4. pipeline routing.md:235 —
              before: "{{[~accountid:…] for EACH person the original questions were addressed to;
                the reporter when none was}}"
              after:  "{{[~accountid:…] per *Addressees* above}}"
            5. pipeline template.md:142 —
              before: "*Questions:* {{[~accountid:…]}} {{only Blocking …"
              after:  "*Questions:* {{[~accountid:…] per routing.md Gate A → *Addressees*}} {{only Blocking …"
            6. qa-agent routing.md:156 ({{CONTEXT_LINES}}) — add: "Never name addressees or a
              comment's shape in a brief. The worker takes them from routing.md Gate A →
              *Addressees* and template §4.1."
 CHECK      R4 item 4.6b (new, checklists.md after line 88): "Each mention in an outcome or
            question comment follows routing.md Gate A → *Addressees*; name the reporter you
            read from the tracker." Severity Minor.
 RECORDS    Draft comments of 2026-11-23 whose tags were set ad hoc. Re-check them before
            posting: AP-2428 (Ken + Minh, matches the rule), AP-2504 (Nicolas-Eric Tain; Q-015
            + Minh), AP-2544 (Minh removed), AP-2559, AP-2560, AP-2562 (Minh added by the
            brief; correct under the rule only if the reporter is in not_developers).
            AP-2543 Q-001 stays Open. The follow-up draft was merged into the story comment.
            From 2026-11-15 (proposal 4, not re-checked): AP-2441 Q-006, AP-2374, AP-1381 Q-002.
 GOLDEN     analyst SKILL.md body 180 lines ❌ (> 150; still the 11-15 size note)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 2. A sibling or later Story contradicts the AC: deferred to Gate C, scoped by ticket, numbered ad hoc

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: no rule for another Story that states a different result for the same
 element; the batch-only decision D-3 filled the gap and was read in different ways
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-19 l.220, l.230. Batch 11-23 l.62/65, l.70/73, l.112/115, l.141, l.154/157.
            AP-2559 Q-015 was classed Judgement with a build-conditional reading
            (AP-2559_review.md l.19). AP-2560 gave AP-2567 precedence "under D-3"
            (AP-2560_review.md l.35). The AP-2428 plan (l.60) and analysis (l.70, l.221) left
            "Cost Price vs AP-2506 Total" "for Gate C"; R3 had to PARK AP2428_007
            (AP-2428_review.md l.436, l.452). AP-2504 analysis l.156 treated AP-2550's
            "Product summary" as a redesign, while the AP-2550 analysis kept the same sentence
            Open as Q-013 (AP-2504_review.md l.366). Q-015 was raised per ticket and had to be
            extended to AP-2544, AP-2550 and AP-2505 (AP-2544_review.md l.69, l.73, l.77).
            AP-2544 Q-003 still carries the withdrawn D-3 reading. "Q-015" clashed with
            AP-2550's own Q-015 (batch l.141). "Q-002b" was invented after Gate A
            (AP-2551_review.md l.148, l.153).
 CAUSES     missing  — analyst SKILL.md:50-108 has no rule for another Story's sentence; the
              Step 3c limits (:99-103) protect only "the ticket's own text"
            missing  — the supersession test lives only in batch decision D-3
              (_batch-2026-11-19.md l.51), which says "on the points they redesign" with no
              test separating *redesign* from *names*
            missing  — pipeline routing.md Gate C (:266-290) has no rule for a FAIL whose
              expected value another Story contradicts, so plans "defer" to a gate that
              cannot decide it
            missing  — analyst SKILL.md:134 "IDs are sequential: REQ-001 …" says nothing about a
              question found after s1, or about how a question is referenced from another ticket
            no-check — R1 checklist §1 (checklists.md:24-31) has no item for cross-Story conflicts
 FIX        1. analyst SKILL.md — new block after Step 3c (line 103), the single source of truth
              (moving Steps 3b–3d to a support file `questions.md` also fixes the size ❌):
              "**Another Story states a different result.** When a Jira Story (any status) states,
                for an element this ticket's AC also states, a different value, label, layout or
                behaviour, it is a **source conflict**:
                - It **supersedes** the AC point only if all three hold: (a) it was created after
                  this ticket; (b) its canonical status is delivered (decision D2); (c) its
                  sentence **redesigns** the element — it gives the element a new value, label,
                  place or behaviour as its subject. A Story that only *names* the element in
                  passing (in a list, a flow, a heading it does not change) does not supersede.
                  Record a superseded point as a row in *Superseded points*, quoting both sentences
                  with keys.
                - Otherwise the conflict is a question with Impact **Blocking** and Status
                  **Open** on the affected REQ, decided at Gate A. Never defer it to a later gate.
                - **Scope a conflict by its sentences, not by ticket.** One question per
                  conflicting sentence pair, raised on every ticket whose AC holds one of the
                  sentences. From another ticket, refer to it as `<KEY> Q-00N`."
            2. analyst SKILL.md:134 —
              before: "- IDs are sequential: REQ-001, REQ-002 …"
              after:  "- IDs are sequential: REQ-001, REQ-002 … A question found after s1 (at s3,
                s4 or a review) takes the **next free** `Q-00N` and is added to the Open Questions
                table with `Raised at: <stage> <date>`. Never a suffix (`Q-002b`). From another
                ticket, write `<KEY> Q-00N`."
            3. pipeline routing.md Gate C table (line 276) — new first row:
              "| **C0** | The FAIL's expected value is contradicted by another Story's sentence
                (analyst *Another Story states a different result*), and the analysis has no
                superseded-point row for it | **Not a Gate C decision.** The step is `BLOCKED`
                by the conflict question; raise it per the analyst rule (next free Q-ID) |"
              and add after line 285: "A plan or analysis never defers a source conflict to
                Gate C; C0 only catches one that s1 missed."
            4. checklists.md — new R1 item 1.7: "Every other Story the analysis quotes for an
              element its AC also states is either a *Superseded points* row meeting (a)–(c) or
              a Blocking + Open question scoped by the sentence pair — Major". New R3 item 3.10:
              "No FAIL rests on a source conflict (Gate C0) — Major".
 CHECK      R1 1.7 and R3 3.10. Grep the plan template and analyses: no "for Gate C" or
            "Gate C decision" text about a conflict.
 RECORDS    AP-2428 analysis l.70, l.221 and plan l.60 ("Gate C decision"). AP-2504 analysis
            l.156 and l.359 (supersession of AC 2 headings, withdrawn by R3). AP-2544 Q-003 and
            the .pipeline Warnings line (old D-3 reading; R3 F-5). AP-2559 Q-015 and AP-2560
            Q-001/Q-010 (re-check at the next s1). "Q-015" on AP-2504 vs AP-2550: rename the
            batch reference to "AP-2504 Q-015" in the drafts on AP-2544 and AP-2550. AP-2551
            "Q-002b" is already renamed to Q-013 by R4.
 GOLDEN     analyst SKILL.md 180 lines ❌ · checklist has no conflict item ❌
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 3. Reporter verdict words do not map to WORKER RESULT and ignore Gate D

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: the test reporter sets its own verdict bands, which disagree with Gate D
 and with the WORKER RESULT vocabulary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.86/89, l.88/91, l.102/105, l.153/156, l.78/81.
            AP-2535 (9/10 = 90%, AP-2512 High stopping): the reporter wrote CONDITIONAL PASS,
            and R4 mapped it ad hoc to `verdict: BLOCKED` (AP-2535_review.md l.101). AP-2551:
            same. AP-2543, AP-2559, AP-2560, AP-2562, AP-2567 and AP-2536 had 0 FAIL, but the
            report says "FAIL — Not Ready", which suggests a product defect. AP-2504's report
            counted "0 High caused by this story" and left out AP-2539 (High, pre-existing)
            (R4 F-1 Blocker, AP-2504_review.md l.410).
 CAUSES     conflict — test-reporter SKILL.md:46-52 default bands (PASS ≥ 90% with zero
              Critical; CONDITIONAL ≥ 80%, High ≤ 2) vs pipeline routing.md:317-332 (Gate D:
              pass rate, no stopping bug — any High, or any bug that blocked a case,
              pre-existing or not — and no open Blocking question)
            conflict — test-reporter SKILL.md:40 "(Passed / Total) × 100" vs routing.md:321 and
              tools.md:78 "over all cases except SKIPPED" (11-15 proposal 6, unapplied)
            missing  — no mapping from PASS / CONDITIONAL PASS / FAIL (reporter; pipeline
              template.md:110, :133) to `verdict: PASS | FAIL | BLOCKED` (agents/stlc-worker.md:77)
            missing  — no word for "0 FAIL, held by a blocker"
 FIX        1. test-reporter SKILL.md:40 —
              before: "| Pass rate % | (Passed / Total) × 100 |"
              after:  "| Pass rate % | Passed ÷ (Total − Skipped) × 100 — the Gate D formula |"
            2. test-reporter SKILL.md:44-52 — replace Step 3 with:
              "### Step 3 — Determine verdict
                **Ticket in scope (pipeline run):** the verdict is Gate D's outcome
                (`stlc-ticket-pipeline` routing.md §3.1), in one of three words:
                | Verdict | Condition |
                |---|---|
                | **PASS** | All three Gate D checks hold — the story moves |
                | **FAIL** | At least one case FAILED on a product defect, and Gate D does not move the story |
                | **BLOCKED** | No case FAILED, but Gate D does not move the story (a stopping bug, an open Blocking question, or blocked cases keep the rate under the threshold). Name the blocker |
                A stopping bug counts whatever run filed it (routing.md §3.1 'Linked to this run').
                **No ticket (standalone):** apply the test plan's exit criteria; if absent, the
                default bands PASS ≥ 90% / CONDITIONAL PASS ≥ 80% / FAIL."
            3. test-reporter SKILL.md:111, :123, :129 — "[PASS / CONDITIONAL PASS / FAIL]" →
              "[PASS / FAIL / BLOCKED]" (standalone: the band word)
            4. pipeline template.md:110 — "Verdict      : {{PASS|CONDITIONAL PASS|FAIL}}" →
              "Verdict      : {{PASS|FAIL|BLOCKED}} — test-reporter Step 3"
            5. agents/stlc-worker.md:77 —
              before: "verdict: <PASS | FAIL | BLOCKED | — when s6 did not run>"
              after:  "verdict: <the test report's verdict word — PASS | FAIL | BLOCKED
                (stlc-test-reporter Step 3) | — when s6 did not run>"
 CHECK      checklists.md 4.3 —
              before: "| 4.3 | Stopping bugs (§3.1 of the pipeline routing) are identified correctly | Blocker |"
              after:  "| 4.3 | Stopping bugs (§3.1 of the pipeline routing) are identified
                correctly, including open bugs filed by earlier runs; the report's verdict word
                follows test-reporter Step 3 | Blocker |"
 RECORDS    Test reports and story-comment headers of 2026-11-23 (all drafts):
            AP-2535 and AP-2551 "CONDITIONAL PASS" → BLOCKED. AP-2536, AP-2543, AP-2559,
            AP-2560, AP-2562 and AP-2567 "FAIL" with 0 FAIL → BLOCKED. AP-2504's wording was
            already corrected by R4 E-1. Batch table Verdict column for those tickets.
 GOLDEN     test-reporter has no subagent skip in Next Move ❌ (group 8)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 4. Story comment template §4.1 gaps

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: §4.1 does not say which Judgement questions are listed, how re-referenced
 questions count, where an observation goes, or how a pending Gate A follow-up merges
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.88/91, l.105/108, l.133/136, l.187/190.
            AP-2535: an *Observations:* line was added because R3 asked for it; there is no
            slot (AP-2535_review.md l.111). AP-2546: R3 asked to list record-only Q-008, Q-009
            and Q-011, and R4 reversed it (AP-2546_review.md l.90, l.101). AP-2567: 5 questions
            listed (3 by reference) with 5 images; R4 dropped 3 re-embedded images
            (AP-2567_review.md l.303). AP-2543: Q-001 was sent as a separate follow-up beside
            the story comment; R4 F-2 merged it (AP-2543_review.md l.201).
 CAUSES     vague    — template.md:142 "Judgement questions whose answer changes a result" vs
              :152-153 "A Judgement question that only records behaviour is not listed". Every
              record-only question *could* change a future result (AP-2535 R4 used that reading).
            missing  — the cap "at most 3" (:142) and the images rule "per listed question"
              (:144) do not cover questions that were already posted
            missing  — :124-128 keeps "every observation" in the test report, but there is no
              slot for one a reviewer requires in the comment
            missing  — routing.md:228-245 (follow-up) and §4.1 do not say what happens when both
              are due in the same run
 FIX        1. template.md:142 — replace the Questions line with:
              "*Questions:* {{mentions per routing.md Gate A → *Addressees*}} {{new questions only:
                every Blocking + Open question, and each Judgement question for which the test
                report names a case whose result would change under one of its readings (give
                that TC ID). "Q-00N — question" one line each, at most 3; or "None"}}
              *Still open:* {{questions posted earlier and still Open: "Q-00N, Q-00N (asked
                <date>)" on one line, no images, not counted in the cap; omit when none}}"
            2. template.md:152-153 —
              before: "A Judgement question that only records behaviour is not listed — it stays in
                the requirements analysis and test report."
              after:  "A Judgement question with no named case whose result its answer would
                change is record-only. It is not listed; it stays in the requirements analysis
                and test report. Reviewers do not ask to list it."
            3. template.md after :146 — optional line before *Next:*:
              "*Observations:* {{only when R3 or R4 names one: at most 2 lines, each "<what> —
                <screen>"; omit otherwise}}"
            4. pipeline routing.md after :245 —
              "When a follow-up and an s7 story comment are both due in the same run, put the
                follow-up's questions in the story comment and post no separate follow-up."
 CHECK      checklists.md 4.5 (rewritten in group 12) plus a new 4.5a: "Questions line lists
            only new questions per §4.1; earlier ones are on *Still open:* without images;
            ≤ 3 new — Minor".
 RECORDS    AP-2567 story comment (5 IDs; R4 removed 3 images, so check the remaining
            format). AP-2535 *Observations:* line (keep; the new slot allows it). AP-2543 has
            a superseded follow-up draft, already marked by R4. AP-2546 needs nothing.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 5. Bug description shape: "cite the AC" vs 4.7; draft links; grouping

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: when the AC comes from another Story, the bug template and checklist 4.7
 disagree; there is no rule for linking to a draft bug or grouping one AC across pages
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.76/79, l.125/128. AP-2504 BUG-005 Expected cited "(AP-2546)" and
            "(AP-2504 AC 2, AP-2545)" (R4 F-2 Major, AP-2504_review.md l.411, l.440). AP-2545
            linked 005/007 to the AP-2504 run's *draft* BUG-005, which has no key, by an ad hoc
            procedure (AP-2545_review.md l.88). AP-2545 filed "one bug per page" (l.95-99), but
            AP-2546 filed one bug for "More" missing on 4 pages (batch l.133). No rule decides
            between the two.
 CAUSES     conflict — tracker-manage-child-ticket template.md:121 "*Expected:* <one line —
              cite the AC in a few words>" vs checklists.md:89 (4.7) "A reference to another
              ticket appears only in the template's optional Note line … never in … Expected"
            missing  — Gate C C2 (routing.md:279) matches only "a candidate bug [that] is
              open" in the tracker. A draft-only bug from another run in the same batch is
              invisible to it.
            missing  — bug-reporter SKILL.md:136-154 has no grouping rule
 FIX        1. tracker-manage-child-ticket template.md:121 —
              before: "*Expected:* <one line — cite the AC in a few words>"
              after:  "*Expected:* <one line — the AC's expected result in a few words, no ticket
                key; when the AC belongs to another Story, its key goes on the Note line>"
            2. bug-reporter SKILL.md Rules, after line 140:
              "- **One bug per wrong behaviour.** The same AC sentence and the same actual
                result on several pages → one bug that lists every page (steps stay ≤ 6; extra
                pages go on the Note line). A different actual result per page → one bug per page."
              "- **A draft bug from another run** (batch draft mode, group 11) is a Gate C2
                candidate. Record it as `Linked — <KEY> BUG-NNN (draft, no tracker key)`. Whoever
                files the draft adds this run's ticket to its Note line and links it."
            3. pipeline routing.md:271-272 (Gate C step 2) — add: "Also read the batch's other
              `*_bug-report.md` drafts that have no tracker key yet (draft mode)."
 CHECK      4.7 already checks the Expected line. Add to 4.2: "a link to a draft bug names the
            draft's report and BUG ID".
 RECORDS    AP-2504 BUG-005 draft (fixed at R4 E-2). AP-2545 bug report "Linked — AP-2504
            BUG-005 (draft)": link it once BUG-005 is filed. AP-2545 BUG-A–D vs AP-2546 BUG-001:
            both follow the proposed rule (different actuals per page; the same actual on 4
            pages), so no re-filing is needed.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 6. Gate C1 vs checklist 3.9: who may say "not a bug"

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: C1 and checklist 3.9 define the allowed author in opposite ways
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.131/134 (AP-2546 R3). The same defect was found on 2026-11-15
            (proposal 4: "checklists.md:70 wording reversed").
 CAUSES     conflict — pipeline routing.md:278 C1 "a ticket comment by someone **not in**
              `not_developers`" vs checklists.md:70 (3.9) "a C1 'Not a bug' quotes a sentence
              from the capture or a **non-developer** comment"
            stale    — the 11-15 proposal was never applied
 FIX        1. checklists.md:70 —
              before: "| 3.9 | Gate C decisions (C1–C4) quote their evidence; a C1 "Not a bug"
                quotes a sentence from the capture or a non-developer comment | Blocker |"
              after:  "| 3.9 | Gate C decisions (C0–C4) quote their evidence; a C1 "Not a bug"
                quotes a sentence from the capture or from a comment by someone not in
                `not_developers` (routing.md C1) | Blocker |"
 CHECK      grep -n "non-developer" .claude/skills → no hits.
 RECORDS    None found wrong in these batches (AP-2553 C1 quoted the bug's own Expected line).
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 7. stlc-manual-executor: evidence and log rules

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: the executor's evidence rules disagree with the worker and the batch
 practice, and miss six cases the runs met
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.60/63, l.71/74, l.94/97, l.99/102, l.115/118, l.122/125, l.123/126,
            l.137/140, l.141/144, l.169/172.
            7a suffix: the worker requires `_blocked` (stlc-worker.md:51). Files such as
               `AP2543_004-step2-…_Nov23_blocked.png` exist, but the executor allows only
               [pass|fail].
            7b naming: every 11-19 and 11-23 file carries `_Nov19` or `_Nov23`, and the
               separator varies (`-Nov23_pass` in AP-2504, `_Nov23_pass` elsewhere). Values
               files are `…-values_Nov23.txt`, but Step 2d says `{TC_ID}-step{N}-values.txt`.
               Question images are `…_highlighted_Nov23.png`, but routing.md:220 and 4.6a
               require `{KEY}_Q-00N_highlighted.png`.
            7c values: AP-2504 007 step 4 had no values file (R3 F-2 Major) and AP-2535 009
               step 5 had none (R3 F-1 Major). AP-2545 rebuilt 28 values files after the run
               from JSON-quoted `browser_evaluate` output (AP-2545_review.md l.126). AP-2536
               recorded a capture-time window (l.192).
            7d injection: AP-2544 F-2 injected a QA label. R3 accepted it with a rule that
               exists only in the review record (AP-2544_review.md l.129-133).
            7e scripts: AP-2536 put `scratch/build*.js` in the evidence folder (l.191). The
               scratchpad does not work because `browser_run_code_unsafe` loads files only from
               the project root or the output directory (batch l.122).
            7f operator notes: AP-2560 logged its own placeholder 500 as an Environment
               Observation (AP-2560_review.md l.152, l.161).
            7g record-only: AP-2550 011 step 4 passed a judged count "1" as "recorded (Q-006)"
               (R3 F-1 Blocker, AP-2550_review.md l.64).
 CAUSES     conflict — executor SKILL.md:220, :228, :236-237 and providers/playwright.md:87
              allow `[pass|fail]` only; agents/stlc-worker.md:51 adds `_blocked`
            conflict — the batch date tag (11-15 proposal 1, never applied) vs executor :220, :242
              and routing.md:220
            vague    — executor :242 starts "When a `[Verification]` step checks that saved values
              survive a save, reopen or reload". A value saved by a submit and read on another
              page was not recognised. Nothing says the values file is written at capture time
              or how.
            missing  — providers/playwright.md has no row or pitfall for `browser_evaluate`
              `filename` (JSON output) or `browser_run_code_unsafe` (allowed paths); the worker
              names the tool (stlc-worker.md:37) but the adapter does not
            conflict — routing.md:214-216 *prescribes* a DOM change (`el.style.outline`), but no
              file says what else may or may not be added to a page before a screenshot
            missing  — executor template.md:89-95 has only *Environment Observations*
            vague    — executor :199-203 does not say that a record-only clause covers only its
              own question's point
 FIX        1. executor SKILL.md:220 —
              before: "…/{TC_ID}-step{N}-BriefSummary_[pass|fail].png"
              after:  "…/{TC_ID}-step{N}-BriefSummary_{RUNTAG}_[pass|fail|blocked].png"
              and add to the token list after :228:
              "- `{RUNTAG}` — the run's start date as `MonDD` (`Nov23`); a second run the same day
                 adds `-r2` (`Nov23-r2`). Every evidence file of the run carries it: screenshots,
                 `-values_{RUNTAG}.txt`, `-network_{RUNTAG}.txt`, `{KEY}_Q-00N_highlighted_{RUNTAG}.png`.
                 It keeps a re-run from overwriting earlier evidence."
              "- `blocked` — the step could not be judged: a prerequisite failed, a known bug
                 stopped the set-up, or an open question blocks it."
            2. executor SKILL.md:236-237 — add "- Use `blocked` when the step could not be judged."
            3. executor SKILL.md:242 — replace the values bullet with:
              "- **Values file.** Any `[Verification]` step that judges a value written by an
                 earlier action (save, submit, generate) — on the same page or another, after a
                 reopen, reload or navigation — needs `{TC_ID}-step{N}-values_{RUNTAG}.txt` next
                 to its screenshot. Write it **at capture time** with the file-write tool, as
                 plain text: one capture time (`date -u`), the URL with its HTTP status, and each
                 checked field as `field = value`. Never rebuild it after the run. If a tool
                 returns JSON (`browser.evaluate` with a filename), save it as `.json` next to the
                 values file. The screenshot must show the checked field (scroll or take a
                 full-page capture)."
            4. executor SKILL.md — new bullet after :241:
              "- **Annotating the page before a screenshot.** Allowed only: (a) a CSS outline on
                 existing elements (`routing.md` → *Question screenshot*); (b) a label whose own
                 text says 'added by QA', which covers no application content. The caption says
                 so. Never change application text or values, and never touch a field holding a
                 credential."
            5. executor SKILL.md:199-203 — append:
              "A record-only clause covers only the point its question names. Every other judged
                 clause in the same step (a count, a value, an AC sentence) is still judged, and a
                 recorded detail never turns a judged FAIL into a PASS."
            6. executor template.md after line 95 — new section:
              "## Operator notes (not product behaviour)
               {{errors or deviations caused by the tester or a helper — wrong URL, unfilled
                 placeholder, a retried step — each with the time and what it changed. "None"
                 when empty}}"
            7. providers/playwright.md:87 —
              before: "Name each file `{TC_ID}-step{N}-BriefSummary_[pass|fail].png`."
              after:  "Name each file per `stlc-manual-executor` Step 2d."
              Add capability rows (and `browser.run_script` to mcp-tools.md §2 browser list):
              "| `browser.run_script` | `browser_run_code_unsafe` | Runs a script file. Its
                 `filename` must be under the project root or `playwright-log/` — a scratchpad path
                 is refused. Put helpers in `playwright-log/helpers/{KEY}/` (throwaway, never
                 evidence). Never pass a credential |"
              and a Pitfall: "`browser_evaluate` with `filename` writes the result as JSON
                 (strings quoted, `\n` escaped). It is not a plain-text values file."
            8. agents/stlc-worker.md:48-51 — replace the last sentence with "Name evidence per
              `stlc-manual-executor` Step 2d. Helper scripts go in `playwright-log/helpers/{KEY}/`,
              never in the evidence folder." (Remove the duplicate suffix list.)
            9. pipeline routing.md:220 and checklists.md:88 — `{KEY}_Q-00N_highlighted.png` →
              `{KEY}_Q-00N_highlighted_{RUNTAG}.png` (the newest one); the "skip when that file
              already exists" rule at executor :241 reads "skip when one exists for this question".
 CHECK      R3 3.4 gets "file names follow Step 2d (RUNTAG, suffix); no script or non-evidence
            file in the evidence folder". 3.5a gets "written at capture time, plain text; the
            image shows the field". New 3.11: "Every page annotation is an outline, or a label
            that says 'added by QA', mentioned in the caption — Minor". 3.3 already covers 7g;
            add "a record-only clause never excuses a judged clause in the same step".
 RECORDS    AP-2545: 28 values/network files rebuilt from JSON (F-2; results stand). AP-2536
            004 step 5: capture time is a window. The AP-2504 separator `-Nov23_pass` is
            cosmetic. AP-2560 execution log: the 500 note was moved by R3 F-1; check that it is
            under the new section if re-written. No re-runs are needed. All results were
            confirmed by reviewers.
 GOLDEN     executor SKILL.md 404 lines ❌ (> 150, predates 11-15)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 8. Next Move blocks write `.session-state.md`, which stlc-worker forbids

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: stage skills tell a subagent to write the session state that its agent
 definition forbids
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.147/150. Same as 11-15 proposal 10 (unapplied).
 CAUSES     conflict — agents/stlc-worker.md:61-62 and qa-agent SKILL.md:112 ("Agents never …
              write .session-state.md") vs Next Move in executor SKILL.md:384, pipeline
              SKILL.md:94 and :144, test-reporter :120, bug-reporter :180, analyst :162,
              plan-designer :260, testcase-designer :403, testcase-reviewer :131,
              ticket-updater :221
            conflict — ticket-scope.md:74-75 "Set `active_spec_id` in `.session-state.md`" (no
              exception)
            stale    — scaffold-skill SKILL.md:53, create.md:111-113 and checklist.md:46-47 require
              the write in every STLC skill. Only stlc-test-automator :135 and stlc-qa-reviewer
              :72 already carry the exception.
 FIX        1. ticket-scope.md:74-75 (source of truth) —
              before: "- Set `active_spec_id` in `qa-artifacts/.session-state.md` to `{KEY}` and
                record every path written under `artifacts:`."
              after:  "- Set `active_spec_id` in `qa-artifacts/.session-state.md` to `{KEY}` and
                record every path written under `artifacts:` — **except inside a subagent**
                (`stlc-worker`, `qa-reviewer`, `qa-automator`): there, never write
                `.session-state.md`; the orchestrator writes it once."
            2. In each of the 10 Next Move lines listed above —
              before: "Before printing this block, update `qa-artifacts/.session-state.md`:"
              after:  "Before printing this block, update `qa-artifacts/.session-state.md`
                (skip inside a subagent — ticket-scope.md §4):"
              pipeline SKILL.md:94 — "update `qa-artifacts/.session-state.md`" → "update
                `qa-artifacts/.session-state.md` (skip inside a subagent)".
            3. scaffold-skill create.md:113 and checklist.md:47 — the same wording, so new skills
              carry it; SKILL.md:53 — "`## Next Move` block that writes
              `qa-artifacts/.session-state.md` (skipped inside a subagent)".
 CHECK      scaffold-skill checklist.md item: "Next Move write carries the subagent skip".
            Grep: every "update `qa-artifacts/.session-state.md`" line contains "subagent".
 RECORDS    Check whether any 11-23 worker wrote `.session-state.md`
            (`git diff qa-artifacts/.session-state.md`). None was reported.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 9. Test-case design: negative-case data, document fingerprints, record-and-accept

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: R2 approved cases whose set-up could fail for an unintended reason, and
 checks of document content built from guessed markers
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.181/184, l.183/186. Batch 11-19 l.102, l.283, l.285, l.286.
            AP-2567 005/007/009: the vehicles lacked kilometers/price, so the Vehicle step
            failed for a reason the case did not intend. R3 REWORK called this a test-design
            gap (AP-2567_review.md l.158-168). AP2496_007: the fingerprint markers came from
            modal input values, were prescribed by R2 round 1 F-1, and were approved in
            round 2 without any PDF check. AP2496_004/005 accepted a raw `/Type /Page` count
            (5 for a 3-page PDF) (AP-2496_review.md l.270-271). AP2496_001 step 3 and
            AP2496_010 step 4 asserted observed values under "record-and-accept"
            (AP-2496_review.md l.198).
 CAUSES     no-check — checklists.md §2 (:41-49) has no item that a negative case's set-up
              leaves only the intended section invalid; 2.7 (:49) checks only the data source
            missing  — the testcase-designer has no rule that text or page checks in a
              generated document use values observed in a real document, nor how to count pages
            conflict — testcase-designer SKILL.md:131-135 "When the analysis already holds the
              observed value, assert that value" vs the next sentence "The step fails only on an
              objective fault, or where the ticket's AC text states a different result" (and
              checklists.md:47, 2.5)
 FIX        1. testcase-designer SKILL.md:131-135 —
              before: "When the analysis already holds the observed value, assert that value. The
                step fails only on an objective fault, or where the ticket's AC text states a
                different result (the AC wins)."
              after:  "When the analysis already holds the observed value, write it into the step
                as the value recorded on <date>. A different value today is recorded and noted for
                the test report, not failed. The step fails only on an objective fault, or where
                the ticket's AC text states a different result (the AC wins)."
            2. testcase-designer SKILL.md — two rules in the data/design rules (near :168):
              "- **Negative cases change one thing.** A case that judges one invalid section
                 builds every other section complete, against the build's known required fields
                 (`domain`, the latest execution log). Name that source in the Test Data row."
              "- **Generated documents.** A check of text inside a PDF or email uses markers seen in
                 a real generated document (cite the evidence file), never only the typed input
                 values. Count pages with a viewer or a text-extraction page count, never raw
                 `/Type /Page` objects."
            3. checklists.md §2 — new items:
              "| 2.8 | A negative case leaves only the intended section invalid; every other section
                is complete against a cited required-field source | Major |"
              "| 2.9 | Document-content checks use markers from a real generated document (cited)
                and a verified page-count method | Major |"
 CHECK      R2 2.8 and 2.9.
 RECORDS    AP-2519 description carries "5 and 6 pages", taken from the raw `/Type /Page` count
            of 2026-11-02. It needs a Jira edit (QA decision). AP2496_007 markers: re-derive
            them from a real PDF at the next s3. AP-2567: already corrected by R3 rework.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 10. Credentials printed into agent transcripts

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: the rules say "never print", but they give no way to find the env section
 or to check artifacts without printing, and the fill tool echoes values
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-19 l.142, l.153, l.213: four agents printed env password lines or values
            (AP-2518 R2 reviewer, AP-2535 worker, AP-2518 R4 reviewer, AP-2553 R3 reviewer),
            mostly while "locating env credential lines". Batch 11-23 l.91/94 (offset taken
            from an AP-2410 review note), l.92/95 (`browser_fill_form` result echoes the typed
            password). That makes five incidents. Batch 11-19 l.160:
            `qa-artifacts/base-test/test-centralized.md` line 11 holds a shared-account password,
            committed since 22fa313 and still present (checked by count, value not printed).
 CAUSES     vague    — agents/stlc-worker.md:34-35 "only the lines of the environment's section
              (offset/limit) — never grep, cat or print the env file" gives no way to find
              those lines without reading the file
            vague    — agents/qa-reviewer.md:46-47 "no credential value appears in any of the
              ticket's artifacts (compare without printing)" gives no recipe. Reviewers grepped
              the env file to get the value.
            missing  — mcp-tools.md §5 (:136-150), the credential policy, has no handling rule
              for transcripts; providers/playwright.md has no warning that `browser_type` /
              `browser_fill_form` echo the typed value in their "Ran Playwright code" result
 FIX        1. mcp-tools.md §5 — add after line 150 (single source of truth):
              "**Handling rules (every agent).**
               - Find the environment section by heading only:
                 `grep -n '^## ' <env file>` prints headings and line numbers, no values. Then
                 Read with that offset and limit.
               - Check artifacts for a credential without printing it: run
                 `tools/qa/check-no-credentials.sh <paths>`, which reads the values itself and
                 prints only file names and counts. Never grep for a value you typed.
               - Tool results that echo typed text (the browser adapter names them) stay in the
                 transcript. Never copy a tool result into an artifact.
               - A credential found in a tracked file is reported to the QA, never 'fixed' by
                 rewriting git history."
              (`tools/qa/check-no-credentials.sh` is a new helper, about 15 lines. It is part of
              this proposal and needs the QA's approval like any other change.)
            2. agents/stlc-worker.md:34-35 and agents/qa-reviewer.md:46-47, :54-55 — replace the
              how-to text with "Follow `mcp-tools.md` §5 → *Handling rules*."
            3. providers/playwright.md — Pitfall: "`browser_type` and `browser_fill_form` echo the
              typed value in their result. To mask it, start the server with
              `--secrets <dotenv file>` (confirm with `npx @playwright/mcp@latest --help` that the
              installed version supports it), then type the secret's name. Until then, log in
              with one `browser_type` per credential field and never quote the result."
 CHECK      R1–R5 "All" item: the reviewer runs the helper and records "credential check:
            0 hits (helper)". There must be no env grep in any review record.
 RECORDS    test-centralized.md:11 is on GitHub main. Rotating the shared Dev password and
            removing the line are the QA's decision. Transcripts of the five agents are session
            logs; nothing was written to artifacts (reported by each).
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 11. Jira adapter: no user lookup; no draft mode when writes are denied

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: a contract capability is missing from the Jira adapter, and a denied tracker
 write has no harness rule
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.109/112 (a mention check needed ad-hoc REST). Batch 11-19 l.291-292
            and 11-23 l.9, l.46 (D-2), l.56-57: the AP-2496 s7 comment was denied three times
            ("Unsanctioned Communication", "Destructive or Unwanted Actions", "Undermining
            Oversight"). The orchestrator invented "draft mode" (D-2). Every s7 of the 11-23
            batch ended as drafts.
 CAUSES     missing  — mcp-tools.md:68 lists `tracker.resolve_user`, and
              tracker-manage-child-ticket SKILL.md:153 and :231 require it, but the
              providers/jira.md capability map (:41-62) has no row (not even "Unsupported"),
              against the adapter contract
            missing  — pipeline routing.md §5 (:391-399) covers "A tracker write fails" but not a
              write **denied by the permission check**; agents/stlc-worker.md:38 covers only a
              denied credential read. qa-agent has no draft-mode rule, path or closing-report
              list.
 FIX        1. providers/jira.md capability map, after line 59:
              "| `tracker.resolve_user` | **REST** — `GET $SITE/rest/api/3/user/search?query=<name>`
                (same `.env` helper as `tracker.get_history`) | Returns `accountId` and
                `displayName`. Use the accountId in `[~accountid:…]` mentions. More than one
                match → stop and name them. Never guess |"
            2. pipeline routing.md §5 table, after line 399:
              "| A tracker write is **denied by the session permission check** | Do not retry
                by another route. Write the exact payload as a draft (comment or bug body at the
                comment-draft path, ticket-scope §3), with a header `JIRA ACTION: <capability>
                <ticket> <args>` per action in apply order. Mark the action `drafted`, not
                applied. Continue the run. Report `jira_status` as read back |"
            3. qa-agent SKILL.md Rules (after :112) — "**Draft mode.** After the first tracker
              write denied by the permission check, every later tracker write in the batch is
              written as a draft (pipeline routing §5) without attempting the post. The closing
              report lists every draft in apply order."
 CHECK      R4 4.8 (new): "In draft mode, every planned action has a draft with a JIRA ACTION
            header; none is claimed as applied — Major".
 RECORDS    Drafts awaiting the QA's post (11-23 batch, plus AP-2496 from 11-19), all under
            `qa-artifacts/5-testing-report/comments/`: AP-2496, AP-2428 (6 drafts), AP-2504,
            AP-2535 (+AP-2512), AP-2536 (+AP-2539), AP-2543, AP-2544 (3 bugs), AP-2545 (4 bugs
            + AP-2555), AP-2546 (+AP-2554, Q-012 on AP-2505), AP-2550 (BUG-001, then move to
            Ready for release / Ken Nguyen), AP-2551, AP-2559, AP-2560, AP-2562, AP-2567. Jira
            still shows every ticket unchanged (QC).
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 12. Orchestrator brief vs §4.1; SKIPPED in a bug re-test; comment-draft path

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: three outcome-comment rules disagree between the orchestrator, checklist,
 routing and templates
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-23 l.150/153 and l.152/155: the brief said "list all 8 cases", and the
            worker listed 001–007 one per line under a range (AP-2551_review.md l.147, l.152).
            Batch 11-19 l.109 and l.154: AP-2518's two retired SKIPPED cases had no place in
            §3.2 or §4.2 (AP-2518_review.md l.13, l.29, l.92). Batch 11-19 l.123 and l.273:
            comment drafts went to `5-testing-report/comments/` under four name patterns
            (`comment_AP-2518_…`, `AP-2543_comment_…`, `AP-2543_story-comment_…`,
            `AP-2512_comment-2535_…`).
 CAUSES     stale    — checklists.md:87 (4.5) "The story comment lists every test case with its
              status and bug" predates template.md:137-139 (failed/blocked one per line, passed
              as ranges). The orchestrator echoed 4.5.
            missing  — qa-agent routing.md:156-160 does not stop briefs from restating a
              template's shape
            missing  — routing.md:348-353 (§3.2) "All PASS / Any FAIL or BLOCKED" and
              template.md:163 (Status PASS/FAIL/BLOCKED) do not say how SKIPPED counts
            conflict — tracker-manage-child-ticket template.md:160
              `qa-artifacts/4-execution-results/comment_<ticket_ref>_<YYYY-MM-DD>.md` vs batch
              practice `qa-artifacts/5-testing-report/comments/`; ticket-scope.md §3 (:40-60)
              lists neither; no rule says s6 writes the s7 draft (11-15 proposal 7)
 FIX        1. checklists.md:87 —
              before: "| 4.5 | The story comment lists every test case with its status and bug | Major |"
              after:  "| 4.5 | The story comment follows template §4.1: every failed or blocked
                case on its own line with its bug or question, every passed case in the
                *Passed:* ranges, so every case appears exactly once | Major |"
            2. qa-agent routing.md:156 — see group 1 fix 6 (briefs never restate a shape rule).
            3. pipeline routing.md:348-353 — add below the table: "`SKIPPED` cases (retired, or
              no usable data) are left out. 'All PASS' means every case that ran passed, and
              at least one ran. If none ran, there is no action; list the bug under *Left
              behind*."
            4. pipeline template.md:163 — "|{{PASS / FAIL / BLOCKED}}|" →
              "|{{PASS / FAIL / BLOCKED / SKIPPED — Retired: <reason>}}|"
            5. ticket-scope.md §3 — new row (single source of truth):
              "| Tracker comment / bug draft | `stlc-test-reporter` (s6) writes the outcome
                comment; `stlc-bug-reporter` (s5) the bug bodies; `stlc-ticket-pipeline` the
                Gate A comment | `qa-artifacts/5-testing-report/comments/{KEY}_{kind}_{DATE}.md`
                — `{kind}` = `story-comment`, `bug-retest`, `questions`, `newbug-NNN`, or
                `on-<OTHER KEY>` for a comment on another ticket; s7 posts it unchanged |"
            6. tracker-manage-child-ticket template.md:160 — replace the path with "the
              *Tracker comment / bug draft* row of `../ticket-scope.md` §3; outside ticket scope,
              `qa-artifacts/5-testing-report/comments/comment_<ticket_ref>_<YYYY-MM-DD>.md`".
 CHECK      4.5 as rewritten. R4 4.8 (group 11) checks that the draft exists at the ticket-scope
            path before s7.
 RECORDS    AP-2551 draft was already fixed (ranges). AP-2518 re-test comment (posted?
            `comment_AP-2518_2026-11-19.md`) omits retired 005/006: optional follow-up. The
            existing comment drafts keep their names. Rename them only if the QA wants it;
            s7 reads them by the paths in each run state.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 13. Analyst Impact test: no row for a test-data or environment-safety question

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 HARNESS DEFECT: the Impact of a "running this test could cause real harm" question rests on
 "when torn, choose the higher"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 EVIDENCE   Batch 11-19 l.135. AP-2536 Q-007: saving would email an external mailbox
            (AP-2536_review.md l.34). AP-2543 Q-001 (a void could cancel real coverage) needed
            the same reasoning (AP-2543_review.md l.101).
 CAUSES     missing  — analyst SKILL.md:59-61. The three tests ask only whether an expected
              result can be written. :105-108 "When torn … choose the higher" was the only
              basis.
 FIX        1. analyst SKILL.md:58 — insert a first row in the test table:
              "| 0 | Would running the step without the answer risk an effect outside the test
                environment that cannot be undone (a real email, payment, contract or coverage
                change)? | **Blocking** for the steps that cause it; the rest of the ticket runs |"
 CHECK      R1 1.3 already checks that each question has an Impact. Add "a safety question is
            Blocking under test 0".
 RECORDS    None. AP-2536 Q-007 and AP-2543 Q-001 are already Blocking.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 14. Lines that are not harness defects

| Line | What | Classification |
|---|---|---|
| 11-23 l.178 | "orchestrator correction: AP-2496 did not hit AP-2512 today (my 14:xx note was wrong)" | Orchestrator log error. The l.176 note ("affects AP-2535/AP-2428/AP-2496 outcomes") is wrong for AP-2496. Record only. |
| 11-19 l.182, l.271 | ORCHESTRATOR ERROR: Ken's comment listed as a ruling; linked High bugs taken from old bug-report text | Brief errors. Group 1 fix 6 (briefs carry no ruling or shape) and routing §4 "never trust an agent's word over the disk" cover them. |
| 11-23 l.109 | Reviewer timestamps run ahead of the real clock | 11-15 proposal 11, still unapplied (§15) |
| 11-23 l.160 | Shared `QuoteCancelProductFlow.addFinancing()` locator broken on Dev | Automation maintenance item, not caused by skill text (AP-2550_review.md l.308). The AP-2493 spec will fail until it is fixed. |

---

## 15. Open proposals from 2026-11-15 that recurred in these batches

| 11-15 # | Proposal | Recurred as |
|---|---|---|
| 1 | Run token in evidence names | Group 7b (the batch invented `_Nov23` without a written rule) |
| 4 / D1 | `not_developers` as an answer filter | Group 1 |
| 5, 8 / D2 | Later Story supersedes; two Stories disagree | Group 2 |
| 6 | Reporter pass-rate formula and bands | Group 3 |
| 7 | s6 writes the s7 comment draft | Group 12 |
| 10 | Next Move `.session-state.md` | Group 8 |
| 11 | Reviewer timestamps from `date -u` | §14 |

Proposals 2, 3 and 9 of 2026-11-15 did not recur but are still open.

---

## 16. GOLDEN checklist (Step D3), producing skills only

| Skill | Result |
|---|---|
| stlc-manual-executor | ❌ SKILL.md 404 lines (> 150) · ❌ Next Move has no subagent skip · ⚠ naming rule repeated in the adapter and the worker |
| stlc-testcase-designer | ❌ SKILL.md 422 lines · ❌ Next Move has no skip |
| stlc-requirements-analyst | ❌ SKILL.md 180 lines · ❌ Next Move has no skip |
| stlc-test-reporter | ✅ 139 lines · ❌ Next Move has no skip · ❌ verdict rule conflicts with Gate D |
| stlc-ticket-pipeline | ✅ 163 lines (routing and template are support files) · ❌ Next Move has no skip |
| stlc-qa-reviewer | ✅ · ❌ checklists 3.9 reversed, 4.5 stale |
| agents/stlc-worker.md | ⚠ names provider tools (`browser_run_code_unsafe`, `browser_type`) where CLAUDE.md says skills name capabilities |
| providers/jira.md | ❌ contract capability `tracker.resolve_user` missing |

**Totals:** 14 groups. 13 carry fixes, and group 14 needs none. Group 8 alone touches 13
files with a one-line skip. One new helper script is proposed (group 10). Decisions D1–D5 are
needed first, and D6 is outside this audit.
