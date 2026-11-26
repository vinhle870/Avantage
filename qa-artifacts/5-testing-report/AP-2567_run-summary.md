# Run Summary — AP-2567: Quote checkout : Add a step wizard
Updated: 2026-11-24T03:39:00Z · Run folder: no-sprint · Stages run: file-bugs → update-ticket (after R3 round 2 and R4 round 1 APPROVE) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2567: Quote checkout : Add a step wizard
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 9 REQ · 4 High risks · 19 questions (3 Blocking Open; Q-018, Q-019 Judgement Open)
 Test cases   : 15 designed (3 BLOCKED at design) · 10 proposed by review (1 High, folded into AP2567_015)
 Execution    : 12 PASS · 0 FAIL · 3 BLOCKED (Environment: Dev; recount after the R3 re-run)
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug (Gate C skipped — no FAIL)
 Corrected    : 5 test cases rewritten (R3 round 1 REWORK, test-design gap) · 0 retired · re-run 5/5 PASS
 Verdict      : FAIL (Not Ready — 80.0% < 90%; Q-001, Q-002, Q-003 Blocking and open)
 Tickets      : AP-2567 unchanged (QC, Vinh Le - QC — re-read 03:37:27Z) · 0 bugs updated · story comment drafted, not posted (draft mode)
 Stopped at   : complete — update-ticket done (draft only; session permission check denies Jira posts)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2567 FAIL (Not Ready) — 12 of 15 test cases passed on Dev, missing the 90% threshold. No bug was filed. The ticket comment was not posted: it is a draft only, because the session permission check denies Jira posts, and the JIRA ACTION header lists what to post.

**What passed**
- **Entering the check-out:** on a complete quote, the header "Generate Contract" opens the Summary directly (step 4 current). On incomplete quotes it opens the step with the problem: Vehicle, Client or Products. No refused click created a contract.
- **Saving a step:** the vehicle VIN, the client and the roadside stock number and in-service date are saved exactly as typed, with "Vehicle saved", "Client saved" and "Roadside Protection saved". Empty required fields are refused with "This value should not be blank.", and nothing is stored.
- **Generating:** one Summary "Generate Contract" issued every contract (Esthetic `PNA-0000000061`, AutoShield #2850, which carries STK2567015 and 2022-06-01) and returned to the quote details.
- **Wizard:** four steps 1–4 (Vehicle · Client · Products · Summary), with the page's step marked current.

**Failures**
- None.
- The first run's AP2567_005, _007, _009 and _012 FAILs were replaced. R3 round 1 found them to be a test-design gap: a set-up vehicle without kilometers and price, and an arrival-error expectation taken from an image. The cases were corrected and re-run, and all passed. The recount is in the execution log.

**Decisions made**
- Gate A (rule A2, by reviewer, 2026-11-19): Q-001 – Q-003 posted in comment 19601. They are still unanswered at 2026-11-24T03:32Z.
- Gate B (rule B2, by reviewer): Pass 2 #1 folded into AP2567_015. It passed.
- Gate C, rounds 1 and 2:
  - R3 round 1 REWORK: the cases were corrected and re-run, with Q-018 and Q-019 added.
  - R3 round 2 APPROVE (0/0/1): Gate C skipped because there is no FAIL. No bug was filed, linked or dismissed. correct-cases was skipped, because there was no C1 decision.
- Gate D (rule §3.1, R4 round 1 APPROVE 0/0/3) — decided, draft only (the session permission check denies Jira posts): AP-2567 stays in QC with the assignee unchanged (Vinh Le - QC; re-read 2026-11-24T03:37:27Z). No bug and no automation: 80.0% < 90%, and Q-001, Q-002 and Q-003 are Blocking and open.
- Story comment drafted, not posted:
  - It refers to Q-001 – Q-003 as asked in comment 19601 (attachments 14516–14518).
  - It asks Q-018 and Q-019 with two new images to upload.
  - It mentions only Nicolas-Eric Tain, to whom 19601 was addressed; he is also the reporter.
  - R4 kept the question lines and had the Q-001 – Q-003 image lines removed, because those images are already in comment 19601. The *Next:* line now reads: "Stays in QC — re-test after Q-001, Q-002 and Q-003 are answered (and Q-018 / Q-019 if the answer changes a step)."
  - Upload only `AP-2567_Q-018_highlighted.png` and `AP-2567_Q-019_highlighted.png`; the read-back expects 1 mention and 2 images.

**Left behind**
- Test data on Dev: vehicles 1507–1523 and quotes 7069–7085. Contracts exist only on quote 7080: Esthetic `PNA-0000000061` and AutoShield #2850 (RHTWQ-2850). Quote 7080 also has a Financing card. Nothing was voided or cancelled.
- Observations that are not failures (record-only; see the bug report):
  - Vehicle step raw text keys (under Q-018).
  - The Client step ticks Vehicle as done.
  - The "quote could not be refreshed" banner.
  - The AutoShield Effective Date is in UTC.
  - Errors show only after Next, not on arrival (Q-019).
  - AP-2512: not reproduced on the check-out path; fix not confirmed.
- Knowledge files added or changed:
  - `domain`: qa-docs/quote-creation.md gained the AP-2567 Dev section and the re-run line.
  - `test-data`: base-test/test-centralized.md gained two Dev record lines.
- Question images: `AP-2567_Q-018_highlighted.png` (from the first-run 005 screenshot) and `AP-2567_Q-019_highlighted.png` (from the 012 re-run screenshot), with red boxes, in the AP-2567 screenshot folder.

**Files**
- [AP-2567_test-report.md](AP-2567_test-report.md)
- [AP-2567_bug-report.md](AP-2567_bug-report.md)
- [story comment draft](comments/AP-2567_story-comment_2026-11-23.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2567_2026-11-23.md)
- [run state](../.pipeline/AP-2567.md)

## Automation
Not run yet.
