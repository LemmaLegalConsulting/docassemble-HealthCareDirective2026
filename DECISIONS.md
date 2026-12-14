# Implementation decisions

## Completed review and keyboard integration — 2026-11-30

Keep these fixes within HealthCareDirective2026 and preserve all legal wording, question prompts, validation rules, templates, and inputs. Name every review action by section while preserving its original data-action/click handler. Replace only allowlisted decorative link tokens with local, non-focusable SVGs; retain the wording and destinations. Stack review buttons and wrap footer captions on phones. Add visible keyboard focus, Escape dismissal for definition popovers, and delayed error focus after the framework's initial autofocus. A hidden checkbox validation sentinel must resolve to a visible control with its existing error description. Input events clear stale proxy state without stealing focus; validation still enforces the same rules.

The final source passed 9 scenarios/70 steps, all 18 review-name checks, 21 viewport scans, and four template tests. Preserve the earlier hidden-sentinel diagnostic and layout iterations locally. Keep actual audio screen-reader testing separate from the verified Chromium accessibility-tree descriptions. No client approval, commit, push, external message, or publication is part of this work.

## Continue the current approach through first review — 2026-11-30

The user explicitly directed continued development on the current approach. Use the implemented adult audience, agent/instructions/both routes, optional alternate and wishes, and paper execution as the working baseline. Amanda's first review may add requirements or request revisions after the call. Pending client questions do not block technical implementation, testing, or review preparation. Keep content acceptance and publication approval pending; do not record the user's instruction as Amanda's approval or change legal wording.

## Completed interface remediation — 2026-11-30

Keep the shared theme pinned and layer these fixes within this interview. Wrap document actions, stack them on phones, and reduce button padding so labels stay whole. Use dark information-button text and white footer links on a darker brand green. Give the checkbox container its existing label and a group role; remove unsupported aria-required from that group while preserving minimum-choice validation. Apply the repair on initial load and daPageLoad, including review returns. The final build passed the full 9/70 suite and 15 focused viewport scans, with legal wording and sample templates unchanged. Preserve earlier fit-only and test-selector diagnostic attempts locally; they are not the final evidence. Update the review package and retain all client decisions as pending.

## Local accessibility and usability inspection — 2026-11-25

Run focused local checks against the installed tested build without changing legal wording or application behavior. Preserve raw browser evidence locally and include sanitized findings in the review package. Separate actual download-row overflow from development debug overflow, and distinguish automated ARIA/contrast findings from human screen-reader or comprehension results. Keep all nine client decisions pending. Assign interface remediation to the project team, with the narrow-layout and contrast defects addressed before publication. The three application hashes and all 28 recorded source hashes remain unchanged; the previous nine-scenario result is retained as prior evidence. Restore the main local server after removing the disposable accessibility server and browser; leave other project servers in their initial state.

## Review handoff preparation — 2026-11-25

Treat readiness for Amanda's first review separately from readiness for publication. Provide a concrete proposal, sample references, a simple feedback form, and an executable human walkthrough plan. Keep client content decisions pending, and identify which checks belong to the project team. Recheck source and package integrity locally, correct the guide PDF's missing title metadata, and label initial template observations as historical. Preserve all application files, legal wording, original samples, and passing-suite evidence; do not rerun or restart servers for documentation-only additions. Do not trim dependencies or invent publisher/privacy details during review preparation.

## Completed local browser and converter verification — 2026-11-25

The full merged suite passed nine scenarios and 70 non-hidden test steps on a disposable server with the normal language service, a 3 GB memory limit, one background worker, and two CPUs. Keep the incomplete attempts as separate evidence. Reject the smaller 2 GB/no-language-service experiment, which ran out of memory while loading the interview. Serialize browser runs on this local machine; simultaneous project tests exhausted Docker resources.

Use explicit Cucumber configuration and `cucumber-results.json` report names in both runners so old reports cannot become configuration. Preserve every existing scenario and PDF assertion. Record installed application hashes, dependency identities, and the pinned shared branding source. Convert the six review documents through the tested server's real tagged-PDF pipeline and replace the earlier sample PDFs after visual and content verification. Keep the editable guide and all nine content decisions pending review.

Restore the existing local servers after removing this task's disposable server. Back up their local configurations and limit worker concurrency to one to fit available memory. Repair the main server's obsolete namespace bootstrap without changing its interview packages or user data. These environment changes remain local, with backups; they are not a public deployment or a legal-content change.

## Technical polish and shared branding — 2026-11-25

The user authorized routine technical/presentation decisions, a complete local nine-scenario run, and refreshed samples while preserving legal wording. Use consistent three-quarter-inch margins and 11-point body text, remove accidental section breaks and spacing paragraphs, keep legal paragraphs together, and use real heading levels with page numbers. Keep the signer/notary and witness sections on separate pages to preserve writing room; do not compress the execution sections to reduce the page count.

