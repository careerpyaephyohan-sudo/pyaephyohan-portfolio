
(()=>{
 const terminal=document.getElementById('profile-terminal');
 const restore=document.getElementById('terminal-restore');
 if(!terminal||!restore)return;
 const close=terminal.querySelector('.mac-close'),min=terminal.querySelector('.mac-minimize'),max=terminal.querySelector('.mac-maximize');
 const body=terminal.querySelector('.term-body'),exitHint=terminal.querySelector('.terminal-exit-hint');let commandBuffer='';
 const reset=()=>{terminal.classList.remove('mac-minimized','mac-maximized');document.body.classList.remove('terminal-maximized');body?.removeAttribute('tabindex');min.setAttribute('aria-label','Minimize terminal');max.setAttribute('aria-label','Expand terminal');};
 const closeWindow=()=>{reset();terminal.hidden=true;restore.hidden=false;restore.focus({preventScroll:true});};
 close.addEventListener('click',closeWindow);
 restore.addEventListener('click',()=>{terminal.hidden=false;restore.hidden=true;reset();close.focus();});
 min.addEventListener('click',()=>{if(terminal.classList.contains('mac-maximized')){terminal.classList.remove('mac-maximized');body?.removeAttribute('tabindex');exitBuffer='';}const minimized=terminal.classList.toggle('mac-minimized');min.setAttribute('aria-label',minimized?'Restore terminal':'Minimize terminal');max.setAttribute('aria-label','Expand terminal');});
 max.addEventListener('click',()=>{terminal.classList.remove('mac-minimized');min.setAttribute('aria-label','Minimize terminal');const expanded=terminal.classList.toggle('mac-maximized');document.body.classList.toggle('terminal-maximized',expanded);max.setAttribute('aria-label',expanded?'Restore window size':'Expand terminal');if(expanded){body?.setAttribute('tabindex','0');body?.focus({preventScroll:true});}else{body?.removeAttribute('tabindex');max.focus();}});
 document.addEventListener('keydown',e=>{if(!terminal.classList.contains('mac-maximized'))return;if(e.key==='Escape'){terminal.classList.remove('mac-maximized');document.body.classList.remove('terminal-maximized');body?.removeAttribute('tabindex');max.setAttribute('aria-label','Expand terminal');max.focus();commandBuffer='';if(exitHint)exitHint.textContent='Type exit + Enter to close';return;}if(!terminal.contains(document.activeElement)||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='Enter'){e.preventDefault();const command=commandBuffer.trim();commandBuffer='';if(exitHint)exitHint.textContent='Type exit + Enter to close';if(command==='exit')closeWindow();return;}if(e.key==='Backspace'){commandBuffer=commandBuffer.slice(0,-1);e.preventDefault();if(exitHint)exitHint.textContent=commandBuffer?`Command: ${commandBuffer}`:'Type exit + Enter to close';return;}if(e.key.length===1){e.preventDefault();if(commandBuffer.length<40)commandBuffer+=e.key;if(exitHint)exitHint.textContent=commandBuffer?`Command: ${commandBuffer}`:'Type exit + Enter to close';}});
})();
