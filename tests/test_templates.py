from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import unittest
import hashlib
import json
import re
from docx import Document
from docxtpl import DocxTemplate
from jinja2 import Environment, StrictUndefined
ROOT=Path(__file__).resolve().parents[1]
class Person:
 def __init__(self,name):
  self.name=name;self.relationship='Friend';self.phone_number='612-555-0100';self.birthdate='January 2, 1970'
  self.address=SimpleNamespace(on_one_line=lambda:'123 Example Street, St. Paul, MN 55101',block=lambda:'123 Example Street\nSt. Paul, MN 55101')
 def __str__(self):return self.name
class People(list):
 def __str__(self):return ' and '.join(map(str,self))
PREFERENCES=['health_care_goals','health_care_fears','spiritual_beliefs','beliefs_about_quality_of_life','thoughts_about_family','pregnancy_care_wishes','temporary_incapacity_wishes','dying_care_wishes','permanent_unconsciousness_wishes','dependent_care_wishes','pain_relief_wishes','preferred_doctor','preferred_care_location','preferred_dying_location','organ_donation_wishes','body_disposition_wishes','other_health_care_wishes']
def render(path,context):
 context={'signing_method':'notary',**context}
 with TemporaryDirectory() as tmp:
  dest=Path(tmp)/'rendered.docx';doc=DocxTemplate(path)
  doc.render(context,jinja_env=Environment(undefined=StrictUndefined),autoescape=True);doc.save(dest)
  result=Document(dest)
  text='\n'.join(p.text for p in result.paragraphs)
  assert '{{' not in text and '{%' not in text
  return text
class HCDTemplates(unittest.TestCase):
 def test_legal_text_is_preserved(self):
  baseline=json.loads((ROOT/'validation/template-wording-sha256.json').read_text(encoding='utf-8'))
  for filename,expected in baseline['sha256'].items():
   # Next steps are explanatory instructions revised at Amanda's request.
   if filename.endswith('_next_steps.docx'):continue
   with self.subTest(template=filename):
    text=''.join(p.text for p in Document(ROOT/'docassemble/HealthCareDirective2026/data/templates'/filename).paragraphs)
    for marker in ['{%p if signing_method == "notary" %}', '{%p else %}']:
     text=text.replace(marker,'')
    # One additional endif closes the new signing-route condition.
    text=text.replace('{%p endif %}REMINDER:', 'REMINDER:')
    text=text.replace('Notary PublicIn my presence', 'Option 1: Notary PublicIn my presence',1)
    text=text.replace('Two WitnessesTwo witness', 'Option 2: Two WitnessesTwo witness',1)
    text=text.replace('This document must be signed by me. It also must be {{ "verified by a notary public" if signing_method == "notary" else "witnessed by two witnesses" }}. It must be dated when it is {{ "verified" if signing_method == "notary" else "witnessed" }} .', 'This document must be signed by me. It also must be verified either by a notary public (Option 1) OR witnessed by two witnesses (Option 2). It must be dated when it is verified or witnessed .')
    text=text.replace('{{ limits_on_powers }}.','{{ limits_on_powers }}').replace('{{ comments_on_agents_powers }}.','{{ comments_on_agents_powers }}')
    canonical=re.sub(r'[\s_]+','',text)
    self.assertEqual(hashlib.sha256(canonical.encode('utf-8')).hexdigest(),expected)
 def test_only_selected_signing_route_is_rendered(self):
  base={'users':People([Person('Noor Hassan')]),'directive_choices':{'agent':False,'instructions':True},**{v:'' for v in PREFERENCES}}
  base['other_health_care_wishes']='Keep me comfortable.'
  for method in ['notary','witnesses']:
   with self.subTest(method=method):
    text=render(ROOT/'docassemble/HealthCareDirective2026/data/templates/health_care_directive_2026.docx',{**base,'signing_method':method})
    self.assertEqual('Notary Public' in text,method=='notary')
    self.assertEqual('(Signature of Witness One)' in text,method=='witnesses')
    self.assertEqual('(Signature of Witness Two)' in text,method=='witnesses')
    self.assertNotIn('Option 1:',text)
    self.assertNotIn('Option 2:',text)
    steps=render(ROOT/'docassemble/HealthCareDirective2026/data/templates/health_care_directive_2026_next_steps.docx',{'users':base['users'],'signing_method':method})
    self.assertEqual('You chose a notary public.' in steps,method=='notary')
    self.assertEqual('You chose 2 witnesses.' in steps,method=='witnesses')
    self.assertIn('Print multiple copies',steps)
    reminder=text[text.index('REMINDER:'):]
    self.assertIn(reminder,steps)
 def test_page_and_total_fields_are_only_in_directive(self):
  for path in (ROOT/'docassemble/HealthCareDirective2026/data/templates').glob('*.docx'):
   with self.subTest(template=path.name):
    for section in Document(path).sections:
     fields=section.footer._element.xpath('.//w:fldSimple/@w:instr')
     self.assertEqual(fields, [] if path.name.endswith('_next_steps.docx') else ['PAGE','NUMPAGES'])
 def test_optional_agent_text_has_no_added_periods(self):
  path=ROOT/'docassemble/HealthCareDirective2026/data/templates/health_care_directive_2026.docx'
  for answer in ['', 'Discuss choices with me.']:
   with self.subTest(answer=answer):
    text=render(path,{'users':People([Person('Jordan Example')]),'directive_choices':{'agent':True,'instructions':False},'primary_agent':Person('Alex Primary'),'appoint_alternate_agent':False,'limits_on_powers':answer,'comments_on_agents_powers':answer})
    self.assertNotIn('Discuss choices with me..',text)
    self.assertNotIn('\n.\n',text)
    self.assertNotIn('I MUST say that here: .',text)
    if answer:self.assertEqual(text.count(answer),2)
 def test_choices_do_not_require_unused_people_or_answers(self):
  path=ROOT/'docassemble/HealthCareDirective2026/data/templates/health_care_directive_2026.docx'
  for agent,instructions,alternate in [(False,True,False),(True,False,False),(True,True,False),(True,True,True)]:
   with self.subTest(agent=agent,instructions=instructions,alternate=alternate):
    context={'users':People([Person('Jordan Example')]),'directive_choices':{'agent':agent,'instructions':instructions}}
    if agent:
     context.update(primary_agent=Person('Alex Primary'),appoint_alternate_agent=alternate,limits_on_powers='',comments_on_agents_powers='')
     if alternate:context['alternate_agent']=Person('Taylor Alternate')
    if instructions:context.update({v:('Keep me comfortable.' if v=='other_health_care_wishes' else '') for v in PREFERENCES})
    text=render(path,context)
    self.assertEqual('Alex Primary' in text,agent)
    self.assertEqual('Taylor Alternate' in text,alternate)
    self.assertEqual('Keep me comfortable.' in text,instructions)
    self.assertNotIn('My fears about my health care:',text)
    self.assertIn('Part III: Making The Document Legal',text)
 def test_all_preferences_appear_without_losing_text(self):
  path=ROOT/'docassemble/HealthCareDirective2026/data/templates/health_care_directive_2026.docx'
  context={'users':People([Person('Jordan Example')]),'directive_choices':{'agent':False,'instructions':True}}
  context.update({v:'Distinct answer '+v+' < & >' for v in PREFERENCES})
  text=render(path,context)
  for v in PREFERENCES:self.assertIn('Distinct answer '+v+' < & >',text)
if __name__=='__main__':unittest.main()