Remove only the two template-added full stops following optional limits/comments. Retain user-entered punctuation. Replace ambiguous tab-width execution blanks with visible underscores and signing lines. Preserve all legal sentences, including inherited copy errors and the pregnancy wording, for a separately approved content edit. The legal body-text comparison is guarded by `validation/template-wording-sha256.json` and a regression test.

Preserve the user's new `docassemble.LawHelpMNBranding:theme.yml` include. Declare the verified Lemma branding fork revision in both metadata sources so a clean Docker install supplies the shared theme. Use a disposable localhost Docker server and the existing full feature set; do not disable scenarios or PDF assertions. A provisional snapshot was stopped/replaced to incorporate the branding change; a later port collision was a local setup issue, not an application test result.

Keep the original review package as a before version and place refreshed samples, recommendations, and evidence in ignored `env/amanda-review/2026-11-25-polished/`. Keep legal-content decisions pending while presenting a concrete proposed release scope and implemented technical work. No commit, push, or external message is authorized by this local task.

## Local Amanda review package — 2026-11-25

Prepare a dated local review package from merged `main` at `a2e30950e22471a505c1f05098fb5345cebab92a`. Render the unchanged application templates with fictional instructions-only, agent-only, combined/alternate, combined/no-alternate, and long accented-text examples; include a representative next-steps sheet. Save actual inputs and source hashes. The package's nine content/release decisions remain pending; creating it does not record Amanda's approval.

Keep generated files and feedback in ignored `env/amanda-review/2026-11-25/`. Use the existing application layout as review evidence and record defects separately instead of silently repairing legal wording or template formatting in the samples. Word PDF exports are local review copies, not evidence about Docassemble's converter. No application logic, application template, remote repository, or deployment was changed for this task. The user requested local work only; no commit, push, or message to Amanda is part of this task.

Correct stale setup references and distinguish the historical eight-scenario browser report from the merged nine-scenario suite and the new direct-template checks. Preserve historical validation files rather than overwriting them with a different kind of evidence.

## Working conventions — 2026-10-04

- **Prioritize implementation over estimating remaining agent time.** Quinten wants most human hours reserved for feedback and iteration. Keep unresolved choices visible, but make ordinary development decisions without repeatedly seeking confirmation.
- **Use focused commits.** Separate template repair, interview behavior, document content, and infrastructure where they can be reviewed and tested independently. The initial setup commit established the repositories, validator, and review baseline; subsequent commits should have narrower subjects.
- **Use the Assembly Line style guide as the default.** Favor sentence case, short active instructions, related fields grouped into small screens, conditional follow-ups, and useful offramps. Treat lint output as review evidence, not authority to change substantive legal language.
- **Preserve proven interfaces.** Keep unique PDF field names and their suffixes. Preserve legitimate radio groups and repeated appearances of the same field; repair only incorrect links or mappings.
- **Separate evidence levels.** Static checks, synthetic template renders, browser walkthroughs, and client content approval answer different questions. Do not call any one of them production acceptance.

## References consulted

