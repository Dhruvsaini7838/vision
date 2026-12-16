export function jarvisCommand(transcript, awakeUntil = 0, now = Date.now()) {
  const words = transcript.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const wake = /^hey jarvis\b/.test(words);
  if (!wake && (!awakeUntil || now > awakeUntil)) return {command: null, awakeUntil: 0};
  const phrase = words.replace(/^hey jarvis\s*/, '').replace(/^please\s+|\s+please$/g, '');
  if (!phrase) return {command: null, awakeUntil: wake ? now + 6500 : awakeUntil};
  const search = phrase.match(/^search (youtube|the web|the internet) for (.+)$/);
  if (search) return {command: search[1]==='youtube'?'youtubeSearch':'webSearch', query:search[2], awakeUntil:0};
  const request = phrase.replace(/ and (?:place|put|bring) (?:it |the (?:screen|window) )?(?:right )?in front of me$/, '');
  const commands = {
    'open youtube':'youtube', 'open the browser':'browser', 'open browser':'browser',
    'open full menu':'fullMenu', 'open the full menu':'fullMenu', 'show all apps':'fullMenu',
    'cast a tab':'cast', 'open screen cast':'cast', 'open local cinema':'local',
    'level the screen':'level', 'level the view':'level', 'next page':'nextPage', 'previous page':'prevPage',
    'calibrate': 'calibrate', 'calibrate it': 'calibrate', 'auto calibrate': 'calibrate',
    'bring my screen here': 'bring', 'bring my window here': 'bring', 'bring it here': 'bring',
    'open menu': 'menu', 'show menu': 'menu', 'open apps': 'menu', 'menu': 'menu',
    'settings': 'settings', 'open settings': 'settings',
    'zoom in': 'larger', 'make it bigger': 'larger', 'zoom out': 'smaller', 'make it smaller': 'smaller',
    'recenter': 'recenter', 'recenter view': 'recenter', 'centre view': 'recenter',
    'show grid': 'grid', 'show alignment grid': 'grid', 'exit vr': 'exit', 'stop listening': 'stop'
  };
  return {command: Object.hasOwn(commands, request) ? commands[request] : null, awakeUntil: 0};
}

export function setupJarvis(onCommand, onState) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null, enabled = false, isListening = false, wakeUntil = 0;
  let startedAt = 0, shortSessions = 0, retry = 0;
  const lang = /^en(-|$)/i.test(navigator.language) ? navigator.language : 'en-GB';
  function stop(message = 'Jarvis off') {
    enabled = isListening = false;
    wakeUntil = 0;
    clearTimeout(retry);
    const current = recognition;
    recognition = null;
    try { current?.abort(); } catch {}
    onState(false, message);
  }
  function listen() {
    if (!enabled || document.hidden || !recognition) return;
    startedAt = Date.now();
    try { recognition.start(); }
    catch { stop('Tap Enable Jarvis to resume voice controls'); }
  }
  function start() {
    if (!Recognition) { onState(false, 'Voice recognition is unavailable in this browser'); return; }
    if (enabled) return;
    try { recognition = new Recognition(); }
    catch { onState(false, 'Voice recognition could not start'); return; }
    const session = recognition;
    enabled = true;
    shortSessions = 0;
    session.lang = lang;
    session.continuous = true;
    session.interimResults = false;
    session.onstart = () => {
      if (recognition !== session) return;
      isListening = true;
      onState(true, 'Listening · say “Hey Jarvis, calibrate it”');
    };
    session.onresult = event => {
      if (recognition !== session || document.hidden) return;
      shortSessions = 0;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (!event.results[i].isFinal) continue;
        const result = jarvisCommand(event.results[i][0].transcript, wakeUntil);
        wakeUntil = result.awakeUntil;
        if (result.command === 'stop') { stop(); return; }
        if (result.command) onCommand(result.command, result.query);
        else if (wakeUntil) onState(true, 'Jarvis is listening for a command');
      }
    };
    session.onerror = event => {
      if (recognition !== session || event.error === 'aborted' || event.error === 'no-speech') return;
      const reason = event.error === 'not-allowed' || event.error === 'service-not-allowed'
        ? 'Allow microphone access to enable Jarvis'
        : 'Voice recognition unavailable · use Auto setup';
      stop(reason);
    };
    session.onend = () => {
      if (recognition !== session || !enabled || document.hidden) return;
      isListening = false;
      shortSessions = Date.now() - startedAt < 1200 ? shortSessions + 1 : 0;
      if (shortSessions >= 3) { stop('Tap Enable Jarvis to resume voice controls'); return; }
      retry = setTimeout(listen, 500);
    };
    onState(true, 'Starting Jarvis…');
    listen();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && enabled) stop('Jarvis paused · tap Enable Jarvis to resume');
  });
  return { supported: !!Recognition, start, stop, get enabled() { return enabled; }, get listening() { return isListening; } };
}
