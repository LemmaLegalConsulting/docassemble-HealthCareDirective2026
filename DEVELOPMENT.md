# Development setup

Working repo: https://github.com/LemmaLegalConsulting/docassemble-HealthCareDirective2026
Original (`upstream`): https://github.com/AmandaSauber/docassemble-HealthCareDirective2026
The November 25, 2026 review started from clean `main` at `a2e30950e22471a505c1f05098fb5345cebab92a`, after PR #2 merged. The October baseline used branch `setup/validation-and-review` and an installed server at `http://localhost`; those are historical environment details, not prerequisites for a fresh checkout. This review performs no public deployment.

## Static and template checks

The interview layers `health_care_accessibility.css` and `health_care_accessibility.js` over the pinned shared theme. These local integration fixes wrap document actions, improve information-button/footer contrast, and label required checkbox groups without requiring every checkbox. The JavaScript runs on the initial page and Docassemble's `daPageLoad` event. It retains the framework's required styling and minimum-choice validation; it changes no answers or legal wording.

`tests/check_accessibility.cjs` exercises these fixes against a real installed server with synthetic answers. It requires the existing ALKiln Puppeteer/axe dependencies and Chromium; configure `SERVER_URL`, `ALKILN_PATH`, `PUPPETEER_EXECUTABLE_PATH`, and `ACCESSIBILITY_ARTIFACTS` for the local environment. It scans nine introduction/choice/signing/error/download/review states at 1280/640/320 CSS pixels, tests contrast and readable button/footer bounds, and checks definition dismissal, validation focus/descriptions in Chromium's accessibility tree, and repeated review/edit returns. Empty choices and wishes must still be rejected. The full suite's AfterStep hook checks contextual review names; optional `HCD_REVIEW_EVIDENCE` saves the observed action counts/names. Raw screenshots remain local because debug output can contain session identifiers. These checks do not establish actual audio announcements or complete accessibility certification.

```sh
uv run --no-project --with-requirements requirements-dev.txt dayamlchecker --style docassemble tests tools
uv run --no-project --with-requirements requirements-dev.txt python -m unittest discover -s tests -p 'test_*.py'
```

These commands work from the repository root in PowerShell or a POSIX shell with `uv` installed and dependency access available. For an existing virtual environment, use its own executables (`.venv/Scripts/` on Windows, `.venv/bin/` on Linux/macOS).

The explicit source directories exclude ignored local review copies and generated server configuration. The checker does not honor all Git ignore entries on this host; checking `.` after a local Docker run also discovers those generated files. No finding category or URL/accessibility check is suppressed by selecting the application, tests, and tools.

DAYamlChecker is pinned to source commit `5676a949ebca269325eb0d8bf0abad52eda4aa61` (source version 1.7.0). URL and accessibility checks stay enabled. Errors fail CI; warnings remain review work. GitHub Actions also runs template regression tests. The commands above run development tools without installing this interview's runtime dependencies.

## Run the interview locally

```sh
dainstall --server localhost .
```

This requires a Docassemble server configured as `localhost` in the CLI settings and `dainstall` available in your development environment. Replace the server name and URL for a different private development installation. A Python environment by itself does not start a Docassemble server.

Open `http://localhost/interview?i=docassemble.HealthCareDirective2026:data/questions/health_care_directive_2026.yml&new_session=1` on that installation.
Installing a package may restart the server; finish installations before starting browser suites. Use only synthetic test data.

## ALKiln story tables

### Isolated local Docker run

With Docker Desktop running Linux containers, run from this repository root:

```sh
python tests/run_docker_e2e.py
# Keep the disposable server for a local walkthrough or PDF-converter checks.
python tests/run_docker_e2e.py --port 8093 --keep-server
```

This builds the tracked and unignored working-tree files, including local edits, without pushing anything. It installs the interview and declared dependencies before web workers start, preloads the date datatype module, and waits for `/health_check?ready=1`. Both package metadata sources declare the Lemma LawHelpMNBranding fork at `f6b5c1a750ee4618a1182682fd42cb98e85b3670`, which provides the user's shared `theme.yml` include. No branding files are copied into the Docker setup.

The runner uses unique container/network names and binds only to localhost. The runner itself does not modify existing interview servers. It runs every feature through `tests/run_alkiln_ci.py` with the repository PDF assertions and pinned ALKiln 5.17.1. Reports and downloads go to ignored `.alkiln-artifacts/ci/`; disposable configuration/credentials stay under `.alkiln-artifacts/docker/`. The source hashes, selected tags, image base, and exit code are saved in `run-metadata.json`. A repeated local run may use `--server-base IMAGE` to reuse this task's image with dependencies already installed; the default remains the pinned upstream image. Application code is reinstalled from the current snapshot before startup either way.

The disposable server uses one background worker and two CPUs, with the normal language service and a 3 GB memory limit. Packages are installed before startup; package updates, Playground, and configuration editing are disabled in this temporary server, and package files remain root-owned. Run browser suites one at a time on this machine. A trial with a 2 GB limit and no separate language service failed while loading the interview and is not supported by this helper. The final successful run used the normal service configuration.

