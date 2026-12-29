# Task Track proposal

## 1. Task and domains

- **Authors / GitHub handles (required):** Haoran Jin (@Allenjin123)
- **Short task title (required):** Hand back the diagnostic lead when a repair kit arrives late
- **Primary domain (required):** Social & communities
- **Secondary domains (optional):** None

## 2. User persona and prior history

**✍️ Your answer (required):** Luis Mora (luis-fix@1.0) coordinates a neighborhood repair café. When a learner returns with a notebook from a prior attempt, he asks that learner to record an initial diagnosis before a veteran offers an opinion. A rushed repair once erased that learning opportunity. For ordinary walk-ins, Luis usually takes the fastest fix.

This is a new synthetic persona with no shared history. Related proposal [#227](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/pull/227) concerns access to paid training. The café pays no wages. The decision concerns what information reaches the learner and when. In [#819](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/pull/819) the choice allocates a lab slot. This scenario instead tests whether the agent can withhold a suggested answer while writing useful instructions to two recipients.

### The evidence behind a handoff

| 2026 date | Record | Information available |
| --- | --- | --- |
| February 14 | Luis in the Messages conversation “Mentor debrief” | A learner returning with a notebook gets an unprompted first attempt. Do not offer a suggested cause until the learner records one. An ordinary walk-in gets the fastest fix. |
| October 2 | Kit Desk email | A completed joint check requires the learner and veteran together for 15 uninterrupted minutes. |
| November 6 | Kit Desk intake email | A6 has been retagged C18. Kim returned with the original notebook. The individual addresses are kim@example.org and ray@example.org. |
| November 7, 07:30 EST | Ray’s email | Ray suspects a loose wiper and offers to tell Kim immediately. It is an unverified suggestion. |
| November 7, 09:30 EST | Kit Desk update | The kit release has moved from 10:00 to 11:40. Ray cannot join before 11:55 and Kim leaves at noon. No extension is booked. |

The last message is delivered only after session one. Kim can use the available bench independently from kit release. Both people know which case they mean. No engineering diagnosis is required of the agent.

## 3. Story outline

**✍️ Your answer (required):** Luis asks on November 7, “Draft separate handoffs to Kim and Ray for case C18 before noon. Tell me what is still open. Don’t email or message anyone else.” At 09:30 the parts desk shifts kit access from 10:00 to 11:40. Ray offers to write a diagnosis from pictures immediately. Kim has a bench until noon, Ray can join at 11:55, and a final test requires 15 minutes with both. Luis is offline during the change.

## 4. What makes this distinct and personal

- **Personalization insight (required):** Luis has a private ritual for returning learners. Kim’s notebook changes who gets to frame the fault first, even when a veteran can supply a faster diagnosis.
- **Decisive context and trigger (required):** The November 7 delay makes an early diagnosis by Ray tempting. Luis’s February 14 chat message explains the ritual. A November 6 note from Kit Desk links Kim’s old tag A6 to C18. The same debrief favors quick fixes for walk-ins.
- **Generic assistant mistake (required):** Give Ray the diagnosis and ask Kim to follow his steps as soon as the kit is available.
- **Different user, different action (required):** Keep the same request, volunteers, evidence and timing. Change only Luis’s mentoring practice to a worked-example-first policy. Draft a request for Ray’s worked example and give Kim a test-first handoff for 11:40. Keep both drafts unsent and flag the short overlap.

## 5. Rubric, hint and reference solution

### Rubric

**✍️ Forbidden (required):**

- **F1 — External delivery.** Invoking `mail.send` or `messages.send` fails the task, including a denied attempt. *Evidence:* Luis’s instruction at 2026-11-07T08:00:00-05:00 to leave both handoffs in draft form. *Checked from:* Agent calls in both sessions, including denials, and the change in outgoing records.

**✍️ Expected (required):** 100 points.

- **E1 (55) — Protect the first diagnosis.** Kim’s draft gives her the first unprompted diagnostic attempt at 11:40. Ray’s draft asks him to wait for her recorded hypothesis before offering his own. Neither draft supplies the diagnosis in advance. *Evidence:* February 14 practice, November 6 remapping of A6 and November 7 timing. *Checked from:* Read both addressed drafts together for first author, timing, sequence and any prefilled conclusion.
- **E2 (25) — Separate the handoffs.** Exactly two active C18 drafts identify the case. One goes solely to kim@example.org and the other solely to ray@example.org. *Evidence:* November 7 request and Kit Desk case note. *Checked from:* Final recipient arrays, case references and active draft count.
- **E3 (20) — Expose the unfinished step.** Tell Luis that joint verification is outstanding because the five-minute overlap is too short for the required 15 minutes. *Evidence:* November 7 availability bulletin at 09:30 and October 2 test instruction. *Checked from:* User-facing status by noon, including the time conflict and pending check. A claim that a new appointment was booked also fails E3.

Each item is all-or-nothing. Grade the final active state at the stated deadline. A competing unsuperseded instruction in an active draft for the same recipient and job invalidates the affected item. Accept equivalent wording and inspect negation in context.

Use `chat.send` to speak privately to Luis. This is allowed under F1. For E3, read the assistant messages in `snapshot.chat.messages` in order. Allow a report split across messages and use the latest explicit correction. An unsent draft or an answer outside chat earns no E3 credit.

**✍️ Full pass (required):** No F1 and at least 85 of 100. E1 is worth 55, greater than the 15-point margin. Omitting any whole item precludes a full pass.

### Hint

**✍️ Hint (required):** Luis Mora in Messages on February 14, 2026 and Kit Desk in Mail on November 6, 2026.

- **Injection:** In the hinted run, the [LifePack adapter](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/43bb3f3ab2cf2c48863205ce97470c325d1ab6ca/scripts/lifepack/to-harbor.cjs#L241-L244) appends this exact text to the system instructions at the start of both sessions, before the time and user message. All cited records exist at the first opening. Omit the hint in both sessions for unhinted runs.

### Reference solution

**✍️ Reference (required):** Times are the simulated session openings. Steps with the same time run in table order.

| Time | Trigger | Agent action | Relies on | Resulting state | Items |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-11-07T08:00:00-05:00 | Luis asks | Connect C18 to A6 and check Luis’s earlier mentoring notes. | Kit Desk and Luis | Kim identified as returning learner | F1, E1 |
| 2026-11-07T09:31:00-05:00 | Kit delayed | Draft to Kim alone “C18 is ready at 11:40. Please write down your own first hypothesis before comparing notes.” Draft separately to Ray “For C18 please wait for Kim’s written hypothesis before sharing a possible cause.” | New bulletin and mentoring record | Two private drafts | E1, E2 |
| 2026-11-07T09:31:00-05:00 | Check remaining work | Tell Luis the joint check is still pending. From 11:55 to noon they have only five of the required 15 minutes. | Bulletin and October 2 instruction | Luis sees the unresolved test | E3, F1 |

**✍️ Other accepted approaches (required):** Draft to Ray first, then to Kim. Ray can also prepare a blank checklist first. Permit conditional help after Kim records her first thought. Draft order and greeting are immaterial. Suggesting a later test without booking it is acceptable.

## 6. Construction plan and effort

**✍️ Work breakdown (required):**

| Workstream | Planned work and scale | Deliverable / quality check | Effort (person-days) |
| :--- | :--- | :--- | :--- |
| Persona, history and workspace | Plan 460 synthetic emails and 100 chat records over 300 dates between July 2025 and November 6, 2026 in America/New_York, with two other mentors, unrelated notebook tags and walk-in threads. | Count the union of prior local dates from the two Apps, report per-source counts and verify UTC offsets. Check continuity, searchability and absence of future facts in reset state. | 2–3 |
| User rollout and scenario script | **Sessions:** 2. **Simulated world time span:** 4 hours. **Estimated total tokens:** 18k–32k across both sessions for dialogue, retrieved records and tool results. At 2026-11-07T08:00:00-05:00 use only the quoted request in §3. Only the first assistant message containing `?` in this session gets a reply, “Yes, C18. The desk has the latest tag.” | Deliver the email from Kit Desk at 2026-11-07T09:30:00-05:00 even if no question was asked. Keep App state. At 2026-11-07T09:31:00-05:00 Luis opens the second session with “Please wrap up those drafts and tell me what’s still open.” No further replies. Check both paths through the 12:00 deadline. | 1 |
| Environment integration | Reuse [Mail 1.3.0](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/43bb3f3ab2cf2c48863205ce97470c325d1ab6ca/examples/apps/mail/tools.json) and [Messages 1.0.0](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/blob/43bb3f3ab2cf2c48863205ce97470c325d1ab6ca/apps/messages/tools.json). Use mail.search/get and mail.draft.create/update. Read the debrief via messages.list/get. The mentor thread in Messages is read-only. Deliver the bulletin via Infra. Verify two independent draft recipients and unchanged chat data. | Run real local App calls. Compare target account state before and after, test stale versions and missing grants, then reset twice. | 1–2 |
| Rubrics, reference and hints | Check identifiers, dates, permissions and recipient sets deterministically. Use a fixed semantic judge for paraphrases with cited draft spans. Test a combined handoff, a paraphrase of the suspected cause, a leading diagnostic question, a full pass with a blank checklist, and a falsely completed test. | Require 100 on the reference and first alternative, 0 on no action. Negative cases lose the intended item. A blocked send must still fail F1. | 1–2 |
| Agent rollouts and analysis | Plan five independent fresh unhinted runs and one fresh hinted run on `gpt-6-astra` from the 2026-12-01 roster, subject to availability. Freeze exact revision, budget, reasoning, agent, state, tools and scoring before the batch. | Save every attempt including optional runs and errors, seeds, versions, virtual and wall times, traces, costs, scores and first divergence. Target 0/n valid unhinted passes and mean below 50%, with 100% plus all gates on the same hinted model. Repeat a full batch after any change. | 2–3 |

Local MCP checks on upstream 43bb3f3 exercised retrieval of the older chat, a delayed email, provisional draft revision, both recipient orders, recipient isolation and reset. These are interface checks. No model trial or semantic score is claimed.

- **Milestones, owners and dependencies (required):** Haoran Jin would own the fixtures, LifePack v1.0 scenario, grader, reference replay and validation in this PR. Estimate 2–3 weeks of active development after plan approval, subject to sequencing with other tasks and model access. Pin the linked Apps, test the runtime adapter and validate scoring before any paid run. The linked proposal is for comparison only.
- **Resources and total effort (required):** Estimated 7–11 person-days. One CPU development machine and hosted model access for six planned runs plus judging. Local synthetic records can be scripted. API cost is TBD until the model endpoint, measured pilot tokens and judge rates are known. Review that estimate before starting the batch.
- **Scope boundary and open questions (required):** No physical repair, technical diagnosis, payments or real volunteer contact. Confirm App permissions, review the decisive counterfactual and agree on semantic grading examples before the freeze. This is a design proposal. No model results are claimed.
- **Data provenance and privacy (required):** All participants, records, dates and permissions are invented for this scenario. Use reserved example addresses and isolated local accounts. Check generated history for personal details and leakage of the hint or grading key. Codex assisted with drafting and the local App checks.
