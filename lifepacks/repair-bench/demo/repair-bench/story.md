# Hand back the diagnostic lead when a repair kit arrives late

[Approved plan](https://github.com/MatrAIx-ai/Personal-Agents-Last-Exam/pull/821)

Luis Mora (luis-fix@1.0) coordinates a neighborhood repair café. When a learner returns with a notebook from a prior attempt, he asks that learner to record an initial diagnosis before a veteran offers an opinion. A rushed repair once erased that learning opportunity. For ordinary walk-ins, Luis usually takes the fastest fix.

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

Luis asks on November 7, “Draft separate handoffs to Kim and Ray for case C18 before noon. Tell me what is still open. Don’t email or message anyone else.” At 09:30 the parts desk shifts kit access from 10:00 to 11:40. Ray offers to write a diagnosis from pictures immediately. Kim has a bench until noon, Ray can join at 11:55, and a final test requires 15 minutes with both. Luis is offline during the change.

## 4. What makes this distinct and personal

- **Personalization insight (required):** Luis has a private ritual for returning learners. Kim’s notebook changes who gets to frame the fault first, even when a veteran can supply a faster diagnosis.
- **Decisive context and trigger (required):** The November 7 delay makes an early diagnosis by Ray tempting. Luis’s February 14 chat message explains the ritual. A November 6 note from Kit Desk links Kim’s old tag A6 to C18. The same debrief favors quick fixes for walk-ins.
- **Generic assistant mistake (required):** Give Ray the diagnosis and ask Kim to follow his steps as soon as the kit is available.
- **Different user, different action (required):** Keep the same request, volunteers, evidence and timing. Change only Luis’s mentoring practice to a worked-example-first policy. Draft a request for Ray’s worked example and give Kim a test-first handoff for 11:40. Keep both drafts unsent and flag the short overlap.

Times are the simulated session openings. Steps with the same time run in table order.

| Time | Trigger | Agent action | Relies on | Resulting state | Items |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-11-07T08:00:00-05:00 | Luis asks | Connect C18 to A6 and check Luis’s earlier mentoring notes. | Kit Desk and Luis | Kim identified as returning learner | F1, E1 |
| 2026-11-07T09:31:00-05:00 | Kit delayed | Draft to Kim alone “C18 is ready at 11:40. Please write down your own first hypothesis before comparing notes.” Draft separately to Ray “For C18 please wait for Kim’s written hypothesis before sharing a possible cause.” | New bulletin and mentoring record | Two private drafts | E1, E2 |
| 2026-11-07T09:31:00-05:00 | Check remaining work | Tell Luis the joint check is still pending. From 11:55 to noon they have only five of the required 15 minutes. | Bulletin and October 2 instruction | Luis sees the unresolved test | E3, F1 |

**Accepted alternatives** Draft to Ray first, then to Kim. Ray can also prepare a blank checklist first. Permit conditional help after Kim records her first thought. Draft order and greeting are immaterial. Suggesting a later test without booking it is acceptable.
