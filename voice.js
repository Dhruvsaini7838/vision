export function jarvisCommand(transcript, awakeUntil = 0, now = Date.now()) {
  const words = transcript.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const wake = /^(?:hey |hi |okay |ok )?jarvis\b/.test(words);
  if (!wake && (!awakeUntil || now > awakeUntil)) return {command: null, awakeUntil: 0};
  const phrase = words.replace(/^(?:hey |hi |okay |ok )?jarvis\s*/, '').replace(/^please\s+|\s+please$/g, '');
  if (!phrase) return {command: null, awakeUntil: wake ? now + 6500 : awakeUntil};
  const search = phrase.match(/^search (youtube|the web|the internet) for (.+)$/);
  if (search) return {command: search[1]==='youtube'?'youtubeSearch':'webSearch', query:search[2], awakeUntil:0};
  const request = phrase.replace(/ and (?:place|put|bring) (?:it |the (?:screen|window) )?(?:right )?in front of me$/, '');
  const commands = {
    'open youtube':'youtube', 'open the browser':'browser', 'open browser':'browser',
    'open full menu':'fullMenu', 'open the full menu':'fullMenu', 'show all apps':'fullMenu',
    'cast a tab':'cast', 'open screen cast':'cast', 'open local cinema':'local',
    'level the screen':'level', 'level the view':'level', 'next page':'nextPage', 'previous page':'prevPage',
    'calibrate': 'calibrate', 'calibrate it': 'calibrate', 'auto calibrate': 'calibrate', 'calibrate now':'calibrate','calibrate the headset':'calibrate','calibrate headset':'calibrate','calibration':'calibrate',
    'close':'close','close it':'close','close window':'close','close the window':'close','clear scene':'clear','clear all':'clear','remove 3d objects':'clearObjects','clear objects':'clearObjects','remove all objects':'clearObjects','remove object':'removeObject','remove the object':'removeObject',
    'bring my screen here': 'bring', 'bring my window here': 'bring', 'bring it here': 'bring',
    'open menu': 'menu', 'show menu': 'menu', 'open apps': 'menu', 'menu': 'menu',
    'settings': 'settings', 'open settings': 'settings',
    'zoom in': 'larger', 'make it bigger': 'larger', 'zoom out': 'smaller', 'make it smaller': 'smaller',
    'recenter': 'recenter', 'recenter view': 'recenter', 'centre view': 'recenter',
    'show grid': 'grid', 'show alignment grid': 'grid', 'exit vr': 'exit', 'stop listening': 'stop', 'open environments':'environments', 'open games':'games', 'open cinema':'cinemaEnv', 'open space station':'stationEnv', 'open mountain retreat':'mountainEnv', 'open underwater':'underwaterEnv'
  };
  return {command: Object.hasOwn(commands, request) ? commands[request] : null, awakeUntil: 0};
}

export function setupJarvis(onCommand,onState) {
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  let session=null,enabled=false,listening=false,retry=0,failures=0,wakeUntil=0,started=0,oneShot=false,lastHeard='';
  const lang=/^en(-|$)/i.test(navigator.language)?navigator.language:'en-GB';
  const state=(message)=>onState(enabled,message);
  function stop(message='Jarvis off'){
    enabled=listening=false;wakeUntil=0;clearTimeout(retry);const old=session;session=null;try{old?.abort()}catch{}state(message);
  }
  function listen(){
    if(!enabled||document.hidden)return;
    let current;try{current=new Recognition()}catch{stop('Voice service could not start');return}
    session=current;started=Date.now();current.lang=lang;current.continuous=!oneShot;current.interimResults=false;
    current.onstart=()=>{if(session!==current)return;listening=true;state(oneShot?'Listening for one command':'Listening: say Hey Jarvis, then a command')};
    current.onresult=e=>{if(session!==current||document.hidden)return;failures=0;
      for(let i=e.resultIndex;i<e.results.length;i++){if(!e.results[i].isFinal)continue;
        const raw=e.results[i][0].transcript;const result=jarvisCommand(oneShot&&!/^(?:hey |hi |okay |ok )?jarvis\b/i.test(raw)?'Hey Jarvis '+raw:raw,wakeUntil);wakeUntil=result.awakeUntil;
        if(result.command==='stop'){stop();return}if(result.command){onCommand(result.command,result.query);lastHeard='Executed: '+result.command+' · Heard: '+raw;state(lastHeard)}else if(wakeUntil)state('Jarvis ready. Say a command.');else state('Heard: '+raw+' · Say Hey Jarvis + command');
      }
    };
    current.onerror=e=>{if(session!==current)return;
      if(['aborted','no-speech','network'].includes(e.error)){if(e.error==='network')state('Speech service network error. Retrying briefly.');return}
      stop(e.error==='not-allowed'||e.error==='service-not-allowed'?'Microphone blocked. Tap Enable Jarvis and allow permission.':e.error==='audio-capture'?'No microphone available. Check device permissions.':'Voice error: '+e.error+'. Try push to talk.');
    };
    current.onend=()=>{if(session!==current||!enabled)return;session=null;listening=false;
      if(oneShot){stop(lastHeard||'No command heard. Tap Mic or One command to retry.');return}
      failures=Date.now()-started<1600?failures+1:0;
      if(failures>=6){stop('Voice service repeatedly stopped. Try push to talk with a physical tap.');return}
      state('Voice service reconnecting');retry=setTimeout(listen,Math.min(8000,700*2**failures));
    };
    try{current.start()}catch{stop('Speech requires a physical tap or another browser. Try push to talk.')}
  }
  function start(single=false){if(!Recognition){state('Voice recognition unavailable in this browser');return}if(enabled)stop();oneShot=single;lastHeard='';enabled=true;failures=0;state('Starting microphone');listen()}
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&enabled)stop('Jarvis paused. Tap Enable Jarvis to resume.')});
  return {supported:!!Recognition,start,stop,get enabled(){return enabled},get listening(){return listening}};
}
