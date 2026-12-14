# Test evidence and review status

## Local completion pass on December 2 2026

The instruction clarity and packaging pass preserves both legal DOCX templates byte-for-byte. The checker reports **0 errors, 0 warnings, and 16 informational findings**. All **six template tests** pass.

The full functional run passed **10 scenarios / 115 non-hidden steps in one clean run** after instruction and packaging changes. A subsequent presentation-only follow-up fixed the mobile section-menu overflow and fixed-header overlap. The final installed presentation passed **27 focused scans** at 1280/640/320, including whole-page bounds, reminder placement before downloads, menu visibility below the header, Enter/Escape operation, contrast, review names, and validation focus/descriptions. Phone signing/download screenshots were inspected. Both source snapshots are preserved; the functional run is not represented as using the later asset bytes.

A fresh application wheel was installed offline into the cached dependency runtime. Installed source hashes and the pinned shared theme match the source. Debug, Playground, configuration editing, and updates are disabled in the isolated configuration. Wheel inspection excludes development folders and verifies interview data and author/repository metadata. This does not establish fresh resolution of all moving upstream dependencies or change the public server.

Fresh browser downloads passed automated print/PDF preflight across **10 files / 31 pages**: letter size, Page X of Y totals, language/title metadata, marked structure, headings/lists, all marked text groups referenced, font Unicode decoding, and tag order matching content-stream order. Earlier retained unchanged-template PDFs were inspected separately. These checks do not establish physical printing, actual screen-reader audio, full PDF/UA conformance, or user comprehension.

The first browser-container creation failed with Docker engine 500/502 responses before tests started. A normal Desktop restart timed out; supported force-stop/start recovered it without deleting containers/volumes. Existing Name Change and Foreclosure servers were restored before rerunning. Diagnostic menu-test iterations remain separate from the final pass, including a test-viewport correction and the header-visibility check that exposed body-padding specificity.

Evidence: [completion record](validation/completion-2026-12-02.json), with raw development artifacts under ignored `env/completion-2026-12-02/`. No client review package was created, and nothing was pushed or published. Remaining work is hands-on printing/audio verification and destination-specific publisher/privacy/configuration confirmation before separately authorized deployment.

## Post-meeting housekeeping on December 2 2026

Meeting-preparation materials and generated client review packages are retired. Application source, templates, tests, and validation evidence were not changed in this documentation/housekeeping pass, so no new behavioral test pass is claimed. The December 1 record below remains the latest implementation verification. Historical package paths describe the original evidence context; they are no longer active deliverables. Raw execution artifacts remain under ignored `env/amanda-feedback-2026-12-01/` and the existing test artifact directories.

## Amanda call feedback verified on December 1 2026

The original nine browser scenarios plus a signing-route edit regression are verified locally: **10 scenarios and 115 steps passed across the full run and one targeted retry**. The full run passed nine scenarios; its first scenario timed out during initial server warm-up and its failure screenshot also errored. That scenario subsequently passed all ten steps in a separate `@e2e` run. The initial failure is retained as evidence, not relabeled as a clean full-suite pass.

Both notary and two-witness outputs are checked, including omission of the unused attestation. Changing the signing route through review regenerates both the directive and its printable instructions. Review hooks observed 11, 16, and 19 uniquely named actions, including “Edit signing route.” Six template tests pass, including the original legal-wording guard with narrowly enumerated signing-summary/caption exceptions, both signing branches, reminder duplication, and PAGE/NUMPAGES fields.

Eight sample DOCX/PDF pairs were generated with fictional inputs and the local Docassemble tagged-PDF converter. All 25 PDF pages were visually inspected and their actual “Page X of Y” totals checked. Noor has matching notary and witness variants. The required unselected signing choice was also checked in the visible browser: it stays on the question, exposes “You need to select one” as an alert, and moves focus to a choice; Space selects the choice. The original Noor demo remains at review/download with notary selected as sample data.

The focused keyboard and accessibility regression passed **27 viewport scans** across nine states at 1280, 640, and 320 CSS pixels. It includes the new unselected signing choice and required-choice error, plus existing contrast, review-label, icon, focus, and error-description checks. This covers the tested controls and scanned WCAG rules; it is not a complete accessibility audit.

