# Health Care Directive template review note

## December 2 completion verification

Both legal DOCX templates remain byte-for-byte unchanged during the instruction-clarity, packaging, and mobile-presentation pass. Current evidence is in `validation/completion-2026-12-02.json`; earlier package descriptions below are historical. New evidence is development validation, with no new client review package.

## Amanda signing and instruction feedback on December 1 2026

The revised templates display only the selected signing route. The required interview question offers notary or two witnesses, with route-specific guidance and a review/edit action. The execution summary identifies the selected route; the retained attestations, powers, wishes, signature lines, and existing reminder are preserved. Obsolete “Option 1/Option 2” captions are removed. The original preservation hashes remain in place, with an explicit normalization for these authorized routing edits rather than a new baseline.

Both templates now use footer fields for “Page X of Y.” Instructions explicitly request multiple printed copies and signed copies for distribution, and repeat the existing directive reminder verbatim. The download screen repeats the practical reminders and shows only the selected signing guidance. Current samples are under ignored `env/amanda-review/2026-12-01-feedback/`; prior page counts and packages below describe historical versions.

## Technical polish follow-up on November 25 2026

The local polished templates retain the complete original legal body text. A regression test checks the pre-polish wording hashes. Typography, spacing, margins, semantic headings, and execution blanks were repaired without changing legal sentences or the interview's screening rules. The two periods appended by the template after optional agent limits/comments were removed; user-entered punctuation is preserved.

F01 and F02 below describe the preserved before package. The follow-up removes accidental section breaks and empty spacing paragraphs, uses consistent three-quarter-inch margins, keeps legal paragraphs together, and provides page numbers and distinct signing pages. The Word sample page counts change from 4/4/6/6/6 to 3/4/5/4/5, with a one-page next-steps sheet. Some short content pages intentionally precede the separate execution pages. All legal explanations remain even where preference answers are blank.

F03's stray/doubled generated periods are repaired. Its inherited word-level copy issues, including the pregnancy label, remain unchanged for a separately approved wording edit. F04's long-answer preservation remains covered by rendering checks. See [TEST_RESULTS.md](TEST_RESULTS.md) for the actual local browser/converter evidence; Word page counts alone do not establish converter fidelity or accessibility.

The refreshed guide makes a concrete initial-release recommendation and describes implemented technical choices. Its content-review decisions remain pending. The before package stays at `env/amanda-review/2026-11-25/`; the follow-up is `env/amanda-review/2026-11-25-polished/`.

The final follow-up PDFs were generated through the tested Docassemble converter, replacing the earlier Word sample exports. All 22 pages were inspected and their answers checked; the 3/4/5/4/5 directive page counts and one-page next steps remain unchanged. The full local browser suite passed nine scenarios and 70 steps. These results establish technical rendering and route behavior, not Amanda's approval of the retained wording or a complete accessibility audit.

The following comment was moved out of the deliverable DOCX on 2026-10-04 to resolve DAYamlChecker EG130. Conditional rendering is now implemented; Amanda's acceptance of the selected content and resulting output remains pending. The original annotated file is preserved in upstream Git history.

- Author: Amanda Sauber
- Date: 2026-06-09
- Comment ID: 4
- Text: “Add multiple sections that will appear only when entered in DA (if statements)”

## Initial review snapshot before technical polish

At the initial review, Part I was conditional on choosing an agent, the alternate appointment was conditional on choosing an alternate, and Part II was conditional on choosing instructions. Each of the 17 preference prompts was conditional on a nonblank answer. The then-current two-test template suite covered all four supported agent/instruction/alternate combinations, omitted answers, and all preference fields with XML-sensitive text. Surrounding Part II introductions and spacing were not fully conditional. The completed follow-up above supersedes these layout and test-count observations.

The original local review package contained five fictional directives and one next-steps sheet, rendered from the then-unchanged templates and exported using Word. Amanda's decision D06 asks whether the conditional content fulfills her request; passing the rendering tests does not close that decision.

## Observed output issues

Page references below refer to the separate local sample PDFs under ignored `env/amanda-review/2026-11-25/`.

- **F01 — Sparse sections.** Sample 04 page 3 retains the Part II introduction without beliefs/values answers. Sample 05 page 2 has only two short answers. Omitted prompts still leave substantial spacing and introductory text. Review what to retain before repairing page flow.
- **F02 — Pagination and margins.** The first general agent power splits across pages 1 and 2 in samples 02 and 04. Samples 01 and 05 start very near the top edge on page 1. Review paragraph grouping and print margins while preserving usable signing space.
- **F03 — Copy and punctuation.** Blank agent limits and comments leave stray periods in sample 02 page 2; answers ending in periods produce doubled punctuation in sample 03 page 2. Retained wording includes `WILLHAVE`, `Iam`, `Two witness`, and `health careprovider`. The pregnancy label in sample 03 page 3 differs from the interview's wording. These are recorded for source/content review; no source wording was changed here.
- **F04 — Long answers.** Sample 05 retains its accented name and the complete long answers, including explicit end markers. Additional wishes continue from page 3 to page 4. Review continuation formatting; retention for this input does not establish acceptable pagination for every answer length.

At that initial review, the application templates were unchanged and all 27 sample pages were inspected. Those observations document the before version. The technical-polish follow-up above records the repaired templates and all 22 inspected server-generated sample pages. See [IMPROVEMENTS.md](IMPROVEMENTS.md) for remaining decisions and [TEST_RESULTS.md](TEST_RESULTS.md) for evidence boundaries.
