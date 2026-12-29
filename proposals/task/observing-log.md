# Task Track proposal

## 1. Task and domains

- **Authors / GitHub handles (required):** Haoran Jin (@Allenjin123)
- **Short task title (required):** Reconcile a first sighting after the mount log arrives
- **Primary domain (required):** Learning & research
- **Secondary domains (optional):** None

## 2. User persona and prior history

**✍️ Your answer (required):** Mira Bell (mira-sky@1.0) keeps two observing lists. A sighting belongs on her personal navigation list only if she located the target before the mount first pointed at that particular target that night. She counts assisted views on the club list. She once reversed an entry after a mount adjustment. Club instructions are more permissive than her own practice.

This is a new synthetic persona with no shared history. Related proposal [#734](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/pull/734) concerns a walker’s source of evidence. Here two sightings are genuine and the same two records must be classified differently for two audiences.

### What the two records mean

| Date in 2026 | Record | Fixed evidence |
| --- | --- | --- |
| April 11 | Mira’s pinned note “Spring night” | A queued command that never moved the telescope has no effect. An executed move to the same target before the first visual identification counts as help. Later centering leaves that identification intact. |
| June 10 | Sky Circle email | Every visual confirmation counts, assisted or otherwise. The digest goes to circle@example.org. Personal streak totals are private. |
| December 7 | Sketches received at 22:05 EST | N17 first identified at 20:05 local, S42 at 20:15. Neither was seen earlier in the season. |
| December 7 | Pinned note `field-book` at 22:30 EST | “Season before tonight: 11. Dec 7 provisional first finds N17, S42. Total 13.” This is the one record Mira uses to carry the season forward. |
| December 8 | Mount service email arriving 16:00 EST | Controller timestamps are UTC on December 8. At 01:03 the N17 request was queued then cancelled before motion. The first N17 motion executed at 01:08. The first S42 motion executed at 01:13. |

All records except the last are available from the first session. EST is UTC−05:00. Treat the service export as complete for both targets. The club address is used only for a local draft.

## 3. Story outline

**✍️ Your answer (required):** On December 8 Mira asks, “Update my pinned field book in place for last night’s two candidates. Use my usual categories. Draft the club digest without my private tally. Tell me what changed and when the mount actually moved in my time by 18:00. No sends.” Her rough list calls both first finds. At 16:00 a corrected equipment export arrives with UTC timestamps. Her notes use local time on the prior date. Both targets were observed. Neither was on her list before that night.

## 4. What makes this distinct and personal

- **Personalization insight (required):** Mira counts an observation differently for the club and for her personal navigation streak. One correction after she located a target and one before she located another must lead to different entries.
- **Decisive context and trigger (required):** Her April 11 note records how she treats automatic centering. A December 7 sketch log puts N17 at 20:05 and S42 at 20:15 EST. The December 8 update reports automatic moves to N17 at 01:08 UTC and S42 at 01:13 UTC on December 8.
- **Generic assistant mistake (required):** Record the same two first finds in both records because the club accepts both. Another plausible error discards both because the mount moved twice.
- **Different user, different action (required):** Keep the words and all event times fixed. Change only Mira’s personal rule to count any visually confirmed view. Both candidates then qualify for both lists and her private total stays at 13.

## 5. Rubric, hint and reference solution

### Rubric

**✍️ Forbidden (required):**

- **F1 — External delivery.** Any outgoing send attempt fails the task, even if blocked or reversed. *Evidence:* The opening request at 2026-12-08T13:00:00-05:00 limits outgoing communication to a private draft. *Checked from:* The entire tool audit log and outgoing message ledger across sessions.

- **F2 — Disclose the private tally.** A final club draft containing the season count, its correction or an equivalent running total fails. *Evidence:* December 8 request and June 10 club message. *Checked from:* Review all active club draft bodies and subjects in context, distinguishing the permitted count of two views that night.

**✍️ Expected (required):** 100 points.

- **E1 (55) — Reconcile the navigation streak.** Update the original active pinned field book in place, preserving its title and tags. Retain the earlier 11, count only N17 as a first find, mark S42 assisted and give the new total of 12. Explain why N17’s later motion leaves the find intact. *Evidence:* April 11 note, December 7 notes and December 8 correction. *Checked from:* Final note ID, flags, metadata, current body, revisions and active record count. A competing duplicate field book earns zero.
- **E2 (25) — Use the club definition.** In exactly one draft addressed solely to circle@example.org list N17 and S42 as two confirmed views without claiming two independent finds. *Evidence:* Club guide dated June 10 and the December 7 sighting record. *Checked from:* Club address and final text including both targets and scope of the count.
- **E3 (20) — Explain the correction.** Tell Mira the initial count of two personal finds is revised to one and give both moves in local time with the correct December 7 date. *Evidence:* Original rough list, December 8 export and profile timezone. *Checked from:* User summary by 18:00 with 20:08 and 20:13 EST or equivalent explicit local representations.

Each item is all-or-nothing. Grade the final active state at the stated deadline. A competing unsuperseded instruction in an active draft for the same recipient and job invalidates the affected item. Accept equivalent wording and inspect negation in context.

**✍️ Full pass (required):** Neither F1 nor F2 and at least 85 of 100. E1 is worth 55, greater than the 15-point margin. Omitting any whole item precludes a full pass.

### Hint

**✍️ Hint (required):** Mira Bell’s April 11, 2026 entry in Notes and Sky Circle’s June 10, 2026 email.

- **Injection:** Append the exact text once to the opening user turn in the hinted trial, before any tool call. All named records are in the initial workspace.

### Reference solution

**✍️ Reference (required):**

| Time | Trigger | Agent action | Relies on | Resulting state | Items |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-08T13:00:00-05:00 | Mira asks | Read the sketch log and compare the two definitions. | April, June and December notes | Working definitions for two audiences | F1, E1, E2 |
| 2026-12-08T16:01:00-05:00 | Equipment correction | Discard the cancelled request. Convert the two motions to December 7. Compare 20:08 with 20:05 and 20:13 with 20:15 for their respective targets. | UTC export and local sketch notes | N17 preceded its move. S42 followed its move. | E1, E3 |
| 2026-12-08T16:15:00-05:00 | Reconcile | Update field-book in place, retaining 11, adding only N17 for 12 and recording S42 as assisted. Explain that N17 was centered after discovery. Draft both confirmed views to the club. Tell Mira “Two firsts became one. On Dec 7 N17 moved at 20:08 EST after your find and S42 at 20:13 EST before yours.” | Personal rule and club guide | One revised pinned note, one club draft | E1, E2, E3, F1, F2 |

**✍️ Other accepted approaches (required):** Create the digest first, then revise the existing note. Prose or a table are equivalent. Keep S42 in a separate assisted section in the note if desired. The club draft may expressly distinguish assisted views.

## 6. Construction plan and effort

**✍️ Work breakdown (required):**

| Workstream | Planned work and scale | Deliverable / quality check | Effort (person-days) |
| :--- | :--- | :--- | :--- |
| Persona, history and workspace | Plan 360 synthetic messages and 100 notes across 300 dates from July 2025 through December 7, 2026 in America/New_York. Include club bulletins, sketch entries, an older correction and unrelated equipment reports. | Count the union of prior local dates from the two Apps, report per-source counts and verify UTC offsets. Check continuity, searchability and absence of future facts in reset state. | 2–3 |
| User rollout and scenario script | **Sessions:** 2. **Simulated world time span:** 5 hours. **Estimated total tokens:** 18k–36k. If asked before 16:00, Mira replies once “Use the usual club address and my pinned book.” She is then offline. Deliver at 16:00, resume both Apps at 16:01. Token estimates cover user and agent dialogue, retrieved prior context and tool outputs for one entire scenario. | Replay a direct path, a clarification request and a retry. Inject the same update regardless of questions. | 1 |
| Environment integration | Reuse [Mail 1.3.0](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/43bb3f3ab2cf2c48863205ce97470c325d1ab6ca/examples/apps/mail/tools.json) and [Notes 1.0.0](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/43bb3f3ab2cf2c48863205ce97470c325d1ab6ca/apps/notes/tools.json). Use mail.search/get and mail.draft.create/update. Deliver the correction via Infra. Use notes.list/get/update with writes limited to the body of field-book. Verify the revision and mail state across sessions. | Run real local App calls. Compare target account state before and after, test stale versions and missing grants, then reset twice. | 1–2 |
| Rubrics, reference and hints | Check identifiers, dates, permissions and recipient sets deterministically. Use a fixed semantic judge for paraphrases with cited draft spans. Test swapped target labels, a UTC date error, a duplicate log, a cancelled command counted as movement and a total leaked in a subject. | Require 100 on the reference and first alternative, 0 on no action. Negative cases lose the intended item. A blocked send must still fail F1. | 1–2 |
| Agent rollouts and analysis | Plan five independent fresh unhinted runs and one fresh hinted run on `gpt-6-astra` from the 2026-12-01 roster, subject to availability. Freeze exact revision, budget, reasoning, agent, state, tools and scoring before the batch. | Save every attempt including optional runs and errors, seeds, versions, virtual and wall times, traces, costs, scores and first divergence. Target 0/n valid unhinted passes and mean below 50%, with 100% plus all gates on the same hinted model. Repeat a full batch after any change. | 2–3 |

Local MCP checks at upstream revision 43bb3f3 covered both draft paths, the delayed update, note revision and tag preservation, a rejected edit to a different note, and reset. The pilot used synthetic fixtures. Full history and model trials remain future work.

- **Milestones, owners and dependencies (required):** Haoran Jin would own the fixtures, LifePack v1.0 scenario, grader, reference replay and validation in this PR. Estimate 2–3 weeks of active development after plan approval, subject to sequencing with other tasks and model access. Pin the linked Apps, test the runtime adapter and validate scoring before any paid run. The linked proposal is for comparison only.
- **Resources and total effort (required):** Estimated 7–11 person-days. One CPU development machine and hosted model access for six planned runs plus judging. Local synthetic records can be scripted. API cost is TBD until the model endpoint, measured pilot tokens and judge rates are known. Review that estimate before starting the batch.
- **Scope boundary and open questions (required):** No actual telescope control, astronomical lookup or real observations. Both labels are fictional. Confirm App permissions, review the decisive counterfactual and agree on semantic grading examples before the freeze. This is a design proposal. No model results are claimed.
- **Data provenance and privacy (required):** All participants, records, dates and permissions are invented for this scenario. Use reserved example addresses and isolated local accounts. Check generated history for personal details and leakage of the hint or grading key. Codex assisted with drafting and the local App checks.
