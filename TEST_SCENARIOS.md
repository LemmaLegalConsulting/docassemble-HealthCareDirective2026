# Narrative scenarios and acceptance coverage

All people and addresses are synthetic. Story tables describe the current implementation; passing them does not establish legal completeness or LHI parity. See `validation/` for actual execution results, not an assumed pass.

| Tag | Persona / scenario | Purpose and expectation | Destination |
| --- | --- | --- | --- |
| `instructions_only` | Maya gives instructions without appointing anyone | Selected sections appear; dormant people and blank prompts do not. Long text must not be silently truncated. | `download health care directive` |
| `agent_only` | Devon appoints one agent and leaves optional instructions blank | Selected sections appear; dormant people and blank prompts do not. Long text must not be silently truncated. | `download health care directive` |
| `combined` | Noor appoints an agent and alternate and writes care wishes | Selected sections appear; dormant people and blank prompts do not. Long text must not be silently truncated. | `download health care directive` |
| `combined_no_alternate` | Casey combines instructions with one agent | Selected sections appear; dormant people and blank prompts do not. Long text must not be silently truncated. | `download health care directive` |
| `long_unicode` | María writes long wishes with accented names and punctuation | Selected sections appear; dormant people and blank prompts do not. Long text must not be silently truncated. | `download health care directive` |
| `blank_instructions` | Lee leaves all instructions blank without an agent | Do not produce a directive with neither an agent nor instructions. | `after death wishes` |

## Additional review

Inspect long-answer pagination, signatures, mobile/keyboard navigation, and PDF reading order. Compare output with source forms and client-approved examples. Test limitations that require manual extra sheets as limitations, not as automated completion.

- `remove_agent`: Noor removes the agent after reaching downloads. Edit existing answers and assert the changed document or help screen.

- `remove_alternate`: Noor removes only the alternate agent. Edit existing answers and assert the changed document or help screen.

## Current execution scope

The suite contains nine regression scenarios in `scenarios.feature` and one representative scenario in `end_to_end.feature`, for ten total. This includes changing the signing route through review and checking both regenerated PDFs. The December 1 execution verifies ten scenarios and 115 non-hidden steps across a main run and one startup-timeout retry. Preserve the original attempts and results in [TEST_RESULTS.md](TEST_RESULTS.md).

Synthetic template fixtures are separate from live-browser scenarios. Meeting documents are retired; they are not required to run the suite. Human screen-reader use, physical printing, and eventual release configuration remain separate checks. No live LHI parity or public deployment is claimed.

## December 1 signing-route regression

Retain all nine existing scenarios, each with an explicit signing choice. Exercise both notary and two-witness downloads and assert that the unused attestation is absent. Add a tenth scenario changing from notary to two witnesses through review, then check that both the regenerated directive and instructions match the new choice. Template checks cover both route bodies, reminder duplication, and PAGE/NUMPAGES footer fields. Sample verification checks the actual footer totals on every rendered PDF page.
