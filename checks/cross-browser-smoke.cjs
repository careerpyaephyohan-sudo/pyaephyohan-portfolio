const fs=require('fs');
const {chromium,webkit,firefox}=require(process.env.PLAYWRIGHT_MODULE||'/Users/pyaephyohan/NOWRA-Student-Personal-AI/node_modules/playwright');

(async()=>{
  fs.mkdirSync('checks/output',{recursive:true});
  const engines=[
    {name:'Chrome',type:chromium,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'},
    {name:'WebKit (Safari engine)',type:webkit},
    {name:'Firefox',type:firefox}
  ],report=[];
  for(const engine of engines){
    let browser;
    try{browser=await engine.type.launch({headless:true,timeout:12000,...(engine.executablePath?{executablePath:engine.executablePath}:{})})}
    catch(error){report.push({engine:engine.name,status:'unavailable',reason:error.message.split('\n')[0]});continue}
    const page=await browser.newPage({viewport:{width:1440,height:900}}),checks=[],errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    try{
      await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
      await page.waitForFunction(()=>document.querySelector('#pph-cinema').open&&document.querySelector('#pph-arcade-frame').contentDocument?.getElementById('space-racer-canvas'));
      checks.push(['arcade is default',await page.locator('#pph-cinema').evaluate(e=>e.open)]);
      const game=page.frameLocator('#pph-arcade-frame');
      for(const width of [320,375,390,430,768,1024,1440,1920]){
        await page.setViewportSize({width,height:width<600?844:900});
        const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,nav:document.querySelector('body>nav').getBoundingClientRect().height}));
        checks.push([`${width}px no document overflow`,size.scroll<=width]);
        if(width<=800)checks.push([`${width}px compact mobile nav`,size.nav<=58]);
      }
      for(const theme of ['light','dark']){
        await page.evaluate(value=>portfolioTheme.set(value),theme);
        await page.waitForFunction(value=>document.querySelector('#pph-arcade-frame').contentDocument.documentElement.dataset.theme===value,theme);
        await page.waitForTimeout(200);
        checks.push([`${theme} mode reaches arcade`,await game.locator('html').getAttribute('data-theme')===theme]);
        const body=await page.locator('body').evaluate(e=>getComputedStyle(e).backgroundColor);
        checks.push([`${theme} palette applied`,theme==='dark'?body==='rgb(11, 18, 32)':body==='rgb(241, 246, 250)']);
      }
      await page.setViewportSize({width:375,height:844});
      await game.locator('#pph-enter-portfolio').click();
      await page.waitForFunction(()=>!document.querySelector('#pph-cinema').open&&document.querySelector('#top').getBoundingClientRect().top<120);
      checks.push(['View Portfolio enters hero at top',await page.evaluate(()=>scrollY===0)]);
      if(engine.name.startsWith('WebKit')){
        const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true}),mobileErrors=[];mobile.on('pageerror',e=>mobileErrors.push(e.message));
        await mobile.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});await mobile.waitForFunction(()=>document.querySelector('#pph-arcade-frame').contentDocument?.getElementById('space-racer-canvas'));
        const touchGame=mobile.frameLocator('#pph-arcade-frame');await touchGame.locator('#space-start').tap();checks.push(['WebKit mobile Play Game tap',await touchGame.locator('#space-stop').isEnabled()]);await touchGame.locator('#power-shield').tap();checks.push(['WebKit mobile shield tap',await touchGame.locator('#power-shield').getAttribute('aria-pressed')==='true']);await touchGame.locator('#space-left').tap();checks.push(['WebKit mobile steering controls are reachable',await touchGame.locator('#space-left').isVisible()]);await touchGame.locator('#space-stop').tap();await touchGame.locator('#pph-enter-portfolio').tap();await mobile.waitForFunction(()=>!document.querySelector('#pph-cinema').open&&document.querySelector('#top').getBoundingClientRect().top<120);checks.push(['WebKit mobile returns to portfolio hero',await mobile.evaluate(()=>scrollY===0)&&mobileErrors.length===0]);await mobile.close();
      }
    }catch(error){checks.push(['runtime smoke',false]);errors.push(error.message)}
    report.push({engine:engine.name,status:errors.length?'errors':'tested',checks:checks.map(([name,passed])=>({name,passed:!!passed})),errors});
    await browser.close();
  }
  fs.writeFileSync('checks/output/cross-browser-smoke.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
  if(report.some(r=>r.status==='errors'||r.checks?.some(c=>!c.passed)))process.exitCode=1;
})().catch(error=>{console.error(error);process.exitCode=1});
