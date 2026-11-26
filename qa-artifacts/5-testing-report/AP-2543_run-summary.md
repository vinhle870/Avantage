# Run Summary — AP-2543: Voiding a quote's Roadside protection
Updated: 2026-11-23T14:07:57Z · Run folder: no-sprint · Stages run: update-ticket (draft only; execute → report earlier today) · Run status: complete (draft only)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PIPELINE — AP-2543: Voiding a quote's Roadside protection
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Requirements : 6 REQ · 1 High risk
 Test cases   : 9 designed (3 BLOCKED by Q-001) · 8 proposed by review (none promoted)
 Execution    : 5 PASS · 0 FAIL · 4 BLOCKED
 Bugs         : 0 filed · 0 linked to existing · 0 not a bug
 Corrected    : 0 test cases rewritten · 0 retired · re-run 0/0 PASS (correct-cases skipped — no C1)
 Verdict      : FAIL — Not Ready (55.6%, 5 of 9; no defect found — the void is untested)
 Tickets      : AP-2543 unchanged (QC, assigned to Ken Nguyen — read back 14:07Z) · one story comment drafted, not posted · 0 bugs updated
 Stopped at   : complete — update-ticket done as a draft (no Jira write: session permission check denies Jira posts)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Result:** AP-2543 FAIL — Not Ready — 5 of 9 test cases passed on Dev (55.6%), missing the 90% threshold. No defect was found; the void itself is untested because Q-001 (Blocking) is open. 0 bugs filed. Ticket comment not posted, because the session permission check denies Jira posts: one draft waits for the QA, `comments/AP-2543_story-comment_2026-11-23.md`.

**What passed**
- Contract link (AP2543_001): the Roadside contract number on the quote page is a red link with an external-link icon. It opens that contract's page in the same tab.
- Contract page (AP2543_002): it is titled "Roadside protection contract" word for word. An open contract offers an enabled "Cancel" and has no badge or cancellation info.
- Wrong addresses (AP2543_003): a contract under the wrong quote, or an unknown contract id, gets a "page not found" page (HTTP 404), not an error page.
- Confirmation modal (AP2543_005, AP2543_009): "Cancel" opens "Cancel contract — Are you sure you want to cancel this contract?" with "Submit" and "No". Leaving it by "No", Escape or a click outside sends nothing, and the contract stays open.

**Failures**
- None. No case failed, and no bug was filed or linked.
- AP2543_004 is BLOCKED by two things. First, test data is not on Dev (Q-004): all 19 Roadside contracts read OPEN_SUBMITTED. Second, the only other status QA can make, `CANCELED_VOID`, needs a void, which is Q-001. It is re-run with AP2543_006's voided contract once Q-001 is settled (R3 F-1).
- AP2543_006, 007 and 008 are BLOCKED by Q-001. No "Submit" may be pressed on Dev until Minh Lưu or Nicolas-Eric Tain confirms that a void from Dev reaches only the AutoShield test server.

**Decisions made**
- Gate A (rule A2, by reviewer R1 2026-11-23): Q-001 stays Blocking and Open, and no "Submit" is pressed on Dev. Re-checked in Jira read-only at 13:43Z and again at 14:00Z: there is no comment after 19606.
- Gate B (rule B3, by reviewer R2 round 2, 2026-11-19): the 9 cases were executed with no promotion.
- Gate C (by reviewer R3 round 1, APPROVE 0/0/3): skipped, because there is no FAIL. Nothing was filed, and correct-cases did not run. The two out-of-scope observations are recorded only, with a duplicate search on 2026-11-23 that found no open bug.
- R4 round 1 (REWORK 0/1/2) applied at s6: F-1 Q-004 screenshot replaced and re-captioned; F-2 Q-001 merged into the story comment, follow-up draft superseded; F-3 the report now says Q-001 "has a reply (comment 19606), but it reads two ways and has not been confirmed by the developer or the reporter, so it stays open". Verdict, pass rate, outcome plan and bug report unchanged.
- Gate D (rule §3.1, decided by qa-reviewer R4 round 2, APPROVE 0/0/0) — decided, draft only (session permission check denies Jira posts). AP-2543 was re-read read-only at 14:07:57Z: still QC, assigned to Ken Nguyen, newest comment 19606. Ken Nguyen's account id 5ae11c42b076312e0e25c600 resolves (read-only user lookup: active), as recorded in the draft's header. Details of the plan:
- Gate D plan (approved at R4 round 2; rule §3.1, automatic in the registry but draft mode in this batch):
  - AP-2543 stays in QC, and its assignee stays Ken Nguyen. The pass rate of 55.6% is below 90%, and Q-001 (Blocking) is Open.
  - There is one comment to post: the story comment draft lists all 9 cases and tags Minh Lưu, Nicolas-Eric Tain (the reporter, confirmed in Jira) and Ken Nguyen.
  - Its Questions block carries Q-001 (Blocking; "*No screenshot yet:*" because it is about the environment set-up), Q-002 and Q-004. Q-002 and Q-004 have highlighted screenshots; the Q-004 image is now contract 2697's page with Status Code OPEN_SUBMITTED outlined (R4 F-1).
  - The earlier Q-001 follow-up draft is marked superseded and must not be posted (R4 F-2).
  - There is no automation (s8), because the automation gate needs at least 90%.
- R3 F-3 (refresh the Execution Contexts) is recorded in the run state for the next design pass.

**Left behind**
- Test data on Dev: quotes 6942, 6944, 6945, 6946, 6947 and 6948 on vehicle 915. **Open** AutoShield contracts 2822, 2823, 2824, 2825 and 2826; quote 6947 has a product only. Nothing was voided.
- Observations that are not failures (record only, for the QA lead; duplicate search 2026-11-23: no open bug found):
  - Each generated contract's PDF is titled "Protection Hasards Routiers ILLIMITÉ", while the product is "PNEU + ROUE".
  - The quote page shows the delivery date one day early (Nov 22, 2026). The saved value, 2026-11-23, is stated in the execution log only.
  - The contract page keeps the AutoShield field list, not mock-up A2's layout (Q-002).
  - The 404 page is in French even with `?_locale=en`.
- Knowledge files added or changed: `qa-artifacts/qa-docs/quote-creation.md` (Dev section, 2026-11-23, AP-2543 s4) and `qa-artifacts/base-test/test-centralized.md` (Dev line, 2026-11-23). Both were written during execute.

**Files**
- [AP-2543_test-report.md](AP-2543_test-report.md)
- [AP-2543_bug-report.md](AP-2543_bug-report.md)
- [story comment draft — the one comment to post](comments/AP-2543_story-comment_2026-11-23.md) · [Q-001 follow-up draft — superseded, do not post](comments/AP-2543_comment_2026-11-23.md)
- [execution log](../4-execution-results/no-sprint/execution-log_AP-2543_2026-11-23.md)
- [run state](../.pipeline/AP-2543.md)

## Automation
Not run — the automation gate is not met (55.6% < 90%).
