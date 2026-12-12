/* Portfolio-only runtime. No server, accounts, keys, or real student records. */
(() => {
  'use strict';
  window.NOWRA_DEMO = true;
  const prefix = 'pph-nowra-demo:v1:';
  function storage(kind) {
    const memory = new Map();
    let native;
    try { native = window[kind]; } catch { window.nowraDemoVolatile = true; }
    const keys = () => {
      try { return native ? Object.keys(native).filter(k => k.startsWith(prefix)).map(k => k.slice(prefix.length)) : [...memory.keys()]; }
      catch { return [...memory.keys()]; }
    };
    return {
      get length() { return keys().length; },
      key: i => keys()[i] ?? null,
      eventKey: k => prefix + k,
      getItem(k) { try { return native ? native.getItem(prefix + k) : memory.get(String(k)) ?? null; } catch { return memory.get(String(k)) ?? null; } },
      setItem(k, v) { memory.set(String(k), String(v)); try { native?.setItem(prefix + k, String(v)); } catch { native = null; window.nowraDemoVolatile = true; } },
      removeItem(k) { memory.delete(String(k)); try { native?.removeItem(prefix + k); } catch {} },
      clear() { keys().forEach(k => this.removeItem(k)); memory.clear(); }
    };
  }
  window.nowraDemoStorage = storage('localStorage');
  window.nowraDemoSession = storage('sessionStorage');
  // One-time cleanup of the previous prefilled demo and any saved test runs.
  // Only the portfolio demo namespace is affected.
  const cleanVersionKey = 'empty-workspace-v2';
  if (!nowraDemoStorage.getItem(cleanVersionKey)) {
    nowraDemoStorage.clear();
    nowraDemoSession.clear();
    nowraDemoStorage.setItem(cleanVersionKey, '1');
  }
  nowraDemoSession.setItem('nowra-session', 'demo');
  const stateKey = 'nowra-mobile:demo';
  if (!nowraDemoStorage.getItem(stateKey)) {
    nowraDemoStorage.setItem(stateKey, JSON.stringify({
      v: 10, onboarded: true, theme: 'light', name: '', firstName: '', lastName: '', major: '',
      goal: 'System Engineer', exp: 'Beginner', mins: 45, xp: 0,
      preferences: {fontSize: '16', font: 'modern'},
      tasks: [], events: [], tp: {}, completed: {}, log: {}, certs: {}, practiceHistory: [],
      workspace: {version: 1, roadmaps: {}, receipts: {}, quizzes: []},
      connected: {cert: {}, attempts: [], applications: []}
    }));
    nowraDemoStorage.setItem(stateKey + ':coach-chats-v1', JSON.stringify({selected: null, chats: []}));
  }
  const response = (data, status = 200) => new Response(JSON.stringify(data), {status, headers: {'Content-Type': 'application/json'}});
  const sample = answer => ({answer: 'Simulated demo response\n\n' + answer, origin: 'demo', sources: []});
  window.fetch = async (input, options = {}) => {
    if (options.signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    const path = new URL(typeof input === 'string' ? input : input.url, location.href).pathname;
    const body = typeof options.body === 'string' ? JSON.parse(options.body) : {};
    if (path === '/api/ai-status') return response({coachProtocol: 17, provider: 'demo', configured: true, available: true});
    if (path === '/api/reminders/sync') return response({configured: false, demo: true});
    if (path === '/api/academic') return response(sample('Academic AI analysis is not available in this static demo. Explore the academic form with fictional details; the full NOWRA app uses a separately configured AI provider.'));
    if (path !== '/api/coach') return response({error: 'This service is not available in the portfolio demo.'}, 503);
    if (body.action === 'consent_options') {
      const state = JSON.parse(nowraDemoStorage.getItem(stateKey));
      return response({coachProtocol: 17, learningContext: {goal: state.goal, level: state.exp, dailyMinutes: state.mins}});
    }
    if (body.action && body.action !== 'chat') return response({error: 'This demo supports the three sample Coach prompts. Use the local study planner for other schedules.'}, 422);
    const question = String(body.question || '').trim().replace(/[.!?]+$/, '').toLowerCase();
    if (question === 'explain dns') return response(sample('DNS translates domain names, such as example.com, into IP addresses. A resolver checks its cache and asks DNS servers when needed.\n\nTry this learning exercise: compare an A record (IPv4 address) with an AAAA record (IPv6 address), then describe what happens when a browser opens a website.'));
    if (question === 'preview a beginner linux study plan') return response({...sample('Here are three sample Linux activities. Choose your availability below, preview the schedule, and approve it to add the sessions to your demo calendar. Existing events are checked before saving.'), studyActivities: [
      {title: 'Linux navigation: pwd, ls, and cd', minutes: 20},
      {title: 'Practice file permissions with chmod', minutes: 25},
      {title: 'Review processes with ps and top', minutes: 20}
    ]});
    if (question === 'review my learning progress' || question === 'review sample learning progress') {
      const state = JSON.parse(nowraDemoStorage.getItem(stateKey));
      const complete = state.tasks.filter(t => t.d).length;
      return response(sample(`This demo workspace is focused on ${state.goal}. You have completed ${complete} of ${state.tasks.length} tasks and have ${state.events.length} calendar events.\n\nA useful next step is to continue the Linux foundations roadmap, then use a short quiz to identify topics to revisit. These counts reflect your demo changes; this guidance is scripted.`));
    }
    return response(sample('This preview supports three examples: “Explain DNS”, “Preview a beginner Linux study plan”, and “Review my learning progress”. Choose a sample prompt to explore the Coach. Other questions, live research, and real AI generation are available only in the full app.'));
  };
  window.nowraDemoReset = () => { nowraDemoStorage.clear(); nowraDemoSession.clear(); location.hash = 'Today'; location.reload(); };
})();
