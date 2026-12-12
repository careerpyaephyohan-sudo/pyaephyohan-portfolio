// Academic requests use their own provider. Coach handles consent in its workspace.
(() => {
  const original = window.fetch.bind(window);
  window.fetch = async (url, options) => {
    if (url !== '/api/academic') return original(url, options);
    const status = await original('/api/ai-status', {cache:'no-store'});
    if (!status.ok) throw new Error('Unable to determine AI provider');
    const {provider} = await status.json();
    if (provider === 'gemini') {
      const benefit = 'NOWRA can help you compare academic options or identify what to verify next.';
      const notice = 'To answer, NOWRA sends your question, conversation, and relevant academic details to an external AI service. Remove private student records before continuing.';
      if (!window.confirm(benefit + '\n\n' + notice + '\n\nSend this request?')) throw new Error('Cloud request canceled');
      const body = JSON.parse(options.body);
      body.cloudConsent = true;
      options = {...options, body:JSON.stringify(body)};
    }
    return original(url, options);
  };
})();
