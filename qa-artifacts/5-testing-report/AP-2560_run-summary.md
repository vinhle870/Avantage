# Run Summary — AP-2560: Quote checkout: Update client card UX
Updated: 2026-11-24T02:40:33Z · Run folder: no-sprint · Stages run: update-ticket (draft only; file-bugs → report earlier on 2026-11-24, execute on 2026-11-23; correct-cases skipped) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2560: Quote checkout: Update client card UX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 4 REQ · 1 High risk
 Test cases   : 11 designed (1 BLOCKED by Q-001 at design) · 6 proposed by review, none promoted
 Execution    : 8 PASS · 0 FAIL · 3 BLOCKED  (Environment: Dev)
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS
 Verdict      : FAIL — Not Ready (72.7%, 8 of 11; needs 90%)
 Tickets      : AP-2560 unchanged (QC, assignee Vinh Le - QC) — story comment drafted, not posted (draft only) · 0 bugs updated
 Stopped at   : complete (update-ticket done as a draft — nothing posted)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2560 FAIL — 8 of 11 test cases passed on Dev (72.7%), missing the 90% threshold. 0 bugs filed. Ticket comment not posted, because this run is draft only (the session permission check denies Jira posts); the comment is ready in the draft file.

**What passed**
- Client errors inside the Client card (REQ-001): on a quote with no client, the check-out's Client card lists one "This value should not be blank." message under each of the nine missing fields, and a quote with a complete client shows none.
- Errors only in the Client card (REQ-002): no client error appears in any other card or in a page alert.
- Shorter client form (REQ-003, apart from where it opens): the check-out's client form has 14 inputs, fewer than the 16 of the full client form, and none that the full form lacks.
- Save and re-check (REQ-004): saving shows "Client saved", the client messages disappear, an error still on the quote (an empty VIN) is still shown, and every value is kept after a reload. A save without an email is refused inside the form and loses nothing.
- No contract was made on any quote.

**Failures**
- None.

**Decisions made**
- Gate B (by the reviewer, rule B3): all 11 cases were run as written, nothing promoted.
- Gate C (by the reviewer, R3 round 1 APPROVE): skipped, because the log has no failure. Nothing was filed, linked or dismissed, and correct-cases did not run. The reviewer's four minor findings were applied before the reports. The log's operator note now sits in its own section and the delivery-date note no longer names another ticket's bug. The AP2560_002 reason now reads "the pre-condition cannot be created; Work phone is required". Re-design notes for AP2560_002 and AP2560_006 wait in the run state until Q-001 is answered.
- AP2560_006 and AP2560_007 stay BLOCKED by Q-001 (comment 19599, no reply on 2026-11-24). AP2560_002 is BLOCKED because a client missing only the work phone cannot be created: both client forms require that field.
- Gate D (by the reviewer, R4 round 1 APPROVE; rules, draft only): AP-2560 stays in QC with its assignee unchanged, because the pass rate is 72.7% (below 90%) and the Blocking question Q-001 is unanswered. No automation follows. One draft is waiting to be posted: the story comment, which tags the reporter Nicolas-Eric Tain and Minh Lưu and refers to Q-001 as already asked. It reuses the screenshot already on the ticket (attachment 14514), so nothing needs uploading. A read-only check at 2026-11-24T02:40:33Z showed AP-2560 in QC, assigned to Vinh Le - QC.
- The reviewer's R4 note was applied: the run state now has a single Warnings list, and its AP2560_002 warning matches the corrected reason.

**Left behind**
- Test data on Dev: vehicles 1491–1500 and quotes 7053–7062, each with an Extended warranty and no contract. Clients are saved on quotes 7055, 7056, 7059, 7060 and 7061. Vehicle 1498 has no VIN and no price on purpose.
- Observations that are not failures (listed in the bug report, not filed):
  - The check-out's Vehicle step shows raw text keys such as `vehicle.vehicle.priceThis value should not be blank.`. This is passed to AP-2567's run.
  - Clients saved from the check-out have the FORM-L25 consent unticked, because that form has no consent box.
  - The default delivery date is the local date of creation (Nov 23, 2026, created 21:09–21:25 Montréal).
- Knowledge files added or changed: `test-data` (base-test/test-centralized.md), the AP-2560 s4 records, Dev, 2026-11-23; `domain` (qa-docs/quote-creation.md), "the check-out Client step and client errors", Dev, 2026-11-23.

**Files**
- [AP-2560_test-report.md](AP-2560_test-report.md)
- [AP-2560_bug-report.md](AP-2560_bug-report.md)
- [story comment draft](comments/AP-2560_story-comment_2026-11-23.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md)
- [run state](../.pipeline/AP-2560.md)

## Automation
Not run yet.