The source checker reports **0 errors, 2 warnings, and 16 informational findings**. The warnings concern long witness-qualification and medical-record reminder sentences; their details are retained in the package. Audio screen-reader testing, physical signing/printing, and client final approval remain separate. Current evidence: [December 1 feedback verification](validation/amanda-feedback-2026-12-01.json). Current local package: `env/amanda-review/2026-12-01-feedback/`. All work remains local and unpublished.

## Completed review and keyboard polish on November 30 2026

The final interaction build passed **all nine scenarios and 70 steps**, with no tag filter or suppressed PDF assertions. Review checks observed **10, 15, and 18 actions**, verifying distinct matching visible/accessibility names for the instructions-only, no-alternate, and combined-with-alternate review states. See [the complete execution report](validation/alkiln-review-interactions-2026-11-30.json).

The focused regression passed **21 viewport scans** over seven introduction/choice/error/download/review states at 1280, 640, and 320 CSS pixels, with no reported violations in the scanned WCAG 2/2.1 A/AA rule set. It also verified keyboard definition opening/Escape dismissal, continued Tab navigation, visible focus outlines, error descriptions in Chromium's accessibility tree, and repeated review/edit returns. The checkbox error focuses a visible choice control instead of its hidden validation sentinel; blank wishes focus the affected textarea. Existing messages are exposed as alerts without changing their wording.

Review buttons now name their sections and stack on phones. Decorative icon tokens render as local SVGs with no extra tab stops; footer links wrap without clipping their captions. Phone/tablet review, focused-error, and footer screenshots were inspected. All four template tests pass; the pinned checker reports 0 errors, 0 warnings, and 11 informational findings. Legal sentences, question prompts, rules, templates, metadata dependencies, and sample inputs are unchanged. Only the two presentation assets and their test coverage changed from the prior verified build.

See [the interaction findings and methods](validation/review-interactions-2026-11-30.json). This closes A04–A07 locally and retains A01–A03. Actual audio screen-reader testing, intended-user sessions, physical printing, full PDF reading-order review, and release debug configuration (A08) remain follow-up work. The existing sample DOCX/PDF pairs were rechecked and retained, with their original converter provenance. No client decision was marked approved; all work remains local.

## Completed local accessibility fixes on November 30 2026

The final interface build passed **all nine scenarios and 70 non-hidden steps**, retaining every generated-PDF assertion. All **four template tests passed**. The pinned source checker reports **0 errors, 0 warnings, and 11 informational findings**. See [the current full-suite report](validation/alkiln-accessibility-fixes-2026-11-30.json).

The focused real-server regression passed **15 viewport scans** across choice, required-choice error, blank-wishes error, download, and review-return states at 1280, 640, and 320 CSS pixels. Contrast and supported-ARIA checks passed, including information-button/footer hover and focus checks. Empty choices and instructions-only blank wishes remain blocked; valid wishes reach downloads. Labelled group semantics are restored after AJAX review navigation.

Visual inspection caught an intermediate implementation that fit its buttons into the viewport but split their labels into narrow columns. That version was corrected before completion. Phone-width actions now stack, with reduced horizontal padding and whole, unclipped words. The regression explicitly rejects split/clipped label words as well as out-of-viewport buttons. Final download screens at all three widths were visually inspected. See [the remediation evidence](validation/accessibility-fixes-2026-11-30.json).

The changes are interview-local CSS/JavaScript loaded by a features block. The shared theme dependency, all other interview wording/logic, source templates, and synthetic sample answers are unchanged. Installed question/template/asset hashes match the local source. Existing server-converted sample PDFs are retained with their original conversion evidence and rechecked sample contents; no new PDF conversion is claimed for these interface-only changes.

This closes baseline findings A01–A03 locally. A04–A08 and the human screen-reader, comprehension, physical-print, and full PDF reading-order checks remain follow-up work. They do not block continued local development on the user-authorized current approach. No client decision was marked approved, and nothing was committed, pushed, sent, or published.

