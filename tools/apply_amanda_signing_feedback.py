"""Apply the December 1 signing/layout feedback, preserving other legal text.

Run once against the pre-feedback templates. Backups are kept in ignored env/.
"""
from pathlib import Path
import shutil
from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'docassemble/HealthCareDirective2026/data/templates'
BASE = ROOT / 'env/amanda-feedback-2026-12-01/before'
BASE.mkdir(parents=True, exist_ok=True)
for path in DEST.glob('*.docx'):
    if not (BASE / path.name).exists():
        shutil.copy2(path, BASE / path.name)

doc = Document(BASE / 'health_care_directive_2026.docx')
original = [p.text for p in doc.paragraphs]
assert len(original) == 149
intro = doc.paragraphs[118]
intro.text = ('This document must be signed by me. It also must be '
              '{{ "verified by a notary public" if signing_method == "notary" else "witnessed by two witnesses" }}. '
              'It must be dated when it is {{ "verified" if signing_method == "notary" else "witnessed" }} .')

def insert_before(p, text):
    new = p.insert_paragraph_before(text)
    new.paragraph_format.space_after = Pt(0)
    return new

insert_before(doc.paragraphs[125], '{%p if signing_method == "notary" %}')
notary = next(p for p in doc.paragraphs if p.text == 'Option 1: Notary Public')
notary.text = 'Notary Public'
witness = next(p for p in doc.paragraphs if p.text == 'Option 2: Two Witnesses')
insert_before(witness, '{%p else %}')
witness.text = 'Two Witnesses'
# The witness page retains room for both attestations; the alternate route is omitted.
reminder = next(p for p in doc.paragraphs if p.text.startswith('REMINDER:'))
insert_before(reminder, '{%p endif %}')

def footer_pages(d):
    for section in d.sections:
        p = section.footer.paragraphs[0]
        p.clear()
        p.add_run('Page ')
        for code, suffix in [('PAGE', ' of '), ('NUMPAGES', '')]:
            field = OxmlElement('w:fldSimple')
            field.set(qn('w:instr'), code)
            p._p.append(field)
            p.add_run(suffix)
        for r in p.runs:
            r.font.name = 'Arial'
            r.font.size = Pt(8)
    update = OxmlElement('w:updateFields')
    update.set(qn('w:val'), 'true')
    d.settings.element.append(update)

footer_pages(doc)
doc.save(DEST / 'health_care_directive_2026.docx')

steps = Document(BASE / 'health_care_directive_2026_next_steps.docx')
p = steps.paragraphs
p[3].text = ('Read every page. Make any changes before signing. Review the optional powers '
             'that require your initials. Do not sign until you are with the people needed '
             'for the signing route you chose. Follow the qualifications printed on your form.')
anchor = steps.paragraphs[4]
insert_before(anchor, '{%p if signing_method == "notary" %}')
insert_before(anchor, 'You chose a notary public. Arrange to meet with a notary. Sign and date '
              'your directive in front of the notary, who must complete the notary section. '
              'Your agent and alternate agent cannot be your notary.')
insert_before(anchor, '{%p else %}')
insert_before(anchor, 'You chose 2 witnesses. Arrange for 2 people age 18 or older to witness '
              'your signing. Sign and date your directive in front of them. Both must complete '
              'the witness section. At least one cannot be a health care provider giving you '
              'direct care or an employee of a provider giving you direct care on the day you '
              'sign. Your agent and alternate agent cannot be your witnesses.')
insert_before(anchor, '{%p endif %}')
print_heading = insert_before(anchor, 'Print multiple copies')
print_heading.style = 'Heading 1'
insert_before(anchor, 'Print multiple copies of your completed directive. Check that every copy '
              'includes all pages. After signing, make signed copies for your doctors, family, '
              'close friends, health care agent, and alternate agent, as applicable. '
              'Keep your signed original.')
# Repeat the existing directive reminder exactly, without rewriting its legal wording.
steps.paragraphs[[q.text for q in steps.paragraphs].index('Share signed copies') + 1].text = original[148]
footer_pages(steps)
steps.save(DEST / 'health_care_directive_2026_next_steps.docx')
print('Applied signing-route conditions, instructions, and Page X of Y footers.')