- [Assembly Line style guide](https://assemblyline.suffolklitlab.org/docs/style_guide/): local `~/AssemblyLine-docs/docs/style_guide/`, including readability, formatting, field organization, input validation, and exit screens.
- `~/all_interviews/repos/docassemble-PetitionToChangeNameOfAdult/.../petition_to_change_name_of_adult.yml`: mandatory controller, explicit branching, review actions, and preview/download patterns. Existing legacy style in this reference is not copied wholesale.
- `~/all_interviews/repos/docassemble-CLAGuardianship/.../caregiver_authorization_affidavit.yml`: person collection and caregiver-related questions. Massachusetts legal rules are not carried over.
- `~/docassemble-ALDashboard`: field-name contract, deterministic DOCX run edits and syntax checks, and accessible field labels.

## Initial template decisions

Preserve wet signatures, initials, execution dates, and witness/notary attestations for completion when signing. Add automation labels for information gathered by the interview. The PDFs' original unfilled page rasters were compared before/after field edits; they matched. The Name Change child-2 surname needed its own field because the original erroneously shared child 3's value. The shared foreclosure owner field is intentional and retained.

## Consistent help links — 2026-10-04

Use the verified matching LawHelpMN resource, [Health Care Directives](https://www.lawhelpmn.org/self-help-library/fact-sheet/health-care-directives), in publishing metadata, the introduction, the download screen, and printable next steps. Keep direct court/statutory sources for form requirements. Name Change’s matching resource is a court-forms directory, not an Education for Justice fact sheet. No claim of LHI feature parity is made.

## Complete optional directive routes

Replace the undeclared legacy agent list with explicit primary/alternate individuals. Ask only the selected agent/instruction branches, expose all 17 preferences in small topic groups, and omit unanswered prompts in the DOCX. Require an instruction if no agent is selected. Reevaluate the mandatory controller on review edits so cached completion flags cannot bypass a new branch. Keep wet signatures and optional-power initials on paper. Replace unrelated court/appeal instructions with directive-specific next steps.

Validation so far: localhost browser walkthroughs reached downloads for instructions-only, primary-agent-only, and both with an alternate. Strict synthetic DOCX tests also cover combined/no-alternate and special characters in all 17 answers. The broader story-table suite and layout review are in progress.

## Testing approach

Use narrative ALKiln story tables plus assertions against downloaded PDF text. Include negative paths, recording-date/deadline boundaries, optional people, long text, and review edits. Save raw artifacts locally and commit only a sanitized execution summary. Keep synthetic unit/template checks in CI. Distinguish failures in test-tool compatibility from actual interview defects; document both, and never turn a failed expectation into a pass without explaining the change.

## Plain-language and question-style review — 2026-10-04

Reviewed screens against plain-language guidance and the Assembly Line "Writing good questions" guide. Agent detail screens now have accurate headings ("Tell us about…" instead of "How can someone contact…" over a relationship field). Optional fields are labeled "(optional)". The agent-powers screen no longer asks a yes/no question over two text boxes. The review screen now shows answers in interview order. The instruction-variable list is defined once and shared by the validation and the mandatory check. The download screen says plainly that the directive is not valid until it is signed with witnesses or a notary.
## Amanda call feedback — 2026-12-01

The user reports that Amanda generally favored option A on the five-question call sheet. Continue the current form, three directive routes, optional wishes, and paper signing as the working approach. “For the most part” does not identify every individual answer or establish final content approval; preserve the original call sheet and unresolved approval details.

Implement the specific requested changes locally: clearer interview instructions, the storage/sharing/update reminder on the download screen, explicit instructions to print multiple copies, and bottom-of-page “Page X of Y” fields in both templates. Ask a required signing-route question with no preselection, allow changing it from review, and condition both the directive and instructions on notary versus two witnesses. Omit the unused signing section and remove obsolete option-number captions. The selected attestation wording and all other legal text remain unchanged. The execution summary alone is adapted to name the selected route; the preservation test explicitly accounts for this narrow authorized difference without replacing its original baseline hashes.

Repeat the directive's existing reminder verbatim in the printable instructions. Explain copy distribution without inventing a fixed number of copies or requiring multiple originals. Keep initials, signatures, and execution dates blank for paper completion. Preserve earlier packages and create a separate December 1 feedback package with both Noor signing variants. No commit, push, external message, or publication is authorized.

## Post-meeting completion priority — 2026-12-02

Amanda's meeting is complete. The user directed attention to finishing the current interviews before starting additional ones, and no longer needs meeting/review materials. Retire call sheets, walkthroughs, generated review packages, and demo-preparation files using recoverable local cleanup. Preserve implemented feedback, tests, validation records, and raw execution evidence. Stop the dedicated meeting demo when no longer needed, without removing its data; restore the main local server paused for that demo if resources allow. Do not stop other projects' servers.

Use the current approach and concrete feedback as the development baseline. Do not gate ordinary implementation behind another general review or package. A general preference for A does not specify every call answer, authorize unrelated legal changes, or authorize publishing. Keep work local until separately instructed.

## Instruction clarity and local completion — 2026-12-02

The user authorized the remaining local checklist, starting with instruction clarity, preserving legal wording, rerunning affected checks, and creating no more review packages. Split witness qualifications into two rules, shorten medical-record guidance, and place the multiple-copy reminder before downloads. Preserve both DOCX templates byte-for-byte. Restrict package discovery to the interview namespace and use existing author/contact details. Provide a restricted configuration overlay; do not invent destination privacy/publisher details.

After a clean ten-scenario run, verify presentation-only menu/header fixes with the final 27-scan focused run. Preserve phase-specific hashes and failed diagnostic attempts. Use fresh browser-downloaded PDFs for print/reading-order preflight. Physical printing, audio screen-reader use, and destination notices remain hands-on/operator work. No push, publication, external message, or client review package is authorized.


## Next-steps presentation and GitHub testing — 2026-12-14

Use the user-edited Word layout: LawHelpMN logo on the right beside the green title, green divider, bold teal prepared-for line and headings, consistent body text, five numbered steps, and bold DO NOT SIGN. Omit the page-count footer from next steps only. Keep only the selected signing route. Add the approved short LawHelpMN resource description, preserving the existing instructions and directive wording. Regenerated Noor’s notary PDF remains a single tagged page; generated previews stay local and are excluded from Git.

The user approved the appearance after visual review and authorized pushing the accumulated update for automated GitHub testing. That is not a recorded audio screen-reader pass or physical-print result, and it does not authorize a public deployment. Earlier local-only restrictions above describe their historical phases.
