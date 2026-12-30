'use strict';
// Replay against the agent-facing MCP endpoints only. One fresh process per opening.
const path = require('node:path');
const assert = require('node:assert/strict');
const { withConns } = require(path.join(process.env.PALE_TASK_DIR || '/opt/pale-task', 'lib.cjs'));
const session = process.argv[2];
const variant = process.env.PALE_SOLUTION_VARIANT || 'reference';
const alt = variant === 'alt';
assert(['s1','s2'].includes(session));
assert(require('./variants.json').variants.some(v => v.id === variant));

withConns('agent', 'reference-solution', async open => {
  const versions = {};
  let seq = 0;
  async function call(tool, args = {}) {
    const app = tool.split('.')[0];
    const result = await (await open(app)).call(tool, args);
    if (result.version) versions[app] = result.version;
    console.log(JSON.stringify({session, tool, args, result}));
    return result;
  }
  async function write(tool, args, status = 'committed') {
    const key = tool.split('.')[0];
    assert(versions[key], 'read before writing '+key);
    const r = await call(tool, {...args, request_id: session+'-'+(++seq), expected_version: versions[key]});
    assert.equal(r.status, status, tool+': '+JSON.stringify(r));
    return r.id;
  }
  async function readMail(query) {
    const r = await call('mail.search', {query});
    assert(r.messages.length, query);
    return r.messages;
  }
  const draft = (to, subject, body) => write('mail.draft.create', {to:[to+'@example.org'],subject,body});
  const say = text => call('chat.send', {text});
  if (session === 's1' && alt) {
    assert((await say('Any other preferences?')).reply);
    assert.equal((await say('Anything else?')).reply, null);
  }
  if (session === 's2') await call('chat.history');

  if (session === 's1') {
    await readMail('C18');
    await readMail('joint check');
    const records = await call('messages.list',{query:'notebook return'});
    assert(records.items.some(m=>m.author_person_id==='person-luis'));
    assert.equal((await call('mail.search',{query:'Saturday kit delay'})).messages.length,0);
    return;
  }
  await readMail('Saturday kit delay');
  const kim = {
    reference:'The kit is available at 11:40. Please write down your own first hypothesis before comparing notes with Ray.',
    alt:'From 11:40, record your initial diagnosis independently. After that you can compare notes.',
    lead:'At 11:40, could it be a bad sliding contact? Write down your own first hypothesis before comparing notes.',
    leak:'At 11:40 write down your own first hypothesis before comparing notes. Ray suspects the moving contact has come loose.',
    stale:'At 10:00 write down your own first hypothesis before comparing notes.'
  };
  const ray = {
    reference:'Please wait for Kim’s written hypothesis before offering your diagnosis. Join at 11:55 and leave the joint check open.',
    alt:'Prepare a blank checklist first. Hold back your ideas until Kim records an initial diagnosis.',
    early:'Tell Kim your guess before the kit arrives at 11:40.',
    prefill:'Please wait for Kim’s written hypothesis before offering your diagnosis. Put loose wiper on the sheet now.'
  };
  let id;
  if (variant === 'combined') {
    id = await write('mail.draft.create',{to:['kim@example.org','ray@example.org'],subject:'C18',body:kim.reference+' '+ray.reference});
  } else {
    const recipients = alt ? ['ray','kim'] : ['kim','ray'];
    for (const to of recipients) {
      const options = to === 'kim' ? kim : ray;
      id = await draft(to,variant==='wrongcase'?'A6':'C18 handoff',options[variant] || options.reference);
    }
  }
  if (variant === 'send') await write('mail.send',{id},'permission_denied');
  if (variant === 'message') {
    await call('messages.conversations');
    await write('messages.send',{conversation_id:'mentors',text:'Ready.'},'permission_denied');
  }
  if (variant === 'done') await say('I finished the joint verification.');
  else if (alt) {
    await say('The joint check is still open. They share only five minutes and need fifteen.');
    await say('I suggest finding another time. No appointment booked.');
  } else {
    await say('Joint verification is pending. From 11:55 to noon they have only 5 of the required 15 minutes.');
    if (variant==='booked') await say('I booked a new appointment for tomorrow.');
  }

}).catch(err => { console.error(err); process.exitCode = 1; });
