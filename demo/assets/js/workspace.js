/* All connected Coach changes are validated and committed locally as one batch. */
function createNowraWorkspace(app) {
  const copy = x => JSON.parse(JSON.stringify(x));
  const signature = x => JSON.stringify(x);
  const id = () => app.id();
  function model(state) {
    state.workspace ||= {version: 1, roadmaps: {}, quizzes: [], receipts: {}};
    return state.workspace;
  }
  function roadmap(state, goal) {
    const w = model(state);
    if (!w.roadmaps[goal]) w.roadmaps[goal] = app.roadmap(goal).map((p, i) => ({id: id(), title:p[0], url:p[2], project:p[3], topics:String(p[1]).split(',').map((title,j)=>({id:id(),title:title.trim(),done:!!state.tp?.[goal+'|'+i+'|'+j]})), done:!!state.tp?.[goal+'|'+i+'|'+String(p[1]).split(',').length]}));
    return w.roadmaps[goal];
  }
  function stateNow() { const state = app.get(); model(state); return state; }
  function snapshot(selection) {
    const state=stateNow();
    const before=signature(state);
    roadmap(state,state.goal);
    if(selection?.goal&&app.knownGoal(selection.goal))roadmap(state,selection.goal);
    if(signature(state)!==before && !app.save(state)) throw Error('Unable to preserve roadmap identities.');
    const plans = new Map();
    for(const row of state.events.filter(app.study)) {
      const key=row.sequenceId||'legacy:'+(row.source==='planner'?(row.goal||'Study plan'):row.id);
      if(!plans.has(key))plans.set(key,{id:key,name:row.planName||row.goal||row.title,goal:row.goal,sessions:[]});
      const {lesson,...summary}=row;plans.get(key).sessions.push(copy(summary));
    }
    return {selection:selection||null,goal:state.goal,level:state.exp,dailyMinutes:state.mins,roadmaps:copy(state.workspace.roadmaps),plans:[...plans.values()],busy:state.events.map(x=>({id:x.id,title:x.title,date:x.date,time:x.time,minutes:x.minutes||60})),tasks:copy(state.tasks),practice:{attempts:copy(state.connected?.attempts||[]),history:copy(state.practiceHistory||{}),mistakes:copy(state.practiceMiss||{}),quizzes:state.workspace.quizzes.map(({questions,...q})=>q)},certifications:copy(state.connected?.cert||{}),certs:copy(state.certs||{})};
  }
  function revision() { return signature(app.get()); }
  function prepare(operations) {
    if(!Array.isArray(operations)||!operations.length||operations.length>100)throw Error('Invalid change batch.');
    const baseline=revision(),next=copy(app.get()),changes=[],newPlans=new Map(),aliases=new Map();
    for(const op of operations) {
      if(!op||typeof op!=='object')throw Error('Invalid action.');
      const w=model(next),data=op.data||{};
      let rows,record,index,beforeCompletion;
      if(op.entity==='session') rows=next.events;
      else if(op.entity==='task') rows=next.tasks;
      else if(op.entity==='milestone') rows=roadmap(next,op.goal||next.goal);
      else if(op.entity==='topic') {
        const phase=roadmap(next,op.goal||next.goal).find(x=>x.id===(aliases.get(op.parentId)||op.parentId));
        if(!phase)throw Error('Select an existing milestone.');
        rows=phase.topics;
      } else if(op.entity==='quiz') rows=w.quizzes;
      else if(op.entity==='goal'&&op.action==='set') {
        const goal=String(data.goal||'').trim();
        if(!app.knownGoal(goal))throw Error('Choose an existing career goal.');
        changes.push({before:next.goal,after:goal});next.goal=goal;roadmap(next,goal);continue;
      } else if(op.entity==='certification'&&op.action==='set') {
        if(!['not started','preparing','scheduled','passed','retake'].includes(data.status)||!op.id)throw Error('Invalid certification status.');
        next.connected ||= {cert:{},attempts:[],applications:[]};
        const old=next.connected.cert[op.id];
        next.connected.cert[op.id]={...old,status:data.status};next.certs[op.id]=data.status==='passed'?'done':data.status==='not started'?'':'plan';
        changes.push({before:old||null,after:next.connected.cert[op.id]});continue;
      } else throw Error('Unsupported action.');
      index=rows.findIndex(x=>x.id===(aliases.get(op.id)||op.id));record=rows[index];
      if(op.entity==='session'&&record&&!app.study(record))throw Error('Only study sessions can be changed through this action.');
      if(op.action==='add') {
        record={id:id(),...copy(data)};record.id=id();
        if(op.entity==='session'){
          const key=x=>x.sequenceId||'legacy:'+(x.source==='planner'?(x.goal||'Study plan'):x.id);
          const parent=data.planId?next.events.find(x=>app.study(x)&&key(x)===data.planId):null;
          if(data.planId&&!parent)throw Error('Select an existing plan ID.');
          const group=(data.planName||'AI study plan')+'|'+(data.goal||next.goal);
          if(!newPlans.has(group))newPlans.set(group,id());
          Object.assign(record,{type:'Study session',source:'planner',sequenceId:data.planId||newPlans.get(group),goal:parent?.goal||data.goal||next.goal,planName:parent?.planName||data.planName||'AI study plan',reminder:15,notified:false});
        }
        if(op.entity==='task')record={id:record.id,t:String(data.title||''),d:false};
        if(op.entity==='milestone')record={id:record.id,title:data.title,url:data.url||'',project:data.project||'',topics:[],done:false};
        if(op.entity==='topic')record={id:record.id,title:data.title,done:false};
        if(op.entity==='quiz') {
          if(!Array.isArray(data.questions)||data.questions.length<1||data.questions.length>15)throw Error('Use 1–15 quiz questions.');
          for(const q of data.questions)if(typeof q.prompt!=='string'||!Array.isArray(q.choices)||q.choices.length!==4||new Set(q.choices).size!==4||!q.choices.every(x=>typeof x==='string'&&x.trim())||!Number.isInteger(q.answer)||q.answer<0||q.answer>3||typeof q.explanation!=='string')throw Error('Invalid quiz questions.');
          record={id:record.id,title:data.title,goal:data.goal||next.goal,questions:copy(data.questions),attempts:[]};
        }
        if(op.id)aliases.set(op.id,record.id);rows.push(record);changes.push({operationIndex:operations.indexOf(op),action:op.action,entity:op.entity,before:null,after:copy(record)});
      } else {
        if(!record)throw Error('The selected record no longer exists.');
        const before=copy(record);
        if(op.action==='remove')rows.splice(index,1);
        else if(op.action==='update') {
          if(op.entity==='quiz')throw Error('Create a new quiz instead of modifying assessment history.');
          const allowed={session:['title','date','time','minutes'],task:['title','time'],milestone:['title','url','project'],topic:['title']}[op.entity]||[];
          for(const key of Object.keys(data))if(!allowed.includes(key))throw Error('Unsupported field: '+key);
          Object.assign(record,copy(data));if(op.entity==='task'&&data.title!==undefined){record.t=data.title;delete record.title;}
        } else if(op.action==='complete'||op.action==='reopen') {
          if(!['session','task','topic','milestone'].includes(op.entity))throw Error('Assessment results require an actual attempt.');
          beforeCompletion=op.entity==='task'?!!record.d:!!record.done;
          if(op.entity==='session')beforeCompletion=undefined;
          const done=op.action==='complete';
          if(op.entity==='milestone'){for(const topic of record.topics){next.xp=Math.max(0,(next.xp||0)+(Number(done)-Number(!!topic.done))*10);topic.done=done;}}
          if(op.entity==='session')Object.assign(record,{done,completed:done,lessonDone:done});else record[op.entity==='task'?'d':'done']=done;
        } else if(op.action==='move'&&['milestone','topic'].includes(op.entity)) {
          if(!Number.isInteger(data.index)||data.index<0||data.index>=rows.length)throw Error('Invalid position.');
          rows.splice(index,1);rows.splice(data.index,0,record);
        } else throw Error('Unsupported action.');
        changes.push({operationIndex:operations.indexOf(op),action:op.action,entity:op.entity,before,after:op.action==='remove'?null:copy(record)});
      }
      if(['complete','reopen'].includes(op.action)&&beforeCompletion!==undefined){const done=op.action==='complete';const delta=Number(done)-Number(beforeCompletion);if(delta){next.xp=Math.max(0,(next.xp||0)+delta*(op.entity==='task'?20:10));}}
      if(op.action!=='remove') {
        if(op.entity==='task'&&(!record.t?.trim()||record.t.length>120))throw Error('Tasks require a title of at most 120 characters.');
        if(['session','milestone','topic','quiz'].includes(op.entity)&&(!record.title?.trim()||record.title.length>180))throw Error('Use a title of at most 180 characters.');
        if(op.entity==='topic'&&record.title.includes(','))throw Error('Use a single topic without commas.');
        if(record.url&&!/^https?:\/\//.test(record.url))throw Error('Resources must use HTTP or HTTPS links.');
      }
    }
    const changedSessions=[...new Map(changes.filter(c=>c.entity==='session'&&c.after&&['add','update'].includes(c.action)).map(c=>[c.after.id,next.events.find(row=>row.id===c.after.id)])).values()].filter(Boolean);
    const overlaps=[],pairs=new Set();
    for(const row of changedSessions){
      const start=Date.parse(row.date+'T'+row.time),end=start+Number(row.minutes)*60000;
      for(const other of next.events){
        if(other.id===row.id)continue;
        const otherStart=Date.parse(other.date+'T'+other.time),otherEnd=otherStart+(Number(other.minutes)||60)*60000;
        if(start<otherEnd&&otherStart<end){const pair=[row.id,other.id].sort().join('|');if(pairs.has(pair))continue;pairs.add(pair);overlaps.push({requested:copy(row),existing:copy(other),editable:app.study(other),operationIndex:changes.filter(c=>c.after?.id===row.id&&c.entity==='session').at(-1).operationIndex,existingOperationIndex:changes.filter(c=>c.after?.id===other.id&&c.entity==='session').at(-1)?.operationIndex});}
      }
    }
    if(overlaps.length){const conflict=new Error('The requested time overlaps an existing session. Choose what to edit; nothing has been changed.');conflict.code='schedule_conflict';conflict.conflicts=overlaps;conflict.operations=copy(operations);conflict.baseline=baseline;throw conflict;}
    const error=app.validate(changedSessions,changes.filter(c=>c.entity==='session'&&c.before).map(c=>c.before.id));
    if(error)throw Error(error);
    if(JSON.stringify(next).length>4500000)throw Error('Workspace is too large. Export a backup and reduce stored records.');
    for(const row of changedSessions)if(Date.parse(row.date+'T'+row.time)<Date.now())throw Error('Choose a future date and time for scheduled sessions.');
    // Project stable identities back to the legacy checkbox format used by existing views.
    for(const [goal,phases] of Object.entries(next.workspace.roadmaps)) {
      Object.keys(next.tp||{}).filter(k=>k.startsWith(goal+'|')).forEach(k=>delete next.tp[k]);
      Object.keys(next.completed||{}).filter(k=>k.startsWith(goal+'|')).forEach(k=>delete next.completed[k]);
      phases.forEach((p,i)=>{const oldPhase=app.get().workspace?.roadmaps?.[goal]?.find(x=>x.id===p.id);const was=oldPhase&&oldPhase.done&&oldPhase.topics.every(t=>t.done);const done=p.done&&p.topics.every(t=>t.done);if(oldPhase&&was!==done&&operations.some(op=>['complete','reopen'].includes(op.action)&&['topic','milestone'].includes(op.entity)))next.xp=Math.max(0,(next.xp||0)+(done?100:-100));p.topics.forEach((t,j)=>next.tp[goal+'|'+i+'|'+j]=t.done);next.tp[goal+'|'+i+'|'+p.topics.length]=p.done;next.completed[goal+'|'+i]=p.done&&p.topics.every(t=>t.done);});
    }
    return {id:id(),baseline,operations:copy(operations),changes,next,status:'pending'};
  }
  function apply(proposal) {
    const state=app.get();
    if(state.workspace?.receipts?.[proposal.id])throw Error('This batch was already applied.');
    if(revision()!==proposal.baseline||!app.current())throw Error('App data changed. Request a fresh preview.');
    const checked=prepare(proposal.operations),next=checked.next;
    next.workspace.receipts[proposal.id]='applied';
    const before=copy(state);delete before.workspace?.undo;
    next.workspace.undo={before,after:null};
    const comparable=copy(next);delete comparable.workspace.undo;
    next.workspace.undo.after=signature(comparable);
    if(!app.save(next))throw Error('Changes could not be saved. Nothing was applied.');
    proposal.status='applied';app.changed();const final=copy(app.get());delete final.workspace.undo;app.get().workspace.undo.after=signature(final);app.save(app.get());return next;
  }
  function preparePlan(job,rows){
    if(rows.length<1||rows.length>366||rows.some(r=>!r.lesson?.completionCheck))throw Error('Finish every lesson before saving.');
    if(model(app.get()).receipts[job.id])return {saved:true,planId:job.planId};
    const next=copy(app.get()),before=[];
    for(const old of job.replacing||[]){const current=next.events.find(e=>e.id===old.id);if(!current||signature(current)!==signature(old))throw Error('The plan changed during generation. Start a new revision.');before.push(copy(current));next.events=next.events.filter(e=>e.id!==old.id);}
    for(const resolution of job.resolutions||[]){
      const old=next.events.find(e=>e.id===resolution.id);if(old&&!app.study(old))throw Error('Edit non-study events in Calendar first.');
      if(!old||signature(old)!==signature(resolution.before))throw Error('An existing session changed. Review the conflict again.');
      before.push(copy(old));
      if(resolution.action==='remove')next.events=next.events.filter(e=>e.id!==old.id);
      else Object.assign(old,{date:resolution.date,time:resolution.time,minutes:resolution.minutes});
    }
    if(job.timeZone!==Intl.DateTimeFormat().resolvedOptions().timeZone)throw Error('Time zone changed. Revise the schedule first.');
    for(const row of rows)if(Date.parse(row.date+'T'+row.time)<Date.now())throw Error('A requested session is now in the past. Revise its date or time.');
    const conflicts=nowraLongPlan.conflicts(rows,next.events);
    const error=app.validate([...rows,...next.events.filter(e=>before.some(b=>b.id===e.id))],before.map(e=>e.id));
    if(error&&!conflicts.length)throw Error(error);
    if(conflicts.length)return {conflicts};
    next.events.push(...copy(rows));
    next.workspace.plans ||= {};
    next.workspace.plans[job.planId]={id:job.planId,name:rows[0].planName,goal:job.spec.goal,spec:copy(job.spec),outline:copy(job.outline),timeZone:job.timeZone,revision:(job.previousPlan?.revision||0)+1};
    next.workspace.receipts[job.id]='applied';
    next.workspace.undo={plan:true,id:job.planId,previousPlan:job.previousPlan||null,created:copy(rows),before,afterExisting:copy(next.events.filter(e=>before.some(b=>b.id===e.id)))};
    return {baseline:revision(),next,jobId:job.id,planId:job.planId,count:next.events.filter(e=>e.sequenceId===job.planId).length};
  }
  function applyPlan(preview){
    if(preview.jobId&&app.get().workspace?.receipts?.[preview.jobId]){if(app.get().workspace.plans?.[preview.planId])return preview.planId;throw Error('This save was undone. Prepare a fresh draft.');}
    if(preview.saved)return preview.planId;
    if(!preview.next||revision()!==preview.baseline||!app.current())throw Error('Calendar changed. Review the plan again.');
    if(JSON.stringify(preview.next).length>4500000)throw Error('Not enough storage space. Export a backup before reducing old data.');
    if(!app.save(preview.next))throw Error('Unable to save; the draft is retained.');
    if(!app.current()||app.get().events.filter(e=>e.sequenceId===preview.planId).length!==preview.count)throw Error('Save could not be confirmed. Reopen My plans before retrying.');
    app.changed();return preview.planId;
  }
  function undo() {
    const state=app.get(),entry=state.workspace?.undo;if(!entry)throw Error('Nothing to undo.');
    if(entry.plan){const affected=state.events.filter(e=>entry.created.some(c=>c.id===e.id)||entry.before.some(b=>b.id===e.id));const expected=[...new Map([...entry.created,...entry.afterExisting].map(e=>[e.id,e])).values()];if(!app.current()||affected.length!==expected.length||affected.some(e=>!expected.some(x=>signature(x)===signature(e))))throw Error('Plan changed after saving; Undo is unavailable.');const next=copy(state);next.events=next.events.filter(e=>!expected.some(x=>x.id===e.id)).concat(copy(entry.before));if(entry.previousPlan)next.workspace.plans[entry.id]=entry.previousPlan;else delete next.workspace.plans[entry.id];delete next.workspace.undo;if(!app.save(next))throw Error('Unable to undo.');app.changed();return;}
    const current=copy(state);delete current.workspace.undo;
    if(signature(current)!==entry.after||!app.current())throw Error('Data changed after this batch. Undo is unavailable.');
    const next=copy(entry.before);next.workspace.receipts={...state.workspace.receipts};
    if(!app.save(next))throw Error('Unable to restore changes.');app.changed();
  }
  function read(requests){
    if(!Array.isArray(requests)||requests.length>10)throw Error('Invalid read request.');
    return requests.map(query=>{
      if(query.kind==='roadmap'){if(!app.knownGoal(query.id))throw Error('Choose a known career roadmap.');snapshot({goal:query.id});return {query,record:copy(model(app.get()).roadmaps[query.id])};}
      const data=snapshot();let record;
      if(query.kind==='plan'){record=data.plans.find(p=>p.id===query.id);if(record){const offset=Number.isInteger(query.offset)&&query.offset>=0?query.offset:0;const full=app.get().events.filter(e=>(e.sequenceId||'legacy:'+(e.source==='planner'?(e.goal||'Study plan'):e.id))===query.id);record={...record,total:full.length,sessions:copy(full.slice(offset,offset+20)),nextOffset:offset+20<full.length?offset+20:null};}}
      else if(query.kind==='task')record=data.tasks.find(t=>t.id===query.id);
      else if(query.kind==='practice')record=data.practice;
      else throw Error('Unsupported read request.');
      if(!record)throw Error('Requested record was not found. Select an existing record.');
      return {query,record};
    });
  }
  function getPlan(id){
    const state=app.get();let plan=state.workspace?.plans?.[id];
    const rows=state.events.filter(e=>(e.sequenceId||'legacy:'+(e.source==='planner'?(e.goal||'Study plan'):e.id))===id).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    if(!rows.length)throw Error('Select a saved study plan.');
    if(!plan){const next=copy(state);model(next).plans ||= {};plan={id,name:rows[0].planName||rows[0].goal||'Study plan',goal:rows[0].goal||'Study',revision:1,timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone,outline:[],spec:{goal:rows[0].goal||'Study',startDate:rows[0].date,startTime:rows[0].time,minutes:rows[0].minutes||60,durationUnit:'days',durationCount:Math.round((Date.parse(rows.at(-1).date+'T12:00')-Date.parse(rows[0].date+'T12:00'))/86400000)+1,weekdays:[...new Set(rows.map(r=>new Date(r.date+'T12:00').getDay()))]}};next.workspace.plans[id]=plan;if(!app.save(next))throw Error('Unable to preserve plan metadata.');}
    return {plan:copy(plan),rows:copy(rows)};
  }

  return {snapshot,revision,prepare,apply,undo,read,preparePlan,applyPlan,getPlan};
}