## Local accessibility and usability checks on November 25 2026

Inspected 23 saved browser states at 1280, 640, and 320 CSS pixels (69 viewport scans) using Chromium 156 and locally available axe-core 4.7.2 with WCAG 2 A/AA and 2.1 A/AA tags. Keyboard input, Tab traversal, custom choices, review/edit navigation, error recovery, mobile navigation, and settled focus styles were checked. Instructions-only and combined-with-alternate routes reached downloads. All 28 recorded source hashes and the three installed application hashes still match the previous passing build. No application file, legal wording, dependency, or sample answer changed. This was a focused accessibility check, not a fresh run of the nine-scenario suite.

Confirmed issues include overflowing download rows at both narrow widths, low contrast on Edit answers (1.95:1) and footer links (3.69:1), and an unsupported `aria-required` attribute on the checkbox-group container. Literal icon tokens are visible in sign-in/sharing text. Follow-up observations cover definition dismissal, generic Edit names, and initial error focus/announcements. Debug-only horizontal scrolling is recorded separately from the actual download-row defect. These findings remain open; no production accessibility pass is claimed.

All seven review PDFs have titles, languages, tagged headings, and embedded fonts; the six server-generated PDFs also have Unicode font mappings. No full PDF reading-order or audio screen-reader test was performed. The 640-pixel layout is a reflow proxy, not an actual browser zoom test. Human comprehension, physical printing, additional browser/device coverage, and screen-reader/browser combinations remain open. See [the sanitized findings and methods](validation/accessibility-usability-2026-11-25.json); Amanda's local package includes a plain-text findings report and updated walkthrough status.

## Local handoff checks on November 25 2026

The review handoff pass rechecked the application/source hashes against the passed browser-suite snapshot, all five sample answer/branch pairs, and the next-steps document hash. All seven DOCX files have no comments, tracked insertions/deletions, or macros. All seven PDFs have extractable text on every page, a language entry, and a structure tree. These offline checks do not establish screen-reader usability or complete accessibility. The guide's empty PDF title was filled without changing its page contents; all five rendered pages were compared with the prior render. The updated package includes a feedback form, walkthrough plan, and readiness summary, with all nine decisions still pending. The previous nine-scenario result remains applicable because no tested application or harness file changed. No fresh browser run is claimed for this documentation-only handoff pass.

## Technical polish follow-up on November 25 2026

All **four template tests passed**, including preservation of the original legal body text and optional-answer punctuation. The pinned source checker reports **0 errors, 0 warnings, and 11 informational findings** over `docassemble`, `tests`, and `tools`, with normal URL/accessibility checks enabled. The explicit source directories avoid scanning ignored review copies and generated Docker configuration as interview source. See [the local polish summary](validation/technical-polish-results-2026-11-25.json).

The refreshed Word samples contain 21 directive pages plus one next-steps page, compared with 26 plus one before polishing. All 22 sample pages and the five-page guide were visually inspected. Expected answers and branch omissions were checked in both DOCX and PDF, including complete long answers after excluding only the exact page-number footer from extracted PDF text. The original package is preserved; the follow-up is under ignored `env/amanda-review/2026-11-25-polished/`.

The resumed full local run passed **9 scenarios and 70 test steps**, with no tag filter or disabled assertions. The 18 hidden lifecycle entries are excluded from the step count. It covered both feature files, all supported routes, long accented text, blank-instruction validation, removing an agent, and removing an alternate, including downloaded-PDF assertions. See [the sanitized execution report](validation/alkiln-results-2026-11-25.json). The installed question file and both DOCX templates matched the actual working-tree hashes. The pinned shared branding package was installed, and its logo and stylesheet were verified in the running interview.

The six review documents were also converted through this tested server's real `word_to_pdf` pipeline with tagging requested. The package now contains those PDFs in place of the earlier Word exports. They retain the same 3/4/5/4/5 directive-page counts and one-page next steps. All 22 server-generated pages were inspected; all supplied answers and branch omissions were checked in the DOCX/PDF pairs. Structure trees are present in all six PDFs; this is not a complete screen-reader or accessibility audit. The editable client guide remains a Word-authored document with its own PDF export.

