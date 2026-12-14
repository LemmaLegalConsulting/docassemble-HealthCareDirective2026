"""Render fictional review samples from the unchanged application templates.

Run with the development requirements installed. PDF conversion is separate;
these outputs do not exercise the live interview or Docassemble's converter.
"""

import argparse
from dataclasses import dataclass
import hashlib
import json
from pathlib import Path
import subprocess

from docxtpl import DocxTemplate
from jinja2 import Environment, StrictUndefined


ROOT = Path(__file__).resolve().parents[1]
TEMPLATES = ROOT / "docassemble/HealthCareDirective2026/data/templates"
PREFERENCES = [
    "health_care_goals", "health_care_fears", "spiritual_beliefs",
    "beliefs_about_quality_of_life", "thoughts_about_family", "pregnancy_care_wishes",
    "temporary_incapacity_wishes", "dying_care_wishes", "permanent_unconsciousness_wishes",
    "dependent_care_wishes", "pain_relief_wishes", "preferred_doctor",
    "preferred_care_location", "preferred_dying_location", "organ_donation_wishes",
    "body_disposition_wishes", "other_health_care_wishes",
]


@dataclass
class Address:
    street: str = "123 Example Street"
    city: str = "St. Paul"
    state: str = "MN"
    zip: str = "55101"

    def on_one_line(self):
        return f"{self.street}, {self.city}, {self.state} {self.zip}"


class Person:
    def __init__(self, name, relationship="Friend", phone="612-555-0100"):
        self.name = name
        self.relationship = relationship
        self.phone_number = phone
        self.birthdate = "January 2, 1970"
        self.address = Address()

    def __str__(self):
        return self.name


