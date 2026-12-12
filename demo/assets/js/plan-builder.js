/* Long plans use app-calculated dates and small, resumable lesson batches. */
const nowraLongPlan = (()=>{
 const key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const day=value=>new Date(value+'T12:00:00');
 const addDays=(value,n)=>{const d=day(value);d.setDate(d.getDate()+n);return key(d);};
 function schedule(spec,identity,now=new Date()){
  if(!spec.goal?.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(spec.startDate)||key(day(spec.startDate))!==spec.startDate)throw Error('Choose a valid start date.');
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(spec.startTime))throw Error('Choose a preferred start time.');
  if(!Number.isInteger(spec.minutes)||spec.minutes<5||spec.minutes>240)throw Error('Choose 5–240 minutes per session.');
  if(!Array.isArray(spec.weekdays)||!spec.weekdays.length||spec.weekdays.some(x=>!Number.isInteger(x)||x<0||x>6))throw Error('Choose study days.');
  if(!Number.isInteger(spec.durationCount)||spec.durationCount<1||!['days','weeks','months'].includes(spec.durationUnit))throw Error('Choose a duration.');
  if((spec.durationUnit==='months'&&spec.durationCount>12)||(spec.durationUnit==='weeks'&&spec.durationCount>52)||(spec.durationUnit==='days'&&spec.durationCount>366))throw Error('Plans support up to 12 months or 366 days.');
  let end;
  if(spec.durationUnit==='months'){
   const start=day(spec.startDate),last=new Date(start.getFullYear(),start.getMonth()+spec.durationCount+1,0,12).getDate();
   end=key(new Date(start.getFullYear(),start.getMonth()+spec.durationCount,Math.min(start.getDate(),last),12));
  }else end=addDays(spec.startDate,spec.durationCount*(spec.durationUnit==='weeks'?7:1));
  const rows=[],[h,m]=spec.startTime.split(':').map(Number);
  if(h*60+m+spec.minutes>1440)throw Error('Sessions must finish on the same day.');
  for(let date=spec.startDate;date<end;date=addDays(date,1)){
   if(!spec.weekdays.includes(day(date).getDay()))continue;
   const d=new Date(date+'T'+spec.startTime),finish=new Date(+d+spec.minutes*60000);
   if(+d<+now)throw Error('The requested start is in the past. Choose a new date or time.');
   if(d.getHours()!==h||d.getMinutes()!==m||finish.getHours()*60+finish.getMinutes()!==(h*60+m+spec.minutes)%1440)throw Error('A session crosses a daylight-saving change. Choose another time.');
   const later=new Date(+d+3600000);if(later.getDate()===d.getDate()&&later.getHours()===h&&later.getMinutes()===m)throw Error('The requested time occurs twice. Choose an unambiguous time.');
   rows.push({id:identity+':'+date,date,time:spec.startTime,minutes:spec.minutes});
  }
  if(!rows.length||rows.length>366)throw Error('Choose a period containing 1–366 study sessions.');
  return {rows,endExclusive:end,timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone};
 }
 function conflicts(rows,events){
  const out=[];for(const row of rows){const start=Date.parse(row.date+'T'+row.time),end=start+row.minutes*60000;for(const event of events){if(event.id===row.id)continue;const a=Date.parse(event.date+'T'+event.time),b=a+(Number(event.minutes)||60)*60000;if(start<b&&a<end)out.push({requested:row,existing:event});}}
  return out;
 }
 return {schedule,conflicts};
})();
function createNowraPlanBuilder(app){
 const storageKey=app.storageKey+':plan-jobs-v1';
 let jobs={};try{jobs=JSON.parse(nowraDemoStorage.getItem(storageKey)||'{}');}catch{}
 for(const job of Object.values(jobs))if(job.status==='generating')job.status='paused';
 let running=null,waiters=[];
 const persist=()=>{nowraDemoStorage.setItem(storageKey,JSON.stringify(jobs));app.refresh();};
 function get(chat){return jobs[chat];}
 function configure(chat,patch){
  const old=jobs[chat];if(old?.status==='saved')throw Error('Open the saved plan to revise it.');
  const spec={...(old?.spec||{}),...Object.fromEntries(Object.entries(patch).filter(([,v])=>v!==''&&v!==null&&v!==undefined&&v!==0))};
  const id=old?.id||app.id();
  jobs[chat]={id,planId:old?.planId||app.id(),spec,status:'needs-details',lessons:{},outline:null,error:'',overrides:[],resolutions:[]};
  if(!spec.startDate||!spec.startTime){persist();return;}
  try{Object.assign(jobs[chat],nowraLongPlan.schedule(spec,id));jobs[chat].status='paused';}catch(e){jobs[chat].error=e.message;}
  persist();
 }
 async function generate(chat,request){
  if(typeof navigator!=='undefined'&&navigator.locks?.request)return navigator.locks.request('nowra-plan:'+storageKey,{ifAvailable:true},lock=>{if(!lock)throw Error('A plan is generating in another tab. Pause it there first.');return generateInternal(chat,request);});
  return generateInternal(chat,request);
 }
 async function generateInternal(chat,request){
  const job=jobs[chat];if(!job||running)throw Error('Another plan is generating. Pause it before starting another.');
  if(job.retryAt&&Date.now()<job.retryAt)throw Error('Wait '+Math.ceil((job.retryAt-Date.now())/1000)+' seconds before resuming.');
  if(!job.rows?.length)throw Error(job.error||'Complete the planning details first.');
  if(job.timeZone!==Intl.DateTimeFormat().resolvedOptions().timeZone)throw Error('Your time zone changed. Revise the schedule first.');
  running=chat;job.status='generating';job.error='';persist();
  try{
   if(!job.outline){const reply=await request('plan_outline',{planSpec:job.spec,slotCount:job.rows.length});job.outline=reply.outline;let index=0;for(const phase of job.outline)for(let n=0;n<phase.sessions;n++)job.rows[index++].phase=phase.id;persist();}
   while(job.status==='generating'){
    const slots=job.rows.filter(r=>!job.lessons[r.id]).slice(0,5);if(!slots.length)break;
    const result=await request('plan_lessons',{planSpec:job.spec,outline:job.outline,slots});
    for(const lesson of result.lessons)job.lessons[lesson.slotId]={...lesson,resources:result.resources||[]};persist();
   }
   if(job.status==='generating')job.status='review';
  }catch(error){job.status='failed';job.retryAt=error.retryAt||null;job.error=error.message||'Generation failed. Resume to retry the unfinished batch.';}
  finally{running=null;waiters.splice(0).forEach(done=>done());persist();}
 }
 function pause(chat){if(jobs[chat]?.status==='generating'){jobs[chat].status='paused';persist();}}
 async function pauseRunning(){if(running)pause(running);if(running)await new Promise(resolve=>waiters.push(resolve));}
 function rows(chat){const j=jobs[chat];return j.rows.map(row=>({...row,...j.lessons[row.id],id:row.id,title:row.title||j.lessons[row.id]?.title||'Study session',type:'Study session',source:'planner',goal:j.spec.goal,sequenceId:j.planId,planName:j.planName||j.spec.goal+' study plan',lesson:j.lessons[row.id],reminder:row.reminder??15,notified:false}));}
 function revise(chat,source,patch){
  if(running)throw Error('Pause the current plan generation first.');
  const spec={...source.plan.spec};if(patch.startTime)spec.startTime=patch.startTime;if(patch.minutes)spec.minutes=patch.minutes;
  if(patch.appendWeeks){if(!Number.isInteger(patch.appendWeeks)||patch.appendWeeks<0||patch.appendWeeks>52)throw Error('Invalid extension.');const end=nowraLongPlan.schedule(spec,'end',dayFor(spec.startDate)).endExclusive;spec.durationUnit='days';spec.durationCount=Math.round((Date.parse(end+'T12:00')-Date.parse(spec.startDate+'T12:00'))/86400000)+patch.appendWeeks*7;}
  const id=app.id(),schedule=nowraLongPlan.schedule(spec,id,dayFor(spec.startDate)),now=Date.now();
  const future=source.rows.filter(r=>!r.done&&!r.completed&&!r.lessonDone&&Date.parse(r.date+'T'+r.time)>=now);
  const fixed=source.rows.filter(r=>!future.some(f=>f.id===r.id));
  const slots=patch.appendWeeks?schedule.rows.filter(r=>Date.parse(r.date+'T'+r.time)>=now&&!fixed.some(f=>f.date===r.date)):future.map(r=>({...r,id:r.id,date:r.date,time:patch.startTime||r.time,minutes:patch.minutes||r.minutes,phase:r.phase}));
  if(!slots.length)throw Error('This plan has no unfinished future sessions to revise.');
  const lessons={};for(const r of slots){const old=future.find(f=>f.date===r.date);if(old){r.id=old.id;if(old.minutes===r.minutes&&old.lesson?.steps)lessons[r.id]=old.lesson;}}
  const cachedOutline=slots.every(r=>lessons[r.id])?[{id:'continuation',title:source.plan.name||spec.goal,objective:'Continue the existing lessons',sessions:slots.length}]:null;
  jobs[chat]={id,planId:source.plan.id,planName:source.plan.name,spec,status:cachedOutline?'review':'paused',outline:cachedOutline,rows:slots,endExclusive:schedule.endExclusive,timeZone:schedule.timeZone,lessons,resolutions:[],overrides:[],replacing:future,previousPlan:source.plan,error:''};persist();
 }
 function dayFor(value){return new Date(value+'T00:00:00');}
 function discard(chat){if(running===chat)pause(chat);delete jobs[chat];persist();}
 function saved(chat){jobs[chat].status='saved';persist();}
 function resolve(chat,index,action,data){const j=jobs[chat],row=j.rows[index];if(action==='new'){Object.assign(row,data);j.overrides.push(row.id);}else{j.resolutions=j.resolutions.filter(x=>x.id!==data.id);j.resolutions.push({action,...data});}persist();}
 function summary(chat){const j=get(chat);return j?{id:j.id,planId:j.planId,spec:j.spec,status:j.status,sessionCount:j.rows?.length||0,prepared:Object.keys(j.lessons).length}:null;}
 return {get,configure,generate,pause,rows,discard,saved,resolve,summary,revise,pauseRunning};
}