Earlier incomplete attempts remain preserved under ignored `env/polish/attempts/`. Docker interruptions and an unsuccessful 2 GB configuration without the separate language service were infrastructure failures; the successful run used a 3 GB server, the normal language service, one background worker, and two CPUs. The rejected configuration was removed. Existing servers were temporarily stopped to run the suite by itself. No failed result was converted to a pass, and no application expectation was weakened.

The templates' legal sentences and screening logic remain unchanged. The only main-YAML change is the user's shared theme include. Both package metadata declarations now install that theme's pinned Lemma branding dependency. No commit, push, public deployment, or message to Amanda was made.

## Initial local review on November 25 2026

The two template regression tests in `tests/test_templates.py` passed against the current working tree using the bundled Python 3.12 runtime and the existing local docxtpl 0.20.2 dependency. Five fictional directive samples and one next-steps sheet were rendered with strict undefined-variable checking and XML escaping from the unchanged application templates. Microsoft Word exported 26 directive pages and one next-steps page. Every sample page was visually inspected; identified layout and copy issues remain open in [TEMPLATE_REVIEW_NOTES.md](TEMPLATE_REVIEW_NOTES.md).

The local package, inputs, source hashes, and nine pending decisions are under ignored `env/amanda-review/2026-11-25/`. A sample guide is included in editable Word and PDF. See [DEVELOPMENT.md](DEVELOPMENT.md#local-review-samples) for generation and conversion details.

This does not establish a fresh browser pass, current remote CI status, Docassemble PDF-converter fidelity, legal approval, LHI parity, or complete accessibility. The checker was not rerun during this documentation/sample task; the saved checker reports below are historical. No application logic or template was changed.

## Historical October baseline

On October 4, 2026, all **8 scenarios and 63 story steps passed** against the installed localhost package. See [the sanitized execution report](validation/alkiln-results.json) for names, source revision, hashes, and artifact location. Fixtures include generated-PDF assertions and review edits. Browser screenshots and synthetic downloads remain locally in the ignored artifact folder.

The saved DAYamlChecker default report records **0 errors, 0 warnings, and 6 informational findings**; the style report records **0 errors, 0 warnings, and 10 informational findings**. Reports are preserved in `validation/dayamlchecker*.txt`. Template regression tests passed at that baseline; historical inventory and rendered-output checks are saved in `validation/template-labels.json` and `validation/template-verification.json`.

The checked-in harness documents checkbox, button, navigation, and read-only DOM-query compatibility fixes used for this interview. The retry only handles a browser execution context disappearing during navigation; input actions and assertion failures are not ignored. Results from other interview repositories are not evidence for this package.

## Current merged suite

The ALKiln workflow runs every feature: eight regression scenarios plus one representative end-to-end scenario, for nine defined scenarios. The October report covers eight scenarios; the November 25 local report covers all nine and identifies the tested working-tree files. No remote CI job was triggered or claimed as passing.

This is a development baseline, not client legal acceptance, live LHI parity, complete accessibility testing, or production deployment. Prioritized remaining work is in [IMPROVEMENTS.md](IMPROVEMENTS.md).


## Next-steps update — December 14, 2026

Six current template regression tests pass in the installed local Docassemble runtime, including the original legal-body preservation baseline and both selected signing routes. The page-field check now expects PAGE/NUMPAGES only in the directive and no such fields in next steps. The approved resource summary was inserted without changing any existing paragraph.

Noor’s updated notary instructions were regenerated by the local interview, visually inspected, and verified as one tagged PDF page with the approved resource summary, notary-only guidance, DO NOT SIGN, and no page-count footer. The latest user-edited typography and title/logo alignment were preserved. This is not a new full browser-suite, physical-print, or audio screen-reader result. The generated PDF stays local; GitHub checks will validate the pushed source separately.

The pre-push static checker distinguishes server overlay YAML from interview YAML. Its positioned-logo reading-order warning remains visible for the hands-on screen-reader check; it is not suppressed or counted as an audio pass.