Both ALKiln runners specify `tests/cucumber.cjs` explicitly and write `cucumber-results.json`. This prevents an old or partial `cucumber.json` report in the working directory from being read as Cucumber configuration. Docker failure logs are decoded as UTF-8 without losing the cleanup/evidence step.

### Existing installed-server runner

Fixtures: `docassemble/HealthCareDirective2026/data/sources/scenarios.feature`.
Narratives and expected behavior: [TEST_SCENARIOS.md](TEST_SCENARIOS.md).

```sh
# Requires a checkout of ALKiln with its npm dependencies and Chromium installed.
# Defaults to ~/ALKiln; override ALKILN_PATH if needed.
python tests/run_alkiln.py .
# Optional second argument is a Cucumber tag expression.
```

The runner uses the `localhost` entry in `~/.docassemblecli`, without printing or storing its key in tracked files. Install the package first. It tests the installed package rather than uploading a Playground. Reports, screenshots, and synthetic downloads go to ignored `.alkiln-artifacts/`. It requires Node, Chromium/Puppeteer, PyYAML, and `pdftotext` (Poppler).

The installed-server runner still supplies the historical `setup/validation-and-review` branch name in its ALKiln environment; it is not evidence that the installed server matches current `main`. Confirm the installed revision before interpreting results.

### Merged CI workflow

`.github/workflows/alkiln.yml` creates an isolated temporary Docassemble server, installs ALKiln 5.17.1 with its nested dependency layout, and runs `tests/run_alkiln_ci.py`. That runner loads the repository custom steps and every `*.feature` file, including nine regression scenarios in `scenarios.feature` and the separate representative scenario in `end_to_end.feature`. The current suite defines ten scenarios, including changing the signing route through review. Earlier eight- and nine-scenario reports describe earlier versions.

CI reports and synthetic downloads are uploaded as the `alkiln-results` artifact. Workflow configuration is not proof of a successful execution. No remote workflow was inspected or triggered during the November 25 local review.

Tested ALKiln checkout: `d7e4f42aa8a828013a8a229067697decf1322e5f`. `tests/steps.cjs` contains PDF assertions and narrow compatibility fixes for current Docassemble: button containers are divs, checkbox state is read from the native input, and Resume may change the question without changing the URL. Read-only error queries retry briefly if navigation replaces the DOM; input actions and assertion failures are never ignored. It also stops promptly on AssemblyLine's custom error screen. These are test-harness changes, not suppressed application failures. Reassess them when upgrading ALKiln.

## Template audit and decisions

`validation/template-labels.json` and `validation/template-verification.json` are saved historical inventories and rendering evidence. The original workspace scripts `audit_current_templates.py` and `verify_templates.py` are not included in this checkout; do not treat them as available repository commands. Current template regression tests run from `tests/test_templates.py`. They do not refresh those historical reports. Early one-time migration scripts should not be rerun against the edited templates.

Keep wet signatures, initials, execution dates, and witness/notarial attestations manual. Record substantive choices and sources in [DECISIONS.md](DECISIONS.md); keep the remaining release decisions in [IMPROVEMENTS.md](IMPROVEMENTS.md).

## Synthetic template fixtures

The meeting and review-package workflow is retired. For development diagnostics, generate fictional DOCX fixtures into a new ignored output directory:

```sh
python tools/build_review_samples.py --output env/template-fixtures
```

The retained generator creates six directives and both signing-route instruction sheets, fictional inputs, and a source manifest. These are synthetic template fixtures, not browser downloads. Convert them through the installed Docassemble PDF pipeline when checking converter behavior; generation alone does not verify PDF output or pagination. The older script name is retained for reproducibility and does not require preparing a client review package.

`validation/template-wording-sha256.json` retains the original legal-body baseline. Tests explicitly account for the authorized selected-route execution summary and removed option-number captions. Do not replace that baseline to hide unrelated wording changes. Keep wet signatures, initials, and execution dates on paper.

The current source uses conditional signing sections and Page X of Y footer fields on the directive. The next-steps sheet deliberately has no page-count footer. Historical conversion, server restoration, and test reports are in [TEST_RESULTS.md](TEST_RESULTS.md) and `validation/`. Raw local evidence remains under ignored `env/` and `.alkiln-artifacts/`; meeting-only packages and call materials are no longer maintained.

## Restricted local release checks

`config/release-overlay.yml` supplies tested restricted settings; `config/RELEASE.md` explains merging them into an existing destination configuration. The local Docker runner defaults to debug disabled. Use `--debug` only for deliberate local diagnostics.

The final presentation measures the fixed header and reserves sufficient space on phones. The mobile section chooser stays within the viewport. The focused script checks nine states at three widths, rejects whole-document horizontal scrolling, and checks menu visibility/Enter/Escape, required-choice errors, and printing-reminder position.

Package discovery is restricted to `docassemble` and `docassemble.HealthCareDirective2026*`. Build with `uv build --wheel` and inspect the namespace, data, metadata, and pinned theme dependency. The December 2 application installation used `--no-index --no-deps` against cached dependencies, followed by installed-source/theme verification; it was not fresh resolution of every dependency.

See `validation/completion-2026-12-02.json` for acceptance-source and final-source hashes and the presentation follow-up. Raw test artifacts are development evidence, not a client review package.
