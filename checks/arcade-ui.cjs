const fs=require('fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/Users/pyaephyohan/NOWRA-Student-Personal-AI/node_modules/playwright');

(async()=>{
  fs.mkdirSync('checks/output',{recursive:true});
  const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--allow-file-access-from-files']});
  const page=await browser.newPage({viewport:{width:1440,height:900}}),checks=[],errors=[],responsive=[];
  await page.addInitScript(()=>{window.__arcadeRafTicks=0;window.__heroDraws=0;const original=requestAnimationFrame.bind(window);window.requestAnimationFrame=callback=>original(time=>{if(location.pathname.endsWith('/arcade/index.html'))window.__arcadeRafTicks++;callback(time)});const clear=CanvasRenderingContext2D.prototype.clearRect;CanvasRenderingContext2D.prototype.clearRect=function(...args){if(this.canvas?.id==='hero-neural')window.__heroDraws++;return clear.apply(this,args)};});
  page.on('pageerror',e=>errors.push(e.message));
  const check=(name,ok)=>checks.push({name,passed:!!ok});
  try{
    await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
    await page.waitForFunction(()=>document.querySelector('#pph-cinema').open&&document.querySelector('#pph-arcade-frame').contentDocument?.getElementById('space-racer-canvas'));
    const game=page.frameLocator('#pph-arcade-frame');
    check('arcade remains default and gameplay waits for Play Game',await page.locator('#pph-cinema').evaluate(e=>e.open)&&await game.locator('#space-stop').isDisabled());
    await page.waitForTimeout(240);const heroFramesUnderModal=await page.evaluate(()=>{document.body.dataset.heroPausedFrames=String(window.__heroDraws);return window.__heroDraws});await page.waitForTimeout(240);check('unseen hero background is paused under the arcade modal',await page.evaluate(()=>window.__heroDraws===Number(document.body.dataset.heroPausedFrames))&&heroFramesUnderModal<=1);
    await page.waitForTimeout(1000);const idleBefore=await game.locator('body').evaluate(()=>window.__arcadeRafTicks);await page.waitForTimeout(1000);const idleRate=(await game.locator('body').evaluate(()=>window.__arcadeRafTicks)-idleBefore);
    check('idle menu canvas is capped below full refresh rate',idleRate>=18&&idleRate<=36);
    for(const theme of ['dark','light']){
      await page.evaluate(t=>portfolioTheme.set(t),theme);
      await page.waitForFunction(t=>document.querySelector('#pph-arcade-frame').contentDocument.documentElement.dataset.theme===t,theme);
      await page.waitForTimeout(220);
      const colors=await game.locator('html').evaluate(e=>{const s=getComputedStyle(e);return {theme:e.dataset.theme,bg:s.getPropertyValue('--arcade-bg').trim(),primary:s.getPropertyValue('--arcade-primary').trim(),primaryText:s.getPropertyValue('--arcade-primary-text').trim(),secondary:s.getPropertyValue('--arcade-secondary').trim(),secondaryText:s.getPropertyValue('--arcade-secondary-text').trim(),border:s.getPropertyValue('--arcade-secondary-border').trim(),muted:s.getPropertyValue('--arcade-muted').trim(),favicon:document.querySelector('#arcade-favicon').getAttribute('href')}});
      check(theme+' arcade tokens and PPH favicon match theme',theme==='dark'?colors.theme==='dark'&&colors.bg==='#0B1220'&&colors.primary==='#8DD8F8'&&colors.primaryText==='#0B1220'&&colors.secondary==='#243449'&&colors.secondaryText==='#E2E8F0'&&colors.border==='#405873'&&colors.muted==='#A5B4C8'&&colors.favicon==='../assets/brand-mark-dark.svg':colors.theme==='light'&&colors.bg==='#F1F6FA'&&colors.primary==='#075985'&&colors.primaryText==='#FFFFFF'&&colors.secondary==='#FFFFFF'&&colors.secondaryText==='#18354A'&&colors.border==='#B8CEDD'&&colors.muted==='#526477'&&colors.favicon==='../assets/brand-mark.svg');
      const buttons=await game.locator('#space-start,#pph-enter-portfolio').evaluateAll(es=>es.map(e=>({id:e.id,bg:getComputedStyle(e).backgroundColor,color:getComputedStyle(e).color,border:getComputedStyle(e).borderTopColor,focus:e.getAttribute('aria-label')})));
      check(theme+' primary and secondary action contrast',theme==='dark'?buttons[0].bg==='rgb(141, 216, 248)'&&buttons[0].color==='rgb(11, 18, 32)'&&buttons[1].bg==='rgb(36, 52, 73)'&&buttons[1].color==='rgb(226, 232, 240)'&&buttons[1].border==='rgb(64, 88, 115)':buttons[0].bg==='rgb(7, 89, 133)'&&buttons[0].color==='rgb(255, 255, 255)'&&buttons[1].bg==='rgb(255, 255, 255)'&&buttons[1].color==='rgb(24, 53, 74)'&&buttons[1].border==='rgb(184, 206, 221)');
      for(const width of [320,375,390,430,768,1024,1440,1920]){
        await page.setViewportSize({width,height:Math.min(1000,width<600?844:900)});
        const layout=await game.locator('body').evaluate(()=>({viewport:innerWidth,doc:document.documentElement.scrollWidth,start:document.querySelector('#space-start').getBoundingClientRect().toJSON(),back:document.querySelector('#pph-enter-portfolio').getBoundingClientRect().toJSON(),canvas:document.querySelector('canvas').getBoundingClientRect().toJSON(),touch:[...document.querySelectorAll('#space-start,#pph-enter-portfolio,#space-stop,#space-left,#space-right')].filter(e=>getComputedStyle(e).display!=='none').map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height]})}));
        responsive.push({theme,width,...layout});
        check(theme+' arcade fits '+width+'px and retains visible actions/touch targets',layout.doc<=layout.viewport&&layout.start.left>=0&&layout.start.right<=layout.viewport&&layout.back.right<=layout.viewport&&layout.canvas.width>0&&layout.touch.every(([w,h])=>w>=40&&h>=40));
        if(width===390&&theme==='light')await page.screenshot({path:'checks/output/arcade-390-light.png'});
        if(width===1440&&theme==='dark')await page.screenshot({path:'checks/output/arcade-1440-dark.png'});
      }
      await page.setViewportSize({width:1440,height:900});
    }
    await page.evaluate(()=>portfolioTheme.set('system'));await page.emulateMedia({colorScheme:'dark'});await page.waitForFunction(()=>document.querySelector('#pph-arcade-frame').contentDocument.documentElement.dataset.theme==='dark');check('system dark preference synchronizes to the arcade',await game.locator('html').getAttribute('data-theme')==='dark');await page.emulateMedia({colorScheme:'light'});await page.waitForFunction(()=>document.querySelector('#pph-arcade-frame').contentDocument.documentElement.dataset.theme==='light');check('system light preference synchronizes to the arcade',await game.locator('html').getAttribute('data-theme')==='light');await page.evaluate(()=>portfolioTheme.set('dark'));await page.emulateMedia({colorScheme:'light'});await page.waitForTimeout(220);check('manual theme choice is not overridden by OS changes',await game.locator('html').getAttribute('data-theme')==='dark');
    await game.locator('#space-start').click();
    check('Play Game starts on first click',await game.locator('#space-game-overlay').evaluate(e=>e.classList.contains('hidden'))&&await game.locator('#space-stop').isEnabled());
    const activeBefore=await game.locator('body').evaluate(()=>window.__arcadeRafTicks);await page.waitForTimeout(500);const activeRate=(await game.locator('body').evaluate(()=>window.__arcadeRafTicks)-activeBefore)*2;
    check('active gameplay advances at full animation cadence',activeRate>=40&&activeRate<=75);
    await game.locator('#power-shield').click();
    check('shield button first click activates a usable power',await game.locator('#power-shield').getAttribute('aria-pressed')==='true'&&await game.locator('#shield-state').textContent().then(t=>t.includes('s')));
    await game.locator('#space-stop').click();
    check('pause responds and exposes a clear resume action',await game.locator('#space-game-title').textContent()==='RACE PAUSED'&&await game.locator('#space-start').textContent()==='Resume');
    await game.locator('#space-start').click();
    check('resume restores gameplay on first click',await game.locator('#space-game-overlay').evaluate(e=>e.classList.contains('hidden'))&&await game.locator('#space-stop').getAttribute('aria-label')==='Pause race');
    await game.locator('body').evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))});await page.waitForTimeout(120);const hiddenFrames=await game.locator('body').evaluate(()=>window.__arcadeRafTicks);await page.waitForTimeout(220);const hiddenAfter=await game.locator('body').evaluate(()=>window.__arcadeRafTicks);check('background tab stops arcade rendering and pauses the race',hiddenAfter===hiddenFrames&&await game.locator('#space-game-title').textContent()==='RACE PAUSED');await game.locator('body').evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});await game.locator('#space-start').click();
    await page.keyboard.press('Escape');
    check('Escape pauses active gameplay',await game.locator('#space-game-title').textContent()==='RACE PAUSED');
    await game.locator('#pph-enter-portfolio').click();
    await page.waitForFunction(()=>!document.querySelector('#pph-cinema').open);
    check('View Portfolio returns to the top and releases the game frame',await page.evaluate(()=>scrollY===0&&document.querySelector('#top').getBoundingClientRect().top<120)&&await page.locator('#pph-arcade-frame').getAttribute('src')==='about:blank');
    await page.waitForTimeout(280);const heroStarted=await page.evaluate(()=>window.__heroDraws);await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await page.waitForTimeout(600);const heroStopped=await page.evaluate(()=>{document.body.dataset.heroDraws=String(window.__heroDraws);return window.__heroDraws});await page.waitForTimeout(240);check('visible hero resumes its background and pauses offscreen',heroStarted>0&&heroStopped>heroStarted&&await page.evaluate(()=>window.__heroDraws===Number(document.body.dataset.heroDraws)));
    check('arcade produces no uncaught browser errors',errors.length===0);
    const report={checks,responsive,arcadeRaf:{idlePerSecond:idleRate,activePerSecond:activeRate},errors,passed:checks.filter(c=>c.passed).length,total:checks.length};
    fs.writeFileSync('checks/output/arcade-ui.json',JSON.stringify(report,null,2));
    console.log(JSON.stringify(report,null,2));
    if(checks.some(c=>!c.passed)||errors.length)process.exitCode=1;
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
