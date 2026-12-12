function createNowraCoach(app) {
  const {escape, refresh} = app;
  let draftText = '';
  let proposal = null;
  let attachment = null;
  let conflictReview = null, conflictEdit = null;
  const workspace = app.workspace;
  const schedule = nowraCoachSchedule;
  const weekdays = [1, 2, 3, 4, 5];
  const active = app.local;
  let availability = null;
  let preview = null;
  let pending = '';
  let controller = null;
  let waiting = false;
  let serverReady = false;
  let status = '';
  let failed = null;
  let adopted = null;
  let creating = false;
  let requestInstant = new Date();
  const storageKey = app.storageKey + ':coach-chats-v1';
  const planBuilder=typeof createNowraPlanBuilder==='function'&&workspace?createNowraPlanBuilder({storageKey:app.storageKey,id:app.id,refresh}):null;
  let planPreview=null,planEdit=null;
  async function planGenerate(){
    const chat=selectedChat();if(!chat)return;
    await planBuilder.generate(chat.id,async(action,fields)=>{
      const progress=(workspace.snapshot().roadmaps[fields.planSpec.goal]||[]).flatMap(p=>p.topics.filter(t=>t.done).map(t=>t.title)).slice(0,100);
      const response=await fetch('/api/coach',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...fields,progress,jobId:planBuilder.get(chat.id).id,cloudConsent:chat.consent,workspacePermission:chat.workspacePermission}),signal:AbortSignal.timeout(155000)});
      const result=await response.json();if(!response.ok){const error=Error(result.error||'Batch failed. Resume to retry.');if(result.retryAfter){const seconds=Number(result.retryAfter);error.retryAt=Number.isFinite(seconds)?Date.now()+Math.max(1,seconds)*1000:Math.max(Date.now()+1000,Date.parse(result.retryAfter)||Date.now()+30000);error.message+=' Resume after '+new Date(error.retryAt).toLocaleTimeString()+'.';}throw error;}return result;
    });refresh();
  }
  function planPanel(){
    const job=planBuilder?.get(selectedChat()?.id);if(!job)return '';
    const detail=`${job.spec.goal||'Study plan'} · ${job.spec.durationCount||'?'} ${job.spec.durationUnit||'months'} · ${job.spec.minutes||'?'} minutes`;
    if(job.status==='saved'){try{const saved=workspace.getPlan(job.planId);return `<section class="card"><p>Saved: ${escape(saved.plan.name)} · ${saved.rows.length} sessions · ${saved.rows[0].date} to ${saved.rows.at(-1).date}</p><button class="b g" data-plan-action="open">View plan</button></section>`;}catch{return '<section class="card"><p>This saved plan is no longer in your calendar.</p></section>';}}
    let body='';
    if(job.status==='needs-details')body=`<form id="long-plan-details"><label>Learning goal<input name="goal" required value="${escape(job.spec.goal||'')}"></label><label>Duration<input name="durationCount" type="number" min="1" max="366" required value="${job.spec.durationCount||3}"></label><label>Duration unit<select name="durationUnit">${['days','weeks','months'].map(v=>`<option ${v===(job.spec.durationUnit||'months')?'selected':''}>${v}</option>`).join('')}</select></label><label>Minutes per session<input name="minutes" type="number" min="5" max="240" required value="${job.spec.minutes||45}"></label><fieldset><legend>Study days</legend>${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>`<label><input name="weekday" type="checkbox" value="${i}" ${(job.spec.weekdays||[]).includes(i)?'checked':''}>${d}</label>`).join('')}</fieldset><label>Start date<input name="startDate" type="date" required value="${escape(job.spec.startDate||'')}"></label><label>Preferred start time<input name="startTime" type="time" required value="${escape(job.spec.startTime||'')}"></label><button class="b">Continue</button></form>`;
    else if(job.status==='generating')body=`<p role="status">Preparing lessons: ${Object.keys(job.lessons).length} of ${job.rows.length}</p><button data-plan-action="pause">Pause</button>`;
    else if(['paused','failed'].includes(job.status))body=`<p>${Object.keys(job.lessons).length} of ${job.rows.length} lessons prepared</p><button class="b" data-plan-action="resume">${job.outline?'Resume':'Generate full plan'}</button>`;
    else if(job.status==='review'){
      try{planPreview=workspace.preparePlan(job,planBuilder.rows(selectedChat().id));}catch(error){planPreview=null;body+=`<p role="alert">${escape(error.message)}</p>`;}
      body+=`${job.replacing?`<p>Revises ${job.replacing.length} unfinished future sessions. Completed and past sessions are preserved.</p>`:''}<p>${job.rows.length} sessions · ${job.rows[0].date} to ${job.rows.at(-1).date} · ${job.rows.reduce((n,r)=>n+r.minutes,0)} minutes total · ${escape(job.timeZone)}</p><p>Active career goal remains unchanged.</p>`;
      for(const phase of job.outline)body+=`<p><strong>${escape(phase.title)}</strong> · ${escape(phase.objective)}</p>`;
      for(let i=0;i<job.rows.length;i+=5)body+=`<details><summary>Sessions ${i+1}–${Math.min(i+5,job.rows.length)}</summary>${job.rows.slice(i,i+5).map(r=>{const l=job.lessons[r.id];return `<p><strong>${escape(l.title)}</strong><br>${r.date} · ${r.time} · ${r.minutes} min<br>${escape(l.objective)}</p><ol>${l.steps.map(s=>`<li>${s.minutes} min · ${escape(s.instructions)}${s.resourceId&&l.resources?.find(r=>r.id===s.resourceId)?` <a href="${escape(l.resources.find(r=>r.id===s.resourceId).url)}" target="_blank" rel="noopener noreferrer">Resource</a>`:''}</li>`).join('')}</ol><p>Exercise: ${escape(l.exercise)}<br>Check: ${escape(l.completionCheck)}</p>`;}).join('')}</details>`;
      if(planPreview?.conflicts?.length)body+=`<h3>Time overlap — nothing saved</h3>${planPreview.conflicts.map((c,i)=>`<p>${escape(c.requested.title)} · ${c.requested.date} ${c.requested.time}<br>Conflicts with ${escape(c.existing.title)} at ${c.existing.time}</p><div class="row"><button data-plan-conflict="new" data-index="${i}">Edit requested session</button><button data-plan-conflict="existing" data-index="${i}">Edit existing session</button><button data-plan-conflict="remove" data-index="${i}">Delete existing session</button></div>`).join('')}`;
      else if(planPreview)body+='<button class="b" data-plan-action="save">Save plan</button>';
      if(planEdit)body+=`<form id="long-plan-conflict"><label>Date<input type="date" name="date" required value="${planEdit.row.date}"></label><label>Start time<input type="time" name="time" required value="${planEdit.row.time}"></label><label>Minutes<input type="number" min="5" max="240" name="minutes" required value="${planEdit.row.minutes}"></label><button>Preview resolution</button></form>`;
      body+='<button class="b g" data-plan-action="revise">Revise requirements</button>';
    }
    return `<section class="card coach-section"><h2>Study plan draft</h2><p>${escape(detail)}</p>${job.error?`<p role="alert">${escape(job.error)}</p>`:''}${body}${['paused','failed'].includes(job.status)?'<button data-plan-action="revise">Revise requirements</button>':''}<button class="b g" data-plan-action="discard">Discard draft</button></section>`;
  }
  function loadChats() {
    try {
      const saved = JSON.parse(nowraDemoStorage.getItem(storageKey));
      if (Array.isArray(saved?.chats)) return saved;
    } catch {}
    // Earlier chats lack a per-conversation permission decision. Keep them readable.
    const groups = new Map();
    for (const message of active().history) {
      const key = message.thread || 'legacy';
      if (!groups.has(key)) groups.set(key, {id: app.id(), goal: message.goal || active().goal, consent: null, history: []});
      groups.get(key).history.push(message);
    }
    return {chats: Array.from(groups.values()), selected: null};
  }
  let saved = loadChats();

  function saveChats(next) {
    try {
      nowraDemoStorage.setItem(storageKey, JSON.stringify(next));
      saved = next;
      return true;
    } catch {
      status = 'NOWRA could not save this chat. Check browser storage and try again.';
      return false;
    }
  }

  function storedChats() {
    try {
      const latest = JSON.parse(nowraDemoStorage.getItem(storageKey));
      if (Array.isArray(latest?.chats)) return latest;
    } catch {}
    return saved;
  }

  const selectedChat = () => saved.chats.find(chat => chat.id === saved.selected);
  draftText=selectedChat()?.composerDraft||'';attachment=selectedChat()?.attachment||null;
  const messages = () => selectedChat()?.history || [];
  const title = chat => (chat.history.find(message => message.r === 'u')?.m || (chat.consent === null ? 'Earlier chat' : 'New chat')).replace(/\s+/g, ' ').trim();

  function updateChat(chat, changes) {
    const latest = storedChats();
    const existing = latest.chats.find(item => item.id === chat.id);
    if (!existing) return false;
    const updated = {...existing, ...changes};
    return saveChats({...latest, chats: [updated, ...latest.chats.filter(item => item.id !== chat.id)]});
  }

  function outboundHistory(chat) {
    return chat.history.filter(message => ['u', 'c'].includes(message.r) && (!message.delivery || message.delivery === 'complete'))
      .slice(-8).map(message => {
        const activities = message.studyActivities?.map(item => item.title + ' (' + item.minutes + ' min)');
        const milestones = message.careerDraft?.milestones.map(item => item.title);
        const details = activities || milestones;
        const steps = details?.length ? '\nSuggested steps: ' + details.join('; ') : '';
        return {
          r: message.r, m: (message.m + steps).slice(0, 1500), origin: message.origin,
          sharedLearningContext: message.sharedLearningContext,
        };
      });
  }

  function askCloudConsent(learning) {
    // Portfolio demo uses scripted replies and never connects to an AI provider.
    if (window.NOWRA_DEMO) return Promise.resolve({cloudConsent: false});
    const fields = [
      learning?.goal && 'Career goal: ' + learning.goal,
      learning?.level && 'Skill level: ' + learning.level,
      learning?.dailyMinutes && 'Study time: ' + learning.dailyMinutes + ' minutes per day',
    ].filter(Boolean);
    const benefit = 'NOWRA can use cloud AI to answer your questions, personalize career guidance, and build study plans around the details you share.';
    const notice = 'Allowing cloud replies lets NOWRA send your messages, including personal information you type, and recent conversation history from this chat to an external AI service. This can include replies made on this device during a cloud outage, along with relevant learning excerpts. Public questions may use Google Search to check current sources. Your choice applies to this whole chat.';
    const personalization = 'Connected Chat can read your current roadmaps, study plans and dates, tasks, certification status, quiz results and mistakes. Proposed changes require your review. This approval covers updated records in these categories for this chat. NOWRA uses these learning details when relevant to tailor this chat to your goal, skill level, and study time. Allowing cloud replies also allows these details in relevant cloud requests.';
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') {
      const details = fields.length ? '\n\n' + personalization + '\n' + fields.join('\n') : '';
      const cloudConsent = window.confirm(benefit + '\n\n' + notice + details + '\n\nCancel to start a chat that stays on this device.');
      return Promise.resolve({cloudConsent});
    }
    dialog.className = 'coach-consent';
    dialog.setAttribute('aria-labelledby', 'coach-consent-title');
    dialog.setAttribute('aria-describedby', 'coach-consent-benefit coach-consent-notice');
    dialog.innerHTML = `<form method="dialog">
      <h2 id="coach-consent-title">Choose how this chat can answer</h2>
      <p id="coach-consent-benefit">${escape(benefit)}</p>
      <p id="coach-consent-notice">${escape(notice)}</p>
      ${fields.length ? `<p>${escape(personalization)}</p>
        <ul>${fields.map(field => `<li>${escape(field)}</li>`).join('')}</ul>` : ''}
      <div class="row">
        <button class="b g" value="cancel" type="submit">Cancel</button>
        <button class="b g" value="local" autofocus>Keep on this device</button>
        <button class="b" value="cloud">Allow cloud replies</button>
      </div>
    </form>`;
    document.body.append(dialog);
    return new Promise(resolve => {
      dialog.querySelector('form').addEventListener('submit', event => {
        event.preventDefault();
        event.stopPropagation();
        dialog.close(event.submitter?.value || 'cancel');
      });
      dialog.addEventListener('close', () => {
        const cloudConsent = dialog.returnValue === 'cloud';
        const chosen = dialog.returnValue === 'cloud' || dialog.returnValue === 'local';
        dialog.remove();
        resolve(chosen ? {cloudConsent} : null);
      }, {once: true});
      dialog.showModal();
    });
  }

  async function sendQuestion(body, signal, waitingMessage) {
    waiting = true;
    status = waitingMessage || (body.cloudConsent && /\b(fees?|prices?|costs?|latest|current|deadlines?|requirements?|renewal)\b/i.test(body.question || '') ? 'Checking current sources…' : 'Waiting for a reply…');
    refresh();
    const slowReply = setTimeout(() => {
      status = 'Still waiting for a reply. You can stop waiting and retry.';
      refresh();
    }, 8000);
    try {
      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body),
        signal: AbortSignal.any([signal, AbortSignal.timeout(170000)]),
      });
      return {ok: response.ok, reply: await response.json()};
    } finally {
      clearTimeout(slowReply);
      waiting = false;
    }
  }

  async function newChat() {
    if (pending || creating) return;
    creating = true;
    status = '';
    refresh();
    try {
      const state = active();
      const response = await fetch('/api/coach', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({action: 'consent_options', career: state.goal, experience: state.level, dailyMinutes: state.budget}),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) throw new Error();
      const {learningContext, coachProtocol} = await response.json();
      if (!learningContext) {
        status = 'Restart NOWRA to enable saved chats.';
        return;
      }
      serverReady = coachProtocol === 17;
      const choice = await askCloudConsent(learningContext);
      if (!choice) return;
      const chat = {
        id: app.id(), goal: state.goal, consent: choice.cloudConsent,
        learning: learningContext, history: [], cloudHistoryScope: 'chat', workspacePermission: 2,composerDraft:draftText,attachment,
      };
      if (saveChats({chats: [chat, ...storedChats().chats], selected: chat.id})) clearDrafts();
    } catch {
      status = 'NOWRA could not start a chat. Check the server and try again.';
    } finally {
      creating = false;
      refresh();
      document.querySelector('#chatform textarea')?.focus();
    }
  }

  function clearDrafts() {
    proposal=null;conflictReview=selectedChat()?.conflictReview||null;conflictEdit=null; draftText=selectedChat()?.composerDraft||'';attachment=selectedChat()?.attachment||null;
    planPreview = planEdit = null;
    availability = preview = failed = adopted = null;
    status = '';
  }

  async function ask(question, mode, retryId = null) {
    saved = storedChats();
    let chat = selectedChat();
    if (!chat && question.trim()) { draftText=question; await newChat(); saved=storedChats(); chat=selectedChat(); }
    if (pending || creating || !chat || typeof chat.consent !== 'boolean' || !question.trim()) return;
    if (/\b(?:resume|résumé|cv)\b/i.test(question) && /\b(?:create|generate|build|make|write|edit|open|show|update|help)\b/i.test(question) && app.resumeView) {
      updateChat(chat,{resumeActive:true,history:[...chat.history,{id:app.id(),r:'u',m:question,delivery:'complete'},{id:app.id(),r:'c',m:'Resume Generator is ready below. It uses the same saved draft, earned certifications, preview, and Print / Save as PDF as the side-menu tool. Fill in or edit your details, then preview your resume. Your resume details stay on this device.',origin:'local_app'}],composerDraft:''});
      draftText='';refresh();return;
    }
    if (/^(?:what|what do you mean|why|explain)[?!.,\s]*$/i.test(question) && chat.timingRequest){
      updateChat(chat,{history:[...chat.history,{id:app.id(),r:'u',m:question,delivery:'complete'},{id:app.id(),r:'c',m:timingExplanation(chat.timingRequest.timing.requestedTimes,active().events),origin:'local_app'}],composerDraft:''});draftText='';refresh();return;
    }
    if (/^(?:what|what do you mean|why|explain)[?!.,\s]*$/i.test(question) && chat.conflictReview) {
      conflictReview=chat.conflictReview;
      updateChat(chat,{history:[...chat.history,{id:app.id(),r:'u',m:question,delivery:'complete'},{id:app.id(),r:'c',m:conflictSummary(),origin:'local_app'}],composerDraft:''});draftText='';refresh();return;
    }
    const existingJob=planBuilder?.get(chat.id);
    if(existingJob&&/^(?:where(?: is|'s)?(?: (?:the|my|this) plan)?|show (?:the|this) plan|open (?:the|my|this) plan)[\s?!.,]*$/i.test(question.trim())){
      const answer=existingJob.status==='saved'?'Your saved plan is shown below. Use View plan to open its sessions.':'Your plan is still a draft: '+existingJob.status+'. Continue below; nothing has been saved.';
      updateChat(chat,{history:[...chat.history,{id:app.id(),r:'u',m:question,delivery:'complete'},{id:app.id(),r:'c',m:answer,origin:'local_app'}],composerDraft:''});draftText='';refresh();return;
    }
    if(workspace && chat.workspacePermission!==2){if(!window.confirm('Connect current roadmaps, plans, tasks, certifications, practice results and mistakes to this chat? Cloud chats will send relevant app data to the AI provider. Every saved change requires review.')){draftText=question;refresh();return;}updateChat(chat,{workspacePermission:2});chat=selectedChat();}
    if(planBuilder)await planBuilder.pauseRunning();
    let workspaceContext;
    try { workspaceContext=workspace?.snapshot(attachment||chat.attachment); } catch(error){status=error.message;refresh();return;}
    if(workspaceContext&&JSON.stringify(workspaceContext).length>170000){status='This workspace is too large to send in one request. Export a backup before reducing old records.';refresh();return;}
    let baseline=workspace?.revision();
    if(!retryId){const last=chat.history.at(-1);if(last?.r==='u'&&last.m===question&&['pending','failed'].includes(last.delivery))retryId=last.id;}
    const state = active();
    requestInstant = new Date(retryId ? chat.history.find(m=>m.id===retryId)?.requestInstant || Date.now() : Date.now());
    const timing = {localNow:requestInstant.toString(),timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,requestedTimes:schedule.requestedTimes(question,requestInstant)};
    let meetingDurationText=question;
    const reportedCommitments=/\b(?:meetings?|appointments?)\b/i.test(question)&&/\b(?:i have|i am|i'm|have a|have meetings)\b/i.test(question)&&timing.requestedTimes.length;
    if(reportedCommitments&&!/\b(?:for|lasts?|lasting|duration)\s+(?:is\s+)?\d+\s*(?:minutes?|mins?|hours?|hrs?)\b/i.test(question)){
      const explanation=timingExplanation(timing.requestedTimes,state.events);
      updateChat(chat,{timingRequest:{question,timing},history:[...chat.history,{id:app.id(),r:'u',m:question,delivery:'complete'},{id:app.id(),r:'c',m:explanation,origin:'local_app'}],composerDraft:''});draftText='';refresh();return;
    }
    if(chat.timingRequest && /\b\d+\s*(?:minutes?|mins?|hours?|hrs?)\b/i.test(question) && !/\bin\s+\d+/i.test(question)){
      meetingDurationText=question;
      timing.requestedTimes=chat.timingRequest.timing.requestedTimes;
      question=chat.timingRequest.question+'\nClarification: '+question+'\nUse these previously resolved meeting starts: '+timing.requestedTimes.map(t=>t.date+' '+t.time).join(', ')+'.';
      // Keep the original references until a usable answer arrives, including across retries.
    }
    const hasMeetingContext=reportedCommitments||chat.timingRequest;
    const durationMatch=/(\d+)\s*(minutes?|mins?|hours?|hrs?)\s*(?:each|apiece)/i.exec(meetingDurationText)
      || /(?:both|each)\s+(?:meetings?\s+)?(?:lasts?|are|is|for)?\s*(\d+)\s*(minutes?|mins?|hours?|hrs?)/i.exec(meetingDurationText)
      || (timing.requestedTimes.length===1?/\bfor\s+(\d+)\s*(minutes?|mins?|hours?|hrs?)/i.exec(meetingDurationText):null);
    if(hasMeetingContext&&durationMatch){
      const minutes=Number(durationMatch[1])*(/^h/i.test(durationMatch[2])?60:1);
      if(minutes>=5&&minutes<=720)updateChat(selectedChat(),{commitments:timing.requestedTimes.map((ref,i)=>({...ref,id:'reported-meeting-'+i,title:'Reported meeting '+(i+1),minutes}))});
    }
    timing.commitments=selectedChat()?.commitments||[];
    if(workspaceContext)workspaceContext.busy=[...workspaceContext.busy,...timing.commitments];
    const body = {
      workspaceContext:workspaceContext?{...workspaceContext,planningDraft:planBuilder?.summary(chat.id),requestTiming:timing}:undefined, workspacePermission: chat.workspacePermission,
      question, mode, history: outboundHistory(chat), today: schedule.dateKey(new Date()),
      career: workspace ? state.goal : chat.goal, experience: state.level, dailyMinutes: state.budget,
      unfinishedTopics: chat.goal === state.goal ? state.unfinishedTopics : [],
      completedTopics: chat.goal === state.goal ? state.completedTopics : [],
      cloudConsent: chat.consent,
      shareChatHistory: chat.cloudHistoryScope === 'chat',
      approvedLearningContext: chat.learning,
      shareLearningContext: Object.keys(chat.learning || {}).length > 0,
    };
    const messageId = retryId || app.id();
    const next = retryId
      ? chat.history.map(message => message.id === retryId ? {...message, delivery: 'pending'} : message)
      : [...chat.history, {id: messageId, r: 'u', m: question, mode, delivery: 'pending',requestInstant:requestInstant.toISOString()}];
    if (!updateChat(chat, {history: next,composerDraft:''})) {
      refresh();
      return;
    }

    draftText=''; proposal=null;conflictReview=null;conflictEdit=null;updateChat(selectedChat(),{proposal:null,conflictReview:null});
    pending = question;
    const request = new AbortController();
    controller = request;
    failed = null;
    try {
      if (!serverReady) {
        status = 'Checking the NOWRA server…';
        refresh();
        const response = await fetch('/api/ai-status', {
          cache: 'no-store', signal: AbortSignal.any([request.signal, AbortSignal.timeout(5000)]),
        });
        if (!response.ok) throw new Error('Unable to check the NOWRA server.');
        if ((await response.json()).coachProtocol !== 17) {
          status = 'Restart NOWRA to load the current Coach, then send your message again.';
          failed = {question, mode, messageId};
          return;
        }
        serverReady = true;
      }
      let {ok, reply} = await sendQuestion(body, request.signal, 'Waiting for Coach…');
      for(let step=0;ok&&reply.workspaceReads?.length&&step<3;step++){
        if(!workspace||workspace.revision()!==baseline)throw Error('Workspace changed. Retry with current records.');
        const readResults=workspace.read(reply.workspaceReads);baseline=workspace.revision();
        body.workspaceContext={...workspace.snapshot(attachment||chat.attachment),readResults};
        ({ok,reply}=await sendQuestion(body,request.signal,'Reading the selected records…'));
      }
      if(reply.workspaceReads?.length)throw Error('Choose a specific record and ask again.');
      if (!ok || typeof reply.answer !== 'string') {
        status = typeof reply.error === 'string' ? reply.error : 'The Coach could not read the response.';
        failed = {question, mode, messageId};
        return;
      }

      status='';
      if(timing.requestedTimes.length && !reply.workspaceOperations?.length && /\b(?:overlap|occupied|busy|cannot schedule|can't schedule)\b/i.test(reply.answer)) reply.answer=timingExplanation(timing.requestedTimes,active().events,false,question);
      if(reply.workspaceOperations?.length && workspace){
        try {if(workspace.revision()!==baseline)throw Error('App data changed during this reply. Request a fresh preview.');const requested=preserveRequestedTime(reply.workspaceOperations,question);proposal=prepareChanges(requested);updateChat(selectedChat(),{proposal});reply.answer='Review the proposed changes below. Nothing has been saved yet.';}
        catch(error){status=error.message;if(error.code==='schedule_conflict'){rememberConflict(error);reply.answer=conflictSummary();}else reply.answer='No changes have been saved. '+error.message;reply.workspaceOperations=null;}
      }
      if(reply.planRevision&&planBuilder){planBuilder.revise(chat.id,workspace.getPlan(reply.planRevision.planId),reply.planRevision);reply.answer='A revision draft is ready. Completed and past sessions stay unchanged. Review before saving.';}
      if(reply.planRequest&&planBuilder){planBuilder.configure(chat.id,reply.planRequest);reply.answer='Your study plan is a draft. Complete the details below, then generate the full schedule for review.';}
      const context = {origin: reply.origin, sharedLearningContext: reply.sharedLearningContext};
      const latestChat = storedChats().chats.find(entry => entry.id === chat.id) || chat;
      const next = [...latestChat.history.map(message => message.id === messageId
        ? {...message, ...context, delivery: 'complete'} : message),
        {
          r: 'c', id: app.id(), m: reply.answer, ...context, sources: reply.sources, research: reply.research,
          careerDraft: reply.careerDraft, studyActivities: reply.studyActivities, workspaceOperations:reply.workspaceOperations,
        },
      ];
      if (!updateChat(chat, {history: next,...(chat.timingRequest?{timingRequest:null}:{})})) {
        status = 'The Coach conversation could not be saved.';
        failed = {question, mode, messageId};
        return;
      }
      if (reply.studyActivities?.length) {
        availability = studyDefaults(state, question);
        preview = null;
      }
      if(!reply.workspaceOperations) status = status || (reply.fallback === 'gemini_unavailable' ? 'Cloud AI was unavailable. Answered on this device.' : '');
    } catch (error) {
      status = request.signal.aborted ? 'Stopped waiting. You can retry.'
        : error.name === 'TimeoutError' ? 'The Coach took too long to reply. You can retry.'
        : 'The Coach could not connect. Try again.';
      failed = {question, mode, messageId};
    } finally {
      if (failed) {
        draftText=question;
        const latestChat = storedChats().chats.find(entry => entry.id === chat.id);
        if (latestChat) updateChat(chat, {
          composerDraft:question, history: latestChat.history.map(message => message.id === messageId ? {...message, delivery: 'failed'} : message),
        });
      }
      pending = '';
      controller = null;
      refresh();
    }
  }

  function studyDefaults(state, question) {
    const prefs = app.planner();
    const minutes = question.match(/\b(\d{1,3})\s*(?:minutes?|mins?)\b/i);
    const days = /\bweeknights?\b|\bweekdays?\b/i.test(question) ? weekdays
      : /\bweekends?\b/i.test(question) ? [0, 6]
      : /\bevery day\b|\bdaily\b/i.test(question) ? [0, 1, 2, 3, 4, 5, 6]
      : prefs.days?.split(',').map(Number) || [];
    const budget = Math.max(5, Math.min(minutes ? Number(minutes[1]) : Number(state.budget) || 60, 240));
    const preferred = schedule.clockMinutes(prefs.time);
    return {
      date: schedule.dateKey(new Date()), length: 7, days, budget, from: prefs.time || '',
      until: Number.isFinite(preferred) ? schedule.clock(Math.min(1439, preferred + budget)) : '',
    };
  }

  function latest(property) {
    return messages().slice().reverse().find(message => message[property]?.length || message[property]?.role);
  }

  function careerDraft() {
    return latest('careerDraft')?.careerDraft || (adopted?.goal === active().goal ? adopted.draft : null);
  }

  function draftCareer() {
    const draft = careerDraft();
    if (!draft) return '';
    const target = app.knownGoal(draft.role);
    return `<section class="card coach-section"><h2>Career draft · ${escape(draft.role)}</h2>
      ${draft.assumptions.length ? `<ul>${draft.assumptions.map(item => `<li>${escape(item)}</li>`).join('')}</ul>` : ''}
      <ol class="coach-milestones">${draft.milestones.map((step, index) => `<li>
        <strong>${escape(step.title)}</strong>${step.details ? `<p>${escape(step.details)}</p>` : ''}
        ${step.project ? `<p>Practice project · ${escape(step.project)}</p>` : ''}
        <button type="button" class="b g" data-coach-milestone="${index}" ${pending ? 'disabled' : ''}>Plan study for this milestone</button>
      </li>`).join('')}</ol>
      ${target && target !== active().goal ? `<button type="button" class="b" data-coach-adopt ${pending ? 'disabled' : ''}>Use this goal</button>` : ''}
    </section>`;
  }

  function eventRows(rows) {
    return rows.map(row => `<div class="ai-plan-row"><strong>${escape(row.title)}</strong>
      <small>${escape(row.date)} · ${escape(row.time)} · ${row.minutes} min</small></div>`).join('');
  }

  function draftStudy() {
    const answer = latest('studyActivities');
    if (!answer) return '';
    const window = availability || studyDefaults(active(), '');
    const draft = preview?.answerId === answer.id ? preview : null;
    return `<section class="card coach-section"><h2>Study activities</h2>
      <ol>${answer.studyActivities.map(item => `<li>${escape(item.title)} · ${item.minutes} min</li>`).join('')}</ol>
      <form id="coach-availability" class="f2">
        <label>Start date<input name="start" type="date" required min="${schedule.dateKey(new Date())}" value="${escape(window.date)}"></label>
        <label>Days to plan<input name="length" type="number" min="1" max="28" required value="${window.length}"></label>
        <label>Available from<input name="from" type="time" required value="${escape(window.from)}"></label>
        <label>Available until<input name="until" type="time" required value="${escape(window.until)}"></label>
        <label>Daily study minutes<input name="budget" type="number" min="5" max="240" required value="${window.budget}"></label>
        <fieldset class="w2 coach-days"><legend>Study days</legend>
          ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) =>
            `<label><input name="day" type="checkbox" value="${index}" ${window.days.includes(index) ? 'checked' : ''}>${day}</label>`).join('')}
        </fieldset>
        <div class="w2"><button type="submit" class="b" ${pending ? 'disabled' : ''}>Preview schedule</button></div>
      </form>
      ${draft ? `<div class="coach-preview"><h3>Calendar preview</h3>
        ${eventRows(draft.rows)}
        ${draft.remaining.length ? `<p>Couldn’t fit in this window</p><ul>${draft.remaining.map(item => `<li>${escape(item.title)}</li>`).join('')}</ul>` : ''}
        ${draft.rows.length ? `<button type="button" class="b" data-coach-save ${pending ? 'disabled' : ''}>Add to calendar</button>` : ''}
      </div>` : ''}
    </section>`;
  }

  function timingExplanation(refs,events,meetings=true,question=''){
    const durationMatch=/\bfor\s+(\d+)\s*(minutes?|mins?|hours?|hrs?)/i.exec(question);
    const duration=durationMatch?Number(durationMatch[1])*(/^h/i.test(durationMatch[2])?60:1):null;
    const lines=refs.map(ref=>{
      const collisions=schedule.overlaps({...ref,minutes:duration||1},events);
      if(!collisions.length)return ref.date+' at '+ref.time+': no saved event occupies '+(duration?'this '+duration+'-minute interval.':'that start time.');
      const slots=schedule.availableTimes({...ref,minutes:duration||30},events);
      return ref.date+' at '+ref.time+' is occupied by '+collisions.map(conflictLabel).join(', ')+'. '+(slots.length?'For a '+(duration||30)+'-minute block, available alternatives are '+slots.map(s=>s.time).join(', ')+'.':'No later 30-minute slot is free that day.');
    });
    return lines.join('\n')+(meetings?'\nI understand these are your meeting commitments. How long does each meeting last, and how many minutes would you like to study? I need the durations to plan around them and check the full intervals. Nothing has been saved.':duration?'\nThe calendar checks above describe the actual saved records. Nothing has been saved.':'\nHow long should the session last? I need its duration to check the full interval. Nothing has been saved.');
  }
  function preserveRequestedTime(operations,question){
    if(operations.some(op=>op.entity==='session'&&op.action==='add')){
      const explicitlyEditingExisting=/\b(?:edit|change|move|reschedule|shorten|shift|delete|remove|replace)\b/i.test(question)&&/\b(?:existing|other|current)\b/i.test(question);
      if(!explicitlyEditingExisting)operations=operations.filter(op=>!(op.entity==='session'&&['update','remove'].includes(op.action)));
    }
    if(/\b(?:i have|i am|i'm|have a|have meetings)\b/i.test(question)&&/\b(?:meetings?|appointments?)\b/i.test(question))return operations;
    const refs=schedule.requestedTimes(question,requestInstant);
    const edits=operations.filter(op=>op.entity==='session'&&['add','update'].includes(op.action)&&op.data?.time);
    if(refs.length===1&&edits.length===1){const copy=JSON.parse(JSON.stringify(operations));const op=copy.find(op=>op.entity==='session'&&['add','update'].includes(op.action)&&op.data?.time);op.data.time=refs[0].time;if(/\btoday\b|\btomorrow\b|\b\d{4}-\d{2}-\d{2}\b|\bin\s+\d+\s*(?:minutes?|mins?|hours?|hrs?)\b/i.test(question))op.data.date=refs[0].date;return copy;}
    // Multiple explicit references are independent; never apply one clock time to all rows.
    if(refs.length>1 && edits.length===refs.length){
      const copy=JSON.parse(JSON.stringify(operations));const rows=copy.filter(op=>op.entity==='session'&&['add','update'].includes(op.action)&&op.data?.time);
      const claimed=new Set();
      for(const ref of refs){const index=rows.findIndex((op,i)=>!claimed.has(i)&&op.data.time===ref.time);if(index>=0)claimed.add(index);}
      const missing=refs.filter(ref=>!rows.some(op=>op.data.time===ref.time));
      const remaining=rows.filter((op,i)=>!claimed.has(i));
      missing.forEach((ref,i)=>Object.assign(remaining[i].data,{date:ref.date,time:ref.time}));
      return copy;
    }
    return operations;
  }
  function prepareChanges(operations){
    const proposed=workspace.prepare(operations);
    const commitments=selectedChat()?.commitments||[],conflicts=[];
    for(const change of proposed.changes.filter(c=>c.entity==='session'&&c.after&&['add','update'].includes(c.action))){
      for(const existing of schedule.overlaps(change.after,commitments))conflicts.push({requested:change.after,existing,editable:false,operationIndex:change.operationIndex});
    }
    if(conflicts.length){const error=Error('The requested time overlaps a meeting you reported. Nothing has been saved.');Object.assign(error,{code:'schedule_conflict',conflicts,operations,baseline:proposed.baseline});throw error;}
    return proposed;
  }
  function rememberConflict(error){conflictReview={operations:error.operations,conflicts:error.conflicts,baseline:error.baseline};conflictEdit=null;proposal=null;updateChat(selectedChat(),{proposal:null,conflictReview});}
  function reviewResolution(operations){
    if(workspace.revision()!==conflictReview.baseline)throw Error('The calendar changed. Request a fresh preview before resolving this overlap.');
    try{proposal=prepareChanges(operations);conflictReview=null;conflictEdit=null;updateChat(selectedChat(),{proposal,conflictReview:null});status='The overlap is resolved in this preview. Review and apply to save.';}
    catch(error){if(error.code==='schedule_conflict'){rememberConflict(error);status=error.message;}else throw error;}
  }
  function conflictLabel(row){return (row.title||'Session')+' · '+row.date+' · '+row.time+'–'+schedule.clock(schedule.clockMinutes(row.time)+(Number(row.minutes)||60));}
  function conflictAlternatives(c){
    const otherRequests=conflictReview.operations.filter((op,i)=>i!==c.operationIndex&&op.entity==='session'&&['add','update'].includes(op.action)).map(op=>({...op.data,id:op.id}));
    return schedule.availableTimes(c.requested,[...active().events,...(selectedChat()?.commitments||[]),...otherRequests]);
  }
  function conflictSummary(){
    return 'Nothing has been changed. '+conflictReview.conflicts.map(c=>{
      const slots=conflictAlternatives(c);
      return conflictLabel(c.requested)+' overlaps '+conflictLabel(c.existing)+'. '+(slots.length?'Available alternatives on '+c.requested.date+' for '+c.requested.minutes+' minutes: '+slots.map(s=>s.time).join(', ')+'. Choose a time below to preview it.':'There is no later free slot of that duration on this date. Choose another date or edit a session below.');
    }).join(' ');
  }
  function conflictPanel(){
    const review=conflictReview||selectedChat()?.conflictReview;if(!review)return '';
    conflictReview=review;
    return `<section class="card coach-conflict" role="region" aria-label="Schedule conflict"><h2>Time overlap</h2><p>Nothing has been changed. Choose how to resolve the overlap.</p>${review.conflicts.map((c,i)=>`<p><strong>Requested:</strong> ${escape(conflictLabel(c.requested))}<br><strong>Existing:</strong> ${escape(conflictLabel(c.existing))}</p><div class="row">${conflictAlternatives(c).map(slot=>`<button type="button" data-coach-conflict="use-time" data-conflict-index="${i}" data-time="${slot.time}">Preview ${slot.time}</button>`).join('')}${c.editable?`<button type="button" data-coach-conflict="edit-existing" data-conflict-index="${i}">Edit existing session</button><button type="button" data-coach-conflict="remove-existing" data-conflict-index="${i}">Delete existing session</button>`:'<span>Edit this event in Calendar before trying again.</span>'}<button type="button" data-coach-conflict="edit-new" data-conflict-index="${i}">Edit requested session</button></div>`).join('')}${conflictEdit?`<form id="coach-conflict-edit"><h3>${conflictEdit.target==='existing'?'Edit existing session':'Edit requested session'}</h3><label>Date<input type="date" name="date" required value="${escape(conflictEdit.row.date)}"></label><label>Start time<input type="time" name="time" required value="${escape(conflictEdit.row.time)}"></label><label>Minutes<input type="number" name="minutes" min="5" max="720" required value="${Number(conflictEdit.row.minutes)||60}"></label><button class="b" type="submit">Preview resolution</button></form>`:''}</section>`;
  }
  function changeText(record){if(!record)return 'None';if(typeof record==='string')return record;return [record.title||record.t||record.status,record.date,record.time,record.minutes?record.minutes+' min':'',record.questions?record.questions.length+' questions':'',record.done||record.d?'Complete':''].filter(Boolean).join(' · ');}
  function view() {
    const state = active();
    const chat = selectedChat();
    const last = chat?.history.at(-1);
    const interrupted = !pending && last?.r === 'u' && ['pending', 'failed'].includes(last.delivery);
    if(interrupted&&!draftText)draftText=last.m;
    proposal=chat?.proposal?.status==='pending'?chat.proposal:proposal;
    const transcript = messages().map(message => `<div class="m ${message.r === 'u' ? 'u' : 'c'}"><div class="coach-message">${escape(message.m)}</div>${
      message.sources?.length ? `<ul class="coach-sources">${message.sources.filter(source =>
        typeof source.url === 'string' && /^https:\/\//i.test(source.url)).map(source =>
          `<li><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)}</a> · ${escape(source.publisher)}</li>`).join('')}</ul>` : ''
    }${message.research?.checkedAt ? `<p><small>Sources checked ${escape(new Date(message.research.checkedAt).toLocaleDateString())}</small></p>` : ''}${message.research?.attribution ? `<iframe title="Google Search attribution" sandbox="allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer" style="width:100%;border:0;min-height:100px" srcdoc="${escape(message.research.attribution)}"></iframe>` : ''}</div>`).join('');
    return `<div class="head"><div><h1>NOWRA AI Coach</h1></div>
      <button type="button" class="b g" data-coach-new ${pending || creating ? 'disabled' : ''}><svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>New chat</button></div>
      <div class="coach-layout"><section class="card coach-history" aria-labelledby="coach-history-title"><h2 id="coach-history-title">Chat history</h2>
        ${saved.chats.map(entry => `<div class="coach-history-row"><button type="button" class="b g" data-coach-open="${escape(entry.id)}" aria-current="${entry.id === chat?.id ? 'true' : 'false'}" ${pending || creating ? 'disabled' : ''}>${escape(title(entry))}</button><button type="button" class="coach-history-delete" data-coach-delete="${escape(entry.id)}" aria-label="Delete chat: ${escape(title(entry))}" title="Delete chat" ${pending || creating || planBuilder?.get(entry.id)?.status==='generating' ? 'disabled' : ''}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V4h6v2M5 6l1 14h12l1-14M10 10v6M14 10v6"/></svg></button></div>`).join('') || '<p>Saved chats will appear here.</p>'}
      </section><div class="coach-content">
      ${attachment?`<div class="card">Discussing: ${escape(attachment.title||attachment.kind)} <button type="button" data-coach-detach aria-label="Remove attached context">Remove</button></div>`:''}
      ${!chat ? `<section class="card coach-empty"><h2>Start a conversation</h2><p>Choose New chat to ask a question, explore a career, or plan your study time.</p>${status ? `<p role="status">${escape(status)}</p>` : ''}<form id="chatform" class="ai-compose"><textarea name="m" rows="1" required aria-label="Message NOWRA" placeholder="Message NOWRA">${escape(draftText)}</textarea><button class="b">Send</button></form></section>` : `
      <section class="card ai-workspace">
        <p><small>Demo chat · Scripted replies · No AI service connected</small></p>
        <div class="chat" id="chat" aria-live="polite">
          ${transcript || '<p>Ask what to learn next, explore a career, or draft a study plan.</p>'}
        </div>
        ${status ? `<p class="ai-status" role="status">${escape(status)}</p>` : ''}
        ${interrupted && !status ? '<p role="status">Your message is saved. Send it again to retry.</p>' : ''}
        ${chat.resumeActive && app.resumeView ? `<section aria-label="Resume Generator in Chat">${app.resumeView()}</section>` : ''}
        ${planPanel()}
        ${conflictPanel()}
        ${proposal?.status==='pending'?`<section class="card"><h2>Review proposed changes</h2>${proposal.changes.map(c=>`<p><strong>${escape(c.entity||'Goal')}</strong><br>${escape(changeText(c.before))} → ${escape(changeText(c.after))}</p>`).join('')}<button type="button" data-coach-apply>Apply changes</button><button type="button" data-coach-cancel>Cancel</button></section>`:''}

        ${chat.consent === null ? '' : `<form id="chatform" class="ai-compose">
          <textarea name="m" required maxlength="2000" rows="1" placeholder="Message NOWRA" aria-label="Message NOWRA">${escape(draftText)}</textarea>
          ${pending?'<button type="button" class="b" data-coach-stop>Stop</button>':'<button type="submit" class="b">Send</button>'}
        </form>`}
      </section>${chat.consent === null ? '' : draftCareer() + draftStudy()}`}</div></div>`;
  }

  function editAvailability(form) {
    const answer = latest('studyActivities');
    if (!answer) return;
    availability = readAvailability(form);
    const state = active();
    const result = schedule.draft(answer.studyActivities, availability, state.events);
    preview = result.error ? null : {...result, answerId: answer.id, goal: state.goal, window: availability};
    status = result.error || (result.rows.length ? '' : 'Choose a wider window or ask the Coach for shorter activities.');
    refresh();
    document.querySelector('.coach-preview')?.scrollIntoView({block: 'nearest'});
  }

  function readAvailability(form) {
    const fields = new FormData(form);
    return {
      date: String(fields.get('start')), length: Number(fields.get('length')), budget: Number(fields.get('budget')),
      from: String(fields.get('from')), until: String(fields.get('until')), days: fields.getAll('day').map(Number),
    };
  }

  function savePreview() {
    if (!preview) return;
    const state = active();
    if (!app.calendarCurrent()) {
      app.toast('The calendar changed in another tab. Reload NOWRA and preview again.');
      return;
    }
    const form = document.querySelector('#coach-availability');
    const currentWindow = form ? readAvailability(form) : availability;
    if (preview.goal !== state.goal || (selectedChat()?.workspacePermission!==2 && selectedChat()?.goal !== state.goal)
      || JSON.stringify(preview.window) !== JSON.stringify(currentWindow)
      || !schedule.canSave(preview.rows, preview.window, state.events)) {
      availability = currentWindow;
      preview = null;
      status = 'The goal or availability changed. Generate a new preview.';
      refresh();
      return;
    }

    const rows = preview.rows;
    if (app.saveCalendar(rows)) {
      preview = null;
      status = rows.length + (rows.length === 1 ? ' session added.' : ' sessions added.');
      app.toast(status);
      refresh();
    }
  }

  function click(button) {
    if(button.hasAttribute('data-plan-action')){
      const chat=selectedChat(),job=planBuilder?.get(chat?.id);if(!job)return;
      try{switch(button.dataset.planAction){
       case 'resume':planGenerate().catch(e=>{status=e.message;refresh();});break;
       case 'pause':planBuilder.pause(chat.id);break;
       case 'discard':planBuilder.discard(chat.id);break;
       case 'revise':job.status='needs-details';refresh();break;
       case 'save':workspace.applyPlan(planPreview);planBuilder.saved(chat.id);status='Plan saved and verified.';break;
       case 'open':app.openPlan?.(job.planId);break;
      }}catch(error){status=error.message;refresh();}return;
    }
    if(button.hasAttribute('data-plan-conflict')){
      const c=planPreview?.conflicts[Number(button.dataset.index)],job=planBuilder.get(selectedChat().id);if(!c)return;
      const action=button.dataset.planConflict;
      if(action==='remove'){planBuilder.resolve(selectedChat().id,0,'remove',{id:c.existing.id,before:c.existing});refresh();}
      else {planEdit={action,index:job.rows.findIndex(r=>r.id===c.requested.id),row:action==='new'?c.requested:c.existing};refresh();}return;
    }

    if(button.hasAttribute('data-coach-conflict')){
      try{
        const c=conflictReview?.conflicts[Number(button.dataset.conflictIndex)];if(!c)return;
        const action=button.dataset.coachConflict;
        if(action==='use-time'){const operations=JSON.parse(JSON.stringify(conflictReview.operations));operations[c.operationIndex].data.time=button.dataset.time;reviewResolution(operations);}
        else if(action==='remove-existing'){const operations=JSON.parse(JSON.stringify(conflictReview.operations));if(Number.isInteger(c.existingOperationIndex)){const old=operations.splice(c.existingOperationIndex,1)[0];if(old.action!=='add')operations.push({entity:'session',action:'remove',id:c.existing.id,data:{}});}else operations.push({entity:'session',action:'remove',id:c.existing.id,data:{}});reviewResolution(operations);}
        else conflictEdit={target:action==='edit-existing'?'existing':'requested',index:Number(button.dataset.conflictIndex),row:action==='edit-existing'?c.existing:c.requested};
      }catch(error){status=error.message;}
      refresh();return;
    }

    if(button.hasAttribute('data-coach-detach')){attachment=null;if(selectedChat())updateChat(selectedChat(),{attachment:null});refresh();return;}
    if(button.hasAttribute('data-coach-apply')){try{workspace.apply(proposal);updateChat(selectedChat(),{proposal:null});proposal=null;status='Changes saved. Open Learn, Plan, Practice or Home to view the updated records.';}catch(error){status=error.message;}refresh();return;}
    if(button.hasAttribute('data-coach-cancel')){proposal=null;updateChat(selectedChat(),{proposal:null});refresh();return;}
    if(button.hasAttribute('data-coach-undo')){try{workspace.undo();status='Changes restored.';}catch(error){status=error.message;}refresh();return;}
    if (button.hasAttribute('data-coach-stop')) {
      controller?.abort();
      return;
    }
    if (pending || creating) return;
    if (button.hasAttribute('data-coach-delete')) {
      const latest=storedChats(), index=latest.chats.findIndex(chat=>chat.id===button.dataset.coachDelete);
      if(index<0 || planBuilder?.get(button.dataset.coachDelete)?.status==='generating')return;
      if(!window.confirm('Delete this chat?\n\n'+title(latest.chats[index])+'\n\nThis removes the conversation and its unsaved chat drafts. Saved plans and your resume will remain.'))return;
      const chats=latest.chats.filter(chat=>chat.id!==button.dataset.coachDelete);
      const deletingSelected=latest.selected===button.dataset.coachDelete;
      const selected=deletingSelected ? chats[Math.min(index,chats.length-1)]?.id||null : latest.selected;
      if(!saveChats({...latest,chats,selected})){refresh();return;}
      if(deletingSelected)clearDrafts();
      try { if(planBuilder?.get(button.dataset.coachDelete))planBuilder.discard(button.dataset.coachDelete); }
      catch { status='Chat deleted. Its unused plan draft could not be removed from browser storage.'; }
      refresh();
      const rows=document.querySelectorAll('[data-coach-open]');
      (rows[Math.min(index,rows.length-1)]||document.querySelector('[data-coach-new]'))?.focus();
      return;
    }
    if (button.hasAttribute('data-coach-new')) {
      newChat();
    } else if (button.dataset.coachOpen) {
      if (saveChats({...storedChats(), selected: button.dataset.coachOpen})) clearDrafts();
      refresh();
      // A tap selects and focuses the row, exposing its delete action on touch screens.
      [...document.querySelectorAll('[data-coach-open]')].find(row=>row.dataset.coachOpen===button.dataset.coachOpen)?.focus();
    } else if (button.hasAttribute('data-coach-retry')) {
      const last = selectedChat()?.history.at(-1);
      const retry = failed || (last?.r === 'u' && last.delivery !== 'complete'
        ? {question: last.m, mode: last.mode || 'concept', messageId: last.id} : null);
      if (retry) ask(retry.question, retry.mode, retry.messageId);
    } else if (button.hasAttribute('data-coach-save')) {
      savePreview();
    } else if (button.hasAttribute('data-coach-adopt')) {
      const draft = careerDraft();
      const target = app.knownGoal(draft?.role || '');
      if (!target) return;
      if (!app.useGoal(target)) return;
      updateChat(selectedChat(), {goal: target});
      adopted = {goal: target, draft};
      availability = preview = failed = null;
      status = 'Active goal updated.';
      refresh();
    } else if (button.hasAttribute('data-coach-milestone')) {
      const draft = careerDraft();
      const step = draft?.milestones[Number(button.dataset.coachMilestone)];
      if (step) ask(`Create a study plan for the ${draft.role} milestone “${step.title}”. ${step.project}`, 'plan');
    }
  }

  if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('submit',event=>{
    if(event.target.id!=='coach-conflict-edit')return;
    event.preventDefault();event.stopImmediatePropagation();
    try{
      const fields=new FormData(event.target),edit=conflictEdit,c=conflictReview.conflicts[edit.index];
      const data={date:String(fields.get('date')),time:String(fields.get('time')),minutes:Number(fields.get('minutes'))};
      const operations=JSON.parse(JSON.stringify(conflictReview.operations));
      if(edit.target==='existing'){if(Number.isInteger(c.existingOperationIndex))operations[c.existingOperationIndex].data={...operations[c.existingOperationIndex].data,...data};else operations.push({entity:'session',action:'update',id:c.existing.id,data});}
      else operations[c.operationIndex].data={...operations[c.operationIndex].data,...data};
      reviewResolution(operations);
    }catch(error){status=error.message;}
    refresh();
  },true);
  if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('submit',event=>{
    if(!['long-plan-details','long-plan-conflict'].includes(event.target.id))return;
    event.preventDefault();event.stopImmediatePropagation();
    try{const f=new FormData(event.target),chat=selectedChat();
      if(event.target.id==='long-plan-details'){planBuilder.configure(chat.id,{goal:String(f.get('goal')).trim(),durationCount:Number(f.get('durationCount')),durationUnit:String(f.get('durationUnit')),minutes:Number(f.get('minutes')),weekdays:f.getAll('weekday').map(Number),startDate:String(f.get('startDate')),startTime:String(f.get('startTime'))});}
      else {const data={date:String(f.get('date')),time:String(f.get('time')),minutes:Number(f.get('minutes'))};if(planEdit.action==='existing')Object.assign(data,{id:planEdit.row.id,before:planEdit.row});planBuilder.resolve(chat.id,planEdit.index,planEdit.action,data);planEdit=null;}
    }catch(error){status=error.message;}refresh();
  },true);
  function draft(text,source=null){draftText=text;attachment=source;if(selectedChat())updateChat(selectedChat(),{composerDraft:text,attachment});refresh();}
  if(typeof document!=='undefined' && document.addEventListener)document.addEventListener('input',e=>{if(e.target.matches?.('#chatform textarea')){draftText=e.target.value;if(selectedChat())updateChat(selectedChat(),{composerDraft:draftText});}});
  return {view, ask, click, editAvailability, draft};
}