def sample_inputs():
    short = {key: "" for key in PREFERENCES}
    short["other_health_care_wishes"] = "Keep me comfortable and let my family visit."
    all_answers = dict(zip(PREFERENCES, [
        "Help me stay comfortable and connected with the people I love.",
        "I worry about being in pain and not understanding my choices.",
        "Please ask whether I would like a visit from my spiritual community.",
        "Being able to recognize people and communicate matters to me.",
        "Explain my condition to my family and give them time to ask questions.",
        "If pregnancy applies, explain how it affects the available care choices.",
        "Explain a time-limited trial of treatment and when to review it.",
        "Keep me comfortable and allow people I choose to be with me.",
        "Discuss what recovery might mean before making treatment decisions.",
        "Respect my privacy and help me stay connected with family and friends.",
        "Explain options to relieve pain and their effect on alertness.",
        "Please contact my usual primary care clinic when possible.",
        "I would prefer familiar surroundings when my needs can be met there.",
        "I would prefer a quiet setting with the people I choose nearby.",
        "Discuss donation options with my agent and family.",
        "Ask my family about the arrangements I have discussed with them.",
        "Please explain choices in plain language and allow time for questions.",
    ]))
    long_answers = dict(all_answers)
    long_answers["health_care_goals"] = (
        "My family’s wishes matter. I want time with family & friends. "
        + "Please listen to my values and explain choices. " * 15
        + "End of my goals answer."
    )
    long_answers["other_health_care_wishes"] = (
        "Please use my name, María O’Neill-Rivera, and explain unfamiliar words.\n"
        + "I want time to understand each choice, ask questions, and speak with people I trust. " * 18
        + "\nEnd of my additional wishes."
    )
    return [
        {"id": "01", "slug": "instructions-only", "name": "Maya Rivera",
         "agent": False, "instructions": True, "alternate": False, "answers": short},
        {"id": "02", "slug": "agent-only", "name": "Devon Chen",
         "agent": True, "instructions": False, "alternate": False, "answers": {}},
        {"id": "03", "slug": "combined-with-alternate", "name": "Noor Hassan",
         "agent": True, "instructions": True, "alternate": True, "answers": all_answers,
         "limits": "Please discuss care options with me whenever I can take part.",
         "comments": "Ask the people I trust for information about my wishes."},
        {"id": "04", "slug": "combined-without-alternate", "name": "Casey Morgan",
         "agent": True, "instructions": True, "alternate": False, "answers": short},
        {"id": "05", "slug": "long-answers-and-accented-text", "name": "María O’Neill-Rivera",
         "agent": False, "instructions": True, "alternate": False, "answers": long_answers},
    ]


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    out = args.output.resolve()
    out.mkdir(parents=True, exist_ok=True)
    source_files = [
        TEMPLATES / "health_care_directive_2026.docx",
        TEMPLATES / "health_care_directive_2026_next_steps.docx",
        ROOT / "docassemble/HealthCareDirective2026/data/questions/health_care_directive_2026.yml",
        ROOT / "pyproject.toml",
        ROOT / "setup.py",
    ]
    source_hashes = {str(p.relative_to(ROOT)): sha256(p) for p in source_files}
    manifest = {
        "purpose": "Fictional template fixtures for local validation; not for signing or use as directives",
        "source_state": "Local working tree; source_commit identifies its base, and hashes identify actual input files",
        "source_commit": subprocess.check_output(
            ["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip(),
        "source_sha256": source_hashes,
        "method": "StrictUndefined docxtpl rendering, autoescape enabled; sample generation does not modify source templates",
        "live_interview_run": False,
        "docassemble_pdf_converter_run": False,
        "cases": [],
    }
    inputs = sample_inputs()
    for case in inputs:
        case['signing_method'] = 'witnesses' if case['id'] in ['02', '04'] else 'notary'
    # Exercise identical answers with each signing route.
    noor_witnesses = {**inputs[2], 'id':'07', 'slug':'combined-with-alternate-two-witnesses', 'signing_method':'witnesses'}
    inputs.append(noor_witnesses)
    for case in inputs:
        stem = f"{case['id']}-FICTIONAL-{case['slug']}"
        context = {
            "signing_method": case.get("signing_method", "notary"),
            "users": [Person(case["name"])],
            "directive_choices": {"agent": case["agent"], "instructions": case["instructions"]},
        }
        if case["agent"]:
            context.update(
                primary_agent=Person("Alex Primary"),
                appoint_alternate_agent=case["alternate"],
                limits_on_powers=case.get("limits", ""),
                comments_on_agents_powers=case.get("comments", ""),
            )
            if case["alternate"]:
                context["alternate_agent"] = Person("Taylor Alternate", "Sibling", "651-555-0100")
        if case["instructions"]:
            context.update(case["answers"])
        output = out / "samples" / (stem + ".docx")
        output.parent.mkdir(exist_ok=True)
        doc = DocxTemplate(source_files[0])
        doc.render(context, jinja_env=Environment(undefined=StrictUndefined), autoescape=True)
        doc.save(output)
        manifest["cases"].append({
            "id": case["id"], "name": case["name"], "file": str(output.relative_to(out)),
            "sha256": sha256(output), "agent": case["agent"],
            "instructions": case["instructions"], "alternate": case["alternate"],
            "signing_method": context["signing_method"],
            "answered_preferences": [key for key, value in case["answers"].items() if value],
        })
    next_steps = out / "06-FICTIONAL-next-steps.docx"
    doc = DocxTemplate(source_files[1])
    doc.render({"users": [Person("Noor Hassan")], "signing_method": "notary"},
               jinja_env=Environment(undefined=StrictUndefined), autoescape=True)
    doc.save(next_steps)
    manifest["next_steps"] = {"file": next_steps.name, "sha256": sha256(next_steps)}
    witness_steps = out / '08-FICTIONAL-two-witnesses-next-steps.docx'
    doc = DocxTemplate(source_files[1])
    doc.render({'users':[Person('Noor Hassan')], 'signing_method':'witnesses'},
               jinja_env=Environment(undefined=StrictUndefined), autoescape=True)
    doc.save(witness_steps)
    manifest['witness_next_steps']={'file':witness_steps.name,'sha256':sha256(witness_steps)}
    (out / "sample-inputs.json").write_text(json.dumps(inputs, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (out / "source-manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    assert source_hashes == {str(p.relative_to(ROOT)): sha256(p) for p in source_files}
    print(f"Rendered six directives and both signing-route instructions in {out}")


if __name__ == "__main__":
    main()
