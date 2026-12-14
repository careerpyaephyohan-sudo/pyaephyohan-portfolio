const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/Users/pyaephyohan/NOWRA-Student-Personal-AI/node_modules/playwright');
const fs=require('fs');

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--allow-file-access-from-files']});
  const runs=[];
  for(let i=0;i<3;i++){
    const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage();
    await page.addInitScript(()=>{
      window.__lab={lcp:0,cls:0,longTasks:0,longTaskCount:0,eventMax:0};
      try{
        new PerformanceObserver(list=>{for(const e of list.getEntries())window.__lab.lcp=Math.max(window.__lab.lcp,e.startTime)}).observe({type:'largest-contentful-paint',buffered:true});
        new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__lab.cls+=e.value}).observe({type:'layout-shift',buffered:true});
        new PerformanceObserver(list=>{for(const e of list.getEntries()){window.__lab.longTasks+=e.duration;window.__lab.longTaskCount++}}).observe({type:'longtask',buffered:true});
        new PerformanceObserver(list=>{for(const e of list.getEntries())if(e.interactionId)window.__lab.eventMax=Math.max(window.__lab.eventMax,e.duration)}).observe({type:'event',buffered:true,durationThreshold:16});
      }catch{}
    });
    const start=Date.now();await page.goto('http://127.0.0.1:4173/',{waitUntil:'load'});await page.waitForTimeout(2600);
    const metrics=await page.evaluate(()=>{
      const nav=performance.getEntriesByType('navigation')[0],paint=Object.fromEntries(performance.getEntriesByType('paint').map(e=>[e.name,e.startTime]));
      const resources=performance.getEntriesByType('resource');
      return {responseStart:nav.responseStart,domInteractive:nav.domInteractive,domContentLoaded:nav.domContentLoadedEventEnd,load:nav.loadEventEnd,fcp:paint['first-contentful-paint']||0,lcp:window.__lab.lcp,cls:+window.__lab.cls.toFixed(4),longTaskMs:+window.__lab.longTasks.toFixed(1),longTaskCount:window.__lab.longTaskCount,maxInteractionEventMs:+window.__lab.eventMax.toFixed(1),resourceCount:resources.length,transferBytes:resources.reduce((s,e)=>s+(e.transferSize||0),0),jsBytes:resources.filter(e=>/\.js(?:\?|$)/.test(e.name)).reduce((s,e)=>s+(e.transferSize||0),0),cssBytes:resources.filter(e=>/\.css(?:\?|$)/.test(e.name)).reduce((s,e)=>s+(e.transferSize||0),0)};
    });
    const enter=page.frameLocator('#pph-arcade-frame').locator('#pph-enter-portfolio');
    const actionStart=Date.now();await enter.click();await page.waitForFunction(()=>!document.querySelector('#pph-cinema').open&&document.querySelector('#top').getBoundingClientRect().top<120);
    metrics.viewPortfolioWallMs=Date.now()-actionStart;metrics.loadWallMs=Date.now()-start;runs.push(metrics);await context.close();
  }
  await browser.close();
  const sorted=key=>runs.map(r=>r[key]).sort((a,b)=>a-b),median=key=>sorted(key)[1];
  const report={viewport:'1440x1000',browser:'Chrome',runs,median:Object.fromEntries(Object.keys(runs[0]).map(k=>[k,median(k)]))};
  const phase=process.argv[2]||'baseline';fs.writeFileSync(`checks/output/performance-${phase}.json`,JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
