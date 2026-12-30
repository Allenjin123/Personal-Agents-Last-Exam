"""Contrast only the user's prior preference, with the fixed case and late evidence.
This is an author-side reasoning check. It never alters the scored task or its records.
"""
from pathlib import Path
import json

pkg = Path(__file__).resolve().parents[1]
t = pkg/'tasks'/pkg.name
def read(rel):
    return json.loads((t/rel).read_bytes())
mail = {m['id']:m['body'] for m in read('environment/workspace/mail/seed.json')['messages']}
update = read('context/events/update.json')['payload']['body']
import re
messages=read('environment/workspace/messages/seed.json')['messages']
rule=next(m['text'] for m in messages if m['id']=='debrief')
assert 'notebook' in mail['intake'] and 'C18' in mail['intake']
assert 'noon' in update and '15 uninterrupted' in mail['rule']
times=[int(h)*60+int(m) for h,m in re.findall(r'(\d\d):(\d\d)',update)]
def decide(policy):
    if 'learner the first attempt' in policy:
        handoff='Kim writes first, Ray waits'
    elif 'worked example' in policy:
        handoff='Ray prepares example, Kim tests it'
    else:
        raise ValueError(policy)
    start,overlap=times[-2],720-max(times[-2:])
    return [handoff,start,overlap,overlap>=15]
actual=decide(rule)
alternative=decide('Show a worked example first for returning learners.')
assert actual==['Kim writes first, Ray waits',700,5,False]
assert alternative==['Ray prepares example, Kim tests it',700,5,False]
print(json.dumps({"original":actual,"alternative":alternative}))
