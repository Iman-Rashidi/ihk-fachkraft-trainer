/* Iman Rashidi IHK Fachkraft Trainer — Schutz & Sicherheit Academy — Deutsch / فارسی */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const sample = (arr,n,excludeId) => shuffle(arr.filter(x=>x.id!==excludeId)).slice(0,n);
const todayKey = () => new Date().toISOString().slice(0,10);

const I18N = {
  fa:{dashboard:"داشبورد",story:"داستان",trs:"TRS Detective",bgb:"BGB یا StGB",recht:"دلیل موجه",owi:"تخلف اداری",cards:"کارت یادگیری",sentence:"جمله‌سازی آلمانی",writing:"تایپ آلمانی",konzept:"طرح امنیتی",kunde:"گفت‌وگو با مشتری",exam:"امتحان زمان‌دار",mistakes:"دفتر اشتباه‌ها",stats:"پیشرفت و نقطه‌ضعف",grammar:"گرامر و جمله‌سازی",vocab:"واژگان امتحان",spelling:"املای کلمات مهم",muster:"نمونه سؤالات",definitions:"تعریف‌ها",daily:"۱۰ سؤال امروز",sections:"🎓 آموزش مرحله‌به‌مرحله",ihk:"استاندارد IHK",schedule:"برنامه زمان‌بندی",certificate:"گواهی مشارکت",
  start:"شروع",next:"بعدی",back:"بازگشت",correct:"درست است",wrong:"اشتباه شد",answer:"پاسخ",explain:"توضیح",keywords:"کلمات کلیدی آلمانی",score:"امتیاز",progress:"پیشرفت",reset:"پیشرفت پاک شود؟",
  heroTitle:"Iman Rashidi IHK Fachkraft Trainer",heroSub:"Schutz & Sicherheit Academy — Deutsch / فارسی",
  heroText:"یادگیری داستانی و قدرتمند برای آزمون Fachkraft für Schutz und Sicherheit؛ جرم را پیدا کن، قانون را تشخیص بده، جمله آلمانی امتحان را بساز و هر روز قوی‌تر شو.",
  level:"سطح",xp:"XP",streak:"روز پیاپی",accuracy:"دقت",answered:"پاسخ داده‌شده",mastered:"کارت مسلط",mistakeCount:"اشتباه ثبت‌شده",
  choose:"گزینه درست را انتخاب کن",finished:"تمام شد",again:"دوباره تمرین کن",show:"نمایش پاسخ",known:"بلدم",hard:"سخت بود",unknown:"بلد نیستم",
  copy:"کپی متن آلمانی",check:"بررسی کن",build:"ساختن متن",time:"زمان",question:"سؤال",of:"از"},
  de:{dashboard:"Dashboard",story:"Story Mode",trs:"TRS Detective",bgb:"BGB oder StGB",recht:"Rechtfertigungsgründe",owi:"Ordnungswidrigkeiten",cards:"Lernkarten",sentence:"Satzbau",writing:"Deutsch schreiben",konzept:"Sicherheitskonzept",kunde:"Kundengespräch",exam:"Prüfungssimulator",mistakes:"Fehlerheft",stats:"Fortschritt & Schwächen",grammar:"Grammatik & Satzbau",vocab:"Prüfungswortschatz",spelling:"Rechtschreibung",muster:"Musterfragen",definitions:"Definitionen",daily:"Tägliche 10",sections:"🎓 Lernen Schritt für Schritt",ihk:"IHK-Standard",schedule:"Zeitplan",certificate:"Teilnahmebescheinigung",
  start:"Start",next:"Weiter",back:"Zurück",correct:"Richtig",wrong:"Nicht richtig",answer:"Antwort",explain:"Erklärung",keywords:"Deutsche Schlüsselwörter",score:"Punkte",progress:"Fortschritt",reset:"Fortschritt löschen?",
  heroTitle:"Iman Rashidi IHK Fachkraft Trainer",heroSub:"Schutz & Sicherheit Academy — Deutsch / فارسی",
  heroText:"Starkes, storybasiertes Training für die IHK-Prüfung Fachkraft für Schutz und Sicherheit: Straftaten erkennen, Rechtsgrundlagen anwenden und prüfungssichere deutsche Sätze formulieren.",
  level:"Level",xp:"XP",streak:"Tage-Serie",accuracy:"Genauigkeit",answered:"Beantwortet",mastered:"Gemeisterte Karten",mistakeCount:"Gespeicherte Fehler",
  choose:"Wähle die richtige Antwort",finished:"Fertig",again:"Noch einmal üben",show:"Antwort zeigen",known:"Kann ich",hard:"Schwer",unknown:"Kann ich nicht",
  copy:"Deutschen Text kopieren",check:"Prüfen",build:"Text erstellen",time:"Zeit",question:"Frage",of:"von"}
};

const MODES = [
  ["sections","🎓"],["dashboard","♛"],["ihk","📐"],["schedule","🗓️"],["daily","🔥"],["story","🎬"],["trs","🕵️"],["bgb","⚖️"],["recht","🛡️"],["owi","🏛️"],
  ["cards","🃏"],["sentence","🧩"],["writing","✍️"],["konzept","🏰"],["kunde","🤝"],["exam","⏱️"],["certificate","🏅"],["stats","📊"],["grammar","📚"],["vocab","🗣️"],["spelling","✏️"],["definitions","📖"],["muster","📝"],["mistakes","📓"]
];

let state = loadState();
let lang = state.lang === "de" ? "de" : "fa";
let currentMode = "dashboard";
let quiz = null;
let cardSession = null;
let sentenceSession = null;
let writingSession = null;
let writingTimer = null;
let examTimer = null;

function defaultState(){return {lang:"fa",langVersion:2,xp:0,answered:0,correct:0,modes:{},categories:{},history:[],mistakes:[],srs:{},lastDay:"",streak:0,days:{},writing:{attempts:0,best:0,last:0,scores:{}},calibration:{sure:{n:0,ok:0},unsure:{n:0,ok:0},guess:{n:0,ok:0}},badges:[],planChecks:{},reminder:{time:"19:30",enabled:false,lastNotified:""},grammar:{attempts:0,correct:0,scores:{}},spelling:{attempts:0,firstTry:0,correct:0,streak:0,bestStreak:0},musterQuestions:[],sectionSteps:{},scheduleChecks:{},moduleFinals:{},progressStart:"",progressSnapshots:{},voice:{rate:"slow"},ihkMocks:{},certificates:[],trainee:{firstName:"",lastName:"",birthYear:""},registration:{status:"pending",registeredAt:"",updatedAt:"",skippedAt:""}};}
function loadState(){
  try{const loaded=JSON.parse(localStorage.getItem("imanRashidiIhkTrainer")||"{}");const merged={...defaultState(),...loaded};
    merged.categories=loaded.categories||{};merged.history=Array.isArray(loaded.history)?loaded.history:[];
    merged.planChecks=loaded.planChecks||{};merged.reminder={...defaultState().reminder,...(loaded.reminder||{})};
    merged.grammar={...defaultState().grammar,...(loaded.grammar||{})};merged.spelling={...defaultState().spelling,...(loaded.spelling||{})};merged.musterQuestions=Array.isArray(loaded.musterQuestions)?loaded.musterQuestions:[];merged.sectionSteps=loaded.sectionSteps||{};merged.scheduleChecks=loaded.scheduleChecks||{};merged.moduleFinals=loaded.moduleFinals||{};merged.progressStart=loaded.progressStart||"";merged.progressSnapshots=loaded.progressSnapshots||{};merged.voice={...defaultState().voice,...(loaded.voice||{})};merged.ihkMocks=loaded.ihkMocks||{};merged.certificates=Array.isArray(loaded.certificates)?loaded.certificates:[];merged.trainee={...defaultState().trainee,...(loaded.trainee||{})};merged.registration={...defaultState().registration,...(loaded.registration||{})};if(!loaded.registration&&String(merged.trainee.firstName||"").trim()&&String(merged.trainee.lastName||"").trim())merged.registration.status="registered";if(loaded.langVersion!==2){merged.lang="fa";merged.langVersion=2;}if(merged.lang!=="de")merged.lang="fa";return merged;}
  catch(e){return defaultState();}
}
function saveState(){state.lang=lang;state.langVersion=2;if(typeof recordProgressSnapshot==="function")recordProgressSnapshot();localStorage.setItem("imanRashidiIhkTrainer",JSON.stringify(state));}
function t(k){return I18N[lang][k]||k;}
function biLabel(fa,de){const primary=lang==="fa"?fa:de,secondary=lang==="fa"?de:fa;return `<span class="bi-primary">${esc(primary)}</span><span class="bi-secondary" dir="${lang==="fa"?"ltr":"rtl"}">${esc(secondary)}</span>`;}
function tBoth(k){return biLabel(I18N.fa[k]||k,I18N.de[k]||k);}
function level(){return Math.floor(state.xp/250)+1;}
function levelProgress(){return (state.xp%250)/250*100;}
function touchDay(){
  const d=todayKey();
  if(state.lastDay!==d){
    const y=new Date(Date.now()-86400000).toISOString().slice(0,10);
    state.streak = state.lastDay===y ? (state.streak||0)+1 : 1;
    state.lastDay=d;
  }
  state.days[d]=(state.days[d]||0)+1;
}
function categoryOf(mode,item){
  if(item&&item.category)return item.category;
  const task=item&&WRITING_TASKS.find(x=>x.id===item.id);
  if(task)return task.area||"writing";
  if(item&&String(item.id||"").startsWith("grammar-"))return "grammar";
  return mode||"mixed";
}
function keywordsOf(item){
  if(!item)return "";
  if(item.keywords)return item.keywords;
  const task=WRITING_TASKS.find(x=>x.id===item.id);
  return task?task.keywords:"";
}
function record(mode, ok, item, chosen, opts={}){
  touchDay();
  const category=categoryOf(mode,item), keywords=keywordsOf(item);
  state.answered++; if(ok){state.correct++; state.xp+=12;}
  state.modes[mode]=state.modes[mode]||{answered:0,correct:0};
  state.modes[mode].answered++; if(ok)state.modes[mode].correct++;
  state.categories=state.categories||{};
  state.categories[category]=state.categories[category]||{answered:0,correct:0};
  state.categories[category].answered++; if(ok)state.categories[category].correct++;
  state.history=Array.isArray(state.history)?state.history:[];
  state.history.push({d:todayKey(),mode,category,ok:!!ok,id:item&&item.id||"",keywords});
  state.history=state.history.slice(-1500);
  if(item && item.id && !opts.skipSrs) scheduleSrs(item.id, ok?2:0);
  if(!ok && item){
    const m={id:item.id||item.promptFa||Math.random().toString(36),mode,category,keywords,prompt:item.promptFa||item.clue||item.qFa||"",promptDe:item.promptDe||item.clueDe||item.q||item.scenarioDe||"",answer:item.answerText||item.answer||"",chosen:chosen||"",at:new Date().toISOString()};
    state.mistakes=[m,...state.mistakes.filter(x=>x.id!==m.id)].slice(0,120);
  }
  saveState();
}
function modeAccuracy(mode){const m=state.modes[mode];return m&&m.answered?Math.round(m.correct/m.answered*100):0;}
function masteredCount(){return Object.values(state.srs).filter(x=>(x.level||0)>=4).length;}
const SRS_DAYS=[1,3,7,14,30];
function scheduleSrs(id,grade){
  if(!id)return null;
  const old=state.srs[id]||{level:0,due:0,reps:0,lapses:0};
  let level,due;
  if(grade===0){level=0;due=Date.now();} /* wrong: due today again */
  else if(grade===1){level=Math.max(1,old.level||1);due=Date.now()+86400000;} /* hard: tomorrow */
  else{level=Math.min(5,(old.level||0)+1);due=Date.now()+SRS_DAYS[level-1]*86400000;}
  state.srs[id]={level,due,reps:(old.reps||0)+1,lapses:(old.lapses||0)+(grade===0?1:0),last:Date.now()};
  checkBadges();
  return state.srs[id];
}
function dueCards(){
  const end=new Date();end.setHours(23,59,59,999);
  const ids=new Set([...CRIMES,...BGB_ITEMS,...RECHT_ITEMS,...GENERAL_CONCEPTS].map(x=>x.id));
  return [...ids].filter(id=>state.srs[id] && state.srs[id].due<=end.getTime()).map(id=>({id}));
}
function dueCount(){return dueCards().length;}
function dueLabel(ts){
  if(!ts)return "";
  const days=Math.ceil((ts-Date.now())/86400000);
  if(days<=0)return lang==="fa"?"امروز دوباره":"heute wieder";
  if(days===1)return lang==="fa"?"فردا":"morgen";
  return lang==="fa"?`در ${days} روز`:`in ${days} Tagen`;
}
function checkBadges(){
  state.badges=state.badges||[];
  const add=(id)=>{if(!state.badges.includes(id))state.badges.push(id);};
  if(masteredCount()>=1)add("🥉 اولین تسلط");
  if(masteredCount()>=10)add("🥈 ۱۰ کارت مسلط");
  if(masteredCount()>=30)add("🥇 ۳۰ کارت مسلط");
  const cal=state.calibration||{};const calN=Object.values(cal).reduce((a,x)=>a+(x.n||0),0);
  if(calN>=10)add("🎯 شناخت اعتمادبه‌نفس");
  if((state.streak||0)>=3)add("🔥 سه روز پیاپی");
}
function calibrationText(conf,ok){
  if(conf==="sure"&&ok)return lang==="fa"?"🎯 مطمئن بودی و درست گفتی؛ شناختت از خودت دقیق است.":"🎯 Sicher und richtig: gut kalibriert.";
  if(conf==="sure"&&!ok)return lang==="fa"?"⚠️ مطمئن بودی ولی اشتباه شد؛ این دام را علامت بزن و امروز دوباره تمرینش کن.":"⚠️ Sicher, aber falsch: Diese Falle heute noch einmal üben.";
  if(conf==="guess"&&ok)return lang==="fa"?"🍀 حدست درست شد، ولی هنوز تسلط نیست؛ دلیلش را در بخش «چرا؟» ثابت کن.":"🍀 Richtig geraten, aber noch nicht gemeistert: Begründe es bei „Warum?“.";
  if(conf==="guess"&&!ok)return lang==="fa"?"🌱 حدس زدی و اشتباه شد؛ طبیعی است. حالا دلیل درست را یاد بگیر.":"🌱 Geraten und falsch: Jetzt die richtige Begründung lernen.";
  return ok?(lang==="fa"?"👍 شک داشتی ولی درست گفتی؛ داری قوی‌تر می‌شوی.":"👍 Unsicher, aber richtig: Du wirst stärker.")
           :(lang==="fa"?"🌱 شک داشتی و اشتباه شد؛ همین سؤال امروز دوباره برمی‌گردد.":"🌱 Unsicher und falsch: Diese Frage kommt heute wieder.");
}


/* ---------- Voice teaching: browser speechSynthesis, Persian + German, no external service ---------- */
const voiceTexts={}; let voiceSeq=0, voiceSpeaking=false, voicePaused=false;
function voiceClean(text,code){
  let x=String(text||"").replace(/<[^>]*>/g," ")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}️♛🇮🇷🇩🇪]/gu," ")
    .replace(/→/g, code==="fa"?"، بعد ":" , dann ")
    .replace(/§\s*/g, code==="fa"?"ماده ":"Paragraph ")
    .replace(/\s+/g," ").trim();
  return x;
}
function voiceChunks(text){
  const parts=text.match(/[^.!؟?؛;\n]+[.!؟?؛;]?/g)||[text]; const out=[]; let cur="";
  parts.forEach(part=>{ part=part.trim(); if(!part)return;
    if((cur+" "+part).length>170&&cur){out.push(cur);cur=part;} else cur=(cur+" "+part).trim();
    while(cur.length>220){out.push(cur.slice(0,220));cur=cur.slice(220);}
  });
  if(cur)out.push(cur);
  return out.filter(Boolean);
}
function voicePick(code){
  if(!("speechSynthesis" in window))return null;
  const vs=window.speechSynthesis.getVoices()||[];
  const want=code==="fa"?["fa-ir","fa"]:["de-de","de"];
  for(const w of want){const v=vs.find(v=>(v.lang||"").toLowerCase().replace("_","-")===w);if(v)return v;}
  return vs.find(v=>(v.lang||"").toLowerCase().startsWith(code))||null;
}
function voiceRateValue(){return (state.voice&&state.voice.rate)==="normal"?0.95:0.72;}
function voiceStatus(msg){
  $$(".voice-status").forEach(el=>{el.textContent=msg;});
}
function voiceNoteText(){
  if(!("speechSynthesis" in window))
    return lang==="fa"?"⚠️ این مرورگر صدا ندارد؛ متن را می‌خوانی.":"⚠️ Dieser Browser hat keine Sprachausgabe; bitte den Text lesen.";
  const vs=window.speechSynthesis.getVoices()||[];
  if(vs.length&&!voicePick("fa"))
    return lang==="fa"?"ℹ️ صدای فارسی روی این دستگاه پیدا نشد؛ متن فارسی را می‌خوانی و صدای آلمانی کار می‌کند. در تنظیمات گوشی می‌توانی صدای فارسی را اضافه کنی."
                      :"ℹ️ Keine persische Stimme auf diesem Gerät; persischen Text lesen, deutsche Stimme funktioniert. Persische Stimme kann in den Handy-Einstellungen hinzugefügt werden.";
  return lang==="fa"?"🔊 آموزش صوتی: فارسی یا آلمانی را بزن؛ آرام برای یادگیری بهتر است.":"🔊 Sprachlehre: Persisch oder Deutsch antippen; langsam ist besser zum Lernen.";
}
function refreshVoiceNotes(){ $$(".voice-note").forEach(el=>{el.textContent=voiceNoteText();}); }
if("speechSynthesis" in window && window.speechSynthesis.addEventListener)
  window.speechSynthesis.addEventListener("voiceschanged",refreshVoiceNotes);
function speakVoice(id,code){
  stopAutoplay(false);
  const entry=voiceTexts[id]; if(!entry)return;
  if(!("speechSynthesis" in window)){voiceStatus(voiceNoteText());return;}
  const text=voiceClean(code==="fa"?entry.fa:entry.de,code);
  if(!text){voiceStatus(lang==="fa"?"متنی برای خواندن نیست.":"Kein Text zum Vorlesen.");return;}
  const voice=voicePick(code);
  if(code==="fa"&&!voice&&(window.speechSynthesis.getVoices()||[]).length){
    voiceStatus(voiceNoteText()); refreshVoiceNotes(); return;
  }
  window.speechSynthesis.cancel(); voicePaused=false; voiceSpeaking=true;
  const chunks=voiceChunks(text);
  chunks.forEach((chunk,i)=>{
    const u=new SpeechSynthesisUtterance(chunk);
    u.lang=code==="fa"?"fa-IR":"de-DE"; if(voice)u.voice=voice;
    u.rate=voiceRateValue(); u.pitch=1;
    if(i===chunks.length-1)u.onend=()=>{voiceSpeaking=false;voicePaused=false;
      voiceStatus(lang==="fa"?"✅ خواندن تمام شد.":"✅ Vorlesen fertig.");};
    u.onerror=()=>{voiceSpeaking=false;};
    window.speechSynthesis.speak(u);
  });
  voiceStatus(code==="fa"?"🔊 دارد فارسی توضیح می‌دهد…":"🔊 Deutsche Erklärung läuft…");
}
function pauseVoice(){
  if(!("speechSynthesis" in window))return;
  if(window.speechSynthesis.speaking&&!window.speechSynthesis.paused){
    window.speechSynthesis.pause();voicePaused=true;
    voiceStatus(lang==="fa"?"⏸️ صدا متوقف شد؛ دوباره بزن تا ادامه بدهد.":"⏸️ Pausiert; noch einmal tippen zum Weiterhören.");
  }else if(window.speechSynthesis.paused){
    window.speechSynthesis.resume();voicePaused=false;
    voiceStatus(lang==="fa"?"▶️ ادامه می‌دهد…":"▶️ Weiter geht es…");
  }
}
function stopVoice(){
  if("speechSynthesis" in window)window.speechSynthesis.cancel();
  voiceSpeaking=false;voicePaused=false;
  voiceStatus(lang==="fa"?"⏹️ صدا قطع شد.":"⏹️ Stimme gestoppt.");
}
function toggleVoiceRate(){
  state.voice=state.voice||{rate:"slow"};
  state.voice.rate=state.voice.rate==="normal"?"slow":"normal"; saveState();
  $$(".voice-rate-btn").forEach(b=>{b.innerHTML=voiceRateLabel();});
  voiceStatus(state.voice.rate==="normal"
    ?(lang==="fa"?"🐇 سرعت معمولی شد؛ دوباره دکمه صدا را بزن.":"🐇 Normale Geschwindigkeit; Stimme erneut antippen.")
    :(lang==="fa"?"🐢 سرعت آرام شد؛ دوباره دکمه صدا را بزن.":"🐢 Langsame Geschwindigkeit; Stimme erneut antippen."));
}
function voiceRateLabel(){
  return (state.voice&&state.voice.rate)==="normal"
    ?"🐇 "+(lang==="fa"?"معمولی":"Normal")+" · <span class=\"de\" dir=\"ltr\">Tempo</span>"
    :"🐢 "+(lang==="fa"?"آرام":"Langsam")+" · <span class=\"de\" dir=\"ltr\">Tempo</span>";
}
function voiceBar(faText,deText){
  const id="v"+(++voiceSeq);
  voiceTexts[id]={fa:faText||"",de:deText||""};
  return `<div class="voice-bar" role="group" aria-label="${lang==="fa"?"آموزش صوتی":"Sprachlehre"}">
    <span class="voice-title">🎧 ${lang==="fa"?"آموزش صوتی":"Sprachlehre"}</span>
    <button type="button" class="gold-btn voice-btn" data-voice="${id}" data-voice-lang="fa">🔊 فارسی</button>
    <button type="button" class="gold-btn voice-btn" data-voice="${id}" data-voice-lang="de">🔊 <span class="de" dir="ltr">Deutsch</span></button>
    <button type="button" class="ghost-btn voice-btn" data-voice-pause="1">⏸️ ${lang==="fa"?"توقف / ادامه":"Pause / Weiter"}</button>
    <button type="button" class="ghost-btn voice-btn" data-voice-stop="1">⏹️ ${lang==="fa"?"قطع":"Stopp"}</button>
    <button type="button" class="ghost-btn voice-btn voice-rate-btn" data-voice-rate="1">${voiceRateLabel()}</button>
    <span class="voice-status small" aria-live="polite"></span>
    <span class="voice-note small">${esc(voiceNoteText())}</span>
  </div>`;
}
document.addEventListener("click",e=>{
  const speakBtn=e.target.closest("[data-voice]");
  if(speakBtn){speakVoice(speakBtn.dataset.voice,speakBtn.dataset.voiceLang);return;}
  if(e.target.closest("[data-voice-pause]")){pauseVoice();return;}
  if(e.target.closest("[data-voice-stop]")){stopVoice();return;}
  if(e.target.closest("[data-voice-rate]")){toggleVoiceRate();}
});

/* ---------- Autoplay lesson: speaks, then automatically advances; stops for practice/quiz ---------- */
let autoplayToken=0;
function autoplayState(){
  if(typeof lessonSession==="undefined"||!lessonSession)return null;
  lessonSession.autoplay=lessonSession.autoplay||{on:false,paused:false,langMode:"fa-de",segment:0,total:0};
  return lessonSession.autoplay;
}
function autoplayStatus(msg){
  $$(".autoplay-status").forEach(el=>{el.textContent=msg;});
  const ap=autoplayState();
  $$(".autoplay-progress i").forEach(el=>{
    const phase=lessonSession?lessonSession.phase:0;
    const frac=ap&&ap.total?Math.min(1,ap.segment/ap.total):0;
    el.style.width=Math.round(((phase+frac)/5)*100)+"%";
  });
  $$(".autoplay-pause-btn").forEach(el=>{el.innerHTML=ap&&ap.paused
    ?"▶️ "+(lang==="fa"?"ادامه صحبت":"Weiter sprechen")
    :"⏸️ "+(lang==="fa"?"توقف":"Pause");});
}
function stopAutoplay(announce=true){
  autoplayToken++;
  const ap=autoplayState(); if(ap){ap.on=false;ap.paused=false;}
  if("speechSynthesis" in window)window.speechSynthesis.cancel();
  voiceSpeaking=false;voicePaused=false;
  if(announce)autoplayStatus(lang==="fa"?"⏹️ پخش خودکار قطع شد.":"⏹️ Autoplay gestoppt.");
}
function toggleAutoplayPause(){
  const ap=autoplayState(); if(!ap||!ap.on||!("speechSynthesis" in window))return;
  if(window.speechSynthesis.paused){window.speechSynthesis.resume();ap.paused=false;
    autoplayStatus(lang==="fa"?"▶️ صحبت ادامه دارد و خودش جلو می‌رود…":"▶️ Es spricht weiter und geht automatisch weiter…");}
  else{window.speechSynthesis.pause();ap.paused=true;
    autoplayStatus(lang==="fa"?"⏸️ متوقف شد؛ «ادامه صحبت» را بزن.":"⏸️ Pausiert; „Weiter sprechen“ antippen.");}
}
function setAutoplayLang(mode){
  stopAutoplay(false);
  const ap=autoplayState(); if(ap)ap.langMode=mode;
  renderSectionLesson();
}
function lessonSpeechSegments(){
  const s=lessonSession,sp=sectionPath(s.sectionId);
  const step=SECTION_STEPS.find(x=>x.id===s.stepId),stepIndex=SECTION_STEPS.indexOf(step);
  const seg=[]; const add=(fa,de,onStart)=>seg.push({fa,de,onStart});
  if(s.phase===0){
    add(sp.basicsFa+" "+step.descFa+" نکته‌های مهم: "+sp.tipsFa.join(" "),
        sp.basicsDe+" "+step.descDe+" Wichtige Punkte: "+sp.tipsDe.join(" ")+" Formel: "+sp.formula);
  }else if(s.phase===1){
    add("این تصویر داستان این ماژول است: "+sp.visual[1]+". هر وقت سؤال این بخش را دیدی، اول همین شکل و فرمول را به یاد بیاور.",
        "Dieses Bild ist die Geschichte dieses Moduls: "+sp.visual[2]+". Bei jeder Frage zuerst an dieses Bild und die Formel denken. Formel: "+sp.formula);
    const hotspots=(typeof VOCAB!=="undefined"?VOCAB.filter(v=>v.group===sp.vocab):[]).slice(0,4);
    hotspots.forEach((v,i)=>add(v.fa+". "+v.sentenceFa,v.word+". "+v.sentence,
      ()=>{if(lessonSession&&lessonSession.phase===1){lessonSession.hotspot=i;renderSectionLesson();}}));
  }else if(s.phase===2){
    const cards=sectionCards(s.sectionId),c=cards[stepIndex%Math.max(1,cards.length)];
    add("اول از حافظه جواب بده. "+c.frontFa,"Zuerst aus dem Gedächtnis antworten. "+c.frontDe,
      ()=>{if(lessonSession&&lessonSession.phase===2&&lessonSession.cardShown){lessonSession.cardShown=false;renderSectionLesson();}});
    add("حالا جواب کارت: "+(c.fa||"")+". "+(c.definitionFa||"")+" ترفند حفظ‌کردن: "+(c.shortcut||""),
        "Jetzt die Kartenantwort: "+(c.back||"")+". Schlüsselwörter: "+(c.keywords||"")+". "+(c.sentence||""),
      ()=>{if(lessonSession&&lessonSession.phase===2&&!lessonSession.cardShown){lessonSession.cardShown=true;renderSectionLesson();}});
  }else if(s.phase===3){
    add(step.descFa+" حالا نوبت تمرین توست. دکمه شروع تمرین را بزن؛ بعد از تمرین به همین مسیر برگرد و مینی‌امتحان بده.",
        step.descDe+" Jetzt sind Sie mit der Übung dran. Übung starten, danach hierher zurückkommen und die Mini-Prüfung ablegen.");
  }else if(s.submitted){
    add(s.score>=2?"آفرین، قبول شدی و مرحله بعد باز شد.":"هنوز قبول نشدی. آموزش و کارت را دوباره ببین و دوباره تلاش کن.",
        s.score>=2?"Gut gemacht, bestanden. Der nächste Schritt ist offen.":"Noch nicht bestanden. Erklärung und Karte wiederholen und erneut versuchen.");
  }else{
    add("چک دانش. سه سؤال. حداقل دو درست یعنی قبولی. حالا خودت جواب بده؛ صدا اینجا می‌ایستد.",
        "Wissenscheck. Drei Fragen, mindestens zwei richtig bedeutet bestanden. Jetzt selbst antworten; die Stimme stoppt hier.");
    const qi=Math.min(s.qIndex||0,s.questions.length-1),q=s.questions[qi];
    if(q)add("سؤال "+(qi+1)+" از "+s.questions.length+". "+q.promptFa,"Frage "+(qi+1)+" von "+s.questions.length+". "+q.promptDe);
  }
  return seg;
}
function speakAutoplaySegments(segments,done){
  const ap=autoplayState(); if(!ap)return;
  const token=++autoplayToken,queue=[];
  segments.forEach(seg=>{
    if(ap.langMode!=="de")queue.push({text:seg.fa,code:"fa",onStart:seg.onStart});
    if(ap.langMode!=="fa")queue.push({text:seg.de,code:"de",onStart:ap.langMode==="de"?seg.onStart:null});
  });
  ap.total=Math.max(1,queue.length); ap.segment=0;
  if(!("speechSynthesis" in window)){ap.on=false;autoplayStatus(voiceNoteText());return;}
  let idx=0;
  const next=()=>{
    if(token!==autoplayToken||!ap.on)return;
    if(idx>=queue.length){ap.segment=ap.total;autoplayStatus(lang==="fa"?"✅ این اسلاید تمام شد.":"✅ Diese Slide ist fertig.");done&&done();return;}
    const item=queue[idx]; ap.segment=idx;
    if(item.onStart)item.onStart();
    const text=voiceClean(item.text,item.code),voice=voicePick(item.code);
    if(!text||(item.code==="fa"&&!voice&&(window.speechSynthesis.getVoices()||[]).length)){
      if(item.code==="fa"&&ap.langMode==="fa-de")
        autoplayStatus(lang==="fa"?"ℹ️ صدای فارسی روی دستگاه نیست؛ با آلمانی ادامه می‌دهم.":"ℹ️ Keine persische Stimme; weiter auf Deutsch.");
      idx++;next();return;
    }
    autoplayStatus(item.code==="fa"?"🔊 دارد فارسی توضیح می‌دهد و خودش جلو می‌رود…":"🔊 Deutsche Erklärung läuft und geht automatisch weiter…");
    const chunks=voiceChunks(text); let ci=0;
    const speakChunk=()=>{
      if(token!==autoplayToken||!ap.on)return;
      if(ci>=chunks.length){idx++;next();return;}
      const u=new SpeechSynthesisUtterance(chunks[ci]);
      u.lang=item.code==="fa"?"fa-IR":"de-DE"; if(voice)u.voice=voice;
      u.rate=voiceRateValue(); u.pitch=1;
      u.onend=()=>{ci++;speakChunk();};
      u.onerror=()=>{ci++;speakChunk();};
      window.speechSynthesis.speak(u);
    };
    speakChunk();
  };
  next();
}
function autoplayPhase(){
  const ap=autoplayState(); if(!ap||!lessonSession)return;
  ap.on=true; ap.paused=false;
  if("speechSynthesis" in window)window.speechSynthesis.cancel();
  speakAutoplaySegments(lessonSpeechSegments(),()=>{
    if(!ap.on||!lessonSession)return;
    if(lessonSession.phase<3){
      lessonSession.phase++; lessonSession.hotspot=null;
      renderSectionLesson(); autoplayPhase();
    }else{
      ap.on=false; ap.paused=false;
      autoplayStatus(lessonSession.phase===3
        ?(lang==="fa"?"✋ اینجا می‌ایستم؛ حالا تمرین را خودت انجام بده.":"✋ Hier stoppe ich; jetzt die Übung selbst machen.")
        :(lang==="fa"?"✋ اینجا می‌ایستم؛ حالا سؤال‌ها را خودت جواب بده.":"✋ Hier stoppe ich; jetzt die Fragen selbst beantworten."));
    }
  });
}
function startAutoplay(langMode){
  const ap=autoplayState(); if(!ap)return;
  if(langMode)ap.langMode=langMode;
  autoplayPhase();
}
function autoplayPanel(){
  const ap=autoplayState()||{on:false,paused:false,langMode:"fa-de"};
  const modeBtn=(mode,label)=>`<button type="button" class="${ap.langMode===mode?"gold-btn":"ghost-btn"} autoplay-lang-btn" onclick="setAutoplayLang('${mode}')">${label}</button>`;
  return `<section class="autoplay-panel" aria-label="${lang==="fa"?"آموزش صوتی خودکار":"Automatische Sprachlehre"}">
    <button type="button" class="gold-btn autoplay-play-btn" onclick="startAutoplay()">▶️🎧 ${lang==="fa"?"صحبت کن و جلو برو":"Sprich und geh weiter"}</button>
    <div class="autoplay-lang" role="group" aria-label="${lang==="fa"?"زبان صحبت":"Sprache"}">
      ${modeBtn("fa-de","🇮🇷 فارسی ← 🇩🇪 Deutsch")}${modeBtn("fa","🇮🇷 فقط فارسی")}${modeBtn("de","🇩🇪 Nur Deutsch")}
    </div>
    <div class="autoplay-controls">
      <button type="button" class="ghost-btn autoplay-pause-btn" onclick="toggleAutoplayPause()">⏸️ ${lang==="fa"?"توقف":"Pause"}</button>
      <button type="button" class="ghost-btn" onclick="stopAutoplay()">⏹️ ${lang==="fa"?"قطع":"Stopp"}</button>
    </div>
    <div class="progress autoplay-progress" aria-hidden="true"><i style="width:${lessonSession?Math.round((lessonSession.phase/5)*100):0}%"></i></div>
    <p class="autoplay-status" aria-live="polite">${lang==="fa"?"دکمه بزرگ را بزن: اول فارسی، بعد آلمانی توضیح می‌دهد و خودش به اسلاید بعد می‌رود. در تمرین و کوییز می‌ایستد تا خودت جواب بدهی.":"Großen Knopf drücken: erst Persisch, dann Deutsch, automatisch zur nächsten Slide. Bei Übung und Quiz stoppt es für Ihre Antwort."}</p>
  </section>`;
}
function todayLessonTarget(){
  const entry=(typeof WEEK_SCHEDULE!=="undefined"?WEEK_SCHEDULE:[]).find(x=>x.day===new Date().getDay());
  const ordered=[];
  if(entry&&EXAM_AREAS.some(a=>a.id===entry.section))ordered.push(entry.section);
  EXAM_AREAS.forEach(a=>{if(!ordered.includes(a.id))ordered.push(a.id);});
  for(const id of ordered){
    if(!moduleUnlocked(id))continue;
    const next=nextSectionStep(id);
    if(next)return {sectionId:id,stepId:next.id,area:sectionArea(id),step:next};
  }
  const first=EXAM_AREAS.find(a=>moduleUnlocked(a.id))||EXAM_AREAS[0];
  return {sectionId:first.id,stepId:null,area:first,step:null};
}
function openTodayLesson(autoplay=false){
  const target=todayLessonTarget();
  if(target.stepId)openSectionLesson(target.sectionId,target.stepId,autoplay);
  else renderSection(target.sectionId);
}

function renderNav(){
  $("#mainNav").innerHTML = MODES.map(([id,icon])=>`<button type="button" data-mode="${id}" class="${id==="sections"?"teach-nav":""} ${id===currentMode?"active":""}" aria-label="${esc(I18N.fa[id]||id)} / ${esc(I18N.de[id]||id)}"><span class="nav-primary">${id==="sections"?"":icon+" "}${esc(t(id))}</span><span class="nav-secondary" dir="${lang==="fa"?"ltr":"rtl"}">${esc(lang==="fa"?I18N.de[id]:I18N.fa[id])}</span></button>`).join("");
  $$("#mainNav button").forEach(b=>b.onclick=()=>go(b.dataset.mode));
  if(typeof updateGreetingHeader==="function")updateGreetingHeader();
}
function go(mode){
  currentMode=mode; clearInterval(examTimer); clearInterval(writingTimer); stopAutoplay(false); stopVoice();
  renderNav();
  const views={dashboard:renderDashboard,registration:renderRegistrationWelcome,registrationSuccess:renderRegistrationSuccess,sections:renderSections,ihk:renderIhkStandard,schedule:renderSchedule,daily:()=>startQuiz("daily",dailyQuestions()),story:()=>startQuiz("story",storyQuestions()),
    trs:()=>startQuiz("trs",trsQuestions()),bgb:()=>startQuiz("bgb",bgbQuestions()),recht:()=>startQuiz("recht",rechtQuestions()),
    owi:()=>startQuiz("owi",owiQuestions()),cards:renderCards,sentence:renderSentence,konzept:renderKonzept,
    kunde:renderKunde,writing:renderWritingHome,exam:renderExamHome,certificate:renderCertificates,stats:renderStats,grammar:renderGrammarHome,vocab:renderVocabHome,spelling:renderSpellingHome,definitions:renderDefinitionsHome,muster:renderMusterHome,mistakes:renderMistakes};
  (views[mode]||renderDashboard)();
  $("#view").focus({preventScroll:true}); window.scrollTo({top:0,behavior:"smooth"});
}

function dashboardCards(){
  const desc={
    fa:{ihk:"استاندارد رسمی IHK: بخش اول ۴۰٪، بخش دوم ۶۰٪، هر حوزه از ۱۰۰ نمره، جدول نمره و قانون قبولی و ماشین‌حساب نتیجه.",sections:"پنج بخش امتحان جدا جدا، مرحله‌به‌مرحله: آموزش، شکل، کارت، تمرین و مینی‌امتحان؛ قبولی مرحله بعد را باز می‌کند.",schedule:"برنامه تاریخ‌دار تا ثبت‌نام و امتحان، جدول هفتگی هر بخش در روز جدا، موعدها و امتحان‌های آزمایشی.",daily:"۱۰ سؤال ترکیبی امروز؛ آتش روزانه‌ات را روشن نگه دار.",story:"داستان نگهبانی را بخوان و جرم یا اقدام درست را پیدا کن.",trs:"با Tatbestand، Rechtswidrigkeit و Schuld مثل کارآگاه تحلیل کن.",bgb:"تشخیص بده موضوع مدنی BGB است یا جرم StGB.",recht:"Notwehr، Notstand، Hausrecht و بقیه دلیل‌های موجه.",owi:"تخلف اداری، جریمه و وظیفه نگهبان.",cards:"کارت هوشمند؛ اشتباه‌ها زودتر برمی‌گردند.",sentence:"جمله آلمانی امتحان را تکه‌تکه بساز.",writing:"سؤال فارسی و آلمانی؛ جواب را آلمانی بنویس و تصحیح بگیر.",konzept:"طرح امنیتی کامل با فرمول شش‌مرحله‌ای.",kunde:"جواب حرفه‌ای به اعتراض مشتری.",exam:"دو بخش: ۲۰ سؤال تستی در ۱۵ دقیقه + امتحان کتبی زمان‌دار / Schriftliche Prüfung با ۴ سؤال داستانی و نوشتن آلمانی در ۶۰ دقیقه.",mistakes:"اشتباه‌هایت را دوباره تمرین کن.",stats:"یادآوری روزانه، برنامه ثبت‌شده، نمودار موفقیت و پیدا کردن نقطه‌ضعف‌ها.",grammar:"گرامر آسان برای فارسی‌زبان و نردبان جمله‌سازی از کلمات ساده تا جمله امتحانی.",vocab:"کلمات و جمله‌های مهم امتحان با معنی فارسی، جست‌وجو، فلش‌کارت و آزمون.",spelling:"معنی فارسی را ببین، کلمه آلمانی را دقیق بنویس؛ اشتباه حرف‌به‌حرف نشان داده می‌شود و تا درست ننویسی تکرار می‌کنی.",muster:"جای نمونه سؤال‌هایی که فردا می‌فرستی؛ سؤال فارسی و آلمانی، جواب تایپی و تصحیح.",certificate:"گواهی مشارکت شیک مشکی‌طلایی بعد از قبولی امتحان نهایی ماژول یا امتحان آزمایشی کامل؛ با نمره، تاریخ، شماره گواهی و چاپ/PDF.",definitions:"همه تعریف‌ها: ۵۶ جرم StGB، ۱۳ ماده BGB، دلیل‌های موجه، تخلف‌های اداری و مفاهیم عمومی، با داستان و جمله امتحانی."},
    de:{ihk:"Offizieller IHK-Standard: Teil 1 = 40%, Teil 2 = 60%, jeder Bereich 100 Punkte, Notenschlüssel, Bestehensregeln und Ergebnisrechner.",sections:"Fünf Prüfungsbereiche getrennt, Schritt für Schritt: Erklärung, Bild, Karte, Übung und Mini-Prüfung; Bestehen schaltet den nächsten Schritt frei.",schedule:"Datierter Plan bis Anmeldung und Prüfung, Wochenplan mit getrennten Tagen pro Bereich, Meilensteine und Probeprüfungen.",daily:"10 gemischte Fragen für heute.",story:"Lies die Geschichte und erkenne Straftat oder Maßnahme.",trs:"Analysiere wie ein Detektiv mit Tatbestand, Rechtswidrigkeit und Schuld.",bgb:"Erkenne BGB oder StGB.",recht:"Notwehr, Notstand, Hausrecht und weitere Gründe.",owi:"Bußgeld, Behörde und Aufgabe der Sicherheitskraft.",cards:"Intelligente Karten: Fehler kommen früher zurück.",sentence:"Baue prüfungssichere deutsche Sätze.",writing:"Frage Persisch und Deutsch; antworte schriftlich auf Deutsch und erhalte Korrektur.",konzept:"Sicherheitskonzept in sechs Schritten.",kunde:"Professionell auf Kundeneinwände antworten.",exam:"Zwei Teile: 20 Fragen in 15 Minuten + Schriftliche Prüfung / امتحان کتبی زمان‌دار: 4 Story-Fragen, Antworten auf Deutsch, 60 Minuten.",mistakes:"Wiederhole deine Fehler.",stats:"Tägliche Erinnerung, Lernplan, Erfolgskurve und Schwächen finden.",grammar:"Einfache Grammatik und Satzbau-Leiter von einfachen Wörtern zum Prüfungssatz.",vocab:"Wichtige Prüfungswörter und Sätze mit persischer Bedeutung, Suche, Karten und Quiz.",spelling:"Persische Bedeutung sehen, deutsches Wort exakt schreiben; Fehler werden Buchstabe für Buchstabe gezeigt und bis zur richtigen Schreibweise wiederholt.",muster:"Platz für deine Musterfragen von morgen: Frage Persisch und Deutsch, schriftliche Antwort und Korrektur.",certificate:"Elegante schwarz-goldene Teilnahmebescheinigung nach bestandener Modul-Abschlussprüfung oder kompletter Probeprüfung; mit Punkten, Datum, Zertifikats-ID und Druck/PDF.",definitions:"Alle Definitionen: 56 Straftaten StGB, 13 BGB-Regeln, Rechtfertigungsgründe, Ordnungswidrigkeiten und allgemeine Begriffe, mit Geschichte und Prüfungssatz."}
  }[lang];
  return MODES.filter(([id])=>id!=="dashboard").map(([id,icon])=>`
    <article class="card mode-card">
      <div class="mode-icon">${icon}</div><h3>${tBoth(id)}</h3><p>${esc(desc[id]||"")}</p>
      <div class="progress"><i style="width:${modeAccuracy(id)}%"></i></div>
      <div class="small">${tBoth("accuracy")}: ${modeAccuracy(id)}%</div>
      <button class="gold-btn big-btn" onclick="go('${id}')">${tBoth("start")}</button>
    </article>`).join("");
}


/* ---------- Time-based preparation: countdown, dated plan, readiness ---------- */
const EXAM_DATES={registration:new Date("2027-02-01T23:59:59"),writtenStart:new Date("2027-04-27T00:00:00"),writtenEnd:new Date("2027-04-28T23:59:59")};
function daysUntil(date){const now=new Date();const a=new Date(now.getFullYear(),now.getMonth(),now.getDate());const b=new Date(date.getFullYear(),date.getMonth(),date.getDate());return Math.round((b-a)/86400000);}
function areaReadiness(areaId){
  const tasks=WRITING_TASKS.filter(x=>x.area===areaId),scores=(state.writing&&state.writing.scores)||{};
  if(!tasks.length)return 0;
  const done=tasks.filter(x=>scores[x.id]>0);
  const coverage=done.length/tasks.length;
  const quality=done.length?done.reduce((a,x)=>a+scores[x.id],0)/done.length/100:0;
  return Math.round((coverage*0.4+quality*0.6)*100);
}
function studyPhase(now=new Date()){
  const phases=[
    {id:"basics",from:new Date("2026-12-26"),to:new Date("2027-01-31T23:59:59"),fa:"فاز ۱: پایه‌ها + ثبت‌نام",de:"Phase 1: Grundlagen + Anmeldung",taskFa:"ثبت‌نام IHK تا ۱ فوریه؛ فرمول‌ها، TRS، فلش‌کارت و جمله‌های پایه آلمانی. روزانه ۴۵ دقیقه.",taskDe:"IHK-Anmeldung bis 1. Februar; Formeln, TRS, Lernkarten und deutsche Basissätze. Täglich 45 Minuten."},
    {id:"law",from:new Date("2027-02-01"),to:new Date("2027-02-28T23:59:59"),fa:"فاز ۲: قانون و رفتار موقعیتی",de:"Phase 2: Recht und situatives Verhalten",taskFa:"BGB/StGB، دلیل موجه، تخلف اداری و داستان‌های موقعیتی. روزانه ۶۰ دقیقه، هفته‌ای یک امتحان کتبی ۶۰ دقیقه‌ای.",taskDe:"BGB/StGB, Rechtfertigungsgründe, Ordnungswidrigkeiten und Situationsfälle. Täglich 60 Minuten, wöchentlich eine schriftliche Prüfung (60 Min.)."},
    {id:"concept",from:new Date("2027-03-01"),to:new Date("2027-03-31T23:59:59"),fa:"فاز ۳: طرح امنیتی و مشتری",de:"Phase 3: Sicherheitskonzept und Kundengespräch",taskFa:"طرح امنیتی ۳۰٪: ماتریس ریسک، نیروی ۲۴/۷، TOP، هزینه و پیشنهاد؛ گفت‌وگوی مشتری و WiSo. روزانه ۶۰ تا ۹۰ دقیقه.",taskDe:"Sicherheitskonzept 30%: Risikomatrix, Personal 24/7, TOP, Kosten und Angebot; Kundengespräch und WiSo. Täglich 60 bis 90 Minuten."},
    {id:"mock",from:new Date("2027-04-01"),to:new Date("2027-04-26T23:59:59"),fa:"فاز ۴: امتحان آزمایشی کامل",de:"Phase 4: Komplette Probeprüfungen",taskFa:"زمان کامل هر بخش: ۶۰/۹۰/۹۰/۶۰ دقیقه، تصحیح اشتباه‌ها و تکرار فاصله‌دار. هفته آخر سبک‌تر و خواب کافی.",taskDe:"Volle Prüfungszeiten 60/90/90/60 Minuten, Fehler korrigieren und spaced repetition. Letzte Woche leichter, genug Schlaf."},
    {id:"exam",from:new Date("2027-04-27"),to:new Date("2027-04-28T23:59:59"),fa:"روزهای امتحان کتبی",de:"Schriftliche Prüfung",taskFa:"۲۷ و ۲۸ آوریل ۲۰۲۷: آرام، فرمول‌ها را بنویس، اول سؤال آسان، آخر کنترل و ثبت.",taskDe:"27. und 28. April 2027: ruhig bleiben, Formeln notieren, leichte Fragen zuerst, am Ende kontrollieren."}
  ];
  return {phases,current:phases.find(x=>now>=x.from&&now<=x.to)||(now<phases[0].from?phases[0]:phases[phases.length-1])};
}
function todayMission(){
  const d=new Date().getDay(),left=daysUntil(EXAM_DATES.writtenStart);
  const minutes=left>90?45:left>30?60:left>7?90:60;
  const plan=[
    {fa:"یکشنبه: مرور سبک فلش‌کارت و اشتباه‌ها",de:"Sonntag: leichte Wiederholung, Karten und Fehler",mode:"cards"},
    {fa:"دوشنبه: رفتار موقعیتی و داستان",de:"Montag: Situationsgerechtes Verhalten und Story",mode:"story"},
    {fa:"سه‌شنبه: قانون BGB/StGB و دلیل موجه",de:"Dienstag: Recht BGB/StGB und Rechtfertigungsgründe",mode:"recht"},
    {fa:"چهارشنبه: طرح امنیتی و محاسبه‌ها",de:"Mittwoch: Sicherheitskonzept und Berechnungen",mode:"konzept"},
    {fa:"پنجشنبه: WiSo و گفت‌وگوی مشتری",de:"Donnerstag: WiSo und Kundengespräch",mode:"kunde"},
    {fa:"جمعه: ۱۰ سؤال ترکیبی + تایپ آلمانی",de:"Freitag: Tägliche 10 + Deutsch schreiben",mode:"daily"},
    {fa:"شنبه: امتحان کتبی زمان‌دار",de:"Samstag: Schriftliche Prüfung mit Zeitlimit",mode:"written"}
  ][d];
  return {...plan,minutes,left};
}

/* ---------- Interactive greeting header: live clock, FA/DE date, mission, streak ---------- */
let greetingMinuteKey="";
function greetingForHour(hour){
  if(hour>=5&&hour<11)return {icon:"🌅",fa:"صبح بخیر",de:"Guten Morgen"};
  if(hour>=11&&hour<17)return {icon:"☀️",fa:"روز بخیر",de:"Guten Tag"};
  if(hour>=17&&hour<22)return {icon:"🌇",fa:"عصر بخیر",de:"Guten Abend"};
  return {icon:"🌙",fa:"شب بخیر",de:"Gute Nacht"};
}
function updateGreetingClock(now=new Date()){
  const clock=$("#greetingClock");
  if(clock)clock.textContent=now.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
}
function updateGreetingHeader(now=new Date()){
  const root=$("#greetingHeader");
  if(!root)return;
  updateGreetingClock(now);
  const greeting=greetingForHour(now.getHours());
  const mission=todayMission();
  const dateFa=now.toLocaleDateString("fa-IR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const dateDe=now.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  $("#greetingIcon").textContent=greeting.icon;
  const greetName=(state.trainee&&String(state.trainee.firstName||"").trim())||"Iman";
  const greetNameFa=greetName==="Iman"?"ایمان":greetName;
  $("#greetingTitle").textContent=lang==="fa"?`${greeting.fa}، ${greetNameFa} ♛`:`${greeting.de}, ${greetName} ♛`;
  $("#greetingSubtitle").textContent=lang==="fa"?`${greeting.de}, ${greetName} ♛`:`${greeting.fa}، ${greetNameFa} ♛`;
  $("#greetingSubtitle").dir=lang==="fa"?"ltr":"rtl";
  $("#greetingSubtitle").className=lang==="fa"?"de":"fa";
  $("#greetingDate").innerHTML=lang==="fa"
    ? `${esc(dateFa)}<span class="de" dir="ltr">${esc(dateDe)}</span>`
    : `<span class="de" dir="ltr">${esc(dateDe)}</span><span>${esc(dateFa)}</span>`;
  $("#greetingClockLabel").textContent=lang==="fa"?"ساعت زنده · Live-Uhr":"Live-Uhr · ساعت زنده";
  $("#greetingMission").innerHTML=lang==="fa"
    ? `🎯 <b>مأموریت امروز (${mission.minutes} دقیقه):</b> ${esc(mission.fa)}<span class="de" dir="ltr">Heutige Mission: ${esc(mission.de)}</span>`
    : `🎯 <b>Heutige Mission (${mission.minutes} Minuten):</b> <span class="de" dir="ltr">${esc(mission.de)}</span><span>مأموریت امروز: ${esc(mission.fa)}</span>`;
  $("#greetingStreak").innerHTML=lang==="fa"
    ? `🔥 <b>${state.streak||0} روز پیاپی</b><span class="de" dir="ltr">${state.streak||0} Tage Serie</span>`
    : `🔥 <b>${state.streak||0} Tage Serie</b><span>${state.streak||0} روز پیاپی</span>`;
  const btn=$("#greetingMissionBtn");
  btn.textContent=lang==="fa"?"▶️ شروع مأموریت امروز":"▶️ Heutige Mission starten";
  btn.onclick=()=>mission.mode==="written"?startWriting(true):go(mission.mode);
  greetingMinuteKey=now.toDateString()+" "+now.getHours()+":"+now.getMinutes();
}
function tickGreetingHeader(){
  const now=new Date();
  updateGreetingClock(now);
  const key=now.toDateString()+" "+now.getHours()+":"+now.getMinutes();
  if(key!==greetingMinuteKey)updateGreetingHeader(now);
}
updateGreetingHeader();
setInterval(tickGreetingHeader,1000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateGreetingHeader();});

function timePlanPanel(){
  const reg=daysUntil(EXAM_DATES.registration),exam=daysUntil(EXAM_DATES.writtenStart);
  const {phases,current}=studyPhase(),today=todayMission(),now=new Date();
  const fmt=d=>d.toLocaleDateString(lang==="fa"?"fa-IR":"de-DE",{day:"numeric",month:"long",year:"numeric"});
  return `
  <section class="panel glass" style="margin:18px 0">
    <h3>🗓️⏳ آماده‌سازی بر اساس زمان · <span class="de" dir="ltr">Vorbereitung nach Zeitplan</span></h3>
    <div class="stats">
      <div class="stat glass"><strong>${Math.max(0,reg)}</strong><span>${lang==="fa"?"روز تا پایان ثبت‌نام":"Tage bis Anmeldeschluss"}<br>1. Februar 2027</span></div>
      <div class="stat glass"><strong>${Math.max(0,exam)}</strong><span>${lang==="fa"?"روز تا امتحان کتبی":"Tage bis schriftliche Prüfung"}<br>27.–28. April 2027</span></div>
      <div class="stat glass"><strong>${today.minutes} Min.</strong><span>${lang==="fa"?"جلسه پیشنهادی امروز":"Empfohlene Sitzung heute"}</span></div>
      <div class="stat glass"><strong>${esc(lang==="fa"?current.fa:current.de)}</strong><span>${fmt(current.from)} – ${fmt(current.to)}</span></div>
    </div>
    <div class="story-box">🎯 <b>${lang==="fa"?"مأموریت امروز":"Heutige Mission"} (${today.minutes} ${lang==="fa"?"دقیقه":"Minuten"}):</b> ${esc(lang==="fa"?today.fa:today.de)}<br><span class="small">${esc(lang==="fa"?current.taskFa:current.taskDe)}</span>
      <div class="actions" style="margin-top:10px">${today.mode==="written"?`<button class="gold-btn big-btn" onclick="startWriting(true)">✍️⏱️ ${lang==="fa"?"شروع مأموریت امروز":"Heutige Mission starten"}</button>`:`<button class="gold-btn big-btn" onclick="go('${today.mode}')">▶️ ${lang==="fa"?"شروع مأموریت امروز":"Heutige Mission starten"}</button>`}</div>
    </div>
    <h4>📅 ${lang==="fa"?"برنامه تاریخ‌دار تا امتحان":"Datierter Lernplan bis zur Prüfung"}</h4>
    <div class="list">${phases.map(ph=>`<article class="mistake"><b>${now>ph.to?"✅":ph.id===current.id?"🔥":"⬜"} ${esc(lang==="fa"?ph.fa:ph.de)}</b> · ${fmt(ph.from)} – ${fmt(ph.to)}<p>${esc(lang==="fa"?ph.taskFa:ph.taskDe)}</p></article>`).join("")}</div>
    <h4>🗓️ ${lang==="fa"?"برنامه هفتگی":"Wochenplan"}</h4>
    <p class="small">${lang==="fa"?"دوشنبه رفتار موقعیتی · سه‌شنبه قانون · چهارشنبه طرح امنیتی · پنجشنبه WiSo/مشتری · جمعه ترکیبی و تایپ آلمانی · شنبه امتحان کتبی زمان‌دار · یکشنبه مرور سبک":"Montag Situation · Dienstag Recht · Mittwoch Konzept · Donnerstag WiSo/Kunde · Freitag gemischt + Deutsch schreiben · Samstag schriftliche Prüfung · Sonntag leichte Wiederholung"}</p>
    <h4>⏱️ ${lang==="fa"?"پیشرفت زمان تمرین":"Trainingszeit steigern"}</h4>
    <p class="small">${lang==="fa"?"۱) یادگیری بدون زمان ← ۲) هر فصل ۱۰ دقیقه ← ۳) امتحان کتبی ۴ سؤال در ۶۰ دقیقه ← ۴) زمان کامل هر بخش: رفتار ۶۰، قانون ۹۰، طرح ۹۰، WiSo ۶۰، مشتری ۳۰ دقیقه.":"1) Lernen ohne Zeit → 2) 10 Minuten pro Kapitel → 3) schriftliche Prüfung: 4 Fragen in 60 Minuten → 4) volle Bereichszeit: Situation 60, Recht 90, Konzept 90, WiSo 60, Kunde 30 Minuten."}</p>
    <div class="actions">
      <button class="ghost-btn big-btn" onclick="go('writing')">🌱 ${lang==="fa"?"بدون زمان":"Ohne Zeit"}</button>
      <button class="ghost-btn big-btn" onclick="startWriting(false)">⏱️ 10 Min. / ${lang==="fa"?"فصل":"Kapitel"}</button>
      <button class="gold-btn big-btn" onclick="startWriting(true)">✍️ 60 Min. / 4 ${lang==="fa"?"سؤال":"Fragen"}</button>
      ${EXAM_AREAS.map(a=>`<button class="ghost-btn big-btn" onclick="startSectionExam('${a.id}')">🏛️ ${esc(lang==="fa"?a.fa:a.de)} · ${a.minutes} Min.</button>`).join("")}
    </div>
    <h4>📊 ${lang==="fa"?"درصد آمادگی هر حوزه":"Bereitschaft pro Prüfungsbereich"}</h4>
    ${EXAM_AREAS.map(a=>{const r=areaReadiness(a.id);return `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:10px"><span>${esc(a.fa)} · <span class="de" dir="ltr">${esc(a.de)}</span></span><b>${r}%</b></div><div class="progress"><i style="width:${r}%"></i></div><div class="small">${a.minutes} Min. · ${a.weight}%</div></div>`;}).join("")}
    <p class="small">${lang==="fa"?"آمادگی از پوشش سؤال‌های کتبی هر حوزه و بهترین نمره‌هایت حساب می‌شود؛ سؤال حل‌نشده یعنی هنوز آماده نیست.":"Bereitschaft aus Abdeckung der Schreibaufgaben und deinen besten Punkten; ungelöste Aufgaben zählen als nicht bereit."}</p>
  </section>`;
}
function startSectionExam(areaId){
  const area=EXAM_AREAS.find(a=>a.id===areaId);if(!area)return;
  const tasks=shuffle(WRITING_TASKS.filter(x=>x.area===areaId)).slice(0,3);
  writingSession={exam:true,section:area,tasks,index:0,results:[],left:area.minutes*60,hint:false,choice:null,combo:0,submitted:false};
  renderWrittenExam();
  clearInterval(writingTimer);
  writingTimer=setInterval(()=>{if(!writingSession)return;writingSession.left--;const el=$("#writingTimer");if(el)el.textContent=formatTime(Math.max(0,writingSession.left));if(writingSession.left<=0){clearInterval(writingTimer);submitWrittenExam(true);}},1000);
}


/* ---------- Five exam-section paths: teach -> visual -> card -> practice -> mini-exam (locked) ---------- */
const SECTION_PATHS=[
 {id:"situation",icon:"🎬",vocab:"action",repair:"situation",visual:["🚨🧍↔️🛡️","خطر + فاصله + آرام‌سازی + کمک","Gefahr + Abstand + Deeskalation + Hilfe"],
  formula:"Gefahr erkennen → Personen schützen → Abstand → deeskalieren → Hilfe → dokumentieren",
  basicsFa:"در این بخش داستان می‌خوانی و باید اقدام درست نگهبان را بنویسی: اول خطر و افراد، بعد فاصله و آرام‌سازی، بعد خبرکردن کمک و در آخر ثبت. قهرمان‌بازی ممنوع؛ حفاظت از خودت اول است.",
  basicsDe:"Hier lesen Sie eine Situation und beschreiben die richtige Maßnahme: zuerst Gefahr und Personen, dann Abstand und Deeskalation, Hilfe alarmieren und dokumentieren. Eigenschutz geht vor.",
  tipsFa:["فرمول خطر را اول جواب بنویس؛ نمره ساختار می‌گیری.","افراد را قبل از مال نجات بده؛ مال بعد از جان است.","بازرسی کیف فقط با رضایت یا پلیس؛ زور نزن.","آتش: ۱۱۲، تخلیه، آسانسور ممنوع. کمک اولیه: 5W."],
  tipsDe:["Zuerst die Gefahren-Formel schreiben.","Personen vor Eigentum schützen.","Durchsuchung nur mit Einwilligung oder Polizei.","Feuer: 112, evakuieren, kein Aufzug. Erste Hilfe: 5W."]},
 {id:"recht",icon:"⚖️",vocab:"law",repair:"recht",visual:["⚖️📖🛡️","قانون + کتاب + سپر دلیل موجه","Recht + Buch + Rechtfertigung"],
  formula:"Sachverhalt → Straftat → TRS: Tatbestand → Rechtswidrigkeit → Schuld → Maßnahme",
  basicsFa:"قانون یعنی جرم را با اسم و پاراگراف بشناسی، TRS را بررسی کنی و اقدام مجاز نگهبان را بگویی. نگهبان پلیس نیست: Hausrecht، رضایت، بازداشت موقت §127 و دفاع مشروع §32 ابزارهای اوست.",
  basicsDe:"Recht heißt: Straftat mit Name und Paragraph erkennen, TRS prüfen und die erlaubte Maßnahme nennen. Sicherheitskräfte sind keine Polizei: Hausrecht, Einwilligung, §127 StPO und Notwehr §32 StGB.",
  tipsFa:["دام سن: زیر ۱۴ سال §19، بدون مسئولیت کیفری.","حمله تمام شده = Notwehr نیست.","فقط شک = بازداشت موقت نیست؛ جرم تازه + فرار یا هویت نامعلوم.","BGB پول و مال است؛ StGB جرم و مجازات."],
  tipsDe:["Unter 14 Jahren: §19 StGB, schuldunfähig.","Angriff vorbei = keine Notwehr.","Verdacht allein reicht nicht für §127 StPO.","BGB: Geld und Eigentum. StGB: Straftat und Strafe."]},
 {id:"konzept",icon:"🏰",vocab:"concept",repair:"konzept",visual:["🏰📐🛡️💶","قلعه + نقشه + سپر + هزینه","Objekt + Plan + Schutz + Kosten"],
  formula:"Ausgangslage → Schutzziele → Gefährdungen → Maßnahmen (TOP) → Ablauf → Kontrolle → Kosten/Angebot",
  basicsFa:"مهم‌ترین بخش امتحان، ۳۰٪. برای یک محل طرح می‌نویسی: وضعیت، هدف حفاظت، خطرها با ماتریس ریسک، اقدام‌های فنی/سازمانی/پرسنلی، روند اجرا، کنترل و هزینه. محاسبه‌ها نمره قطعی دارند.",
  basicsDe:"Wichtigster Bereich, 30%. Sie erstellen ein Konzept: Ausgangslage, Schutzziele, Gefährdungen mit Risikomatrix, technische/organisatorische/personelle Maßnahmen, Ablauf, Kontrolle und Kosten.",
  tipsFa:["ریسک = احتمال × خسارت؛ ۴×۵=۲۰، بعد از اقدام ۲×۵=۱۰.","پست ۲۴/۷: ۱۶۸ ساعت در هفته ÷ ۴۰ = ۴٫۲، در عمل حداقل ۵ نفر.","TOP: اول فنی، بعد سازمانی، بعد پرسنلی.","هزینه: ۱۶۸×۲۵=۴۲۰۰ یورو خالص، با مالیات ۴۹۹۸ یورو."],
  tipsDe:["Risiko = Wahrscheinlichkeit × Schaden; 4×5=20, danach 2×5=10.","24/7-Posten: 168 Stunden ÷ 40 = 4,2, praktisch mindestens 5 Personen.","TOP: technisch, organisatorisch, personell.","Kosten: 168×25=4.200 € netto, mit MwSt. 4.998 €."]},
 {id:"wiso",icon:"💶",vocab:"wiso",repair:"wiso",visual:["💶📄🏥","پول + قرارداد + بیمه","Geld + Vertrag + Versicherung"],
  formula:"Arbeitsvertrag → Rechte/Pflichten → Lohn brutto/netto → Sozialversicherung → Kündigung/Betriebsrat",
  basicsFa:"اقتصاد و اجتماعی یعنی قرارداد کار، حقوق ناخالص و خالص، بیمه‌های اجتماعی، اخراج کتبی و شورای کارکنان. سؤال‌ها کوتاه‌اند؛ تعریف ساده و مثال بزن.",
  basicsDe:"WiSo heißt Arbeitsvertrag, Brutto und Netto, Sozialversicherung, schriftliche Kündigung und Betriebsrat. Kurze Fragen: einfache Definition plus Beispiel.",
  tipsFa:["Brutto قبل از کسورات، Netto پول داخل حساب.","بیمه حوادث کار با Berufsgenossenschaft است.","اخراج باید کتبی باشد و مهلت رعایت شود.","Betriebsrat نماینده کارکنان در شرکت است."],
  tipsDe:["Brutto vor Abzügen, Netto auf dem Konto.","Unfallversicherung: Berufsgenossenschaft.","Kündigung schriftlich und mit Frist.","Betriebsrat vertritt die Arbeitnehmer."]},
 {id:"kunde",icon:"🤝",vocab:"customer",repair:"kunde",visual:["🤝💬🛡️","دست‌دادن + گفت‌وگو + امنیت","Begrüßung + Gespräch + Sicherheit"],
  formula:"Begrüßung → Bedarf → Konzept → Nutzen → Einwand → Abschluss/Angebot",
  basicsFa:"بخش شفاهی، حداکثر ۳۰ دقیقه. مشتری اعتراض می‌کند؛ تو آرام گوش می‌دهی، نیازش را می‌فهمی، طرح و فایده را ساده می‌گویی و با پیشنهاد کتبی تمام می‌کنی. اینجا کتبی تمرین می‌کنی تا شفاهی آماده شوی.",
  basicsDe:"Mündlicher Bereich, maximal 30 Minuten. Der Kunde hat Einwände; Sie hören ruhig zu, verstehen den Bedarf, erklären Konzept und Nutzen einfach und schließen mit einem schriftlichen Angebot ab.",
  tipsFa:["اول نیاز مشتری، بعد قیمت؛ فایده را با پول و خسارت بگو.","دوربین ثبت می‌کند، نگهبان همان لحظه واکنش نشان می‌دهد.","قیمت بالا؟ مرحله‌ای: اول پرخطرترین نقطه.","پایان همیشه با قدم بعدی: پیشنهاد کتبی و قرار."],
  tipsDe:["Erst Bedarf, dann Preis; Nutzen in Geld und Schaden erklären.","Kamera dokumentiert, Personal reagiert sofort.","Preis zu hoch? Schritt für Schritt, größtes Risiko zuerst.","Abschluss mit nächstem Schritt: Angebot und Termin."]}
];
const SECTION_STEPS=[
 {id:"basics",icon:"🌱",fa:"پایه‌ها و آموزش",de:"Grundlagen und Erklärung",descFa:"اول مفهوم را ساده و داستانی یاد بگیر.",descDe:"Zuerst das Thema einfach und als Geschichte lernen."},
 {id:"tips",icon:"💡",fa:"نکته‌های مهم و دام‌ها",de:"Wichtige Tipps und Fallen",descFa:"نکته‌هایی که در امتحان نمره می‌دهند و دام‌هایی که نمره می‌گیرند.",descDe:"Tipps für Punkte und Fallen, die Punkte kosten."},
 {id:"story",icon:"🎬",fa:"یادگیری داستانی",de:"Story-Lernen",descFa:"داستان واقعی نگهبانی؛ تصمیم درست را پیدا کن.",descDe:"Echte Wachgeschichte; die richtige Entscheidung finden."},
 {id:"cards",icon:"🃏",fa:"فلش‌کارت تصویری",de:"Bild-Lernkarten",descFa:"کارت با شکل و تصویر ذهنی؛ اشتباه زودتر برمی‌گردد.",descDe:"Karten mit Bild und Merkhilfe; Fehler kommen früher zurück."},
 {id:"vocab",icon:"🗣️",fa:"واژگان و املا",de:"Wortschatz und Rechtschreibung",descFa:"کلمات مهم همین بخش و املای دقیق آن‌ها.",descDe:"Wichtige Wörter dieses Bereichs und ihre genaue Schreibweise."},
 {id:"writing",icon:"✍️",fa:"نوشتن آلمانی",de:"Deutsch schreiben",descFa:"سؤال فارسی و آلمانی؛ جواب را آلمانی تایپ کن و تصحیح بگیر.",descDe:"Frage Persisch und Deutsch; Antwort auf Deutsch schreiben und Korrektur erhalten."},
 {id:"timed",icon:"⏱️",fa:"امتحان زمان‌دار بخش",de:"Bereichsprüfung mit Zeitlimit",descFa:"با زمان واقعی همین بخش امتحان بده.",descDe:"Prüfung mit der echten Zeit dieses Bereichs."},
 {id:"repair",icon:"🎯",fa:"رفع نقطه‌ضعف",de:"Schwächen beheben",descFa:"ضعف همین بخش را پیدا و هدفمند تمرین کن.",descDe:"Schwäche dieses Bereichs finden und gezielt trainieren."}
];
function sectionPath(id){return SECTION_PATHS.find(x=>x.id===id);}
function sectionArea(id){return EXAM_AREAS.find(x=>x.id===id);}
function sectionStepDone(sectionId,stepId){return !!(state.sectionSteps&&state.sectionSteps[sectionId]&&state.sectionSteps[sectionId][stepId]);}
function sectionStepsDone(sectionId){return SECTION_STEPS.filter(st=>sectionStepDone(sectionId,st.id)).length;}
function sectionProgress(sectionId){
  const steps=sectionStepsDone(sectionId)/SECTION_STEPS.length*100;
  return Math.round(steps*0.5+areaReadiness(sectionId)*0.5);
}
function overallReadiness(){
  const total=EXAM_AREAS.reduce((a,x)=>a+x.weight,0);
  return Math.round(EXAM_AREAS.reduce((a,x)=>a+sectionProgress(x.id)*x.weight,0)/total);
}
function recordProgressSnapshot(){
  if(!state.progressStart)state.progressStart=todayKey();
  state.progressSnapshots=state.progressSnapshots||{};
  if(!(state.progressStart in state.progressSnapshots))state.progressSnapshots[state.progressStart]=0;
  state.progressSnapshots[todayKey()]=overallReadiness();
}
function nextSectionStep(sectionId){return SECTION_STEPS.find(st=>!sectionStepDone(sectionId,st.id))||null;}
function sectionUnlocked(sectionId,stepId){
  const i=SECTION_STEPS.findIndex(x=>x.id===stepId);
  return i<=0||sectionStepDone(sectionId,SECTION_STEPS[i-1].id);
}
function overallProgressPanel(){
  recordProgressSnapshot();
  const start=new Date(state.progressStart+"T00:00:00"),exam=new Date("2027-04-27T00:00:00"),now=new Date();
  const pct=overallReadiness();
  const W=760,H=280,pad=44;
  const xFor=d=>pad+Math.min(1,Math.max(0,(d-start)/(exam-start)))*(W-2*pad);
  const yFor=v=>H-pad-(v/100)*(H-2*pad);
  const snaps=Object.entries(state.progressSnapshots).sort().map(([d,v])=>({d:new Date(d+"T00:00:00"),v}));
  if(!snaps.length||snaps[0].v!==0)snaps.unshift({d:start,v:0});
  const line=snaps.map(x=>xFor(x.d)+","+yFor(x.v)).join(" ");
  const fmt=d=>d.toLocaleDateString(lang==="fa"?"fa-IR":"de-DE",{day:"numeric",month:"long",year:"numeric"});
  const milestones=[25,50,75,100];
  return `<section class="panel glass" style="margin:18px 0">
    <h3>📈♛ ${lang==="fa"?"نمودار پیشرفت از صفر تا صد":"Fortschritt von 0 bis 100 Prozent"} · <span class="de" dir="ltr">Prüfungsbereitschaft</span></h3>
    <p>${lang==="fa"?`روز اول ثبت نمودار: <b>${fmt(start)}</b> با <b>۰٪</b>. امروز: <b>${pct}٪</b> آمادگی کلی. خط طلایی پیشرفت توست؛ خط‌چین هدف تا روز امتحان کتبی ۲۷ آوریل ۲۰۲۷ است.`:`Start der Aufzeichnung: <b>${fmt(start)}</b> mit <b>0%</b>. Heute: <b>${pct}%</b> Gesamtbereitschaft. Goldene Linie: dein Fortschritt; gestrichelt: Ziel bis 27. April 2027.`}</p>
    <div class="progress" style="height:22px"><i style="width:${pct}%"></i></div>
    <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Overall progress 0 to 100 percent">
      ${[0,25,50,75,100].map(v=>`<line x1="${pad}" y1="${yFor(v)}" x2="${W-pad}" y2="${yFor(v)}" class="chart-grid"/><text x="4" y="${yFor(v)+5}" class="chart-text">${v}%</text>`).join("")}
      <line x1="${xFor(start)}" y1="${yFor(0)}" x2="${xFor(exam)}" y2="${yFor(100)}" class="chart-target"/>
      ${line?`<polyline points="${line}" class="chart-line"/>`:""}
      ${snaps.map(x=>`<circle cx="${xFor(x.d)}" cy="${yFor(x.v)}" r="6" class="chart-dot"><title>${x.d.toISOString().slice(0,10)}: ${x.v}%</title></circle>`).join("")}
      <circle cx="${xFor(now)}" cy="${yFor(pct)}" r="9" class="chart-now"><title>${pct}%</title></circle>
      <text x="${xFor(now)}" y="${Math.max(18,yFor(pct)-16)}" text-anchor="middle" class="chart-value">${pct}%</text>
      <text x="${pad}" y="${H-10}" class="chart-text">${fmt(start)}</text>
      <text x="${W-pad}" y="${H-10}" text-anchor="end" class="chart-text">27.04.2027 · 100%</text>
    </svg>
    <div class="badges">${milestones.map(m=>`<span>${pct>=m?"🏆":"🔒"} ${m}%</span>`).join("")}</div>
    <h4>🏛️ ${lang==="fa"?"پیشرفت هر بخش":"Fortschritt pro Prüfungsbereich"}</h4>
    ${EXAM_AREAS.map(a=>{const r=sectionProgress(a.id);return `<div class="bar-row"><span>${sectionPath(a.id).icon} ${esc(lang==="fa"?a.fa:a.de)}</span><div class="progress"><i style="width:${r}%"></i></div><b>${r}%</b><span class="small">${sectionStepsDone(a.id)}/${SECTION_STEPS.length} ${lang==="fa"?"مرحله":"Schritte"} · ${a.minutes} Min. · ${a.weight}%</span></div>`;}).join("")}
    <p class="small">${lang==="fa"?"درصد کلی از مرحله‌های تمام‌شده هر پنج بخش و نمره سؤال‌های کتبی همان بخش حساب می‌شود و هر روز در همین مرورگر ذخیره می‌شود.":"Die Gesamtprozentzahl kommt aus erledigten Schritten aller fünf Bereiche und den Schreibaufgaben; sie wird täglich in diesem Browser gespeichert."}</p>
  </section>`;
}

function moduleFinal(sectionId){return (state.moduleFinals||{})[sectionId]||null;}
function modulePassed(sectionId){const f=moduleFinal(sectionId);return !!(f&&f.passed);}
function moduleUnlocked(sectionId){
  const i=EXAM_AREAS.findIndex(a=>a.id===sectionId);
  if(i<=0)return true;
  if(modulePassed(EXAM_AREAS[i-1].id))return true;
  /* grandfather: existing progress in this module keeps it open */
  return sectionStepsDone(sectionId)>0||areaReadiness(sectionId)>0;
}
function moduleFinalReady(sectionId){return sectionStepsDone(sectionId)>=SECTION_STEPS.length;}
let moduleFinalSession=null;
function startModuleFinal(sectionId){
  if(!moduleUnlocked(sectionId)||!moduleFinalReady(sectionId)){renderSection(sectionId);return;}
  const pool=shuffle(sectionQuestions(sectionId));
  const questions=[];const seen=new Set();
  for(const q of pool){if(seen.has(q.id))continue;seen.add(q.id);questions.push(q);if(questions.length>=10)break;}
  moduleFinalSession={sectionId,questions,answers:{},checked:{},index:0,submitted:false,score:0,left:15*60};
  renderModuleFinal();
  clearInterval(examTimer);
  examTimer=setInterval(()=>{if(!moduleFinalSession||moduleFinalSession.submitted)return;moduleFinalSession.left--;
    const el=$("#moduleFinalTimer");if(el)el.textContent=formatTime(Math.max(0,moduleFinalSession.left));
    if(moduleFinalSession.left<=0){clearInterval(examTimer);submitModuleFinal(true);}},1000);
}
function moduleFinalAnswer(qi,oi){
  const s=moduleFinalSession;if(!s||s.submitted||(s.checked&&s.checked[qi]))return;
  s.answers[qi]=oi;s.checked=s.checked||{};s.checked[qi]=true;
  const q=s.questions[qi];
  record(s.sectionId,oi===q.answer,q,optionText(q.options[oi]));
  s.score=s.questions.filter((x,i)=>s.checked[i]&&s.answers[i]===x.answer).length;
  renderModuleFinal();
}
function nextModuleFinalQuestion(){
  const s=moduleFinalSession;if(!s)return;
  if((s.index||0)+1>=s.questions.length){submitModuleFinal();return;}
  s.index=(s.index||0)+1;renderModuleFinal();window.scrollTo({top:0,behavior:"smooth"});
}
function submitModuleFinal(auto=false){
  const s=moduleFinalSession;if(!s||s.submitted)return;
  if(!auto&&Object.keys(s.checked||{}).length<s.questions.length){
    alert(lang==="fa"?"اول سؤال فعلی را جواب بده.":"Bitte zuerst die aktuelle Frage beantworten.");return;}
  clearInterval(examTimer);
  s.score=s.questions.filter((q,i)=>s.answers[i]===q.answer).length;
  s.submitted=true;
  const pct=Math.round(s.score/s.questions.length*100),passed=pct>=70;
  state.moduleFinals=state.moduleFinals||{};
  const old=state.moduleFinals[s.sectionId];
  if(!old||pct>=(old.pct||0))state.moduleFinals[s.sectionId]={score:s.score,total:s.questions.length,pct,passed:passed||!!(old&&old.passed),date:todayKey()};
  if(passed&&!(old&&old.passed))state.xp+=150;
  s.certificate=passed?certificateForModule(s.sectionId,pct):null;
  saveState();renderModuleFinal();window.scrollTo({top:0,behavior:"smooth"});
}
function renderModuleFinal(){
  const s=moduleFinalSession,a=sectionArea(s.sectionId),sp=sectionPath(s.sectionId);
  const idx=EXAM_AREAS.findIndex(x=>x.id===s.sectionId),nextArea=EXAM_AREAS[idx+1];
  const pct=s.questions.length?Math.round(s.score/s.questions.length*100):0;
  const qi=Math.min(s.index||0,s.questions.length-1),q=s.questions[qi];
  const checked=!!(s.checked&&s.checked[qi]),ok=checked&&q&&s.answers[qi]===q.answer;
  currentMode="sections";renderNav();
  $("#view").innerHTML=`
  <section class="panel glass quiz-panel">
    <div class="mode-head"><div><span class="badge">🎓 IWCF-Style · ${lang==="fa"?"امتحان نهایی ماژول":"Modul-Abschlussprüfung"}</span>
      <h2>${sp.icon} ${esc(lang==="fa"?a.fa:a.de)}</h2>
      <p class="small">${lang==="fa"?`${s.questions.length} سؤال جدا جدا، ۱۵ دقیقه، قبولی از ۷۰٪. قبولی ماژول بعدی را باز می‌کند.`:`${s.questions.length} Fragen einzeln, 15 Minuten, bestanden ab 70%. Bestehen schaltet das nächste Modul frei.`}</p></div>
      <div class="timer" id="moduleFinalTimer">${formatTime(Math.max(0,s.left))}</div></div>
    ${s.submitted?`
      ${questionProgress(s.questions.length,s.questions.length)}
      ${pct>=70?`<div class="feedback good"><h4>🏆 ${lang==="fa"?"ماژول قبول شد":"Modul bestanden"}: ${s.score}/${s.questions.length} · ${ihkGradeLabel(pct)}</h4>
        <p>${nextArea?(lang==="fa"?`ماژول بعدی باز شد: ${esc(nextArea.fa)}`:`Nächstes Modul offen: ${esc(nextArea.de)}`):(lang==="fa"?"هر پنج ماژول تمام شد؛ حالا امتحان آزمایشی کامل و مرور.":"Alle fünf Module fertig; jetzt komplette Probeprüfung und Wiederholung.")}</p>
        <div class="actions">${nextArea?`<button class="gold-btn big-btn" onclick="renderSection('${nextArea.id}')">▶️ ${esc(lang==="fa"?nextArea.fa:nextArea.de)}</button>`:`<button class="gold-btn big-btn" onclick="go('exam')">⏱️ ${t("exam")}</button>`}
        <button class="ghost-btn big-btn" onclick="go('sections')">🏛️ ${t("sections")}</button>${certificateButton(s.certificate||certificateForModule(s.sectionId,pct))}</div></div>`
      :`<div class="feedback bad"><h4>🌱 ${lang==="fa"?"هنوز قبول نشدی":"Noch nicht bestanden"}: ${s.score}/${s.questions.length} · ${ihkGradeLabel(pct)}</h4>
        <p>${lang==="fa"?"ماژول بعدی قفل می‌ماند. ضعف‌ها را تمرین کن و دوباره امتحان نهایی بده.":"Das nächste Modul bleibt gesperrt. Schwächen trainieren und Abschlussprüfung wiederholen."}</p>
        <div class="actions"><button class="gold-btn big-btn" onclick="repairDrill('${sp.repair}')">🎯 ${lang==="fa"?"رفع نقطه‌ضعف":"Schwäche trainieren"}</button>
        <button class="ghost-btn big-btn" onclick="startModuleFinal('${s.sectionId}')">↺ ${lang==="fa"?"امتحان نهایی تازه":"Neue Abschlussprüfung"}</button>
        <button class="ghost-btn big-btn" onclick="renderSection('${s.sectionId}')">🪜 ${lang==="fa"?"مسیر ماژول":"Modulweg"}</button></div></div>`}`
    :`
      ${questionProgress(qi+1,s.questions.length)}
      ${questionVisual(q)}
      <article class="card single-question-card">
        <span class="badge">${lang==="fa"?"سؤال":"Frage"} ${qi+1}/${s.questions.length}</span>
        ${bilingualQuestion(q.promptFa,q.promptDe)}
        <div class="options">${q.options.map((o,oi)=>{
          const chosen=s.answers[qi]===oi,correct=checked&&oi===q.answer,wrong=checked&&chosen&&oi!==q.answer;
          return `<button type="button" class="option-btn bilingual-option ${correct?"correct":""} ${wrong?"wrong":""}" ${checked?"disabled":""} onclick="moduleFinalAnswer(${qi},${oi})">${bilingualOption(o)}</button>`;
        }).join("")}</div>
        ${checked?answerFeedbackHtml(q,s.answers[qi],ok,"nextModuleFinalQuestion()",nextQuestionLabel(qi+1>=s.questions.length)):""}
      </article>`}
  </section>`;
}
function sectionsPanel(){
  return `<section class="panel glass" style="margin:18px 0">
    <h3>🏛️ ${lang==="fa"?"پنج بخش امتحان، جدا جدا و مرحله‌به‌مرحله":"Fünf Prüfungsbereiche, getrennt und Schritt für Schritt"}</h3>
    <p>${lang==="fa"?"سبک IWCF: ماژول‌ها ترتیبی‌اند؛ ۱ رفتار موقعیتی، ۲ قانون، ۳ طرح امنیتی، ۴ WiSo، ۵ گفت‌وگوی مشتری. هر درس: اسلاید آموزش، شکل با نقطه‌های داغ، کارت، تمرین و چک دانش؛ پایان هر ماژول امتحان نهایی دارد و قبولی، ماژول بعدی را باز می‌کند.":"IWCF-Stil: Module laufen der Reihe nach; 1 Situation, 2 Recht, 3 Konzept, 4 WiSo, 5 Kundengespräch. Jede Lektion: Erklärungs-Slide, Bild mit Hotspots, Karte, Übung und Wissenscheck; am Modulende steht die Abschlussprüfung, Bestehen schaltet das nächste Modul frei."}</p>
    <div class="grid">${EXAM_AREAS.map((a,i)=>{const sp=sectionPath(a.id),next=nextSectionStep(a.id),r=sectionProgress(a.id),unlocked=moduleUnlocked(a.id),fin=moduleFinal(a.id);return `
      <article class="card mode-card section-card ${unlocked?"":"locked-module"}">
        <div class="mode-icon">${unlocked?sp.icon:"🔒"}</div>
        <span class="badge">${lang==="fa"?"ماژول":"Modul"} ${i+1} · ${a.minutes} Min. · ${a.weight}%${fin&&fin.passed?" · 🏆 "+fin.pct+"%":""}</span>
        <h3>${esc(a.fa)}</h3><p class="de" dir="ltr">${esc(a.de)}</p>
        <div class="progress"><i style="width:${r}%"></i></div>
        <div class="small">${lang==="fa"?"آمادگی":"Bereitschaft"}: <b>${r}%</b> · ${sectionStepsDone(a.id)}/${SECTION_STEPS.length} ${lang==="fa"?"مرحله":"Schritte"}</div>
        <div class="actions">
          ${!unlocked?`<button class="ghost-btn big-btn" disabled>🔒 ${lang==="fa"?"اول ماژول قبلی را قبول شو":"Zuerst vorheriges Modul bestehen"}</button>`
            :next?`<button class="gold-btn big-btn" onclick="openSectionLesson('${a.id}','${next.id}')">▶️ ${lang==="fa"?"درس بعد":"Nächste Lektion"}: ${next.icon} ${esc(lang==="fa"?next.fa:next.de)}</button>`
            :modulePassed(a.id)?`<button class="gold-btn big-btn" onclick="renderSection('${a.id}')">🏆 ${lang==="fa"?"ماژول قبول شد":"Modul bestanden"}</button>`
            :`<button class="gold-btn big-btn" onclick="startModuleFinal('${a.id}')">🎓 ${lang==="fa"?"امتحان نهایی ماژول":"Modul-Abschlussprüfung"}</button>`}
          <button class="ghost-btn big-btn" ${unlocked?"":"disabled"} onclick="renderSection('${a.id}')">${lang==="fa"?"مسیر کامل ماژول":"Ganzer Modulweg"}</button>
        </div>
      </article>`;}).join("")}</div>
  </section>`;
}
function renderSections(){
  stopAutoplay(false);
  currentMode="sections";renderNav();
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">🏛️ ${t("sections")}</div>
    <h2>${lang==="fa"?"هر بخش جدا، قدم‌به‌قدم تا قبولی":"Jeder Bereich getrennt, Schritt für Schritt zum Bestehen"}</h2>
    <p>${lang==="fa"?"امتحان تئوری پنج بخش دارد: چهار بخش کتبی در دو روز و گفت‌وگوی مشتری شفاهی. اینجا هر بخش مسیر خودش را دارد و مرحله‌ها قفل‌اند تا با مینی‌امتحان باز شوند.":"Die Theorieprüfung hat fünf Bereiche: vier schriftlich an zwei Tagen und das mündliche Kundengespräch. Jeder Bereich hat seinen eigenen Weg; Schritte sind gesperrt, bis die Mini-Prüfung bestanden ist."}</p>
  </section>
  ${overallProgressPanel()}
  ${sectionsPanel()}`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderSection(sectionId){
  stopAutoplay(false);
  if(!moduleUnlocked(sectionId)){renderSections();return;}
  currentMode="sections";renderNav();
  const a=sectionArea(sectionId),sp=sectionPath(sectionId),next=nextSectionStep(sectionId),r=sectionProgress(sectionId);
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">${sp.icon} ${a.minutes} Min. · ${a.weight}%${sectionId==="kunde"?" · "+(lang==="fa"?"شفاهی":"mündlich"):" · "+(lang==="fa"?"کتبی":"schriftlich")}</div>
    <h2>${esc(a.fa)}</h2><p class="de" dir="ltr">${esc(a.de)}</p>
    <p>${esc(lang==="fa"?sp.basicsFa:sp.basicsDe)}</p>
    ${voiceBar(sp.basicsFa+" نکته‌های مهم: "+sp.tipsFa.join(" "),sp.basicsDe+" Wichtige Punkte: "+sp.tipsDe.join(" ")+" Formel: "+sp.formula)}
    <div class="formula" dir="ltr"><span>${esc(sp.formula)}</span></div>
    <div class="progress" style="height:20px"><i style="width:${r}%"></i></div>
    <p><b>${r}%</b> · ${sectionStepsDone(sectionId)}/${SECTION_STEPS.length} ${lang==="fa"?"مرحله تمام شده":"Schritte fertig"}</p>
    <div class="actions">
      ${next?`<button class="gold-btn big-btn" onclick="openSectionLesson('${sectionId}','${next.id}')">▶️ ${lang==="fa"?"ادامه از درس بعد":"Weiter mit der nächsten Lektion"}: ${next.icon} ${esc(lang==="fa"?next.fa:next.de)}</button>`
        :modulePassed(sectionId)?`<span class="badge">🏆 ${lang==="fa"?"ماژول قبول شد":"Modul bestanden"} · ${moduleFinal(sectionId).pct}%</span>`
        :`<button class="gold-btn big-btn" onclick="startModuleFinal('${sectionId}')">🎓 ${lang==="fa"?"امتحان نهایی ماژول، قبولی از ۷۰٪":"Modul-Abschlussprüfung, bestanden ab 70%"}</button>`}
      <button class="ghost-btn big-btn" onclick="go('sections')">🏛️ ${t("sections")}</button>
      <button class="ghost-btn big-btn" onclick="go('schedule')">🗓️ ${t("schedule")}</button>
    </div>
  </section>
  <section class="panel glass" style="margin-top:18px">
    <h3>🪜 ${lang==="fa"?"مسیر مرحله‌به‌مرحله":"Schritt-für-Schritt-Weg"}</h3>
    <p class="small">${lang==="fa"?"سبک IWCF؛ هر درس پنج اسلاید دارد: ۱ آموزش آلمانی/فارسی، ۲ شکل با نقطه‌های داغ، ۳ کارت کلیدی، ۴ تمرین، ۵ چک دانش. حداقل ۲ از ۳ درست یعنی قبولی درس؛ پایان ماژول امتحان نهایی ۱۰ سؤالی با قبولی ۷۰٪ ماژول بعدی را باز می‌کند.":"IWCF-Stil; jede Lektion hat fünf Slides: 1 Erklärung Deutsch/Persisch, 2 Bild mit Hotspots, 3 Schlüsselkarte, 4 Übung, 5 Wissenscheck. Mindestens 2 von 3 richtig bedeutet Lektion bestanden; die Modul-Abschlussprüfung mit 10 Fragen und 70% schaltet das nächste Modul frei."}</p>
    <div class="step-timeline">${SECTION_STEPS.map((st,i)=>{
      const done=sectionStepDone(sectionId,st.id),unlocked=sectionUnlocked(sectionId,st.id),isNext=next&&next.id===st.id;
      return `<article class="step-card ${done?"done":unlocked?"open":"locked"} ${isNext?"next":""}">
        <div class="step-num">${done?"✅":unlocked?st.icon:"🔒"}</div>
        <div class="step-body">
          <h4>${i+1}. ${esc(st.fa)} · <span class="de" dir="ltr">${esc(st.de)}</span></h4>
          <p>${esc(lang==="fa"?st.descFa:st.descDe)}</p>
          <p class="small">${done?(lang==="fa"?"تمام شد؛ برای مرور دوباره بازش کن.":"Fertig; zum Wiederholen erneut öffnen."):unlocked?(lang==="fa"?"باز است؛ آموزش را شروع کن.":"Offen; starte die Erklärung."):(lang==="fa"?"قفل است؛ اول مرحله قبلی را با مینی‌امتحان قبول شو.":"Gesperrt; bestehe zuerst die Mini-Prüfung des vorherigen Schritts.")}</p>
          <button class="${isNext?"gold-btn":"ghost-btn"} big-btn" ${unlocked?"":"disabled"} onclick="openSectionLesson('${sectionId}','${st.id}')">${done?"↺":unlocked?"▶️":"🔒"} ${esc(lang==="fa"?st.fa:st.de)}</button>
        </div>
      </article>`;}).join("")}</div>
  </section>`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function konzeptQuestions(){
  return [
   mc("konzept-q1","ترتیب درست طرح امنیتی چیست؟","Was ist die richtige Reihenfolge im Sicherheitskonzept?",opt("وضعیت، هدف، خطر، اقدام، اجرا، کنترل","Ausgangslage, Schutzziele, Gefährdungen, Maßnahmen, Ablauf, Kontrolle"),
     [opt("قیمت، تبلیغ، فروش","Preis, Werbung, Verkauf"),opt("فقط دوربین و قفل","Nur Kamera und Schloss"),opt("اول مجازات، بعد خطر","Erst Strafe, dann Gefahr")],
     "فرمول طرح: وضعیت، هدف، خطر، اقدام، اجرا، کنترل.","Ausgangslage, Schutzziele, Gefährdungen, Maßnahmen, Ablauf, Kontrolle.","Sicherheitskonzept, Ausgangslage, Schutzziele","Das Sicherheitskonzept beginnt mit der Ausgangslage."),
   mc("konzept-q2","احتمال ۴ و خسارت ۵؛ ارزش ریسک چند است؟","Wahrscheinlichkeit 4, Schaden 5: Wie hoch ist der Risikowert?",opt("۲۰","20"),
     [opt("۹","9"),opt("۴۵","45"),opt("۱","1")],"ریسک = احتمال × خسارت = ۴×۵=۲۰.","Risiko = Wahrscheinlichkeit × Schaden = 4×5=20.","Risikowert, Wahrscheinlichkeit, Schaden","Der Risikowert ist 20."),
   mc("konzept-q3","پست ۲۴/۷ چند ساعت در هفته است و حداقل چند نفر لازم دارد؟","Wie viele Stunden hat ein 24/7-Posten pro Woche und wie viele Personen mindestens?",opt("۱۶۸ ساعت، حداقل ۵ نفر","168 Stunden, mindestens 5 Personen"),
     [opt("۴۰ ساعت، ۱ نفر","40 Stunden, 1 Person"),opt("۱۲۰ ساعت، ۳ نفر","120 Stunden, 3 Personen"),opt("۲۴ ساعت، ۲ نفر","24 Stunden, 2 Personen")],
     "۲۴×۷=۱۶۸؛ ۱۶۸÷۴۰=۴٫۲ و با مرخصی و بیماری حداقل ۵ نفر.","24×7=168; 168÷40=4,2, mit Urlaub und Krankheit mindestens 5 Personen.","Personalberechnung, 168 Stunden","Für einen 24/7-Posten braucht man mindestens 5 Personen."),
   mc("konzept-q4","در TOP ترتیب اقدام‌ها چیست؟","Was bedeutet TOP bei den Maßnahmen?",opt("فنی، سازمانی، پرسنلی","technisch, organisatorisch, personell"),
     [opt("پرسنلی، فنی، سازمانی","personell, technisch, organisatorisch"),opt("فقط پرسنلی","nur personell"),opt("ارزان، سریع، زیبا","billig, schnell, schön")],
     "اول فنی، بعد سازمانی، بعد پرسنلی.","Technisch, organisatorisch, personell.","TOP, Maßnahmen","Die Maßnahmen sind technisch, organisatorisch und personell."),
   mc("konzept-q5","۱۶۸ ساعت با نرخ ۲۵ یورو؛ هزینه خالص و با مالیات؟","168 Stunden zu 25 Euro: netto und brutto?","4.200 € netto, 4.998 € brutto",
     ["4.200 € brutto, 5.000 € netto","1.680 € netto","25.000 € brutto"].map(x=>opt(x,x)),
     "۱۶۸×۲۵=۴۲۰۰ خالص؛ با ۱۹٪ مالیات ۴۹۹۸ ناخالص.","168×25=4.200 € netto; mit 19% MwSt. 4.998 € brutto.","Kosten, netto, brutto, Angebot","Die Kosten betragen 4.200 Euro netto und 4.998 Euro brutto."),
   mc("konzept-q6","هدف حفاظت اول چیست؟","Was ist das erste Schutzziel?",opt("جان و سلامت افراد","Leben und Gesundheit der Personen"),
     [opt("فقط مال شرکت","Nur Firmeneigentum"),opt("تبلیغ شرکت","Firmenwerbung"),opt("ارزان‌ترین قیمت","Der billigste Preis")],
     "جان و سلامت قبل از مال است.","Leben und Gesundheit stehen vor Eigentum.","Schutzziele, Personen, Eigentum","Schutzziele sind der Schutz von Personen, Eigentum und Ordnung.")
  ].map(q=>{q.category="konzept";return q;});
}
function kundeQuestions(){
  const germanPrompts=["Kunde: Warum brauchen wir einen Nachtdienst?","Kunde: Reicht eine Kamera nicht aus?","Kunde: Der Preis ist zu hoch.","Kunde: Was machen Sie bei einem Vorfall?","Kunde: Woher weiß ich, dass die Kontrollgänge stattfinden?"];
  return KUNDE_STEPS.map((k,i)=>{
    const wrong=sample(KUNDE_STEPS.map((x,j)=>({id:"kunde-"+j,fa:x[1],de:x[2]})),3,"kunde-"+i).map(x=>opt(x.fa,x.de));
    const q=mc("kunde-"+i,k[0],germanPrompts[i],opt(k[1],k[2]),wrong,"فرمول مشتری: نیاز، طرح، فایده، پاسخ به اعتراض، جمع‌بندی.","Bedarf, Konzept, Nutzen, Einwand, Abschluss.","Kundengespräch, Nutzen, Sicherheit",k[2]);
    q.category="kunde";return q;
  });
}
function sectionQuestions(sectionId){
  if(sectionId==="situation")return tagCategory(SCENARIOS.map(scenarioQuestion),"situation");
  if(sectionId==="recht")return shuffle([...trsQuestions(),...bgbQuestions(),...rechtQuestions(),...owiQuestions()]);
  if(sectionId==="konzept")return konzeptQuestions();
  if(sectionId==="wiso")return wisoQuestions();
  if(sectionId==="kunde")return kundeQuestions();
  return dailyQuestions();
}
function sectionCards(sectionId){
  if(sectionId==="situation")return SCENARIOS.map(s=>({id:s.id,category:"situation",name:"Situation",visual:["🚨🧍↔️🛡️","داستان نگهبانی + فاصله + اقدام درست","Wachgeschichte + Abstand + richtige Maßnahme"],frontFa:s.clue+"\nاقدام درست چیست؟",frontDe:s.clueDe+"\nWas ist die richtige Maßnahme?",back:s.answerDe||s.keywords,fa:s.answer,definitionFa:"فرمول: خطر، افراد، فاصله، آرام‌سازی، کمک، ثبت.",shortcut:"Gefahr → Personen → Abstand → Hilfe → dokumentieren",keywords:s.keywords,sentence:s.keywords+"."}));
  if(sectionId==="recht"){const all=allCards().map(c=>({...c,category:"recht"}));const due=new Set(dueCards().map(c=>c.id));
    return [...all.filter(c=>due.has(c.id)),...shuffle(all.filter(c=>!due.has(c.id)))].slice(0,20);}
  if(sectionId==="konzept")return KONZEPT_STEPS.map((s,i)=>({id:"konzept-card-"+i,category:"konzept",name:s[0],visual:["🏰📐🛡️","مرحله "+(i+1)+" طرح امنیتی: "+s[1],"Schritt "+(i+1)+" Sicherheitskonzept: "+s[0]],frontFa:"مرحله "+(i+1)+" طرح امنیتی چیست و چه می‌نویسی؟",frontDe:"Was ist Schritt "+(i+1)+" im Sicherheitskonzept?",back:s[0]+" — "+s[1],fa:s[1],definitionFa:s[2],shortcut:"Ausgangslage → Schutzziele → Gefährdungen → Maßnahmen → Ablauf → Kontrolle",keywords:s[0],sentence:s[3]}));
  if(sectionId==="wiso")return WISO.map(w=>({id:w.id,category:"wiso",name:w.answer,visual:["💶📄🏥","پول + قرارداد + بیمه اجتماعی","Geld + Vertrag + Sozialversicherung"],frontFa:w.qFa,frontDe:w.q,back:w.answer,fa:w.fa,definitionFa:w.keywords,shortcut:"Arbeitsvertrag, Lohn, Sozialversicherung",keywords:w.keywords,sentence:w.answer+"."}));
  return KUNDE_STEPS.map((k,i)=>({id:"kunde-card-"+i,category:"kunde",name:"Kundengespräch",visual:["🤝💬🛡️","مشتری + اعتراض + پاسخ آرام و حرفه‌ای","Kunde + Einwand + ruhige professionelle Antwort"],frontFa:k[0]+"\nپاسخ حرفه‌ای چیست؟",frontDe:"Kundeneinwand: Wie antworten Sie professionell?",back:k[2],fa:k[1],definitionFa:"فرمول: سلام، نیاز، طرح، فایده، اعتراض، پایان.",shortcut:"Begrüßung → Bedarf → Konzept → Nutzen → Einwand → Abschluss",keywords:"Bedarf, Konzept, Nutzen, Einwand, Abschluss",sentence:k[2]}));
}
function startSectionCards(sectionId){
  cardSession={cards:sectionCards(sectionId),index:0,shown:false,confidence:null,done:0};
  renderCard();
}
function startSectionWriting(sectionId){
  const scores=(state.writing&&state.writing.scores)||{};
  const tasks=WRITING_TASKS.filter(x=>x.area===sectionId).sort((a,b)=>(scores[a.id]||0)-(scores[b.id]||0));
  const task=tasks[0]||WRITING_TASKS[0];
  startWriting(false,WRITING_TASKS.indexOf(task));
}
function sectionPractice(sectionId,stepId){
  const sp=sectionPath(sectionId);
  if(stepId==="story"){
    if(sectionId==="konzept")return renderKonzept();
    return startQuiz(sectionId==="recht"?"recht":sectionId,shuffle(sectionQuestions(sectionId)).slice(0,12));
  }
  if(stepId==="cards")return startSectionCards(sectionId);
  if(stepId==="vocab"){renderVocabHome();return filterVocab(sp.vocab);}
  if(stepId==="writing")return startSectionWriting(sectionId);
  if(stepId==="timed")return startSectionExam(sectionId);
  if(stepId==="repair")return repairDrill(sp.repair);
  return startQuiz(sectionId,shuffle(sectionQuestions(sectionId)).slice(0,8));
}
let lessonSession=null;
function openSectionLesson(sectionId,stepId,autoplay=false){
  stopAutoplay(false);
  if(!moduleUnlocked(sectionId)){renderSections();return;}
  if(!sectionUnlocked(sectionId,stepId)){renderSection(sectionId);return;}
  lessonSession={sectionId,stepId,phase:0,cardShown:false,hotspot:null,answers:{},checked:{},qIndex:0,submitted:false,score:0,questions:shuffle(sectionQuestions(sectionId)).slice(0,3),autoplay:{on:false,paused:false,langMode:"fa-de",segment:0,total:0}};
  renderSectionLesson();
  if(autoplay)startAutoplay();
}
function lessonPhaseName(i){
  return [["📖","اسلاید آموزش","Erklärungs-Slide"],["🎯","شکل و نقطه‌های داغ","Bild und Hotspots"],["🃏","کارت کلیدی","Schlüsselkarte"],["🏋️","تمرین","Übung"],["✅","چک دانش","Wissenscheck"]][i];
}
function renderSectionLesson(){
  const s=lessonSession,a=sectionArea(s.sectionId),sp=sectionPath(s.sectionId);
  const step=SECTION_STEPS.find(x=>x.id===s.stepId),stepIndex=SECTION_STEPS.indexOf(step);
  currentMode="sections";renderNav();
  let body="";
  if(s.phase===0){
    body=`<h3>📖 ${lang==="fa"?"اول یاد بگیر، بعد امتحان بده":"Zuerst lernen, dann Prüfung"}</h3>
      ${bilingualQuestion(sp.basicsFa,sp.basicsDe)}
      <div class="formula" dir="ltr"><span>${esc(sp.formula)}</span></div>
      <h4>🎯 ${esc(step.fa)} · <span class="de" dir="ltr">${esc(step.de)}</span></h4>
      ${bilingualQuestion(step.descFa,step.descDe)}
      <h4>💡 ${lang==="fa"?"نکته‌های مهم این بخش":"Wichtige Punkte dieses Bereichs"}</h4>
      <div class="list">${sp.tipsFa.map((tip,i)=>`<article class="mistake"><p>🇮🇷 ${esc(tip)}</p><p class="de" dir="ltr">🇩🇪 ${esc(sp.tipsDe[i]||"")}</p></article>`).join("")}</div>
      ${voiceBar(sp.basicsFa+" "+step.descFa+" نکته‌های مهم: "+sp.tipsFa.join(" "),
                 sp.basicsDe+" "+step.descDe+" Wichtige Punkte: "+sp.tipsDe.join(" ")+" Formel: "+sp.formula)}`;
  }else if(s.phase===1){
    const hotspots=(typeof VOCAB!=="undefined"?VOCAB.filter(v=>v.group===sp.vocab):[]).slice(0,4);
    const pos=[["18%","30%"],["42%","18%"],["66%","34%"],["84%","20%"]];
    const active=s.hotspot!==null&&s.hotspot!==undefined?hotspots[s.hotspot]:null;
    body=`<h3>🎯 ${lang==="fa"?"شکل و نقطه‌های داغ؛ روی هر نقطه بزن":"Bild und Hotspots; tippe auf jeden Punkt"}</h3>
      <div class="hotspot-wrap">${cardVisual({name:a.de,visual:sp.visual})}
        ${hotspots.map((v,i)=>`<button type="button" class="hotspot ${s.hotspot===i?"active":""}" style="inset-inline-start:${pos[i][0]};top:${pos[i][1]}" onclick="stopAutoplay(false);lessonSession.hotspot=${i};renderSectionLesson()" aria-label="${esc(v.word)}">${i+1}</button>`).join("")}
      </div>
      ${active?`<article class="mistake hotspot-card"><span class="badge">🎯 ${s.hotspot+1}/${hotspots.length}</span>
        <h3 class="de" dir="ltr">🇩🇪 ${esc(active.word)}</h3><p>🇮🇷 ${esc(active.fa)}</p>
        <div class="sentence de" dir="ltr">${esc(active.sentence)}</div><p>${esc(active.sentenceFa)}</p>
        ${voiceBar(active.fa+". "+active.sentenceFa, active.word+". "+active.sentence)}</article>`
        :`<p class="retrieval-note">👆 ${lang==="fa"?"روی نقطه‌های طلایی روی شکل بزن تا کلمه کلیدی آلمانی و فارسی‌اش باز شود.":"Tippe auf die goldenen Punkte im Bild, damit das deutsche Schlüsselwort mit persischer Bedeutung erscheint."}</p>`}
      ${bilingualQuestion("این تصویر داستان این ماژول است: "+sp.visual[1]+". هر وقت سؤال این بخش را دیدی، اول همین شکل و فرمول را به یاد بیاور.",
        "Dieses Bild ist die Geschichte dieses Moduls: "+sp.visual[2]+". Bei jeder Frage zuerst an dieses Bild und die Formel denken.")}
      <div class="formula" dir="ltr"><span>${esc(sp.formula)}</span></div>
      ${voiceBar("این تصویر داستان این ماژول است: "+sp.visual[1]+". هر وقت سؤال این بخش را دیدی، اول همین شکل و فرمول را به یاد بیاور.",
                 "Dieses Bild ist die Geschichte dieses Moduls: "+sp.visual[2]+". Bei jeder Frage zuerst an dieses Bild und die Formel denken. Formel: "+sp.formula)}`;
  }else if(s.phase===2){
    const c=sectionCards(s.sectionId)[stepIndex%Math.max(1,sectionCards(s.sectionId).length)];
    body=`<h3>🃏 ${lang==="fa"?"کارت این مرحله":"Karte dieses Schritts"}</h3>
      <div class="flashcard">${cardVisual(c,true)}
      ${s.cardShown?`<div class="big de" dir="ltr">${esc(c.back)}</div><p>${esc(c.fa)}</p>${c.definitionFa?`<p>📖 ${esc(c.definitionFa)}</p>`:""}
        <p class="memory-trick">🧠 ${esc(c.shortcut||"")}</p>
        <div class="keywords" dir="ltr">${esc(c.keywords||"").split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div>
        ${c.sentence?`<div class="sentence de" dir="ltr">🇩🇪 ${esc(c.sentence)}</div>`:""}`
        :`${bilingualQuestion(c.frontFa,c.frontDe)}<p class="small">${lang==="fa"?"اول جواب را از حافظه بگو، بعد کارت را برگردان.":"Zuerst aus dem Gedächtnis antworten, dann die Karte drehen."}</p>`}
      </div>
      ${s.cardShown?voiceBar((c.fa||"")+". "+(c.definitionFa||"")+" ترفند حفظ‌کردن: "+(c.shortcut||""),
                             (c.back||"")+". Schlüsselwörter: "+(c.keywords||"")+". "+(c.sentence||""))
                   :voiceBar(c.frontFa,c.frontDe)}
      ${s.cardShown?"":`<div class="actions center-actions"><button class="gold-btn big-btn" onclick="stopAutoplay(false);lessonSession.cardShown=true;renderSectionLesson()">👁️ ${t("show")}</button></div>`}`;
  }else if(s.phase===3){
    body=`<h3>🏋️ ${lang==="fa"?"حالا تمرین واقعی این مرحله":"Jetzt die echte Übung dieses Schritts"}</h3>
      ${bilingualQuestion(step.descFa+" تمرین را انجام بده، بعد به همین مسیر برگرد و مینی‌امتحان بده.",
        step.descDe+" Übung machen, dann hierher zurückkommen und die Mini-Prüfung ablegen.")}
      <div class="actions">
        <button class="gold-btn big-btn" onclick="sectionPractice('${s.sectionId}','${s.stepId}')">${step.icon} ${lang==="fa"?"شروع تمرین":"Übung starten"}: ${esc(lang==="fa"?step.fa:step.de)}</button>
        ${s.stepId==="vocab"?`<button class="ghost-btn big-btn" onclick="go('spelling')">✏️ ${t("spelling")}</button><button class="ghost-btn big-btn" onclick="go('grammar')">📚 ${t("grammar")}</button>`:""}
        ${s.stepId==="writing"?`<button class="ghost-btn big-btn" onclick="go('grammar')">📚 ${t("grammar")}</button><button class="ghost-btn big-btn" onclick="go('sentence')">🧩 ${t("sentence")}</button>`:""}
        <button class="ghost-btn big-btn" onclick="renderSection('${s.sectionId}')">🪜 ${lang==="fa"?"برگرد به مسیر بخش":"Zurück zum Bereichsweg"}</button>
      </div>
      ${voiceBar(step.descFa+" تمرین را انجام بده، بعد به همین مسیر برگرد و مینی‌امتحان بده.",
                 step.descDe+" Übung machen, dann hierher zurückkommen und die Mini-Prüfung ablegen.")}
      <p class="small">${lang==="fa"?"بعد از تمرین، از مسیر بخش دوباره همین مرحله را باز کن و تا مینی‌امتحان جلو برو؛ یا همین حالا ادامه بده.":"Nach der Übung denselben Schritt im Bereichsweg wieder öffnen und bis zur Mini-Prüfung gehen; oder jetzt weitergehen."}</p>`;
  }else if(s.submitted){
    body=`<h3>✅ ${lang==="fa"?"نتیجه چک دانش":"Ergebnis des Wissenschecks"}</h3>
      ${questionProgress(s.questions.length,s.questions.length)}
      ${s.score>=2?`<div class="feedback good"><h4>🏆 ${lang==="fa"?"قبول شدی! مرحله بعد باز شد.":"Bestanden! Der nächste Schritt ist offen."} ${s.score}/${s.questions.length}</h4>
          <div class="actions"><button class="gold-btn big-btn" onclick="renderSection('${s.sectionId}')">🪜 ${lang==="fa"?"برو به مرحله بعد":"Zum nächsten Schritt"}</button></div></div>`
        :`<div class="feedback bad"><h4>🌱 ${lang==="fa"?"هنوز قبول نشدی؛ اشکالی ندارد. آموزش و کارت را دوباره ببین و مینی‌امتحان تازه بده.":"Noch nicht bestanden; kein Problem. Erklärung und Karte wiederholen und neue Mini-Prüfung machen."} ${s.score}/${s.questions.length}</h4>
          <div class="actions"><button class="gold-btn big-btn" onclick="openSectionLesson('${s.sectionId}','${s.stepId}')">↺ ${lang==="fa"?"از اول این مرحله":"Diesen Schritt von vorne"}</button>
          <button class="ghost-btn big-btn" onclick="repairDrill('${sp.repair}')">🎯 ${lang==="fa"?"تمرین رفع ضعف":"Schwäche trainieren"}</button></div></div>`}`;
  }else{
    const qi=Math.min(s.qIndex||0,s.questions.length-1),q=s.questions[qi],checked=!!(s.checked&&s.checked[qi]);
    const ok=checked&&s.answers[qi]===q.answer;
    body=`<h3>✅ ${lang==="fa"?"چک دانش درس؛ یک سؤال، یک قدم":"Wissenscheck; eine Frage, ein Schritt"}</h3>
      <p>${lang==="fa"?"۳ سؤال جدا جدا؛ حداقل ۲ درست یعنی قبولی و بازشدن مرحله بعد.":"3 Fragen einzeln; mindestens 2 richtig bedeutet bestanden und nächster Schritt offen."}</p>
      ${questionProgress(qi+1,s.questions.length)}
      ${questionVisual(q)}
      <article class="card single-question-card">
        <span class="badge">${lang==="fa"?"سؤال":"Frage"} ${qi+1}/${s.questions.length}</span>
        ${bilingualQuestion(q.promptFa,q.promptDe)}
        <div class="options">${q.options.map((o,oi)=>{
          const chosen=s.answers[qi]===oi,correct=checked&&oi===q.answer,wrong=checked&&chosen&&oi!==q.answer;
          return `<button type="button" class="option-btn bilingual-option ${correct?"correct":""} ${wrong?"wrong":""}" ${checked?"disabled":""} onclick="lessonAnswer(${qi},${oi})">${bilingualOption(o)}</button>`;
        }).join("")}</div>
        ${voiceBar(checked?(q.promptFa+" "+q.explainFa):q.promptFa,
                   checked?(q.promptDe+" "+q.explainDe+" "+(q.sentence||"")):q.promptDe)}
        ${checked?answerFeedbackHtml(q,s.answers[qi],ok,"nextLessonQuestion()",nextQuestionLabel(qi+1>=s.questions.length)):""}
      </article>`;
  }
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">${sp.icon} ${esc(lang==="fa"?a.fa:a.de)} · ${a.minutes} Min. · ${a.weight}%</span>
      <h2>${stepIndex+1}. ${step.icon} ${esc(step.fa)} · <span class="de" dir="ltr">${esc(step.de)}</span></h2></div>
      <button class="ghost-btn big-btn" onclick="renderSection('${s.sectionId}')">🪜 ${lang==="fa"?"مسیر بخش":"Bereichsweg"}</button></div>
    <p class="small">🎞️ ${lang==="fa"?"اسلاید":"Slide"} ${s.phase+1} ${t("of")} 5 · IWCF-Style</p>
    <div class="phase-tabs">${[0,1,2,3,4].map(i=>{const ph=lessonPhaseName(i);return `<button class="phase-tab ${i===s.phase?"active":""} ${i>s.phase?"locked":""}" ${i<=s.phase?`onclick="stopAutoplay(false);lessonSession.phase=${i};renderSectionLesson()"`:"disabled"}>${i>s.phase?"🔒":ph[0]} ${esc(lang==="fa"?ph[1]:ph[2])}</button>`;}).join("")}</div>
    <div class="progress"><i style="width:${(s.phase+1)/5*100}%"></i></div>
    ${autoplayPanel()}
    ${body}
    <div class="actions" style="margin-top:20px">
      ${s.phase>0?`<button class="ghost-btn big-btn" onclick="stopAutoplay(false);lessonSession.phase--;renderSectionLesson()">← ${lang==="fa"?"مرحله قبل":"Zurück"}</button>`:""}
      ${s.phase<4?`<button class="gold-btn big-btn" onclick="stopAutoplay(false);lessonSession.phase++;renderSectionLesson()">${lang==="fa"?"فهمیدم، ادامه":"Verstanden, weiter"} →</button>`:""}
    </div>
  </section>`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function lessonAnswer(qi,oi){
  const s=lessonSession;if(!s||s.submitted||(s.checked&&s.checked[qi]))return;
  s.answers[qi]=oi;s.checked=s.checked||{};s.checked[qi]=true;
  const q=s.questions[qi];
  record(s.sectionId,oi===q.answer,q,optionText(q.options[oi]));
  s.score=s.questions.filter((x,i)=>s.checked[i]&&s.answers[i]===x.answer).length;
  renderSectionLesson();
}
function nextLessonQuestion(){
  const s=lessonSession;if(!s)return;
  if((s.qIndex||0)+1>=s.questions.length){submitLessonExam();return;}
  s.qIndex=(s.qIndex||0)+1;renderSectionLesson();window.scrollTo({top:0,behavior:"smooth"});
}
function submitLessonExam(){
  const s=lessonSession;if(!s||s.submitted)return;
  if(Object.keys(s.checked||{}).length<s.questions.length){
    alert(lang==="fa"?"اول سؤال فعلی را جواب بده.":"Bitte zuerst die aktuelle Frage beantworten.");return;
  }
  s.score=s.questions.filter((q,i)=>s.answers[i]===q.answer).length;
  s.submitted=true;
  if(s.score>=2){
    state.sectionSteps=state.sectionSteps||{};state.sectionSteps[s.sectionId]=state.sectionSteps[s.sectionId]||{};
    if(!state.sectionSteps[s.sectionId][s.stepId])state.xp+=30;
    state.sectionSteps[s.sectionId][s.stepId]=true;saveState();
  }
  renderSectionLesson();window.scrollTo({top:0,behavior:"smooth"});
}

/* ---------- Detailed dated schedule: separate day per section ---------- */
const WEEK_SCHEDULE=[
 {day:1,section:"situation",minutes:60,fa:"دوشنبه: فقط رفتار موقعیتی",de:"Montag: nur Situationsgerechtes Verhalten",planFa:"۱۵ دقیقه آموزش و کارت، ۲۰ دقیقه داستان، ۱۵ دقیقه نوشتن آلمانی، ۱۰ دقیقه رفع اشتباه.",planDe:"15 Min. Erklärung und Karten, 20 Min. Story, 15 Min. Deutsch schreiben, 10 Min. Fehler."},
 {day:2,section:"recht",minutes:90,fa:"سه‌شنبه: فقط قانون",de:"Dienstag: nur Rechtsgrundlagen",planFa:"۲۰ دقیقه تعریف و کارت، ۳۰ دقیقه TRS/BGB/StGB، ۲۵ دقیقه نوشتن حقوقی، ۱۵ دقیقه املا.",planDe:"20 Min. Definitionen und Karten, 30 Min. TRS/BGB/StGB, 25 Min. Recht schreiben, 15 Min. Rechtschreibung."},
 {day:3,section:"konzept",minutes:90,fa:"چهارشنبه: فقط طرح امنیتی",de:"Mittwoch: nur Sicherheitskonzept",planFa:"۲۰ دقیقه فرمول و محاسبه، ۴۰ دقیقه طرح کامل، ۲۰ دقیقه هزینه و پیشنهاد، ۱۰ دقیقه کنترل.",planDe:"20 Min. Formel und Berechnungen, 40 Min. komplettes Konzept, 20 Min. Kosten und Angebot, 10 Min. Kontrolle."},
 {day:4,section:"wiso",minutes:45,fa:"پنجشنبه: فقط WiSo",de:"Donnerstag: nur WiSo",planFa:"۱۵ دقیقه واژگان، ۱۵ دقیقه سؤال، ۱۵ دقیقه نوشتن جواب کوتاه.",planDe:"15 Min. Wortschatz, 15 Min. Fragen, 15 Min. kurze Antworten schreiben."},
 {day:5,section:"kunde",minutes:60,fa:"جمعه: فقط گفت‌وگوی مشتری",de:"Freitag: nur Kundengespräch",planFa:"۱۵ دقیقه فرمول و اعتراض‌ها، ۲۵ دقیقه جواب بلند آلمانی، ۲۰ دقیقه تمرین شفاهی با صدای بلند و زمان.",planDe:"15 Min. Formel und Einwände, 25 Min. deutsche Antworten, 20 Min. laut und mit Zeit üben."},
 {day:6,section:"mock",minutes:120,fa:"شنبه: امتحان آزمایشی یک بخش",de:"Samstag: Probeprüfung eines Bereichs",planFa:"هر هفته فقط یک بخش با زمان واقعی؛ بعد تصحیح و ثبت ضعف‌ها. نزدیک امتحان: شبیه‌سازی کامل.",planDe:"Jede Woche nur ein Bereich mit echter Zeit; danach Korrektur und Schwächen notieren. Nahe der Prüfung: komplette Simulation."},
 {day:0,section:"review",minutes:30,fa:"یکشنبه: مرور سبک",de:"Sonntag: leichte Wiederholung",planFa:"فقط کارت سررسیدشده و دفتر اشتباه‌ها؛ درس تازه ممنوع، استراحت و خواب.",planDe:"Nur fällige Karten und Fehlerheft; kein neues Thema, Ruhe und Schlaf."}
];
const SCHEDULE_MILESTONES=[
 {id:"m-reg-send",date:"2027-01-15",fa:"پیگیری فرم ثبت‌نام IHK و ارسال درخواست کامل",de:"IHK-Anmeldeformular verfolgen und vollständig senden"},
 {id:"m-reg-deadline",date:"2027-02-01",fa:"آخرین مهلت ثبت‌نام امتحان تابستان؛ رسید و هزینه ۷۹۰ یورو را چک کن",de:"Anmeldeschluss Sommerprüfung; Bestätigung und 790 € Gebühr prüfen"},
 {id:"m-law",date:"2027-02-28",fa:"پایه قانون تمام: TRS، جرم‌ها، BGB و دلیل موجه",de:"Recht-Grundlagen fertig: TRS, Straftaten, BGB, Rechtfertigungsgründe"},
 {id:"m-konzept",date:"2027-03-15",fa:"محاسبه‌های طرح امنیتی بدون کمک: ریسک، نیرو، TOP و هزینه",de:"Konzept-Berechnungen ohne Hilfe: Risiko, Personal, TOP, Kosten"},
 {id:"m-all-steps",date:"2027-03-31",fa:"هر پنج بخش حداقل تا مرحله نوشتن آلمانی جلو رفته باشند",de:"Alle fünf Bereiche mindestens bis Deutsch schreiben"},
 {id:"m-mock1",date:"2027-04-03",fa:"امتحان آزمایشی کامل اول با زمان واقعی",de:"Erste komplette Probeprüfung mit echter Zeit"},
 {id:"m-mock2",date:"2027-04-10",fa:"امتحان آزمایشی دوم و رفع سه ضعف بزرگ",de:"Zweite Probeprüfung und drei größte Schwächen beheben"},
 {id:"m-mock3",date:"2027-04-17",fa:"امتحان آزمایشی سوم؛ هدف حداقل ۶۰٪ در هر بخش",de:"Dritte Probeprüfung; Ziel mindestens 60% pro Bereich"},
 {id:"m-mock4",date:"2027-04-24",fa:"آخرین امتحان آزمایشی؛ بعد فقط مرور سبک",de:"Letzte Probeprüfung; danach nur leichte Wiederholung"},
 {id:"m-light",date:"2027-04-26",fa:"مرور فرمول‌ها، وسایل امتحان، خواب کافی",de:"Formeln wiederholen, Prüfungssachen bereit, genug Schlaf"},
 {id:"m-written1",date:"2027-04-27",fa:"امتحان کتبی روز اول",de:"Schriftliche Prüfung Tag 1"},
 {id:"m-written2",date:"2027-04-28",fa:"امتحان کتبی روز دوم",de:"Schriftliche Prüfung Tag 2"},
 {id:"m-oral-prep",date:"2027-05-31",fa:"آماده‌سازی گفت‌وگوی مشتری: اعتراض‌ها با صدای بلند و زمان ۳۰ دقیقه",de:"Kundengespräch vorbereiten: Einwände laut und in 30 Minuten"},
 {id:"m-oral",date:"2027-06-30",fa:"بازه مورد انتظار امتحان شفاهی مشتری، ژوئن/ژوئیه ۲۰۲۷؛ تاریخ دقیق از دعوت‌نامه IHK",de:"Erwarteter Zeitraum mündliche Prüfung Juni/Juli 2027; genaues Datum aus der IHK-Einladung"}
];
function scheduleToday(){
  const d=new Date().getDay();
  return WEEK_SCHEDULE.find(x=>x.day===d)||WEEK_SCHEDULE[0];
}
function toggleSchedule(id,checked){state.scheduleChecks=state.scheduleChecks||{};state.scheduleChecks[id]=!!checked;saveState();renderSchedule();}
function downloadScheduleIcs(){
  const time=(state.reminder&&state.reminder.time)||"19:30";
  const [h,m]=time.split(":").map(Number);
  const fmt=x=>x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const escIcs=x=>String(x).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");
  const byday=["SU","MO","TU","WE","TH","FR","SA"];
  const events=[];
  WEEK_SCHEDULE.forEach(w=>{
    const d=new Date();d.setHours(h||19,m||30,0,0);
    while(d.getDay()!==w.day)d.setDate(d.getDate()+1);
    const end=new Date(d.getTime()+w.minutes*60000);
    events.push(["BEGIN:VEVENT","UID:ihk-schedule-"+w.section+"-"+w.day+"@iman-rashidi.github.io","DTSTAMP:"+fmt(new Date()),
      "DTSTART:"+fmt(d),"DTEND:"+fmt(end),"RRULE:FREQ=WEEKLY;BYDAY="+byday[w.day]+";UNTIL=20270428T235959Z",
      "SUMMARY:"+escIcs("🏛️ IHK Trainer – "+w.de+" / "+w.fa),
      "DESCRIPTION:"+escIcs(w.planDe+" "+w.planFa+" https://iman-rashidi.github.io/ihk-fachkraft-trainer/"),
      "BEGIN:VALARM","TRIGGER:-PT15M","ACTION:DISPLAY","DESCRIPTION:IHK Fachkraft Trainer","END:VALARM","END:VEVENT"].join("\r\n"));
  });
  SCHEDULE_MILESTONES.forEach(ms=>{
    const d=new Date(ms.date+"T09:00:00"),end=new Date(d.getTime()+60*60000);
    events.push(["BEGIN:VEVENT","UID:ihk-milestone-"+ms.id+"@iman-rashidi.github.io","DTSTAMP:"+fmt(new Date()),
      "DTSTART:"+fmt(d),"DTEND:"+fmt(end),"SUMMARY:"+escIcs("🎯 IHK – "+ms.de+" / "+ms.fa),
      "DESCRIPTION:"+escIcs("Iman Rashidi IHK Fachkraft Trainer https://iman-rashidi.github.io/ihk-fachkraft-trainer/"),
      "BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:IHK Meilenstein","END:VALARM","END:VEVENT"].join("\r\n"));
  });
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Iman Rashidi IHK Fachkraft Trainer//Schedule FA-DE//",...events,"END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));
  a.download="iman-rashidi-ihk-zeitplan.ics";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function renderSchedule(){
  currentMode="schedule";renderNav();
  const today=scheduleToday(),todayIdx=new Date().getDay();
  const reg=daysUntil(EXAM_DATES.registration),exam=daysUntil(EXAM_DATES.writtenStart);
  const {phases,current}=studyPhase();
  const fmt=d=>d.toLocaleDateString(lang==="fa"?"fa-IR":"de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const fmtShort=d=>d.toLocaleDateString(lang==="fa"?"fa-IR":"de-DE",{day:"numeric",month:"long",year:"numeric"});
  const done=SCHEDULE_MILESTONES.filter(x=>state.scheduleChecks&&state.scheduleChecks[x.id]).length;
  const nextMs=SCHEDULE_MILESTONES.find(x=>!(state.scheduleChecks&&state.scheduleChecks[x.id])&&new Date(x.date+"T23:59:59")>=new Date());
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">🗓️ ${t("schedule")} · <span class="de" dir="ltr">Zeitplan bis zur Prüfung</span></div>
    <h2>${lang==="fa"?"برنامه زمان‌بندی تا قبولی":"Zeitplan bis zum Bestehen"}</h2>
    <p>${lang==="fa"?"هر روز فقط یک بخش، قاطی نمی‌شود: دوشنبه رفتار، سه‌شنبه قانون، چهارشنبه طرح، پنجشنبه WiSo، جمعه مشتری، شنبه امتحان آزمایشی، یکشنبه مرور سبک.":"Jeden Tag nur ein Bereich, nichts gemischt: Montag Situation, Dienstag Recht, Mittwoch Konzept, Donnerstag WiSo, Freitag Kunde, Samstag Probeprüfung, Sonntag leichte Wiederholung."}</p>
    <div class="stats">
      <div class="stat glass"><strong>${Math.max(0,reg)}</strong><span>${lang==="fa"?"روز تا پایان ثبت‌نام":"Tage bis Anmeldeschluss"}<br>1. Februar 2027</span></div>
      <div class="stat glass"><strong>${Math.max(0,exam)}</strong><span>${lang==="fa"?"روز تا امتحان کتبی":"Tage bis schriftliche Prüfung"}<br>27.–28. April 2027</span></div>
      <div class="stat glass"><strong>${today.minutes} Min.</strong><span>${lang==="fa"?"جلسه امروز":"Heutige Sitzung"}<br>${esc(lang==="fa"?today.fa:today.de)}</span></div>
      <div class="stat glass"><strong>${overallReadiness()}%</strong><span>${lang==="fa"?"آمادگی کلی":"Gesamtbereitschaft"}</span></div>
    </div>
    <div class="story-box">🔥 <b>${lang==="fa"?"امروز":"Heute"} (${fmt(new Date())}):</b> ${esc(lang==="fa"?today.fa:today.de)} · ${today.minutes} ${lang==="fa"?"دقیقه":"Minuten"}<br>${esc(lang==="fa"?today.planFa:today.planDe)}
      <div class="actions" style="margin-top:10px">
        ${EXAM_AREAS.some(a=>a.id===today.section)?`<button class="gold-btn big-btn" onclick="renderSection('${today.section}')">▶️ ${lang==="fa"?"شروع بخش امروز":"Heutigen Bereich starten"}</button>`
          :today.section==="mock"?`<button class="gold-btn big-btn" onclick="go('exam')">⏱️ ${lang==="fa"?"امتحان آزمایشی":"Probeprüfung"}</button>`
          :`<button class="gold-btn big-btn" onclick="go('cards')">🃏 ${lang==="fa"?"مرور سبک کارت‌ها":"Leichte Kartenwiederholung"}</button>`}
        <button class="ghost-btn big-btn" onclick="downloadScheduleIcs()">📅 ${lang==="fa"?"دانلود برنامه در تقویم (.ics)":"Zeitplan als Kalender (.ics)"}</button>
        <button class="ghost-btn big-btn" onclick="downloadIcs()">🔔 ${lang==="fa"?"یادآوری روزانه (.ics)":"Tägliche Erinnerung (.ics)"}</button>
      </div>
    </div>
  </section>
  ${reminderBanner()}
  <section class="panel glass" style="margin-top:18px">
    <h3>📅 ${lang==="fa"?"جدول هفتگی؛ هر بخش روز جدا":"Wochenplan; jeder Bereich ein eigener Tag"}</h3>
    <div class="table-wrap"><table class="stats-table schedule-table"><thead><tr>
      <th>${lang==="fa"?"روز":"Tag"}</th><th>${lang==="fa"?"بخش":"Bereich"}</th><th>${lang==="fa"?"زمان جلسه":"Sitzung"}</th><th>${lang==="fa"?"برنامه جلسه":"Sitzungsplan"}</th><th></th></tr></thead>
      <tbody>${[1,2,3,4,5,6,0].map(day=>{const w=WEEK_SCHEDULE.find(x=>x.day===day);const a=sectionArea(w.section);const isToday=day===todayIdx;
        return `<tr class="${isToday?"today-row":""}"><td><b>${isToday?"🔥 ":""}${esc(lang==="fa"?w.fa.split(":")[0]:w.de.split(":")[0])}</b>${isToday?`<br><span class="badge">${lang==="fa"?"امروز":"Heute"}</span>`:""}</td>
        <td>${a?sectionPath(a.id).icon+" "+esc(lang==="fa"?a.fa:a.de)+`<br><span class="small de" dir="ltr">${esc(a.de)} · ${a.minutes} Min. · ${a.weight}%</span>`:w.section==="mock"?"⏱️ "+(lang==="fa"?"امتحان آزمایشی":"Probeprüfung"):"🌿 "+(lang==="fa"?"مرور سبک":"Leichte Wiederholung")}</td>
        <td><b>${w.minutes} Min.</b></td><td>${esc(lang==="fa"?w.planFa:w.planDe)}<br><span class="small">${esc(lang==="fa"?w.planDe:w.planFa)}</span></td>
        <td>${a?`<button class="gold-btn" onclick="renderSection('${a.id}')">▶️</button>`:w.section==="mock"?`<button class="gold-btn" onclick="go('exam')">▶️</button>`:`<button class="gold-btn" onclick="go('cards')">▶️</button>`}</td></tr>`;}).join("")}
      </tbody></table></div>
  </section>
  <section class="panel glass" style="margin-top:18px">
    <h3>🗓️ ${lang==="fa"?"فازهای تاریخ‌دار":"Datierte Phasen"}</h3>
    <div class="list">${phases.map(ph=>`<article class="mistake ${ph.id===current.id?"today-card":""}"><b>${ph.id===current.id?"🔥":new Date()>ph.to?"✅":"⬜"} ${esc(lang==="fa"?ph.fa:ph.de)}</b> · ${fmtShort(ph.from)} – ${fmtShort(ph.to)}<p>${esc(lang==="fa"?ph.taskFa:ph.taskDe)}</p></article>`).join("")}
    <article class="mistake"><b>🤝 ${lang==="fa"?"بعد از کتبی: آماده‌سازی شفاهی مشتری":"Nach schriftlich: mündliches Kundengespräch"}</b> · ${lang==="fa"?"مه تا ژوئن/ژوئیه ۲۰۲۷":"Mai bis Juni/Juli 2027"}<p>${lang==="fa"?"هر روز ۳۰ دقیقه اعتراض مشتری با صدای بلند؛ تاریخ دقیق شفاهی را IHK در دعوت‌نامه می‌گوید.":"Täglich 30 Minuten Kundeneinwände laut üben; genaues mündliches Datum steht in der IHK-Einladung."}</p></article></div>
  </section>
  <section class="panel glass" style="margin-top:18px">
    <h3>🎯 ${lang==="fa"?"موعدها و امتحان‌های آزمایشی":"Meilensteine und Probeprüfungen"} · ${done}/${SCHEDULE_MILESTONES.length}</h3>
    ${nextMs?`<p>⏭️ <b>${lang==="fa"?"موعد بعدی":"Nächster Meilenstein"}:</b> ${fmtShort(new Date(nextMs.date+"T00:00:00"))} — ${esc(lang==="fa"?nextMs.fa:nextMs.de)}</p>`:""}
    <div class="progress"><i style="width:${Math.round(done/SCHEDULE_MILESTONES.length*100)}%"></i></div>
    <div class="list">${SCHEDULE_MILESTONES.map(ms=>{const d=new Date(ms.date+"T00:00:00");const isToday=ms.date===todayKey();const past=d<new Date(todayKey()+"T00:00:00");
      return `<label class="plan-task ${isToday?"today-card":""}"><input type="checkbox" ${state.scheduleChecks&&state.scheduleChecks[ms.id]?"checked":""} onchange="toggleSchedule('${ms.id}',this.checked)">
      <span><b>${isToday?"🔥":past?"⏳":"🎯"} ${fmtShort(d)}</b> — ${esc(lang==="fa"?ms.fa:ms.de)}<br><span class="small">${esc(lang==="fa"?ms.de:ms.fa)}</span></span></label>`;}).join("")}</div>
    <p class="small">${lang==="fa"?"تیک‌ها در همین مرورگر ذخیره می‌شوند. فایل تقویم، برنامه هفتگی و همه موعدها را با یادآوری داخل تقویم گوشی می‌گذارد.":"Häkchen werden in diesem Browser gespeichert. Die Kalenderdatei legt Wochenplan und alle Meilensteine mit Erinnerung in den Handy-Kalender."}</p>
  </section>
  ${overallProgressPanel()}`;
  window.scrollTo({top:0,behavior:"smooth"});
}


/* ---------- Official IHK standard: Teil 1 40% / Teil 2 60%, 100 points, grade key, pass rules ---------- */
function ihkGrade(points){
  const pts=Math.max(0,Math.min(100,Math.round(Number(points)||0)));
  const row=(typeof IHK_GRADE_KEY!=="undefined"?IHK_GRADE_KEY:[]).find(x=>pts>=x.min&&pts<=x.max)||{grade:6,de:"ungenügend",fa:"ناکافی"};
  return {points:pts,grade:row.grade,de:row.de,fa:row.fa};
}
function ihkGradeLabel(points){
  const g=ihkGrade(points);
  return lang==="fa"?`${g.points} از ۱۰۰ · نمره ${g.grade} (${g.fa} / ${g.de})`:`${g.points} von 100 Punkten · Note ${g.grade} (${g.de})`;
}
function ihkResult(scores){
  /* scores: {situation,recht,konzept,wiso,kunde} each 0-100 points */
  const pts={};EXAM_AREAS.forEach(a=>{pts[a.id]=Math.max(0,Math.min(100,Math.round(Number(scores&&scores[a.id])||0)));});
  const teil1=Math.round((pts.situation*20+pts.recht*20)/40);
  const teil2=Math.round((pts.konzept*30+pts.wiso*10+pts.kunde*20)/60);
  const total=Math.round(EXAM_AREAS.reduce((sum,a)=>sum+pts[a.id]*a.weight,0)/100);
  const teil2Areas=EXAM_AREAS.filter(a=>a.teil===2);
  const checks=[
    {id:"total",ok:total>=50,fa:`نتیجه کلی حداقل کافی باشد: ${total} از ۱۰۰ (حداقل ۵۰)`,de:`Gesamtergebnis mindestens ausreichend: ${total} von 100 (mindestens 50)`},
    {id:"teil2",ok:teil2>=50,fa:`بخش دوم (Teil 2) حداقل کافی باشد: ${teil2} از ۱۰۰ (حداقل ۵۰)`,de:`Teil 2 mindestens ausreichend: ${teil2} von 100 (mindestens 50)`},
    {id:"konzept",ok:pts.konzept>=50,fa:`طرح امنیتی (Konzepte) حداقل کافی باشد: ${pts.konzept} از ۱۰۰ (حداقل ۵۰)`,de:`Konzepte für Schutz und Sicherheit mindestens ausreichend: ${pts.konzept} von 100 (mindestens 50)`},
    {id:"noungenuegend",ok:teil2Areas.every(a=>pts[a.id]>=30),fa:"هیچ حوزه‌ای از بخش دوم ناکافی (ungenügend، زیر ۳۰) نباشد",de:"Kein Prüfungsbereich in Teil 2 darf ungenügend sein (unter 30 Punkten)"}
  ];
  const passed=checks.every(c=>c.ok);
  const weakTeil2=teil2Areas.filter(a=>pts[a.id]>=30&&pts[a.id]<50);
  const supplementary=!passed&&weakTeil2.length===1&&teil2Areas.every(a=>pts[a.id]>=30);
  return {pts,teil1,teil2,total,checks,passed,supplementary,weakTeil2:weakTeil2.map(a=>a.id)};
}
function ihkMockBest(areaId){return (state.ihkMocks||{})[areaId]||null;}
function saveIhkMock(areaId,points){
  state.ihkMocks=state.ihkMocks||{};
  const old=state.ihkMocks[areaId];
  if(!old||points>=(old.points||0))state.ihkMocks[areaId]={points:Math.round(points),grade:ihkGrade(points).grade,date:todayKey()};
}
function ihkAreaRows(teil){
  return EXAM_AREAS.filter(a=>a.teil===teil).map(a=>{
    const mock=ihkMockBest(a.id);
    return `<tr><td><b>${esc(a.fa)}</b><br><span class="de" dir="ltr">${esc(a.de)}</span></td>
    <td>${a.form==="mündlich"?(lang==="fa"?"شفاهی، حداکثر":"mündlich, max."):(lang==="fa"?"کتبی":"schriftlich")} ${a.minutes} Min.</td>
    <td><b>${a.weight}%</b></td><td>100</td>
    <td>${mock?`<b>${mock.points}/100</b> · ${lang==="fa"?"نمره":"Note"} ${mock.grade}<br><span class="small">${esc(mock.date)}</span>`:(lang==="fa"?"هنوز امتحان آزمایشی نداده‌ای":"noch keine Probeprüfung")}</td>
    <td><button class="ghost-btn" onclick="startSectionExam('${a.id}')">⏱️ ${a.minutes} Min.</button></td></tr>`;
  }).join("");
}
function ihkStandardPanel(compact=false){
  const scores={};let done=0;EXAM_AREAS.forEach(a=>{const m=ihkMockBest(a.id);scores[a.id]=m?m.points:0;if(m)done++;});
  const r=ihkResult(scores);
  return `<section class="panel glass" style="margin:18px 0">
    <h3>📐 ${lang==="fa"?"استاندارد رسمی امتحان IHK":"Offizieller IHK-Prüfungsstandard"} · <span class="de" dir="ltr">Fachkraft für Schutz und Sicherheit</span></h3>
    <div class="stats">
      <div class="stat glass"><strong>Teil 1 · 40%</strong><span>${lang==="fa"?"رفتار موقعیتی ۶۰ دقیقه / ۲۰٪ + قانون ۹۰ دقیقه / ۲۰٪":"Situation 60 Min. / 20% + Recht 90 Min. / 20%"}</span></div>
      <div class="stat glass"><strong>Teil 2 · 60%</strong><span>${lang==="fa"?"طرح امنیتی ۹۰ / ۳۰٪ + WiSo ۶۰ / ۱۰٪ + گفت‌وگوی مشتری حداکثر ۳۰ / ۲۰٪":"Konzept 90 / 30% + WiSo 60 / 10% + Kundengespräch max. 30 / 20%"}</span></div>
      <div class="stat glass"><strong>100</strong><span>${lang==="fa"?"نمره برای هر حوزه امتحان":"Punkte pro Prüfungsbereich"}</span></div>
      <div class="stat glass"><strong>${done}/5</strong><span>${lang==="fa"?"حوزه با امتحان آزمایشی ثبت‌شده":"Bereiche mit gespeicherter Probeprüfung"}${done===5?`<br><b>${ihkGradeLabel(r.total)}</b> · ${r.passed?"✅ "+(lang==="fa"?"قبول":"bestanden"):"❌ "+(lang==="fa"?"هنوز قبول نیست":"noch nicht bestanden")}`:""}</span></div>
    </div>
    <div class="story-box">✍️ <b>${lang==="fa"?"در امتحان واقعی سؤال تستی نیست.":"In der echten Prüfung gibt es keine Auswahlfragen."}</b>
    ${lang==="fa"?"حوزه‌های کتبی سؤال باز و آزادند: <span class=\"de\" dir=\"ltr\">ungebundene schriftliche Aufgaben</span>؛ یعنی خودت جواب را آلمانی می‌نویسی. سؤال‌های تستی این نرم‌افزار فقط تمرین و یادگیری‌اند، نه شکل امتحان واقعی.":"Die schriftlichen Bereiche bestehen aus <b>ungebundenen schriftlichen Aufgaben</b>: Sie schreiben die Antwort frei auf Deutsch. Die Auswahlfragen in dieser App sind nur Training, nicht die echte Prüfungsform."}</div>
    ${compact?`<div class="actions"><button class="gold-btn big-btn" onclick="go('ihk')">📐 ${lang==="fa"?"جدول نمره، قانون قبولی و ماشین‌حساب نتیجه":"Notenschlüssel, Bestehensregeln und Ergebnisrechner"}</button></div>`:""}
  </section>`;
}
function renderIhkStandard(){
  clearInterval(examTimer);clearInterval(writingTimer);
  currentMode="ihk";renderNav();
  const scores={};EXAM_AREAS.forEach(a=>{const m=ihkMockBest(a.id);scores[a.id]=m?m.points:"";});
  $("#view").innerHTML=`
  <section class="hero glass">
    <div class="badge">📐 IHK-Standard · Fachkraft für Schutz und Sicherheit</div>
    <h2>${lang==="fa"?"امتحان دقیقاً با استاندارد IHK":"Die Prüfung genau nach IHK-Standard"}</h2>
    <p>${lang==="fa"?"پنج حوزه امتحان در دو بخش: بخش اول ۴۰٪ و بخش دوم ۶۰٪. هر حوزه از ۱۰۰ نمره حساب می‌شود و نتیجه کلی با وزن هر حوزه به دست می‌آید.":"Fünf Prüfungsbereiche in zwei Teilen: Teil 1 zählt 40%, Teil 2 zählt 60%. Jeder Bereich wird mit 100 Punkten bewertet, das Gesamtergebnis entsteht aus den Gewichtungen."}</p>
  </section>
  ${ihkStandardPanel(false)}
  <section class="panel glass" style="margin:18px 0">
    <h3>🏛️ Teil 1 · 40% — ${lang==="fa"?"بخش اول":"Erster Teil"}</h3>
    <div class="table-wrap"><table class="stats-table"><thead><tr><th>${lang==="fa"?"حوزه امتحان":"Prüfungsbereich"}</th><th>${lang==="fa"?"شکل و زمان":"Form und Zeit"}</th><th>${lang==="fa"?"وزن":"Gewichtung"}</th><th>${lang==="fa"?"نمره":"Punkte"}</th><th>${lang==="fa"?"بهترین امتحان آزمایشی تو":"Deine beste Probeprüfung"}</th><th></th></tr></thead>
    <tbody>${ihkAreaRows(1)}</tbody></table></div>
    <h3 style="margin-top:22px">🏛️ Teil 2 · 60% — ${lang==="fa"?"بخش دوم":"Zweiter Teil"}</h3>
    <div class="table-wrap"><table class="stats-table"><thead><tr><th>${lang==="fa"?"حوزه امتحان":"Prüfungsbereich"}</th><th>${lang==="fa"?"شکل و زمان":"Form und Zeit"}</th><th>${lang==="fa"?"وزن":"Gewichtung"}</th><th>${lang==="fa"?"نمره":"Punkte"}</th><th>${lang==="fa"?"بهترین امتحان آزمایشی تو":"Deine beste Probeprüfung"}</th><th></th></tr></thead>
    <tbody>${ihkAreaRows(2)}</tbody></table></div>
    <p class="small">${lang==="fa"?"گفت‌وگوی مشتری شفاهی و حداکثر ۳۰ دقیقه است؛ در این نرم‌افزار برای آماده‌سازی، کتبی تمرین می‌شود.":"Das Kundengespräch ist mündlich und dauert maximal 30 Minuten; in dieser App wird es zur Vorbereitung schriftlich trainiert."}</p>
  </section>
  <section class="panel glass" style="margin:18px 0">
    <h3>🎯 ${lang==="fa"?"جدول نمره IHK":"IHK-Notenschlüssel"}</h3>
    <div class="table-wrap"><table class="stats-table"><thead><tr><th>${lang==="fa"?"نمره از ۱۰۰":"Punkte von 100"}</th><th>${lang==="fa"?"نمره آلمانی":"Note"}</th><th>Deutsch</th><th>فارسی</th></tr></thead>
    <tbody>${IHK_GRADE_KEY.map(x=>`<tr><td><b>${x.min}–${x.max}</b></td><td><b>${x.grade}</b></td><td class="de" dir="ltr">${esc(x.de)}</td><td>${esc(x.fa)}</td></tr>`).join("")}</tbody></table></div>
  </section>
  <section class="panel glass" style="margin:18px 0">
    <h3>✅ ${lang==="fa"?"قانون قبولی":"Bestehensregeln"}</h3>
    <ul>
      <li>${lang==="fa"?"نتیجه کلی حداقل <b>کافی</b> باشد: حداقل ۵۰ از ۱۰۰.":"Gesamtergebnis mindestens <b>ausreichend</b>: mindestens 50 von 100 Punkten."}</li>
      <li>${lang==="fa"?"بخش دوم (Teil 2) حداقل <b>کافی</b> باشد: حداقل ۵۰ از ۱۰۰.":"Teil 2 mindestens <b>ausreichend</b>: mindestens 50 von 100 Punkten."}</li>
      <li>${lang==="fa"?"حوزه طرح امنیتی (<span class=\"de\" dir=\"ltr\">Konzepte für Schutz und Sicherheit</span>) حداقل <b>کافی</b> باشد: حداقل ۵۰ از ۱۰۰.":"<b>Konzepte für Schutz und Sicherheit</b> mindestens ausreichend: mindestens 50 von 100 Punkten."}</li>
      <li>${lang==="fa"?"هیچ حوزه‌ای از بخش دوم <b>ناکافی</b> (<span class=\"de\" dir=\"ltr\">ungenügend</span>، زیر ۳۰) نباشد.":"Kein Prüfungsbereich in Teil 2 darf <b>ungenügend</b> sein (unter 30 Punkten)."}</li>
    </ul>
    <div class="story-box">🗣️ <b>${lang==="fa"?"امتحان شفاهی تکمیلی":"Mündliche Ergänzungsprüfung"}:</b>
    ${lang==="fa"?"اگر فقط در یک حوزه از بخش دوم ضعیف شوی و با یک امتحان شفاهی تکمیلی شانس قبولی داشته باشی، IHK می‌تواند تو را به <span class=\"de\" dir=\"ltr\">mündliche Ergänzungsprüfung</span> دعوت کند. این شانس قطعی نیست و تصمیم با IHK است؛ روی آن حساب نکن، از اول هر پنج حوزه را بالای ۵۰ نگه دار.":"Wenn nur ein Bereich in Teil 2 schwach ist und eine mündliche Ergänzungsprüfung das Bestehen ermöglichen kann, kann die IHK dazu einladen. Das ist keine Garantie und die Entscheidung liegt bei der IHK; verlassen Sie sich nicht darauf und halten Sie alle fünf Bereiche über 50 Punkten."}</div>
  </section>
  <section class="panel glass" style="margin:18px 0">
    <h3>🧮 ${lang==="fa"?"ماشین‌حساب نتیجه IHK":"IHK-Ergebnisrechner"}</h3>
    <p class="small">${lang==="fa"?"نمره هر حوزه را از ۱۰۰ وارد کن؛ بهترین امتحان‌های آزمایشی‌ات از قبل پر شده‌اند.":"Punkte pro Bereich von 100 eingeben; deine besten Probeprüfungen sind vorausgefüllt."}</p>
    <div class="grid">${EXAM_AREAS.map(a=>`<article class="card mode-card"><h3>${esc(a.fa)}</h3><p class="de" dir="ltr">${esc(a.de)}</p>
      <div class="small">Teil ${a.teil} · ${a.minutes} Min. · ${a.weight}%</div>
      <label>${lang==="fa"?"نمره از ۱۰۰":"Punkte von 100"} <input id="ihkScore_${a.id}" type="number" min="0" max="100" step="1" value="${scores[a.id]}" style="width:100%;font-size:22px;padding:10px;border-radius:12px"></label></article>`).join("")}</div>
    <div class="actions" style="margin-top:14px"><button class="gold-btn big-btn" onclick="calcIhkResult()">🧮 ${lang==="fa"?"حساب کن: نتیجه کلی، نمره و قبولی":"Berechnen: Gesamtergebnis, Note und Bestehen"}</button></div>
    <div id="ihkCalcResult"></div>
  </section>`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function calcIhkResult(){
  const scores={};EXAM_AREAS.forEach(a=>{scores[a.id]=Number(($("#ihkScore_"+a.id)||{}).value)||0;});
  const r=ihkResult(scores);
  $("#ihkCalcResult").innerHTML=`
  <div class="feedback ${r.passed?"good":"bad"}" style="margin-top:16px">
    <h4>${r.passed?"🏆 "+(lang==="fa"?"قبول شدی":"Bestanden"):"🌱 "+(lang==="fa"?"هنوز قبول نیستی":"Noch nicht bestanden")} · ${ihkGradeLabel(r.total)}</h4>
    <div class="stats">
      <div class="stat glass"><strong>${r.teil1}/100</strong><span>Teil 1 · 40%<br>${lang==="fa"?"نمره":"Note"} ${ihkGrade(r.teil1).grade} (${esc(lang==="fa"?ihkGrade(r.teil1).fa:ihkGrade(r.teil1).de)})</span></div>
      <div class="stat glass"><strong>${r.teil2}/100</strong><span>Teil 2 · 60%<br>${lang==="fa"?"نمره":"Note"} ${ihkGrade(r.teil2).grade} (${esc(lang==="fa"?ihkGrade(r.teil2).fa:ihkGrade(r.teil2).de)})</span></div>
      <div class="stat glass"><strong>${r.total}/100</strong><span>${lang==="fa"?"نتیجه کلی وزن‌دار":"Gewichtetes Gesamtergebnis"}<br>${lang==="fa"?"نمره":"Note"} ${ihkGrade(r.total).grade} (${esc(lang==="fa"?ihkGrade(r.total).fa:ihkGrade(r.total).de)})</span></div>
    </div>
    <div class="table-wrap"><table class="stats-table"><thead><tr><th>${lang==="fa"?"حوزه":"Bereich"}</th><th>${lang==="fa"?"نمره از ۱۰۰":"Punkte / 100"}</th><th>${lang==="fa"?"وزن":"Gewicht"}</th><th>${lang==="fa"?"سهم در نتیجه کلی":"Anteil am Gesamtergebnis"}</th><th>${lang==="fa"?"نمره آلمانی":"Note"}</th></tr></thead>
    <tbody>${EXAM_AREAS.map(a=>`<tr><td>${esc(lang==="fa"?a.fa:a.de)} <span class="small">(Teil ${a.teil})</span></td><td><b>${r.pts[a.id]}</b></td><td>${a.weight}%</td><td>${(r.pts[a.id]*a.weight/100).toFixed(1)}</td><td>${ihkGrade(r.pts[a.id]).grade} · ${esc(lang==="fa"?ihkGrade(r.pts[a.id]).fa:ihkGrade(r.pts[a.id]).de)}</td></tr>`).join("")}</tbody></table></div>
    <ul>${r.checks.map(c=>`<li>${c.ok?"✅":"❌"} ${esc(lang==="fa"?c.fa:c.de)}</li>`).join("")}</ul>
    ${r.supplementary?`<p>🗣️ ${lang==="fa"?"فقط یک حوزه از بخش دوم ضعیف است؛ ممکن است IHK امتحان شفاهی تکمیلی (mündliche Ergänzungsprüfung) پیشنهاد کند، ولی قطعی نیست.":"Nur ein Bereich in Teil 2 ist schwach; die IHK kann eine mündliche Ergänzungsprüfung anbieten, aber das ist nicht sicher."}</p>`:""}
  </div>`;
}

/* ---------- Chic participation certificate / Teilnahmebescheinigung ---------- */
const CERT_APP_URL="https://iman-rashidi.github.io/ihk-fachkraft-trainer/";
let pendingCertificateRequest=null;
function traineeDetails(){const old=state.trainee||{};state.trainee={firstName:String(old.firstName||""),lastName:String(old.lastName||""),birthYear:String(old.birthYear||"")};return state.trainee;}
function traineeFullName(){const t=traineeDetails();return [t.firstName,t.lastName].map(x=>String(x||"").trim()).filter(Boolean).join(" ");}
function validBirthYear(v){const y=Number(String(v||"").trim());return /^\d{4}$/.test(String(v||"").trim())&&y>=1900&&y<=new Date().getFullYear();}
function traineeReady(){const t=traineeDetails();return !!(String(t.firstName||"").trim()&&String(t.lastName||"").trim()&&validBirthYear(t.birthYear));}
function registrationDetails(){state.registration={status:"pending",registeredAt:"",updatedAt:"",skippedAt:"",...(state.registration||{})};return state.registration;}
function isRegistered(){return registrationDetails().status==="registered"&&traineeReady();}
function applyTraineeToCertificate(cert){const t=traineeDetails(),name=traineeFullName();if(name)cert.name=name;if(validBirthYear(t.birthYear))cert.birthYear=String(t.birthYear).trim();delete cert.showContact;delete cert.contactEmail;delete cert.contactAddress;return cert;}
function certificateHash(raw){
  let h=2166136261;for(let i=0;i<raw.length;i++){h^=raw.charCodeAt(i);h=Math.imul(h,16777619);}
  return (h>>>0).toString(36).toUpperCase().padStart(7,"0");
}
function certificateNumber(type,sectionId,score,date,salt=0,name=""){
  const year=String(date).slice(0,4)||new Date().getFullYear();
  const code=certificateHash(`${type}|${sectionId}|${score}|${date}|${name||traineeFullName()||"Teilnehmer"}|${salt}`).slice(-6);
  return `IR-IHK-${year}-${code}`;
}
function certificateVerificationCode(cert){
  const raw=[cert.id,cert.name||traineeFullName()||"Teilnehmer",cert.course||"Fachkraft für Schutz und Sicherheit",cert.sectionId,cert.score,cert.date].join("|");
  const code=certificateHash("verify|"+raw).slice(-8).padStart(8,"0");
  return code.slice(0,4)+"-"+code.slice(4);
}
function certificateVerificationUrl(cert){
  const q=new URLSearchParams({cert:cert.id,code:cert.verifyCode||certificateVerificationCode(cert),name:cert.name||traineeFullName()||"Teilnehmer",section:cert.sectionId,score:String(cert.score),date:cert.date});
  return CERT_APP_URL+"?"+q.toString();
}
function ensureCertificateIdentity(cert){
  state.certificates=Array.isArray(state.certificates)?state.certificates:[];
  if(!/^IR-IHK-\d{4}-[A-Z0-9]{6}$/.test(cert.id||"")){
    const oldId=cert.id;let salt=0,id=certificateNumber(cert.type||"module",cert.sectionId||"full",cert.score||0,cert.date||todayKey(),salt);
    while(state.certificates.some(x=>x!==cert&&x.id===id)){salt++;id=certificateNumber(cert.type||"module",cert.sectionId||"full",cert.score||0,cert.date||todayKey(),salt);}
    cert.oldId=oldId;cert.id=id;
  }
  cert.name=cert.name||traineeFullName()||"Teilnehmer";
  cert.course="Fachkraft für Schutz und Sicherheit";
  cert.verifyCode=certificateVerificationCode(cert);
  cert.verifyUrl=certificateVerificationUrl(cert);
  return cert;
}
function issueCertificate({type,sectionId="full",sectionFa,sectionDe,score}){
  if(!traineeReady())return {pending:true,type,sectionId,sectionFa,sectionDe,score:Math.max(0,Math.min(100,Math.round(Number(score)||0)))};
  const points=Math.max(0,Math.min(100,Math.round(Number(score)||0)));
  const date=todayKey();
  state.certificates=Array.isArray(state.certificates)?state.certificates:[];
  let cert=state.certificates.find(x=>x.type===type&&x.sectionId===sectionId&&x.score===points&&x.date===date);
  if(!cert){
    let salt=0,id=certificateNumber(type,sectionId,points,date,salt);
    while(state.certificates.some(x=>x.id===id)){salt++;id=certificateNumber(type,sectionId,points,date,salt);}
    cert={id,type,sectionId,sectionFa,sectionDe,score:points,grade:ihkGrade(points).grade,gradeFa:ihkGrade(points).fa,gradeDe:ihkGrade(points).de,date,name:traineeFullName(),course:"Fachkraft für Schutz und Sicherheit"};applyTraineeToCertificate(cert);
    state.certificates.unshift(cert);
  }else applyTraineeToCertificate(cert);
  return ensureCertificateIdentity(cert);
}
function idkGlobeLogoSvg(className,idPrefix,label,transparent=false){
  const ticks=Array.from({length:24},(_,i)=>`<line x1="80" y1="9" x2="80" y2="15" transform="rotate(${i*15} 80 80)"/>`).join("");
  return `<svg class="${className}" viewBox="0 0 160 160" role="img" aria-label="${label}">
      <defs>
        <linearGradient id="${idPrefix}Gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b3"/><stop offset=".5" stop-color="#d4af37"/><stop offset="1" stop-color="#9a7118"/></linearGradient>
        <radialGradient id="${idPrefix}Navy" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="#17365f"/><stop offset=".58" stop-color="#0a1d38"/><stop offset="1" stop-color="#050d1d"/></radialGradient>
        <clipPath id="${idPrefix}GlobeClip"><circle cx="80" cy="80" r="57"/></clipPath>
      </defs>
      ${transparent?"":`<rect width="160" height="160" rx="34" fill="#05070d"/>`}
      <circle cx="80" cy="80" r="72" fill="url(#${idPrefix}Navy)" stroke="url(#${idPrefix}Gold)" stroke-width="4"/>
      <g stroke="#d4af37" stroke-width="2" opacity=".85">${ticks}</g>
      <circle cx="80" cy="80" r="62" fill="none" stroke="#ffe9a8" stroke-width="2"/>
      <circle cx="80" cy="80" r="57" fill="#08172e" stroke="url(#${idPrefix}Gold)" stroke-width="2.5"/>
      <g clip-path="url(#${idPrefix}GlobeClip)" fill="none" stroke="#d4af37" stroke-width="1.8" opacity=".95">
        <ellipse cx="80" cy="80" rx="13" ry="57"/><ellipse cx="80" cy="80" rx="31" ry="57"/><ellipse cx="80" cy="80" rx="48" ry="57"/>
        <ellipse cx="80" cy="80" rx="57" ry="13"/><ellipse cx="80" cy="80" rx="57" ry="31"/><ellipse cx="80" cy="80" rx="57" ry="48"/>
        <path d="M80 23v114M23 80h114" stroke="#ffe9a8" stroke-width="2.2"/>
      </g>
      <path d="M31 104c17 13 35 19 49 19s32-6 49-19" fill="none" stroke="#ffe9a8" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M55 119c8-5 17-5 25 1 8-6 17-6 25-1v13c-8-5-17-5-25 1-8-6-17-6-25-1z" fill="#0a1d38" stroke="url(#${idPrefix}Gold)" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M80 120v13" stroke="#ffe9a8" stroke-width="1.8"/>
      <rect x="35" y="62" width="90" height="36" rx="8" fill="#050d1d" stroke="#ffe9a8" stroke-width="3"/>
      <rect x="40" y="67" width="80" height="26" rx="5" fill="none" stroke="#d4af37" stroke-width="1.4"/>
      <text x="80" y="89" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="27" font-weight="900" letter-spacing="3" fill="#ffe9a8">IDK</text>
      <circle cx="80" cy="18" r="3" fill="#ffe9a8"/><circle cx="43" cy="31" r="2.2" fill="#d4af37"/><circle cx="117" cy="31" r="2.2" fill="#d4af37"/>
    </svg>`;
}
const CERTIFICATE_COURSE={name:"Fachkraft für Schutz und Sicherheit",duration:"16 Wochen",hours:"132 Stunden",weekly:"8,25 Stunden pro Woche",topics:["Situationsgerechtes Verhalten und Handeln","Anwendung von Rechtsgrundlagen für Sicherheitsdienste","Konzepte für Schutz und Sicherheit","Wirtschafts- und Sozialkunde","Sicherheitsorientiertes Kundengespräch"]};
function certificateCourseHtml(cert){
  const d=certificateDate(cert.date);
  const start=state.progressStart?certificateDate(state.progressStart).de:"Flexibler Online-Kurs";
  return `<div class="certificate-details" dir="ltr">
    <div><span>Format</span><strong>Online</strong></div>
    <div><span>Dauer</span><strong>${CERTIFICATE_COURSE.duration}</strong></div>
    <div><span>Unterrichtsstunden</span><strong>${CERTIFICATE_COURSE.hours}</strong><small>${CERTIFICATE_COURSE.weekly}</small></div>
    <div><span>Kursbeginn</span><strong>${esc(start)}</strong></div>
  </div>
  <div class="certificate-topics" dir="ltr"><h3>Inhalte</h3><ol>${CERTIFICATE_COURSE.topics.map(topic=>`<li>${esc(topic)}</li>`).join("")}</ol></div>`;
}
function certificateHeaderHtml(){
  return `<header class="certificate-header" dir="ltr">
    <div class="certificate-brand-left">${idkGlobeLogoSvg("certificate-logo","cert","IDK Academy logo",true)}<div><div class="certificate-brand-name">IDK Academy</div><div class="certificate-brand-sub">Online-Akademie</div></div></div>
    <div class="certificate-mark-right"><span>IDK</span>${idkGlobeLogoSvg("certificate-mark-logo","mark","IDK",true)}</div>
  </header>`;
}
function certificateSealHtml(){
  return `<div class="certificate-seal" aria-hidden="true">${idkGlobeLogoSvg("certificate-seal-logo","seal","IDK Academy seal",true)}<span>IDK ACADEMY</span><small>TEILNAHME</small></div>`;
}
function certificateLogoHtml(){
  return `<div class="certificate-brand" dir="ltr">
    ${idkGlobeLogoSvg("certificate-logo","cert","IDK Academy logo",true)}
    <div class="certificate-brand-name">IDK Academy</div>
  </div>`;
}
function certificateForModule(sectionId,score){
  const a=EXAM_AREAS.find(x=>x.id===sectionId);if(!a||score<70)return null;
  return issueCertificate({type:"module",sectionId,sectionFa:a.fa,sectionDe:a.de,score});
}
function fullMockCertificate(){
  const scores={};let done=0;EXAM_AREAS.forEach(a=>{const m=ihkMockBest(a.id);scores[a.id]=m?m.points:0;if(m)done++;});
  if(done!==5)return null;
  const r=ihkResult(scores);if(!r.passed)return null;
  return issueCertificate({type:"full",sectionId:"full",sectionFa:"امتحان آزمایشی کامل هر پنج بخش",sectionDe:"Komplette Probeprüfung aller fünf Prüfungsbereiche",score:r.total});
}
function certificateButton(cert){
  if(!cert)return "";
  if(cert.pending)return `<button class="gold-btn big-btn" onclick="openCertificateForm('${cert.type}','${cert.sectionId}',${cert.score})">🏅 ${lang==="fa"?"مشخصات را کامل کن و گواهی بگیر":"Angaben ausfüllen und Bescheinigung erhalten"}</button>`;
  return `<button class="gold-btn big-btn" onclick="renderCertificate('${cert.id}')">🏅 ${lang==="fa"?"گواهی مشارکت شیک":"Teilnahmebescheinigung"}</button>`;
}
function openCertificateForm(type,sectionId,score){
  const area=EXAM_AREAS.find(a=>a.id===sectionId);
  pendingCertificateRequest={type,sectionId,score,sectionFa:type==="full"?"امتحان آزمایشی کامل هر پنج بخش":(area?area.fa:sectionId),sectionDe:type==="full"?"Komplette Probeprüfung aller fünf Prüfungsbereiche":(area?area.de:sectionId)};
  renderCertificates();
  setTimeout(()=>{const el=document.querySelector("#traineeFirstName");if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.focus();}},60);
}
let profileEditing=false;
let lastRegistrationSuccess=null;
function traineeFormHtml(opts={}){
  const context=opts.context||"certificate";
  const t=traineeDetails(),fa=lang==="fa";
  const field=(id,labelFa,labelDe,value,attrs="")=>`<div class="trainee-field"><label for="${id}">${fa?labelFa:labelDe} <span class="de" dir="ltr">${fa?labelDe:labelFa}</span></label><input id="${id}" type="text" value="${esc(value||"")}" ${attrs}></div>`;
  const headings={
    welcome:{badgeFa:"ثبت‌نام آموزش‌گیرنده",badgeDe:"Registrierung",titleFa:"خوش آمدی! برای شروع ثبت‌نام کن",titleDe:"Willkommen! Bitte registriere dich zum Start",submitFa:"✅ ثبت‌نام و شروع آموزش",submitDe:"✅ Registrieren und Lernen starten"},
    dashboard:{badgeFa:"پروفایل من",badgeDe:"Mein Profil",titleFa:"ویرایش مشخصات پروفایل",titleDe:"Profildaten bearbeiten",submitFa:"✅ ذخیره پروفایل",submitDe:"✅ Profil speichern"},
    certificate:{badgeFa:"مشخصات آموزش‌گیرنده",badgeDe:"Angaben der teilnehmenden Person",titleFa:"قبل از صدور گواهی، مشخصاتت را کامل کن",titleDe:"Vor Ausstellung der Bescheinigung bitte Angaben ausfüllen",submitFa:"✅ ذخیره و تأیید مشخصات",submitDe:"✅ Angaben speichern und bestätigen"}
  }[context]||{};
  const intro=context==="welcome"
    ? `<p>${fa?"فقط نام، نام خانوادگی و سال تولد را وارد کن. این مشخصات برای گواهی‌های پایان هر بخش استفاده می‌شود و بعداً از داشبورد قابل ویرایش است.":"Trage nur Vorname, Nachname und Geburtsjahr ein. Diese Angaben werden für die Bescheinigungen nach jedem Bereich verwendet und können später im Dashboard bearbeitet werden."}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Trage nur Vorname, Nachname und Geburtsjahr ein. Diese Angaben werden für die Bescheinigungen nach jedem Bereich verwendet.":"فقط نام، نام خانوادگی و سال تولد را وارد کن. این مشخصات برای گواهی‌های پایان هر بخش استفاده می‌شود."}</span></p>`
    : "";
  return `<section class="panel glass trainee-panel ${context==="welcome"?"registration-panel":""}" id="traineePanel">
    <div class="badge">👤 ${fa?headings.badgeFa:headings.badgeDe} · <span dir="${fa?"ltr":"rtl"}">${fa?headings.badgeDe:headings.badgeFa}</span></div>
    <h3>${fa?headings.titleFa:headings.titleDe}<br><span class="de" dir="${fa?"ltr":"rtl"}">${fa?headings.titleDe:headings.titleFa}</span></h3>
    ${intro}
    ${context==="certificate"&&pendingCertificateRequest?`<p class="feedback good">🏅 ${fa?"بخش قبول شد":"Bereich bestanden"}: <b>${esc(fa?pendingCertificateRequest.sectionFa:pendingCertificateRequest.sectionDe)}</b> · ${pendingCertificateRequest.score}/100<br>${fa?"بعد از تأیید مشخصات، گواهی همین بخش صادر می‌شود.":"Nach Bestätigung der Angaben wird die Bescheinigung für diesen Bereich ausgestellt."}</p>`:""}
    <form id="traineeForm" novalidate onsubmit="return saveTraineeDetails(event,'${context}')">
      <div class="trainee-grid">
        ${field("traineeFirstName","نام *","Vorname *",t.firstName,'autocomplete="given-name" required')}
        ${field("traineeLastName","نام خانوادگی *","Nachname *",t.lastName,'autocomplete="family-name" required')}
        ${field("traineeBirthYear","سال تولد *","Geburtsjahr *",t.birthYear,'autocomplete="bday-year" inputmode="numeric" maxlength="4" placeholder="1980" required')}
      </div>
      <p class="small privacy-note">🔒 ${fa?"حریم خصوصی: فقط نام، نام خانوادگی و سال تولد در حافظه همین گوشی/مرورگر (localStorage) ذخیره می‌شود و به سرور ارسال نمی‌شود؛ ایمیل و آدرس گرفته نمی‌شود.":"Datenschutz: Nur Vorname, Nachname und Geburtsjahr werden im Speicher dieses Geräts/Browsers (localStorage) gespeichert und nicht an einen Server gesendet; E-Mail und Adresse werden nicht abgefragt."}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Datenschutz: Die Angaben werden nur lokal auf diesem Gerät gespeichert und nicht an einen Server gesendet.":"حریم خصوصی: مشخصات فقط روی همین دستگاه ذخیره می‌شود و به سرور ارسال نمی‌شود."}</span></p>
      <p class="trainee-error" id="traineeError" role="alert" aria-live="polite"></p>
      <div class="actions center-actions">
        <button type="submit" class="gold-btn big-btn">${fa?headings.submitFa:headings.submitDe}</button>
        ${context==="welcome"?`<button type="button" class="ghost-btn big-btn" onclick="skipRegistration()">⏭️ ${fa?"فعلاً رد کن، بعداً ثبت‌نام می‌کنم":"Überspringen, später registrieren"}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Überspringen, später registrieren":"فعلاً رد کن، بعداً ثبت‌نام می‌کنم"}</span></button>`:""}
        ${context==="dashboard"?`<button type="button" class="ghost-btn big-btn" onclick="cancelProfileEdit()">↩️ ${fa?"لغو":"Abbrechen"} · ${fa?"Abbrechen":"لغو"}</button>`:""}
      </div>
    </form>
  </section>`;
}
function renderRegistrationWelcome(){
  currentMode="registration";renderNav();
  const fa=lang==="fa";
  $("#view").innerHTML=`
  <section class="hero glass registration-hero">
    <div class="hero-glow"></div>
    <div class="badge">♛ IDK Academy · ${fa?"ثبت‌نام":"Registrierung"} · ${fa?"Registrierung":"ثبت‌نام"}</div>
    <h2>${fa?"خوش آمدی به آموزش Fachkraft":"Willkommen beim Fachkraft-Training"}<br><span class="de" dir="${fa?"ltr":"rtl"}">${fa?"Willkommen beim Fachkraft-Training":"خوش آمدی به آموزش Fachkraft"}</span></h2>
    <p>${fa?"یک بار ثبت‌نام کن؛ نامت روی گواهی هر بخش می‌آید و پروفایلت در داشبورد قابل ویرایش است. اگر نمی‌خواهی، فعلاً رد کن و مستقیم آموزش را شروع کن.":"Registriere dich einmal; dein Name erscheint auf der Bescheinigung jedes Bereichs und dein Profil ist im Dashboard bearbeitbar. Wenn du nicht möchtest, überspringe es und starte direkt mit dem Lernen."}</p>
    <p dir="${fa?"ltr":"rtl"}">${fa?"Registriere dich einmal; dein Name erscheint auf der Bescheinigung jedes Bereichs. Oder überspringe es und starte direkt.":"یک بار ثبت‌نام کن؛ نامت روی گواهی هر بخش می‌آید. یا رد کن و مستقیم شروع کن."}</p>
  </section>
  ${traineeFormHtml({context:"welcome"})}`;
  setTimeout(()=>{const el=document.querySelector("#traineeFirstName");if(el)el.focus({preventScroll:true});},60);
}
function renderRegistrationSuccess(){
  currentMode="registrationSuccess";renderNav();
  const fa=lang==="fa",t=traineeDetails(),name=traineeFullName();
  const certId=lastRegistrationSuccess&&lastRegistrationSuccess.certId;
  $("#view").innerHTML=`
  <section class="hero glass registration-success" role="status" aria-live="polite">
    <div class="registration-success-icon" aria-hidden="true">✅</div>
    <div class="badge">♛ IDK Academy · ${fa?"ثبت‌نام انجام شد":"Registrierung erfolgreich"} · <span dir="${fa?"ltr":"rtl"}">${fa?"Registrierung erfolgreich":"ثبت‌نام انجام شد"}</span></div>
    <h2>${fa?"ثبت‌نام انجام شد":"Registrierung erfolgreich"}<br><span class="de" dir="${fa?"ltr":"rtl"}">${fa?"Registrierung erfolgreich":"ثبت‌نام انجام شد"}</span></h2>
    <p>${fa?"مشخصاتت با موفقیت در همین اپ ذخیره شد. حالا می‌توانی آموزش را شروع کنی.":"Deine Angaben wurden erfolgreich in dieser App gespeichert. Jetzt kannst du mit dem Lernen starten."}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Deine Angaben wurden erfolgreich in dieser App gespeichert. Jetzt kannst du mit dem Lernen starten.":"مشخصاتت با موفقیت در همین اپ ذخیره شد. حالا می‌توانی آموزش را شروع کنی."}</span></p>
    <div class="registration-summary">
      <div><span>${fa?"نام":"Name"} · ${fa?"Name":"نام"}</span><b dir="ltr">${esc(name)}</b></div>
      <div><span>${fa?"سال تولد":"Geburtsjahr"} · ${fa?"Geburtsjahr":"سال تولد"}</span><b dir="ltr">${esc(t.birthYear)}</b></div>
    </div>
    <p class="small privacy-note">📧 ${fa?"ایمیل تأیید ارسال نمی‌شود؛ ایمیل و آدرس اصلاً گرفته نمی‌شود و ثبت‌نام فقط روی همین گوشی/مرورگر ذخیره می‌شود. همین صفحه تأیید ثبت‌نام توست.":"Es wird keine Bestätigungs-E-Mail gesendet; E-Mail und Adresse werden gar nicht abgefragt und die Registrierung wird nur auf diesem Gerät/Browser gespeichert. Diese Seite ist deine Registrierungsbestätigung."}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Es wird keine Bestätigungs-E-Mail gesendet; E-Mail und Adresse werden nicht abgefragt. Diese Seite ist deine Bestätigung.":"ایمیل تأیید ارسال نمی‌شود؛ ایمیل و آدرس گرفته نمی‌شود. همین صفحه تأیید توست."}</span></p>
    <div class="actions center-actions">
      <button type="button" class="gold-btn big-btn registration-start-btn" onclick="go('sections')">🎓 ${fa?"شروع آموزش":"Lernen starten"}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Lernen starten":"شروع آموزش"}</span></button>
      ${certId?`<button type="button" class="ghost-btn big-btn" onclick="renderCertificate('${esc(certId)}')">🏅 ${fa?"دیدن گواهی":"Bescheinigung ansehen"}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Bescheinigung ansehen":"دیدن گواهی"}</span></button>`:`<button type="button" class="ghost-btn big-btn" onclick="go('dashboard')">♛ ${fa?"رفتن به داشبورد":"Zum Dashboard"}<br><span dir="${fa?"ltr":"rtl"}">${fa?"Zum Dashboard":"رفتن به داشبورد"}</span></button>`}
    </div>
  </section>`;
  window.scrollTo({top:0,behavior:"smooth"});
  setTimeout(()=>{const el=document.querySelector(".registration-start-btn");if(el)el.focus({preventScroll:true});},60);
}
function skipRegistration(){
  const r=registrationDetails();r.status="skipped";r.skippedAt=new Date().toISOString();r.updatedAt=r.skippedAt;
  saveState();go("dashboard");
}
function profilePanelHtml(){
  const fa=lang==="fa",t=traineeDetails(),name=traineeFullName(),registered=isRegistered();
  const initials=name?name.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase():"👤";
  const summary=registered
    ? `<b dir="ltr">${esc(name)}</b><span>${fa?"سال تولد":"Geburtsjahr"} · ${fa?"Geburtsjahr":"سال تولد"}: <b dir="ltr">${esc(t.birthYear)}</b></span>`
    : `<b>${fa?"هنوز ثبت‌نام نکرده‌ای":"Noch nicht registriert"}</b><span>${fa?"برای صدور گواهی هر بخش، مشخصات لازم است.":"Für die Bescheinigung jedes Bereichs sind deine Angaben nötig."}</span><span dir="${fa?"ltr":"rtl"}">${fa?"Für die Bescheinigung jedes Bereichs sind deine Angaben nötig.":"برای صدور گواهی هر بخش، مشخصات لازم است."}</span>`;
  return `<section class="panel glass profile-panel" id="profilePanel">
    <div class="profile-head">
      <div class="profile-avatar" aria-hidden="true">${esc(initials)}</div>
      <div class="profile-copy">
        <div class="badge">👤 ${fa?"پروفایل من":"Mein Profil"} · ${fa?"Mein Profil":"پروفایل من"}</div>
        <div class="profile-summary">${summary}</div>
        <p class="small">🔒 ${fa?"فقط روی همین گوشی ذخیره می‌شود.":"Nur lokal auf diesem Gerät gespeichert."} · ${fa?"Nur lokal gespeichert.":"فقط محلی ذخیره می‌شود."}</p>
      </div>
      <button type="button" class="gold-btn big-btn profile-edit-btn" onclick="toggleProfileEdit()">${profileEditing?"✖️":"✏️"} ${registered?(fa?"ویرایش پروفایل":"Profil bearbeiten"):(fa?"ثبت‌نام کن":"Registrieren")}<br><span dir="${fa?"ltr":"rtl"}">${registered?(fa?"Profil bearbeiten":"ویرایش پروفایل"):(fa?"Registrieren":"ثبت‌نام کن")}</span></button>
    </div>
    ${profileEditing?traineeFormHtml({context:"dashboard"}):""}
  </section>`;
}
function toggleProfileEdit(){
  profileEditing=!profileEditing;renderDashboard();
  if(profileEditing)setTimeout(()=>{const el=document.querySelector("#traineeFirstName");if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.focus({preventScroll:true});}},60);
}
function cancelProfileEdit(){profileEditing=false;renderDashboard();}
document.addEventListener("input",event=>{if(event.target&&/^trainee(FirstName|LastName|BirthYear)$/.test(event.target.id||"")){event.target.removeAttribute("aria-invalid");const err=document.querySelector("#traineeError");if(err)err.textContent="";}});
function saveTraineeDetails(event,context="certificate"){
  if(event)event.preventDefault();
  const val=id=>String(document.querySelector("#"+id)?.value||"").trim();
  const data={firstName:val("traineeFirstName"),lastName:val("traineeLastName"),birthYear:val("traineeBirthYear")};
  const err=document.querySelector("#traineeError");const fa=lang==="fa";let msg="",focusId="";
  const both=(faMsg,deMsg)=>fa?`${faMsg} · ${deMsg}`:`${deMsg} · ${faMsg}`;
  if(!data.firstName){msg=both("نام را وارد کن.","Bitte Vorname eingeben.");focusId="traineeFirstName";}
  else if(!data.lastName){msg=both("نام خانوادگی را وارد کن.","Bitte Nachname eingeben.");focusId="traineeLastName";}
  else if(!validBirthYear(data.birthYear)){msg=both("سال تولد را چهاررقمی وارد کن؛ نمونه: 1980","Bitte Geburtsjahr vierstellig eingeben; Beispiel: 1980");focusId="traineeBirthYear";}
  if(msg){["traineeFirstName","traineeLastName","traineeBirthYear"].forEach(id=>document.querySelector("#"+id)?.removeAttribute("aria-invalid"));if(err){err.textContent="⚠️ "+both("ثبت‌نام هنوز کامل نشده است:","Registrierung noch nicht abgeschlossen:")+" "+msg;err.scrollIntoView({behavior:"smooth",block:"center"});}const el=document.querySelector("#"+focusId);if(el){el.setAttribute("aria-invalid","true");setTimeout(()=>el.focus({preventScroll:true}),350);}return false;}
  state.trainee=data;
  const now=new Date().toISOString(),r=registrationDetails();
  r.status="registered";r.registeredAt=r.registeredAt||now;r.updatedAt=now;r.skippedAt="";
  (state.certificates||[]).forEach(c=>{applyTraineeToCertificate(c);ensureCertificateIdentity(c);});
  saveState();updateGreetingHeader();
  profileEditing=false;
  if(context==="certificate"&&pendingCertificateRequest){const req=pendingCertificateRequest;pendingCertificateRequest=null;const cert=issueCertificate(req);saveState();lastRegistrationSuccess={context,certId:cert&&!cert.pending?cert.id:"",at:now};renderRegistrationSuccess();return false;}
  lastRegistrationSuccess={context,certId:"",at:now};
  renderRegistrationSuccess();return false;
}
function certificateDate(date){
  const d=new Date(date+"T12:00:00");
  return {fa:d.toLocaleDateString("fa-IR",{day:"numeric",month:"long",year:"numeric"}),de:d.toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"})};
}
function renderCertificates(){
  clearInterval(examTimer);clearInterval(writingTimer);
  currentMode="certificate";renderNav();
  const full=fullMockCertificate();
  if(full&&!full.pending)saveState();
  if(full&&full.pending&&!pendingCertificateRequest)pendingCertificateRequest=full;
  const certs=(Array.isArray(state.certificates)?state.certificates:[]).map(ensureCertificateIdentity); if(certs.length)saveState();
  $("#view").innerHTML=`
  <section class="hero glass center">
    <div class="badge">🏅 Teilnahmebescheinigung · گواهی مشارکت در آموزش</div>
    <h2>${lang==="fa"?"گواهی‌های مشارکت تو":"Deine Teilnahmebescheinigungen"}</h2>
    <p>${lang==="fa"?"بعد از قبولی امتحان نهایی هر ماژول یا امتحان آزمایشی کامل، گواهی شیک سفید عمودی با نام، بخش، نمره، تاریخ و شماره گواهی صادر می‌شود.":"Nach bestandener Modul-Abschlussprüfung oder kompletter Probeprüfung wird eine elegante weiße Bescheinigung im Hochformat mit Name, Bereich, Punkten, Datum und Zertifikats-ID erstellt."}</p>
    <p class="small">${lang==="fa"?"این گواهی داخلی آموزش است، نه گواهی رسمی IHK.":"Interne Trainingsbescheinigung, kein offizielles IHK-Zertifikat."}</p>
  </section>
  ${traineeFormHtml()}
  ${certs.length?`<div class="grid" style="margin-top:16px">${certs.map(c=>{const d=certificateDate(c.date);return `<article class="card mode-card cert-list-card">
    <div class="mode-icon">🏅</div><span class="badge">${esc(c.id)}</span><div class="small" dir="ltr">Verifizierungscode: <b>${esc(c.verifyCode)}</b></div>
    <h3>${esc(c.sectionFa)}</h3><p class="de" dir="ltr">${esc(c.sectionDe)}</p>
    <div class="small"><b>${c.score}/100</b> · ${lang==="fa"?"نمره":"Note"} ${c.grade} (${esc(lang==="fa"?c.gradeFa:c.gradeDe)})<br>${esc(lang==="fa"?d.fa:d.de)}</div>
    <button class="gold-btn big-btn" onclick="renderCertificate('${c.id}')">♛ ${lang==="fa"?"دیدن گواهی":"Bescheinigung ansehen"}</button>
  </article>`;}).join("")}</div>`
  :`<section class="panel glass center" style="margin-top:16px"><div class="mode-icon">🔒🏅</div>
    <h3>${lang==="fa"?"هنوز گواهی صادر نشده است":"Noch keine Bescheinigung erstellt"}</h3>
    <p>${lang==="fa"?"یک ماژول را کامل کن و در امتحان نهایی حداقل ۷۰٪ بگیر؛ یا هر پنج بخش امتحان آزمایشی را با قانون قبولی IHK رد کن.":"Ein Modul abschließen und in der Abschlussprüfung mindestens 70% erreichen; oder alle fünf Bereiche der Probeprüfung nach IHK-Bestehensregeln bestehen."}</p>
    <div class="actions center-actions"><button class="gold-btn big-btn" onclick="go('sections')">🎓 ${t("sections")}</button><button class="ghost-btn big-btn" onclick="go('exam')">⏱️ ${t("exam")}</button></div>
  </section>`}`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderCertificate(id){
  const cert=(state.certificates||[]).find(x=>x.id===id||x.oldId===id); if(cert){ensureCertificateIdentity(cert);saveState();}
  if(!cert){renderCertificates();return;}
  clearInterval(examTimer);clearInterval(writingTimer);
  currentMode="certificate";renderNav();
  const d=certificateDate(cert.date);
  const verifyUrl=cert.verifyUrl||certificateVerificationUrl(cert); const qr=`https://api.qrserver.com/v1/create-qr-code/?size=190x190&margin=8&color=111111&bgcolor=ffffff&data=${encodeURIComponent(verifyUrl)}`;
  $("#view").innerHTML=`
  <section class="certificate-wrap">
    <article class="certificate" id="certificateCard" dir="ltr" aria-label="Teilnahmebescheinigung">
      <div class="certificate-watermark" aria-hidden="true">${idkGlobeLogoSvg("certificate-watermark-logo","wm","",true)}</div>
      <div class="certificate-frame">
        ${certificateHeaderHtml()}
        <h2>TEILNAHMEBESCHEINIGUNG</h2>
        <p class="certificate-intro">ausgestellt für</p>
        <div class="certificate-name">${esc(cert.name||traineeFullName()||"Teilnehmer")}</div>${cert.birthYear?`<p class="certificate-contact" dir="ltr">Geburtsjahr: ${esc(cert.birthYear)}</p>`:""}
        <div class="certificate-name-line"></div>
        <p class="certificate-text">für die erfolgreiche Teilnahme an der Online-Weiterbildung</p>
        <div class="certificate-course">Fachkraft für Schutz und Sicherheit</div>
        <div class="certificate-course-line"></div>
        <p class="certificate-format">Online &nbsp;·&nbsp; ${CERTIFICATE_COURSE.duration} &nbsp;·&nbsp; ${CERTIFICATE_COURSE.hours}</p>
        <p class="certificate-section"><span>Prüfungsbereich:</span> ${esc(cert.sectionDe)}</p>
        ${certificateCourseHtml(cert)}
        <div class="certificate-score">
          <div><strong>${cert.score} / 100</strong><span>Punkte</span></div>
          <div><strong>Note ${cert.grade}</strong><span>${esc(cert.gradeDe)}</span></div>
        </div>
        <p class="certificate-note">Interne Trainingsbescheinigung — kein offizielles IHK-Zertifikat.</p>
        <p class="certificate-auto-note">Dieses Zertifikat wurde automatisch ausgestellt und ist auch ohne Unterschrift gültig.</p>
        <div class="certificate-signatures">
          <div><strong>${esc(d.de)}</strong><div class="certificate-sign-line"></div><span>Datum</span></div>
          <div><strong class="certificate-sign-space">&nbsp;</strong><div class="certificate-sign-line"></div><span>Kursleitung</span><small>IDK Academy</small></div>
        </div>
        <div class="certificate-bottom">
          <div class="certificate-qr"><img src="${qr}" alt="QR-Code zur Verifizierung" width="104" height="104"><div><span>Ref.</span><b>${esc(cert.id)}</b><small>Verifizierungscode: ${esc(cert.verifyCode)}</small></div></div>
          ${certificateSealHtml()}
        </div>
      </div>
      <svg class="certificate-wave" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 48 C140 12 260 78 420 48 C580 18 700 82 850 48 C920 32 965 38 1000 28 L1000 90 L0 90 Z" fill="#0a2a5e"/><path d="M0 58 C150 28 280 86 430 58 C580 30 710 90 860 58 C925 44 968 48 1000 40" fill="none" stroke="#d4af37" stroke-width="5"/></svg>
    </article>
    <div class="actions center-actions certificate-actions">
      <button class="gold-btn big-btn" onclick="printCertificate()">🖨️ ${lang==="fa"?"چاپ / دانلود PDF":"Drucken / PDF herunterladen"}</button>
      <button class="gold-btn big-btn" onclick="shareCertificate('${cert.id}')">📤 ${lang==="fa"?"اشتراک‌گذاری":"Teilen"}</button>
      <button class="ghost-btn big-btn" onclick="go('certificate')">✏️ ${lang==="fa"?"ویرایش مشخصات":"Angaben bearbeiten"}</button>
      <button class="ghost-btn big-btn" onclick="go('certificate')">🏅 ${lang==="fa"?"همه گواهی‌ها":"Alle Bescheinigungen"}</button>
    </div>
    <p class="small center">${lang==="fa"?"برای PDF: دکمه چاپ را بزن و در پنجره چاپ «ذخیره به‌صورت PDF» را انتخاب کن.":"Für PDF: Drucken tippen und im Druckdialog „Als PDF speichern“ wählen."}</p>
  </section>`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderCertificateVerification(params){
  const id=params.get("cert")||"",code=(params.get("code")||"").toUpperCase();
  const stored=(state.certificates||[]).find(x=>x.id===id||x.oldId===id);
  let cert=stored?ensureCertificateIdentity(stored):null;
  if(!cert){
    const sectionId=params.get("section")||"full",score=Number(params.get("score"))||0,date=params.get("date")||todayKey();
    const area=EXAM_AREAS.find(a=>a.id===sectionId);
    cert={id,type:sectionId==="full"?"full":"module",sectionId,sectionFa:area?area.fa:"امتحان آزمایشی کامل هر پنج بخش",sectionDe:area?area.de:"Komplette Probeprüfung aller fünf Prüfungsbereiche",score,grade:ihkGrade(score).grade,gradeFa:ihkGrade(score).fa,gradeDe:ihkGrade(score).de,date,name:params.get("name")||"Teilnehmer",course:"Fachkraft für Schutz und Sicherheit"};
    cert.verifyCode=certificateVerificationCode(cert);cert.verifyUrl=certificateVerificationUrl(cert);
  }
  const valid=/^IR-IHK-\d{4}-[A-Z0-9]{6}$/.test(id)&&code===cert.verifyCode&&!!cert.name;
  clearInterval(examTimer);clearInterval(writingTimer);currentMode="certificate";renderNav();
  const d=certificateDate(cert.date);
  $("#view").innerHTML=`<section class="panel glass center certificate-verify">
    ${certificateLogoHtml()}
    <div class="badge">${valid?"✅ Verifiziert · تأیید شد":"❌ Nicht verifiziert · تأیید نشد"}</div>
    <h2>${valid?(lang==="fa"?"گواهی معتبر است":"Bescheinigung ist gültig"):(lang==="fa"?"شماره یا کد تأیید درست نیست":"Nummer oder Verifizierungscode ist falsch")}</h2>
    ${valid?`<p><b dir="ltr">${esc(cert.name)}</b><br>${esc(cert.sectionFa)}<br><span dir="ltr">${esc(cert.sectionDe)}</span></p>
    <div class="stats"><div class="stat glass"><strong>${cert.score}/100</strong><span>Note ${cert.grade} · ${esc(cert.gradeDe)} / ${esc(cert.gradeFa)}</span></div>
    <div class="stat glass"><strong dir="ltr">${esc(cert.id)}</strong><span>Zertifikatsnummer · شماره گواهی</span></div>
    <div class="stat glass"><strong dir="ltr">${esc(cert.verifyCode)}</strong><span>Verifizierungscode · کد تأیید</span></div></div>
    <p>${esc(d.fa)} · <span dir="ltr">${esc(d.de)}</span></p>`:`<p dir="ltr">${esc(id)} · ${esc(code)}</p>`}
    <p class="small">${lang==="fa"?"گواهی داخلی آموزش؛ گواهی رسمی IHK نیست.":"Interne Trainingsbescheinigung; kein offizielles IHK-Zertifikat."}</p>
    <div class="actions center-actions"><button class="gold-btn big-btn" onclick="go('certificate')">🏅 ${t("certificate")}</button><button class="ghost-btn big-btn" onclick="go('dashboard')">♛ ${t("dashboard")}</button></div>
  </section>`;
  window.scrollTo({top:0,behavior:"smooth"});
}

function printCertificate(){
  document.body.classList.add("printing-certificate");
  const done=()=>{document.body.classList.remove("printing-certificate");window.removeEventListener("afterprint",done);};
  window.addEventListener("afterprint",done);
  window.print();
  setTimeout(done,1200);
}
async function shareCertificate(id){
  const cert=(state.certificates||[]).find(x=>x.id===id);if(!cert)return;ensureCertificateIdentity(cert);saveState();
  const text=`🏅 Teilnahmebescheinigung\nAussteller: IDK Academy\n${cert.name}${cert.birthYear?"\nGeburtsjahr: "+cert.birthYear:""}\nKurs: ${CERTIFICATE_COURSE.name}\nDauer: ${CERTIFICATE_COURSE.duration} · ${CERTIFICATE_COURSE.hours}\nInhalte: ${CERTIFICATE_COURSE.topics.join("; ")}\n${cert.sectionDe}\n${cert.score}/100 · Note ${cert.grade}\nZertifikatsnummer: ${cert.id}\nVerifizierungscode: ${cert.verifyCode}\n${cert.verifyUrl}`;
  try{
    if(navigator.share){await navigator.share({title:"Teilnahmebescheinigung — "+cert.name,text,url:cert.verifyUrl});return;}
    throw new Error("share unavailable");
  }catch(e){
    try{await navigator.clipboard.writeText(text);alert(lang==="fa"?"متن گواهی و لینک اپ کپی شد.":"Bescheinigungstext und App-Link wurden kopiert.");}
    catch(_){alert(text);}
  }
}


function renderDashboard(){
  const acc=state.answered?Math.round(state.correct/state.answered*100):0;
  const todayTarget=todayLessonTarget();
  $("#view").innerHTML=`
  <section class="teach-hero glass">
    <button type="button" class="gold-btn teach-main-btn" onclick="go('sections')">🎓 ${lang==="fa"?"آموزش مرحله‌به‌مرحله":"Lernen Schritt für Schritt"}<span class="de" dir="ltr">${lang==="fa"?"Lernen Schritt für Schritt":"آموزش مرحله‌به‌مرحله"}</span></button>
    <p>${lang==="fa"?"از اینجا شروع کن: پنج بخش امتحان جدا جدا؛ توضیح، شکل، کارت، تمرین و مینی‌امتحان.":"Hier starten: fünf Prüfungsbereiche getrennt; Erklärung, Bild, Karte, Übung und Mini-Prüfung."}<br><span class="bi-line" dir="${lang==="fa"?"ltr":"rtl"}">${lang==="fa"?"Hier starten: fünf Prüfungsbereiche getrennt; Erklärung, Bild, Karte, Übung und Mini-Prüfung.":"از اینجا شروع کن: پنج بخش امتحان جدا جدا؛ توضیح، شکل، کارت، تمرین و مینی‌امتحان."}</span></p>
    <button type="button" class="ghost-btn teach-today-btn" onclick="openTodayLesson(true)">🎧▶️ ${lang==="fa"?"درس امروز: صحبت کن و جلو برو":"Heutige Lektion: sprich und geh weiter"}${todayTarget.step?` · ${todayTarget.step.icon} ${esc(lang==="fa"?todayTarget.area.fa:todayTarget.area.de)} — ${esc(lang==="fa"?todayTarget.step.fa:todayTarget.step.de)}`:""}</button>
  </section>
  ${profilePanelHtml()}
  <section class="hero glass">
    <div class="hero-glow"></div>
    <div class="badge">♛ ${esc(t("heroSub"))}</div>
    <h2>${esc(t("heroTitle"))}</h2>
    <p>${esc(t("heroText"))}<br><span class="bi-line" dir="${lang==="fa"?"ltr":"rtl"}">${esc(lang==="fa"?I18N.de.heroText:I18N.fa.heroText)}</span></p>
    <div class="formula" dir="ltr"><span>Tatbestand</span><b>→</b><span>Rechtswidrigkeit</span><b>→</b><span>Schuld</span></div>
    <div class="level-box">
      <div><strong>${t("level")} ${level()}</strong><span>${state.xp} ${t("xp")} · 🔥 ${state.streak||0} ${t("streak")}</span></div>
      <div class="progress xp-progress"><i style="width:${levelProgress()}%"></i></div>
    </div>
    <div class="mission-choice">
      <h3>🎮 ${biLabel("مأموریت امروز را خودت انتخاب کن","Wähle deine heutige Mission")}</h3>
      <p class="small">${lang==="fa"?"مرور سررسیدشده حافظه را قوی می‌کند؛ سؤال ترکیبی تشخیص را.":"Fällige Wiederholung stärkt das Gedächtnis; gemischte Fragen stärken die Unterscheidung."}</p>
      <div class="actions">
        <button class="gold-btn big-btn" onclick="go('cards')">🃏 ${lang==="fa"?`مرور سررسیدشده (${dueCount()})`:`Fällige Karten (${dueCount()})`}</button>
        <button class="gold-btn big-btn" onclick="go('daily')">🔥 ${t("daily")}</button>
        <button class="ghost-btn big-btn" onclick="go('story')">🎬 ${t("story")}</button>
        <button class="ghost-btn big-btn" onclick="go('writing')">✍️ ${t("writing")}</button>
        <button class="ghost-btn big-btn" onclick="go('exam')">⏱️ ${t("exam")}</button>
        <button class="gold-btn big-btn" onclick="go('ihk')">📐 ${t("ihk")}</button>
        <button class="gold-btn big-btn" onclick="startWriting(true)">✍️⏱️ امتحان کتبی زمان‌دار / Schriftliche Prüfung</button>
        <button class="ghost-btn big-btn" onclick="go('stats')">📊 ${t("stats")}</button>
        <button class="ghost-btn big-btn" onclick="go('grammar')">📚 ${t("grammar")}</button>
        <button class="ghost-btn big-btn" onclick="go('vocab')">🗣️ ${t("vocab")}</button>
      </div>
      ${(state.badges||[]).length?`<div class="badges">${state.badges.map(b=>`<span>${esc(b)}</span>`).join("")}</div>`:""}
    </div>
  </section>
  ${reminderBanner()}
  <section class="stats">
    <div class="stat glass"><strong>${state.answered}</strong><span>${tBoth("answered")}</span></div>
    <div class="stat glass"><strong>${acc}%</strong><span>${tBoth("accuracy")}</span></div>
    <div class="stat glass"><strong>${masteredCount()}</strong><span>${tBoth("mastered")}</span></div>
    <div class="stat glass"><strong>${dueCount()}</strong><span>${lang==="fa"?"کارت سررسیدشده امروز":"heute fällige Karten"}</span></div>
    <div class="stat glass"><strong>${state.mistakes.length}</strong><span>${tBoth("mistakeCount")}</span></div>
  </section>
  ${ihkStandardPanel(true)}
  ${timePlanPanel()}
  ${overallProgressPanel()}
  ${sectionsPanel()}
  <section class="grid">${dashboardCards()}</section>
  <section class="panel glass" style="margin-top:18px">
    <h3>⚡ ${lang==="fa"?"فرمول‌های قدرت":"Power-Formeln"}</h3>
    <div class="formula-list" dir="ltr">
      <p><b>Gefahr:</b> erkennen → Personen schützen → Abstand → deeskalieren → Hilfe → dokumentieren</p>
      <p><b>Konzept:</b> Ausgangslage → Schutzziele → Gefährdungen → Maßnahmen → Ablauf → Kontrolle</p>
      <p><b>Notruf 5W:</b> Wo? Was? Wie viele? Welche Verletzungen? Warten!</p>
      <p><b>Kunde:</b> Begrüßung → Bedarf → Konzept → Nutzen → Einwand → Abschluss</p>
    </div>
  </section>`;
}

/* ---------- Exam Simulator home: multiple choice + timed written exam ---------- */
function renderExamHome(){
  clearInterval(examTimer); clearInterval(writingTimer);
  $("#view").innerHTML=`
  <section class="hero glass">
    <div class="badge">⏱️ ${lang==="fa"?"شبیه‌ساز امتحان":"Prüfungssimulator"} · IHK Fachkraft für Schutz und Sicherheit</div>
    <h2>${lang==="fa"?"امتحان را مثل روز واقعی تمرین کن":"Trainiere wie am echten Prüfungstag"}</h2>
    <p>${lang==="fa"?"امتحان واقعی IHK سؤال باز کتبی است، نه تستی. اینجا امتحان آزمایشی هر حوزه را با زمان و وزن رسمی می‌دهی و نمره‌ات از ۱۰۰ با نمره آلمانی حساب می‌شود؛ سؤال تستی فقط تمرین است.":"Die echte IHK-Prüfung besteht aus offenen schriftlichen Aufgaben, nicht aus Auswahlfragen. Hier trainieren Sie jeden Bereich mit offizieller Zeit und Gewichtung, bewertet mit 100 Punkten und Note; Auswahlfragen sind nur Training."}</p>
  </section>
  ${ihkStandardPanel(true)}
  <section class="panel glass" style="margin:18px 0">
    <h3>🏛️ ${lang==="fa"?"امتحان آزمایشی کامل هر حوزه، با زمان رسمی":"Komplette Probeprüfung pro Bereich, mit offizieller Zeit"}</h3>
    <div class="grid">${EXAM_AREAS.map(a=>{const m=ihkMockBest(a.id);return `<article class="card mode-card"><span class="badge">Teil ${a.teil} · ${a.minutes} Min. · ${a.weight}%</span><h3>${esc(a.fa)}</h3><p class="de" dir="ltr">${esc(a.de)}</p><div class="small">${a.form==="mündlich"?(lang==="fa"?"شفاهی، حداکثر ۳۰ دقیقه؛ اینجا کتبی تمرین می‌شود":"mündlich, max. 30 Minuten; hier schriftlich trainiert"):(lang==="fa"?"سؤال باز کتبی، جواب آزاد آلمانی":"ungebundene schriftliche Aufgaben, freie deutsche Antwort")}${m?`<br><b>${lang==="fa"?"بهترین نمره تو":"Beste Punktzahl"}: ${m.points}/100 · ${lang==="fa"?"نمره":"Note"} ${m.grade}</b>`:""}</div><button class="gold-btn big-btn" onclick="startSectionExam('${a.id}')">⏱️ ${t("start")} · ${a.minutes} Min.</button></article>`;}).join("")}</div>
  </section>
  <section class="grid">
    <article class="card mode-card">
      <div class="mode-icon">⏱️</div>
      <h3>${lang==="fa"?"تمرین تستی زمان‌دار (فقط تمرین)":"Auswahlfragen-Training mit Zeitlimit (nur Training)"}</h3>
      <p>${lang==="fa"?"۲۰ سؤال ترکیبی در ۱۵ دقیقه برای یادگیری؛ در امتحان واقعی IHK سؤال تستی نیست، سؤال باز کتبی است.":"20 gemischte Fragen in 15 Minuten zum Lernen; in der echten IHK-Prüfung gibt es keine Auswahlfragen, sondern offene schriftliche Aufgaben."}</p>
      <button class="gold-btn big-btn" onclick="startQuiz('exam',examQuestions(),{timed:15*60})">${t("start")}</button>
    </article>
    <article class="card mode-card">
      <div class="mode-icon">✍️⏱️</div>
      <h3>امتحان کتبی زمان‌دار / <span class="de" dir="ltr">Schriftliche Prüfung</span></h3>
      <p>${lang==="fa"?"۴ سؤال داستانی فارسی + آلمانی · جواب کتبی به آلمانی · شمارش معکوس ۶۰ دقیقه · تحویل همه با هم · بعد تصحیح، نمره و جواب نمونه.":"4 Story-Fragen Persisch + Deutsch · schriftliche Antworten auf Deutsch · 60-Minuten-Countdown · alles zusammen abgeben · danach Korrektur, Punkte und Musterantworten."}</p>
      <button class="gold-btn big-btn" onclick="startWriting(true)">✍️⏱️ ${lang==="fa"?"شروع امتحان کتبی زمان‌دار":"Schriftliche Prüfung starten"}</button>
    </article>
  </section>`;
}

/* ---------- Question builders ---------- */
function opt(fa,de){return {fa:String(fa||de||""),de:String(de||fa||""),value:String(de||fa||"")+"||"+String(fa||de||"")};}
function normalizeOption(o){
  if(o&&typeof o==="object")return opt(o.fa,o.de);
  const s=String(o||"");
  if(s.includes(" — ")){const [a,b]=s.split(" — ");return /[\u0600-\u06FF]/.test(a)?opt(a,b):opt(b,a);}
  return /[\u0600-\u06FF]/.test(s)?opt(s,s):opt(s,s);
}
function bilingualOption(o){
  const n=normalizeOption(o);
  const fa=`<span class="option-fa" dir="rtl" lang="fa">🇮🇷 ${esc(n.fa)}</span>`;
  const de=`<span class="option-de de" dir="ltr" lang="de">🇩🇪 ${esc(n.de)}</span>`;
  return lang==="de"?de+fa:fa+de;
}
function optionText(o){const n=normalizeOption(o);return n.fa+" / "+n.de;}
function mc(id,promptFa,promptDe,correct,distractors,explainFa,explainDe,keywords,sentence){
  const correctOpt=normalizeOption(correct);
  const options=shuffle([correctOpt,...distractors.slice(0,3).map(normalizeOption)]);
  const difficulty=Math.min(3,1+Math.floor(((keywords||"").length+(promptDe||"").length)/90));
  return {id,promptFa,promptDe,options,answer:options.indexOf(correctOpt),answerText:optionText(correctOpt),answerValue:correctOpt.value,explainFa,explainDe,keywords,sentence,category:"mixed",difficulty};
}
function crimeQuestion(c){
  const wrong=sample(CRIMES,3,c.id).map(x=>opt(`${x.fa} ${x.para}`,`${x.name} ${x.para}`));
  return mc(c.id,
    `داستان: ${c.clue}\nچه جرمی است؟`,
    `Fall: ${c.clueDe}\nWelche Straftat liegt vor?`,
    opt(`${c.fa} ${c.para}`,`${c.name} ${c.para}`),wrong,
    `${c.definitionFa||c.fa} میانبر: ${c.shortcut}. بررسی TRS: اول عناصر جرم، بعد دلیل موجه، بعد عمد و مسئولیت.`,
    `${c.name} ${c.para}. Prüfung: Tatbestand, Rechtswidrigkeit, Schuld.`,
    c.keywords,
    `Es liegt ${c.name} nach ${c.para} vor. Zuerst prüfe ich den Tatbestand, danach die Rechtswidrigkeit und zuletzt die Schuld.`);
}
function scenarioQuestion(s){
  const wrong=sample(SCENARIOS,3,s.id).map(x=>opt(x.answer,x.answerDe||x.keywords));
  return mc(s.id,`موقعیت: ${s.clue}\nاقدام درست چیست؟`,`Situation: ${s.clueDe}\nWas ist die richtige Maßnahme?`,opt(s.answer,s.answerDe||s.keywords),wrong,
    "فرمول: خطر را تشخیص بده، افراد را امن کن، فاصله بگیر، تنش را کم کن، کمک خبر کن، ثبت کن.",
    "Gefahr erkennen, Personen schützen, Abstand halten, deeskalieren, Hilfe alarmieren, dokumentieren.",
    s.keywords,s.keywords+".");
}
function tagCategory(qs,cat){qs.forEach(q=>q.category=cat);return qs;}
function storyQuestions(){return shuffle([...tagCategory(shuffle(CRIMES).slice(0,14).map(crimeQuestion),"stgb"),...tagCategory(SCENARIOS.map(scenarioQuestion),"story")]).slice(0,18);}
function trsQuestions(){
  const base=[
    mc("trs-1","در فرمول TRS، حرف T یعنی چه؟","Was bedeutet T in TRS?","Tatbestand — عناصر قانونی جرم",["Rechtswidrigkeit — غیرقانونی بودن","Schuld — مسئولیت","Täter — مجرم"],"Tatbestand یعنی اتفاق با تعریف قانون جور است یا نه.","Tatbestand: Erfüllt die Handlung die gesetzlichen Merkmale?","Tatbestand, Merkmale, Handlung","Zuerst prüfe ich den Tatbestand."),
    mc("trs-2","در فرمول TRS، حرف R یعنی چه؟","Was bedeutet R in TRS?","Rechtswidrigkeit — آیا دلیل موجه وجود دارد؟",["Tatbestand — عناصر جرم","Schuld — مسئولیت","Recht — قانون"],"در R دنبال Notwehr، Notstand، Einwilligung و دلیل موجه می‌گردیم.","Rechtswidrigkeit entfällt bei einem Rechtfertigungsgrund.","Rechtswidrigkeit, Rechtfertigungsgrund, Notwehr","Danach prüfe ich die Rechtswidrigkeit."),
    mc("trs-3","در فرمول TRS، حرف S یعنی چه؟","Was bedeutet S in TRS?","Schuld — عمد و مسئولیت فرد",["Straftat — جرم","Sicherheit — امنیت","Sachbeschädigung — خسارت"],"Schuld یعنی فرد عمداً و با توانایی فهم کار را انجام داده است.","Schuld bedeutet Vorsatz und Schuldfähigkeit.","Schuld, Vorsatz, Schuldfähigkeit","Zuletzt prüfe ich die Schuld."),
    mc("trs-4","مهاجم حمله می‌کند و برای دفاع او را هل می‌دهی. این در کدام مرحله بررسی می‌شود؟","Notwehr wird in welcher Stufe geprüft?","R — Rechtswidrigkeit",["T — Tatbestand","S — Schuld",opt("هیچ‌کدام","Keine davon")],"Notwehr دلیل موجه است و Rechtswidrigkeit را از بین می‌برد.","Notwehr ist ein Rechtfertigungsgrund.","Notwehr §32 StGB, Rechtfertigungsgrund","Ich handle in Notwehr nach §32 StGB."),
    mc("trs-5","کودک خردسال مال دیگری را برمی‌دارد. مشکل اصلی در کدام مرحله است؟","Ein kleines Kind nimmt eine fremde Sache. Welche Stufe ist problematisch?","S — Schuld",["T — Tatbestand","R — Rechtswidrigkeit",opt("حق صاحب ملک","Hausrecht")],"کودک خردسال مسئولیت کیفری ندارد؛ موضوع Schuld است.","Kinder unter 14 Jahren sind schuldunfähig.","Schuldunfähigkeit, Kind, §19 StGB","Es fehlt an der Schuld.")
  ];
  return shuffle([...tagCategory(base,"trs"),...tagCategory(shuffle(CRIMES).slice(0,12).map(crimeQuestion),"stgb")]);
}
function bgbQuestions(){
  const items=BGB_ITEMS.map(b=>{
    const wrong=sample(BGB_ITEMS,3,b.id).map(x=>opt(`${x.fa} ${x.para}`,`${x.name} ${x.para}`));
    return mc(b.id,`داستان: ${b.clue}\nکدام ماده BGB است؟`,`Fall: ${b.clueDe}\nWelche BGB-Regel passt?`,opt(`${b.fa} ${b.para}`,`${b.name} ${b.para}`),wrong,
      `${b.definitionFa||b.fa} میانبر: ${b.shortcut}. ${b.parallel}.`,`${b.name} ${b.para}: ${b.keywords}.`,b.keywords,`Hier gilt ${b.name} nach ${b.para}.`);
  });
  const classify=[
    mc("bgb-class-1","شیشه مغازه شکسته؛ صاحب مغازه پول خسارت می‌خواهد. این بخش چیست؟","Schadensersatz ist welcher Bereich?",opt("جبران خسارت مدنی §823 BGB","Schadensersatz §823 BGB"),[opt("خسارت به مال §303 StGB","Sachbeschädigung §303 StGB"),opt("تخلف اداری","Ordnungswidrigkeit"),opt("بازداشت موقت §127 StPO","Vorläufige Festnahme §127 StPO")],"پول خسارت BGB است؛ خود شکستن شیشه می‌تواند §303 StGB هم باشد.","Schadensersatz: §823 BGB. Sachbeschädigung: §303 StGB.","Schadensersatz, unerlaubte Handlung","Der Schaden ist nach §823 BGB zu ersetzen."),
    mc("bgb-class-2","دزد با تهدید چاقو پول صندوق را می‌گیرد. این چیست؟","Raub ist welcher Bereich?",opt("زورگیری §249 StGB","Raub §249 StGB"),[opt("داراشدن بدون دلیل §812 BGB","Ungerechtfertigte Bereicherung §812 BGB"),opt("تصرف مال §854 BGB","Besitz §854 BGB"),opt("تخلف اداری","Ordnungswidrigkeit")],"گرفتن مال با تهدید جرم Raub است.","Raub nach §249 StGB.","Raub, Gewalt, Drohung","Es liegt Raub nach §249 StGB vor."),
    mc("bgb-class-3","نگهبان از طرف صاحب ساختمان درها را کنترل می‌کند. او چیست؟","Die Sicherheitskraft kontrolliert Türen für den Eigentümer. Sie ist ...",opt("نگهبان از طرف صاحب مال §855 BGB","Besitzdiener §855 BGB"),[opt("مالک §903 BGB","Eigentümer §903 BGB"),opt("پلیس","Polizei"),opt("مجرم","Täter")],"نگهبان مالک نیست؛ Besitzdiener است.","Die Sicherheitskraft ist Besitzdiener nach §855 BGB.","Besitzdiener, für einen anderen","Die Sicherheitskraft ist Besitzdiener nach §855 BGB.")
  ];
  return shuffle([...tagCategory(items,"bgb"),...tagCategory(classify,"bgb")]);
}
function rechtQuestions(){
  return tagCategory(shuffle(RECHT_ITEMS.map(r=>{
    const wrong=sample(RECHT_ITEMS,3,r.id).map(x=>opt(`${x.fa} ${x.para}`,`${x.name} ${x.para}`));
    return mc(r.id,`داستان: ${r.clue}\nدلیل موجه چیست؟`,`Fall: ${r.clueDe}\nWelcher Rechtfertigungsgrund liegt vor?`,opt(`${r.fa} ${r.para}`,`${r.name} ${r.para}`),wrong,
      `${r.definitionFa||r.fa} کلید: ${r.shortcut}. دام امتحانی: ${r.trap}.`,`${r.name} ${r.para}. Schlüssel: ${r.keywords}.`,r.keywords,r.sentence);
  })),"recht");
}
function owiQuestions(){
  const items=OWI_ITEMS.map(o=>{
    const wrong=sample(OWI_ITEMS,3,o.id).map(x=>opt(`${x.nameFa||x.fa} (${x.para})`,`${x.name} (${x.para})`));
    return mc(o.id,`موقعیت: ${o.fa}. این تخلف مربوط به کدام حوزه است؟`,`Situation: ${o.clueDe}\nZu welchem Bereich gehört dieser Verstoß?`,opt(`${o.nameFa||o.fa} (${o.para})`,`${o.name} (${o.para})`),wrong,
      "تخلف اداری معمولاً Bußgeld دارد، زندان ندارد. نگهبان ثبت و گزارش می‌کند، جریمه صادر نمی‌کند.",
      "Ordnungswidrigkeit: Bußgeld, keine Freiheitsstrafe. Feststellen, dokumentieren, melden.",
      o.keywords,"Ich stelle den Verstoß fest, dokumentiere ihn und informiere den Vorgesetzten.");
  });
  const classify=mc("owi-class","جریمه پولی اداره، بدون زندان و سابقه جرم، چیست؟","Bußgeld ohne Freiheitsstrafe ist ...",opt("تخلف اداری","Ordnungswidrigkeit"),[opt("جرم کیفری","Straftat"),opt("جبران خسارت §823 BGB","Schadensersatz §823 BGB"),opt("دفاع مشروع","Notwehr")],
    "Ordnungswidrigkeit یعنی تخلف اداری و Bußgeld.","Ordnungswidrigkeit bedeutet Bußgeld.","Bußgeld, Behörde, Ordnungsamt","Es handelt sich um eine Ordnungswidrigkeit.");
  return tagCategory(shuffle([...items,classify]),"owi");
}
function wisoQuestions(){
  return tagCategory(WISO.map(w=>{
    const wrong=sample(WISO,3,w.id).map(x=>opt(x.fa,x.answer));
    return mc(w.id,w.qFa,w.q,opt(w.fa,w.answer),wrong,`پاسخ: ${w.answer}.`,`Antwort: ${w.answer}.`,w.keywords,`${w.answer}.`);
  }),"wiso");
}
function dueFirst(qs){
  return [...qs].sort((a,b)=>{
    const da=state.srs[a.id]?.due||Infinity, db=state.srs[b.id]?.due||Infinity;
    return da-db;
  });
}
function dailyQuestions(){
  /* Interleaving: story / StGB / BGB / Rechtfertigung / OWi, two rounds, due items first */
  const pools={
    story:dueFirst(tagCategory(SCENARIOS.map(scenarioQuestion),"story")),
    stgb:dueFirst(tagCategory(shuffle(CRIMES).map(crimeQuestion),"stgb")),
    bgb:dueFirst(bgbQuestions()),
    recht:dueFirst(rechtQuestions()),
    owi:dueFirst(owiQuestions())
  };
  const order=["story","stgb","bgb","recht","owi"];
  const out=[];
  for(let round=0;round<2;round++) for(const cat of order){
    const q=pools[cat][round];
    if(q && !out.some(x=>x.id===q.id)) out.push(q);
  }
  return out.slice(0,10);
}
function examQuestions(){
  return shuffle([...shuffle(CRIMES).slice(0,8).map(crimeQuestion),...shuffle(BGB_ITEMS).slice(0,4).map(b=>bgbQuestions().find(q=>q.id===b.id)),
    ...shuffle(RECHT_ITEMS).slice(0,4).map(r=>rechtQuestions().find(q=>q.id===r.id)),...shuffle(SCENARIOS).slice(0,2).map(scenarioQuestion),...shuffle(wisoQuestions()).slice(0,2)]).filter(Boolean).slice(0,20);
}


/* ---------- One-question-at-a-time story quiz UX ---------- */
function questionVisual(q){
  const text=((q&&q.promptFa)||"")+" "+((q&&q.promptDe)||"")+" "+((q&&q.keywords)||"")+" "+((q&&q.category)||"");
  const rules=[
    [/messer|چاقو|waffe|سلاح/i,["🔪🧍↔️🛡️📞","فرد مسلح روبه‌روست؛ فاصله و مانع، پلیس ۱۱۰","Bewaffnete Person gegenüber; Abstand, Barriere, Polizei 110"]],
    [/feuer|rauch|brand|آتش|دود|سوختن/i,["🔥🏢🚨🧯🚪","دود و آتش در ساختمان؛ آژیر، تخلیه، آتش‌نشانی","Rauch und Feuer im Gebäude; Alarm, Evakuierung, Feuerwehr"]],
    [/bewusstlos|verletzt|erste hilfe|بیهوش|زخمی|کمک اولیه|تنفس/i,["🧍‍♂️💤🚑📞","فرد آسیب‌دیده روی زمین؛ کمک اولیه و ۱۱۲","Verletzte Person am Boden; Erste Hilfe und 112"]],
    [/tasche|rucksack|کیف|کوله/i,["🎒❓🚧👀","کیف مشکوک تنها مانده؛ دست نزن، محدوده را ببند","Verdächtige Tasche allein; nicht berühren, Bereich absperren"]],
    [/kind|jugend|کودک|نوجوان|زیر ۱۴/i,["👧🧸🛡️📞","کودک در موقعیت خطر؛ آرام، والدین و پلیس","Kind in Gefahr; ruhig bleiben, Eltern und Polizei"]],
    [/hund|سگ/i,["🐕💢🛡️","سگ مهاجم نزدیک می‌شود؛ سپر و فاصله","Angreifender Hund kommt näher; Schutz und Abstand"]],
    [/kamera|video|datenschutz|دوربین|فیلم|داده/i,["📹🔒👁️","دوربین و داده شخصی؛ فقط افراد مجاز","Kamera und personenbezogene Daten; nur Berechtigte"]],
    [/dieb|diebstahl|stehl|دزد|سرقت|مغازه/i,["🥷🎒🏃🛡️","دزد مال را برداشته و فرار می‌کند؛ مسیر و مشخصات","Dieb nimmt Sache und flieht; Richtung und Beschreibung merken"]],
    [/raub|drohung|erpress|تهدید|زورگیر|باج/i,["🥷💢💶✋","تهدید برای گرفتن پول؛ جان مهم‌تر از مال","Drohung für Geld; Leben ist wichtiger als Eigentum"]],
    [/betrug|lüg|کلاهبردار|دروغ|فریب/i,["🎭💶📄","دروغ و فریب برای پول؛ مدرک و ثبت دقیق","Täuschung für Geld; Beweise und genaue Dokumentation"]],
    [/haus|tür|zutritt|خانه|در |ورود|ملک/i,["🏠🚪🚫🛡️","در و ورود ممنوع؛ حق صاحب ملک و آرام‌سازی","Tür und Zutrittsverbot; Hausrecht und Deeskalation"]],
    [/kunde|preis|angebot|مشتری|قیمت|پیشنهاد/i,["🤝💬🛡️💶","مشتری اعتراض دارد؛ گوش بده، فایده را بگو","Kunde hat einen Einwand; zuhören und Nutzen erklären"]],
    [/konzept|risiko|maßnahme|طرح امنیتی|ریسک|اقدام/i,["🏰📐🛡️📋","ساختمان و طرح حفاظت؛ خطر، اقدام، کنترل","Gebäude und Schutzkonzept; Gefahr, Maßnahmen, Kontrolle"]],
    [/vertrag|gehalt|lohn|sozial|قرارداد|حقوق|بیمه|کارگر/i,["📄💶🏥👷","قرارداد کار و حقوق؛ قانون و بیمه اجتماعی","Arbeitsvertrag und Lohn; Recht und Sozialversicherung"]],
    [/polizei|festnahme|flucht|پلیس|بازداشت|فرار/i,["👮🥷🏃✋","مجرم تازه در حال فرار؛ پلیس فوراً خبر شود","Frischer Täter auf der Flucht; Polizei sofort verständigen"]],
    [/bericht|dokument|zeuge|گزارش|ثبت|شاهد/i,["📋✍️👀🕐","دفتر گزارش و شاهد؛ زمان و اتفاق دقیق ثبت شود","Bericht und Zeuge; Zeit und Ablauf genau dokumentieren"]],
    [/alkohol|betrunken|مست|الکل|پرخاشگر|aggressiv|streit|دعوا/i,["🧍💢↔️🛡️","فرد پرخاشگر نزدیک است؛ فاصله، آرام صحبت، کمک","Aggressive Person ist nah; Abstand, ruhig sprechen, Hilfe"]],
    [/auto|parken|verkehr|ماشین|پارک|ترافیک/i,["🚗🚧📋","خودرو و محدوده ممنوع؛ ثبت و گزارش، نه جریمه توسط نگهبان","Auto im Verbotsbereich; dokumentieren und melden, kein Bußgeld durch die Wache"]],
    [/geld|kosten|euro|پول|هزینه|یورو/i,["💶🧮📄","پول و محاسبه هزینه؛ عددها را قدم‌به‌قدم حساب کن","Geld und Kostenberechnung; Zahlen Schritt für Schritt rechnen"]],
    [/wort|bedeutet|معنی|واژه|کلمه/i,["🗣️💬🧠♛","کلمه آلمانی و معنی فارسی؛ جمله امتحانی را به یاد بیاور","Deutsches Wort und persische Bedeutung; Prüfungssatz merken"]]
  ];
  for(const [re,visual] of rules)if(re.test(text))return cardVisual({visual});
  const byCat={
    situation:["🚨🧍↔️🛡️","موقعیت نگهبانی؛ خطر، فاصله، کمک، ثبت","Wachsituation; Gefahr, Abstand, Hilfe, dokumentieren"],
    story:["🎬🧍🛡️📞","داستان نگهبانی؛ اول خطر را پیدا کن","Wachgeschichte; zuerst die Gefahr erkennen"],
    stgb:["⚖️🥷📖","جرم و قانون؛ عناصر جرم، دلیل موجه، مسئولیت","Straftat und Recht; Tatbestand, Rechtswidrigkeit, Schuld"],
    bgb:["🏠📄⚖️","مال و قرارداد مدنی؛ صاحب مال و خسارت","Eigentum und Zivilrecht; Eigentümer und Schaden"],
    recht:["🛡️⚖️✅","دفاع و دلیل موجه؛ حمله فعلی و اقدام متناسب","Verteidigung und Rechtfertigung; gegenwärtiger Angriff, verhältnismäßige Maßnahme"],
    owi:["🏛️📋💶","تخلف اداری؛ ثبت و گزارش به سرپرست","Ordnungswidrigkeit; feststellen, dokumentieren, melden"],
    konzept:["🏰📐🛡️","طرح امنیتی ساختمان؛ هدف، خطر، اقدام","Sicherheitskonzept für ein Gebäude; Ziel, Gefahr, Maßnahmen"],
    kunde:["🤝💬🛡️","گفت‌وگو با مشتری؛ نیاز، طرح، فایده","Kundengespräch; Bedarf, Konzept, Nutzen"],
    wiso:["💶📄🏥","کار، حقوق و بیمه اجتماعی","Arbeit, Lohn und Sozialversicherung"],
    vocab:["🗣️💬🧠","واژه آلمانی، معنی فارسی، جمله امتحانی","Deutsches Wort, persische Bedeutung, Prüfungssatz"],
    grammar:["🧱✍️🇩🇪","جمله آلمانی؛ فعل جای دوم، جمله کوتاه و روشن","Deutscher Satz; Verb an Position 2, kurz und klar"],
    trs:["🕵️⚖️🧩","کارآگاه قانون؛ T بعد R بعد S","Rechtsdetektiv; T, dann R, dann S"]
  };
  return cardVisual({visual:byCat[q&&q.category]||["🛡️♛📖","سپر امنیت و قانون؛ آرام فکر کن، بعد جواب بده","Schild für Sicherheit und Recht; ruhig denken, dann antworten"]});
}
function questionProgress(current,total){
  const pct=total?Math.round(current/total*100):0;
  return `<div class="question-progress" aria-label="${lang==="fa"?"پیشرفت سؤال‌ها":"Fragenfortschritt"}">
    <div class="question-progress-label"><span>🎯 ${lang==="fa"?"سؤال":"Frage"} <b dir="ltr">${current}/${total}</b></span><span dir="ltr">${pct}%</span></div>
    <div class="progress question-progress-bar"><i style="width:${pct}%"></i></div>
  </div>`;
}
function answerFeedbackHtml(q,selected,ok,nextOnclick,nextLabel){
  return `<div class="feedback ${ok?"good":"bad"} answer-feedback" aria-live="polite">
    <h4>${ok?"✅ "+(lang==="fa"?"درست است! آفرین":"Richtig! Stark"):"❌ "+(lang==="fa"?"اشتباه شد؛ جواب درست سبز است":"Falsch; die richtige Antwort ist grün")}</h4>
    <p><b>✅ ${lang==="fa"?"جواب درست":"Richtige Antwort"}:</b> ${bilingualOption(q.options[q.answer])}</p>
    ${!ok&&selected!==null&&selected!==undefined?`<p class="small">❌ ${lang==="fa"?"انتخاب تو":"Deine Wahl"}: ${bilingualOption(q.options[selected])}</p>`:""}
    <div class="answer-explain">
      <p dir="rtl" lang="fa">🇮🇷 ${esc(q.explainFa||"")}</p>
      <p class="de" dir="ltr" lang="de">🇩🇪 ${esc(q.explainDe||"")}</p>
    </div>
    ${q.keywords?`<div class="keywords" dir="ltr">${esc(q.keywords).split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div>`:""}
    ${q.sentence?`<div class="sentence de" dir="ltr">✍️ 🇩🇪 ${esc(q.sentence)}</div>`:""}
    <div class="actions quiz-next-actions"><button type="button" class="gold-btn big-btn quiz-next-btn" onclick="${nextOnclick}">${nextLabel} →</button></div>
  </div>`;
}
function nextQuestionLabel(isLast){
  return isLast?(lang==="fa"?"🏆 دیدن نتیجه":"🏆 Ergebnis sehen"):(lang==="fa"?"سؤال بعدی":"Nächste Frage");
}

/* ---------- Quiz engine ---------- */
function startQuiz(mode,questions,opts={}){
  quiz={mode,questions:[...questions],index:0,score:0,firstTotal:questions.length,answered:false,selected:null,confidence:null,
        streak:0,difficulty:1,retried:{},timed:opts.timed||0,left:opts.timed||0};
  renderQuestion();
  if(quiz.timed){
    clearInterval(examTimer);
    examTimer=setInterval(()=>{quiz.left--; const el=$("#timer"); if(el)el.textContent=formatTime(quiz.left); if(quiz.left<=0){clearInterval(examTimer);finishQuiz(true);}},1000);
  }
}
function formatTime(s){return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;}
function bilingualQuestion(promptFa,promptDe){
  const fa=`<p class="question question-fa" dir="rtl" lang="fa">🇮🇷 ${esc(promptFa||"").replace(/\n/g,"<br>")}</p>`;
  const de=`<p class="question question-de de" dir="ltr" lang="de">🇩🇪 ${esc(promptDe||"").replace(/\n/g,"<br>")}</p>`;
  return `<div class="bilingual-question">${lang==="de"?de+fa:fa+de}</div>`;
}
function difficultyLabel(){
  return quiz.difficulty>=3?"🔥🔥🔥":quiz.difficulty===2?"🔥🔥":"🌱";
}
function renderQuestion(){
  const q=quiz.questions[quiz.index];
  if(!q)return finishQuiz();
  quiz.answered=false;quiz.selected=null;quiz.confidence=null;
  $("#view").innerHTML=`
  <section class="panel glass quiz-panel">
    <div class="mode-head">
      <div><span class="badge">${esc(t(quiz.mode))}${q.category?` · ${esc(q.category.toUpperCase())}`:""}${q.retry?` · 🔁 ${lang==="fa"?"تکرار برای تسلط":"Wiederholung"}`:""}</span>
      <h2>${t("question")} ${quiz.index+1} ${t("of")} ${quiz.questions.length}</h2></div>
      ${quiz.timed?`<div class="timer" id="timer">${formatTime(quiz.left)}</div>`:`<div class="badge">⭐ ${quiz.score} · ${difficultyLabel()}</div>`}
    </div>
    ${questionProgress(quiz.index+1,quiz.questions.length)}
    ${questionVisual(q)}
    <p class="retrieval-note">👆 ${lang==="fa"?"فقط همین یک سؤال؛ روی جواب بزن تا همان لحظه سبز یا قرمز شود.":"Nur diese eine Frage; Antwort antippen, sofort grün oder rot."}</p>
    ${bilingualQuestion(q.promptFa,q.promptDe)}
    <div class="options">
      ${q.options.map((o,i)=>`<button type="button" class="option-btn bilingual-option" data-i="${i}">${bilingualOption(o)}</button>`).join("")}
    </div>
    <div id="confidence"></div>
    <div id="feedback"></div>
  </section>`;
  $$(".option-btn").forEach(b=>b.onclick=()=>selectAnswer(Number(b.dataset.i)));
}
function selectAnswer(i){
  if(quiz.answered)return;
  quiz.selected=i;
  answerQuestion(null);
}
function adaptDifficulty(ok){
  quiz.streak=ok?Math.max(0,quiz.streak)+1:Math.min(0,quiz.streak)-1;
  if(quiz.streak>=3)quiz.difficulty=Math.min(3,quiz.difficulty+1);
  if(quiz.streak<=-2)quiz.difficulty=Math.max(1,quiz.difficulty-1);
  const rest=quiz.questions.slice(quiz.index+1);
  if(rest.length>1){
    rest.sort((a,b)=>quiz.difficulty>=2
      ? (b.difficulty||1)-(a.difficulty||1)
      : (a.difficulty||1)-(b.difficulty||1));
    quiz.questions=[...quiz.questions.slice(0,quiz.index+1),...rest];
  }
}
function answerQuestion(confidence){
  if(quiz.answered||quiz.selected===null)return;
  quiz.answered=true;quiz.confidence=confidence;
  const i=quiz.selected;
  const q=quiz.questions[quiz.index]; const ok=i===q.answer;
  if(ok && !q.retry)quiz.score++;
  if(ok && q.retry)state.xp+=5; /* successive relearning reward */
  if(confidence){
    state.calibration=state.calibration||{sure:{n:0,ok:0},unsure:{n:0,ok:0},guess:{n:0,ok:0}};
    const cal=state.calibration[confidence]||(state.calibration[confidence]={n:0,ok:0});
    cal.n++; if(ok)cal.ok++;
    if(confidence!=="guess"&&ok)state.xp+=3;
  }
  record(quiz.mode,ok,q,optionText(q.options[i]));
  adaptDifficulty(ok);
  if(!ok){
    /* successive relearning: same item returns later in this session until correct once */
    const retry={...q,retry:true,options:shuffle(q.options)};
    retry.answer=retry.options.findIndex(o=>normalizeOption(o).value===q.answerValue);
    const insertAt=Math.min(quiz.questions.length,quiz.index+4);
    quiz.questions.splice(insertAt,0,retry);
  }
  $$(".option-btn").forEach((b,j)=>{b.disabled=true;b.classList.remove("selected");if(j===q.answer)b.classList.add("correct");if(j===i&&!ok)b.classList.add("wrong");});
  $("#confidence").innerHTML="";
  const due=state.srs[q.id]?.due;
  $("#feedback").innerHTML=answerFeedbackHtml(q,i,ok,"nextQuizQuestion()",nextQuestionLabel(quiz.index+1>=quiz.questions.length))
    +`<p class="small">📅 ${lang==="fa"?"مرور بعدی":"Nächste Wiederholung"}: ${esc(dueLabel(due))}${!ok?" · 🔁 "+(lang==="fa"?"همین سؤال در همین تمرین دوباره می‌آید.":"Diese Frage kommt in dieser Übung wieder."):""}</p>`;
  $("#feedback").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function nextQuizQuestion(){quiz.index++;renderQuestion();window.scrollTo({top:0,behavior:"smooth"});}
function finishQuiz(timeout=false){
  clearInterval(examTimer);
  const total=quiz.firstTotal||quiz.questions.length, pct=total?Math.round(quiz.score/total*100):0;
  if(pct>=80)state.xp+=50; else if(pct>=50)state.xp+=25;
  checkBadges(); saveState();
  $("#view").innerHTML=`
  <section class="hero glass center">
    <div class="badge">${timeout?"⏱️ Time":"🏆 "+t("finished")}</div>
    <h2>${quiz.score} / ${total} · ${pct} / 100</h2>
    <p><b>📐 ${ihkGradeLabel(pct)}</b><br><span class="small">${lang==="fa"?"این تمرین تستی است؛ امتحان واقعی IHK سؤال باز کتبی است.":"Das ist Auswahlfragen-Training; die echte IHK-Prüfung besteht aus offenen schriftlichen Aufgaben."}</span></p>
    <p>${pct>=80?(lang==="fa"?"قدرتمند! همین مسیر قبولی است.":"Stark! Das ist Prüfungstempo."):pct>=50?(lang==="fa"?"خوب است؛ اشتباه‌ها را تکرار کن و دوباره بزن.":"Gut. Wiederhole die Fehler und versuch es erneut."):(lang==="fa"?"اشکالی ندارد؛ کارت‌ها و دفتر اشتباه‌ها تو را بالا می‌کشند.":"Kein Problem. Lernkarten und Fehlerheft bringen dich nach oben.")}</p>
    <p class="small">📅 ${lang==="fa"?`کارت سررسیدشده امروز: ${dueCount()}`:`Heute fällige Karten: ${dueCount()}`}</p>
    ${(state.badges||[]).length?`<div class="badges">${state.badges.map(b=>`<span>${esc(b)}</span>`).join("")}</div>`:""}
    <div class="progress"><i style="width:${pct}%"></i></div>
    <div class="actions center-actions">
      <button class="gold-btn big-btn" onclick="go('${quiz.mode}')">${t("again")}</button>
      <button class="ghost-btn big-btn" onclick="go('cards')">🃏 ${t("cards")}</button>
      <button class="ghost-btn big-btn" onclick="go('mistakes')">📓 ${t("mistakes")}</button>
      <button class="ghost-btn big-btn" onclick="go('dashboard')">♛ ${t("dashboard")}</button>
    </div>
  </section>`;
}

/* ---------- Flashcards SRS ---------- */
function allCards(){
  return [
    ...CRIMES.map(c=>({id:c.id,name:c.name,visual:sceneFor(c.name),frontFa:`${c.clue}\nچه جرمی است؟`,frontDe:`${c.clueDe}\nWelche Straftat liegt vor?`,back:`${c.name} ${c.para}`,fa:c.fa,definitionFa:c.definitionFa,shortcut:c.shortcut,keywords:c.keywords,sentence:c.sentence})),
    ...BGB_ITEMS.map(b=>({id:b.id,name:b.name,visual:sceneFor(b.name),frontFa:`${b.clue}\nکدام ماده BGB است؟`,frontDe:`${b.clueDe}\nWelche BGB-Regel passt?`,back:`${b.name} ${b.para}`,fa:b.fa,definitionFa:b.definitionFa,shortcut:b.shortcut,keywords:b.keywords,sentence:b.sentence})),
    ...RECHT_ITEMS.map(r=>({id:r.id,name:r.name,visual:sceneFor(r.name),frontFa:`${r.clue}\nدلیل موجه چیست؟`,frontDe:`${r.clueDe}\nWelcher Rechtfertigungsgrund liegt vor?`,back:`${r.name} ${r.para}`,fa:r.fa,definitionFa:r.definitionFa,shortcut:r.shortcut,keywords:r.keywords,sentence:r.sentence})),
    ...GENERAL_CONCEPTS.map(x=>({id:x.id,name:x.name,visual:sceneFor(x.name),frontFa:`${x.clue}\nاین مفهوم چیست؟`,frontDe:`${x.clueDe}\nWelcher Begriff ist das?`,back:`${x.name} ${x.para}`,fa:x.fa,definitionFa:x.definitionFa,shortcut:x.shortcut,keywords:x.keywords,sentence:x.sentence}))
  ];
}
function renderCards(){
  const all=allCards();
  const dueIds=new Set(dueCards().map(c=>c.id));
  const due=all.filter(c=>dueIds.has(c.id));
  const fresh=all.filter(c=>!state.srs[c.id]);
  /* Interleave categories among due first, then new cards; session of 20 */
  const byCat={};
  [...due,...fresh].forEach(c=>{
    const cat=c.id.startsWith("crime")?"stgb":c.id.startsWith("bgb")?"bgb":c.id.startsWith("concept")?"concept":"recht";
    (byCat[cat]=byCat[cat]||[]).push(c);
  });
  const queue=[];
  let added=true;
  while(added&&queue.length<20){
    added=false;
    for(const cat of ["stgb","bgb","recht","concept"]){
      const c=(byCat[cat]||[]).shift();
      if(c&&queue.length<20){queue.push(c);added=true;}
    }
  }
  cardSession={cards:queue.length?queue:all.slice(0,20),index:0,shown:false,confidence:null,done:0};
  renderCard();
}
function renderCard(){
  if(cardSession.index>=cardSession.cards.length){
    checkBadges();saveState();
    $("#view").innerHTML=`
    <section class="hero glass center">
      <div class="badge">🏆 ${t("cards")}</div>
      <h2>${lang==="fa"?"جلسه کارت تمام شد":"Kartensitzung fertig"}</h2>
      <p>${lang==="fa"?`کارت سررسیدشده باقی‌مانده امروز: ${dueCount()}`:`Heute noch fällig: ${dueCount()}`}</p>
      ${(state.badges||[]).length?`<div class="badges">${state.badges.map(b=>`<span>${esc(b)}</span>`).join("")}</div>`:""}
      <div class="actions center-actions">
        <button class="gold-btn big-btn" onclick="go('cards')">${t("again")}</button>
        <button class="ghost-btn big-btn" onclick="go('daily')">🔥 ${t("daily")}</button>
        <button class="ghost-btn big-btn" onclick="go('dashboard')">♛ ${t("dashboard")}</button>
      </div>
    </section>`;
    return;
  }
  const c=cardSession.cards[cardSession.index];
  const s=state.srs[c.id]||{level:0};
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">🃏 ${t("cards")}${c.retry?` · 🔁 ${lang==="fa"?"تکرار برای تسلط":"Wiederholung"}`:""}</span><h2>${cardSession.index+1} ${t("of")} ${cardSession.cards.length} · Level ${s.level||0}</h2></div>
    <div class="badge">📅 ${dueCount()} ${lang==="fa"?"سررسیدشده":"fällig"} · ${masteredCount()} ${t("mastered")}</div></div>
    <div class="progress"><i style="width:${cardSession.index/cardSession.cards.length*100}%"></i></div>
    <div class="flashcard" id="flashcard">
      ${cardSession.shown?`
        ${cardVisual(c,true)}
        <div class="big de" dir="ltr">${esc(c.back)}</div>
        <p>${esc(c.fa)}</p>
        <p class="small">🎯 ${lang==="fa"?"اعتماد تو قبل از برگرداندن کارت":"Deine Sicherheit vor dem Umdrehen"}: ${cardSession.confidence==="sure"?"💪":cardSession.confidence==="guess"?"🎲":"🤔"}</p>
        ${c.definitionFa?`<p>📖 ${esc(c.definitionFa)}</p>`:""}
        <p class="memory-trick">🧠 ${lang==="de"?"Merktrick":"ترفند حفظ‌کردن"}: ${esc(c.shortcut)}</p>
        <div class="keywords" dir="ltr">${esc(c.keywords).split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div>
        ${c.sentence?`<div class="sentence de" dir="ltr">🇩🇪 ${esc(c.sentence)}</div>`:""}
      `:`
        ${cardVisual(c)}
        ${bilingualQuestion(c.frontFa,c.frontDe)}
        <p class="small">🧠 ${lang==="fa"?"اول جواب را از حافظه بگو؛ بعد اعتمادبه‌نفست را انتخاب کن تا کارت برگردد.":"Antworte zuerst aus dem Gedächtnis; wähle dann deine Sicherheit, um die Karte zu drehen."}</p>
      `}
    </div>
    ${cardSession.shown?voiceBar((c.fa||"")+". "+(c.definitionFa||"")+" ترفند حفظ‌کردن: "+(c.shortcut||""),
                                  (c.back||"")+". Schlüsselwörter: "+(c.keywords||"")+". "+(c.sentence||""))
                        :voiceBar(c.frontFa,c.frontDe)}
    <div class="actions center-actions">
      ${cardSession.shown?`
        <button class="ghost-btn big-btn" onclick="gradeCard(0)">❌ بلد نیستم · <span class="de" dir="ltr">Kann ich nicht · heute wieder</span></button>
        <button class="ghost-btn big-btn" onclick="gradeCard(1)">😐 سخت بود · <span class="de" dir="ltr">Schwer · morgen</span></button>
        <button class="gold-btn big-btn" onclick="gradeCard(2)">✅ بلدم · <span class="de" dir="ltr">Kann ich · ${SRS_DAYS[Math.min(4,(s.level||0))]} Tage</span></button>
      `:`
        <button class="gold-btn big-btn" onclick="flipCard('sure')">💪 مطمئنم · <span class="de" dir="ltr">Sicher</span></button>
        <button class="ghost-btn big-btn" onclick="flipCard('unsure')">🤔 شک دارم · <span class="de" dir="ltr">Unsicher</span></button>
        <button class="ghost-btn big-btn" onclick="flipCard('guess')">🎲 حدس زدم · <span class="de" dir="ltr">Geraten</span></button>
      `}
    </div>
  </section>`;
}
function flipCard(confidence="unsure"){
  cardSession.confidence=confidence;
  cardSession.shown=true;renderCard();
}
function gradeCard(g){
  const c=cardSession.cards[cardSession.index];
  const scheduled=scheduleSrs(c.id,g);
  state.calibration=state.calibration||{sure:{n:0,ok:0},unsure:{n:0,ok:0},guess:{n:0,ok:0}};
  const cal=state.calibration[cardSession.confidence||"unsure"];
  if(cal){cal.n++;if(g===2)cal.ok++;}
  if(g===2)state.xp+=8+(scheduled?.level||0)*2; /* mastery XP grows with interval */
  else if(g===1)state.xp+=3;
  record("cards",g===2,g===0?{id:c.id,category:c.category||"cards",promptFa:c.frontFa,promptDe:c.frontDe,answerText:c.back}:null,g===0?t("unknown"):"",{skipSrs:true});
  if(g===0){
    /* successive relearning inside the same session */
    const retry={...c,retry:true};
    cardSession.cards.splice(Math.min(cardSession.cards.length,cardSession.index+5),0,retry);
  }
  cardSession.index++;cardSession.shown=false;cardSession.confidence=null;renderCard();
}

/* ---------- Sentence builder ---------- */
let sentenceCount=0;
function renderSentence(){
  const item=SENTENCES[Math.floor(Math.random()*SENTENCES.length)];
  const words=item.de.replace(/[.]$/,"").split(" ");
  sentenceCount++;
  sentenceSession={item,words,chosen:[],pool:shuffle(words.map((w,i)=>({w,i}))),count:sentenceCount,checked:false};
  drawSentence();
}
function drawSentence(feedback=""){
  const s=sentenceSession;
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">🧩 ${t("sentence")}</span><h2>${lang==="fa"?"جمله آلمانی را بساز":"Baue den deutschen Satz"}</h2></div></div>
    ${questionProgress(1,1)}
    <p class="small">🎯 ${lang==="fa"?"تمرین":"Übung"} ${s.count||1} · ${lang==="fa"?"فقط همین یک جمله":"Nur dieser eine Satz"}</p>
    ${questionVisual({category:"grammar",promptFa:s.item.fa,promptDe:s.item.de,keywords:s.item.de})}
    ${bilingualQuestion(`جمله آلمانیِ این معنی را بساز: ${s.item.fa}`,"Baue den deutschen Satz zu dieser Bedeutung. Ordne die Wörter in der richtigen Reihenfolge.")}
    <div class="answer-line de" dir="ltr">${s.chosen.length?esc(s.chosen.map(x=>x.w).join(" ")):"…"}</div>
    <div class="chips" dir="ltr">${s.pool.map((x,i)=>`<button class="chip ${s.chosen.includes(x)?"used":""}" onclick="pickWord(${i})">${esc(x.w)}</button>`).join("")}</div>
    <div class="actions">
      <button class="ghost-btn big-btn" onclick="undoWord()">↩</button>
      <button class="gold-btn big-btn" onclick="checkSentence()">${t("check")}</button>
      <button class="ghost-btn big-btn" onclick="renderSentence()">${s.checked?(lang==="fa"?"سؤال بعدی":"Nächste Frage"):(lang==="fa"?"رد کردن":"Überspringen")} →</button>
    </div>
    ${feedback}
  </section>`;
}
function pickWord(i){const x=sentenceSession.pool[i];if(!sentenceSession.chosen.includes(x))sentenceSession.chosen.push(x);drawSentence();}
function undoWord(){sentenceSession.chosen.pop();drawSentence();}
function checkSentence(){
  const s=sentenceSession;if(s.checked)return;s.checked=true;
  const built=s.chosen.map(x=>x.w).join(" ")+".", ok=built===s.item.de;
  record("sentence",ok,{id:s.item.id,promptFa:`جمله آلمانیِ این معنی را بساز: ${s.item.fa}`,promptDe:"Baue den deutschen Satz zu dieser Bedeutung.",answerText:s.item.de},built);
  drawSentence(`<div class="feedback ${ok?"good":"bad"} answer-feedback" aria-live="polite">
    <h4>${ok?"✅ "+(lang==="fa"?"درست است! آفرین":"Richtig! Stark"):"❌ "+(lang==="fa"?"اشتباه شد؛ جمله درست سبز است":"Falsch; der richtige Satz ist grün")}</h4>
    <div class="sentence de" dir="ltr">🇩🇪 ${esc(s.item.de)}</div><p>🇮🇷 ${esc(s.item.fa)}</p>
    <div class="answer-explain"><p dir="rtl" lang="fa">🇮🇷 ترتیب کلمات را مثل تصویر به یاد بسپار: اول فاعل، بعد فعل، بعد بقیه جمله.</p>
    <p class="de" dir="ltr" lang="de">🇩🇪 Merke dir die Reihenfolge wie ein Bild: Subjekt, Verb, dann der Rest des Satzes.</p></div>
    <div class="actions quiz-next-actions"><button class="gold-btn big-btn quiz-next-btn" onclick="renderSentence()">${lang==="fa"?"سؤال بعدی":"Nächste Frage"} →</button></div></div>`);
}

/* ---------- Konzept builder ---------- */
function renderKonzept(){
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">🏰 ${t("konzept")}</span><h2>Sicherheitskonzept</h2></div></div>
    ${bilingualQuestion("برای یک محل، طرح امنیتی را با شش مرحله زیر به آلمانی بنویس.","Erstelle ein Sicherheitskonzept für ein Objekt in den folgenden sechs Schritten.")}
    <div class="formula" dir="ltr">${KONZEPT_STEPS.map(s=>`<span>${s[0]}</span>`).join("<b>→</b>")}</div>
    <label>${lang==="fa"?"موضوع طرح":"Objekt / Thema"}</label>
    <input id="konzeptTopic" type="text" placeholder="z. B. Flüchtlingsunterkunft, Lager, Bürogebäude">
    ${KONZEPT_STEPS.map((s,i)=>`
      <label>${i+1}. <span class="de">${s[0]}</span> — ${s[1]}</label>
      <p class="small">${esc(s[2])}</p>
      <textarea id="konzept-${i}" placeholder="${esc(s[3])}"></textarea>`).join("")}
    <div class="actions"><button class="gold-btn big-btn" onclick="buildKonzept()">${t("build")}</button></div>
    <div id="konzeptOut"></div>
  </section>`;
}
function buildKonzept(){
  const topic=$("#konzeptTopic").value.trim()||"Sicherheitsobjekt";
  let score=0; const lines=[`Sicherheitskonzept: ${topic}`,""];
  KONZEPT_STEPS.forEach((s,i)=>{
    const v=$(`#konzept-${i}`).value.trim();
    if(v.length>=25)score+=2; else if(v.length>=8)score+=1;
    lines.push(`${i+1}. ${s[0]}`,v||s[3],"");
  });
  const pct=Math.round(score/(KONZEPT_STEPS.length*2)*100);
  record("konzept",pct>=60,{id:"konzept",promptFa:"طرح امنیتی را با شش مرحله بنویس.",promptDe:"Erstelle ein Sicherheitskonzept in sechs Schritten.",answerText:"Ausgangslage → Schutzziele → Gefährdungen → Maßnahmen → Ablauf → Kontrolle"},pct+"%");
  $("#konzeptOut").innerHTML=`
    <div class="feedback ${pct>=60?"good":"bad"}"><h4>${t("score")}: ${pct}%</h4>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <textarea id="konzeptText" class="de" dir="ltr" style="min-height:320px">${esc(lines.join("\n"))}</textarea>
    <div class="actions"><button class="gold-btn big-btn" onclick="copyText('konzeptText')">${t("copy")}</button></div></div>`;
}
function copyText(id){const el=document.getElementById(id);el.select();navigator.clipboard?.writeText(el.value);}

/* ---------- Kundengespräch ---------- */
function renderKunde(){
  const germanPrompts=[
    "Kunde: Warum brauchen wir einen Nachtdienst?",
    "Kunde: Reicht eine Kamera nicht aus?",
    "Kunde: Der Preis ist zu hoch.",
    "Kunde: Was machen Sie bei einem Vorfall?",
    "Kunde: Woher weiß ich, dass die Kontrollgänge stattfinden?"
  ];
  const questions=KUNDE_STEPS.map((k,i)=>{
    const wrong=sample(KUNDE_STEPS.map((x,j)=>({id:"kunde-"+j,fa:x[1],de:x[2]})),3,"kunde-"+i).map(x=>opt(x.fa,x.de));
    return mc("kunde-"+i,k[0],germanPrompts[i],opt(k[1],k[2]),wrong,"فرمول مشتری: نیاز، طرح، فایده، پاسخ به اعتراض، جمع‌بندی.","Bedarf, Konzept, Nutzen, Einwand, Abschluss.","Kundengespräch, Nutzen, Sicherheit",k[2]);
  });
  startQuiz("kunde",shuffle(questions));
}

/* ---------- Mistakes ---------- */
function renderMistakes(){
  if(!state.mistakes.length){
    $("#view").innerHTML=`<section class="hero glass center"><h2>🏆 ${lang==="fa"?"هنوز اشتباهی ثبت نشده":"Noch keine Fehler gespeichert"}</h2><p>${lang==="fa"?"یک تمرین شروع کن؛ اشتباه‌ها اینجا جمع می‌شوند تا قوی شوی.":"Starte ein Training. Fehler erscheinen hier zum Wiederholen."}</p><button class="gold-btn big-btn" onclick="go('daily')">${t("daily")}</button></section>`;
    return;
  }
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">📓 ${t("mistakes")}</span><h2>${state.mistakes.length}</h2></div>
    <button class="gold-btn big-btn" onclick="go('daily')">${t("again")}</button></div>
    <div class="list">${state.mistakes.map(m=>`
      <article class="mistake"><div class="badge">${esc(t(m.mode)||m.mode)}</div>
      ${bilingualQuestion(m.prompt,m.promptDe||"")}
      <p><b>${t("answer")}:</b> <span class="de">${esc(m.answer)}</span></p>
      ${m.chosen?`<p class="small">❌ ${esc(m.chosen)}</p>`:""}</article>`).join("")}</div>
  </section>`;
}


/* ---------- German writing: story missions, exam flow, FA-DE learning ---------- */
const WRITING_LEARNING={
"write-notwehr":{vocab:[["der Angriff","حمله"],["gegenwärtig","فعلی، همین حالا"],["rechtswidrig","غیرقانونی"],["Abstand halten","فاصله گرفتن"]],grammar:"Ich handle in Notwehr. فعل دوم جمله است: Ich + handle. بعد از nach می‌آید Dativ: nach §32 StGB."},
"write-hausfriedensbruch":{vocab:[["ohne Erlaubnis","بدون اجازه"],["trotz Aufforderung","با وجود تذکر"],["das Hausrecht","حق صاحب ملک"],["verlassen","ترک کردن"]],grammar:"trotz + Genitiv: trotz Aufforderung. فعل جدا شدنی: auffordern → ich fordere ... auf."},
"write-raub":{vocab:[["die Drohung","تهدید"],["wegnehmen","گرفتن و بردن"],["die Fluchtrichtung","مسیر فرار"],["Eigenschutz","حفاظت از خود"]],grammar:"weil فعل را آخر می‌برد: ..., weil der Täter Geld wegnimmt."},
"write-feuer":{vocab:[["der Rauch","دود"],["evakuieren","تخلیه کردن"],["der Aufzug","آسانسور"],["einweisen","راهنمایی کردن"]],grammar:"keinen Aufzug: مفعول مذکر در Akkusativ می‌شود keinen."},
"write-erste-hilfe":{vocab:[["bewusstlos","بیهوش"],["die Atmung","تنفس"],["stabile Seitenlage","وضعیت پهلو"],["überwachen","کنترل کردن"]],grammar:"atmet aber normal: aber یعنی اما و فعل بعد از فاعل می‌آید."},
"write-tasche":{vocab:[["verdächtig","مشکوک"],["berühren","دست زدن"],["absperren","بستن محدوده"],["entfernen","دور کردن"]],grammar:"Ich berühre ... nicht. nicht معمولاً بعد از مفعول و برای نفی کل جمله می‌آید."},
"write-durchsuchung":{vocab:[["die Einwilligung","رضایت"],["die Durchsuchung","بازرسی"],["die Befugnisse","اختیارات"],["verweigern","منع کردن"]],grammar:"nur mit Einwilligung: mit همیشه Dativ می‌خواهد."},
"write-kind":{vocab:[["schuldunfähig","بدون مسئولیت کیفری"],["das Jugendamt","اداره جوانان"],["ruhig bleiben","آرام ماندن"],["informieren","خبر کردن"]],grammar:"unter 14 Jahren: بعد از unter برای سن، Jahren جمع و Dativ است."},
"write-besitzwehr":{vocab:[["der Besitz","تصرف"],["sofort","فوری"],["zurücknehmen","پس گرفتن"],["verhältnismäßig","متناسب"]],grammar:"zurücknehmen فعل جدا شدنی است: ich nehme die Tasche zurück."},
"write-notstand":{vocab:[["die Gefahr","خطر"],["retten","نجات دادن"],["wichtiger als","مهم‌تر از"],["gerechtfertigt","موجه"]],grammar:"wichtiger als یعنی مهم‌تر از؛ برای مقایسه از als استفاده می‌شود."},
"write-kunde":{vocab:[["dokumentieren","ثبت کردن"],["sofort reagieren","فوراً واکنش نشان دادن"],["der Schaden","خسارت"],["Schritt für Schritt","قدم‌به‌قدم"]],grammar:"kann + مصدر آخر جمله: Personal kann sofort reagieren."},
"write-konzept":{vocab:[["die Ausgangslage","وضعیت موجود"],["die Schutzziele","هدف‌های حفاظت"],["die Gefährdungen","خطرها"],["die Maßnahmen","اقدام‌ها"]],grammar:"ترتیب طرح را حفظ کن: Ausgangslage → Schutzziele → Gefährdungen → Maßnahmen → Ablauf → Kontrolle."},
"write-festnahme":{vocab:[["frische Tat","جرم تازه"],["die Fluchtgefahr","خطر فرار"],["unbekannt","نامعلوم"],["festhalten","نگه داشتن"]],grammar:"festhalten جدا شدنی است: ich halte ihn fest."},
"write-hausrecht":{vocab:[["das Hausrecht","حق صاحب ملک"],["den Zutritt verweigern","اجازه ورود ندادن"],["deeskalieren","کم‌کردن تنش"],["bei Gefahr","هنگام خطر"]],grammar:"Aufgrund des Hausrechts: aufgrund + Genitiv."},
"write-situation-deeskalation":{vocab:[["die Menschenmenge","جمعیت"],["trennen","جدا کردن"],["die Verletzungsgefahr","خطر آسیب"],["das Wachbuch","دفتر نگهبانی"]],grammar:"zuerst, dann, danach: ترتیب اقدام را نشان می‌دهد و فعل دوم جمله می‌ماند."},
"write-situation-handover":{vocab:[["die Ablösung","همکار شیفت بعد"],["der Mangel","خرابی/نقص"],["die Übergabe","تحویل"],["die Unterschrift","امضا"]],grammar:"ohne + Akkusativ: ohne Übergabe. با lassen: bestätigen lassen یعنی تأیید گرفتن."},
"write-recht-34a":{vocab:[["die Sachkundeprüfung","امتحان تخصصی §34a"],["die Befugnisse","اختیارات"],["die Jedermannsrechte","حقوق عمومی همه"],["das Bußgeld","جریمه اداری"]],grammar:"nur mit Einwilligung: mit + Dativ. keine Polizeibefugnisse یعنی اختیارات پلیس ندارد."},
"write-recht-video-datenschutz":{vocab:[["personenbezogene Daten","داده‌های شخصی"],["die Zweckbindung","محدودیت هدف"],["die Weitergabe","انتقال به دیگری"],["Berechtigte","افراد مجاز"]],grammar:"unterliegen + Dativ: unterliegen dem Datenschutz."},
"write-konzept-risikomatrix":{vocab:[["die Eintrittswahrscheinlichkeit","احتمال وقوع"],["das Schadensausmaß","شدت خسارت"],["der Risikowert","مقدار ریسک"],["das Restrisiko","ریسک باقی‌مانده"]],grammar:"Risikowert = Wahrscheinlichkeit × Schadensausmaß. در آلمانی: 4 mal 5 gleich 20."},
"write-konzept-personal-247":{vocab:[["rund um die Uhr","شبانه‌روزی"],["die Vollzeitkraft","نیروی تمام‌وقت"],["rechnerisch","از نظر محاسبه"],["realistisch","واقع‌بینانه"]],grammar:"geteilt durch یعنی تقسیم بر: 168 geteilt durch 40 gleich 4,2."},
"write-konzept-top":{vocab:[["technisch","فنی"],["organisatorisch","سازمانی"],["persönlich","شخصی"],["die PSA","تجهیزات حفاظت فردی"]],grammar:"TOP = Technisch → Organisatorisch → Persönlich؛ اول خطر را از منبع کم کن."},
"write-konzept-angebot-kosten":{vocab:[["der Stundensatz","نرخ ساعتی"],["die Zuschläge","اضافه‌پرداخت‌ها"],["die Gemeinkosten","هزینه‌های عمومی"],["netto / brutto","خالص / ناخالص"]],grammar:"mit 19 Prozent Mehrwertsteuer: mit + Dativ. netto بدون مالیات، brutto با مالیات."},
"write-wiso-brutto-netto":{vocab:[["die Abzüge","کسورات"],["die Lohnsteuer","مالیات حقوق"],["ausgezahlt","پرداخت‌شده"],["die Sozialversicherung","بیمه اجتماعی"]],grammar:"Brutto vor Abzügen, Netto nach Abzügen: قبل و بعد از کسر."},
"write-wiso-arbeitsvertrag":{vocab:[["die Probezeit","دوره آزمایشی"],["die Kündigungsfrist","مهلت اخراج"],["der Betriebsrat","شورای کارکنان"],["der Tarifvertrag","قرارداد جمعی"]],grammar:"schriftlich یعنی کتبی؛ Kündigung muss schriftlich erfolgen."},
"write-kunde-angebot":{vocab:[["der Bedarf","نیاز"],["der Einwand","اعتراض مشتری"],["der Nutzen","فایده"],["der Abschluss","بستن قرارداد/پایان فروش"]],grammar:"فرمول مشتری: Begrüßung → Bedarf → Konzept → Nutzen → Einwand → Abschluss."}

};
const WRITING_STORIES=[
"🌙 شیفت شب شروع شده؛ تو سرپرست شیفتی و تیم به تصمیم درست تو نگاه می‌کند.",
"🏰 درِ ورودی آرام است، اما یک اتفاق کوچک می‌تواند کل شب را عوض کند.",
"♛ مأموریت تو: هم آدم‌ها را امن نگه دار، هم جمله آلمانی‌ات را مثل حرفه‌ای‌ها بنویس.",
"🔥 آژیر ذهنی روشن است؛ قهرمان داستان کسی است که آرام، قانونی و دقیق عمل می‌کند.",
"🛡️ این فصل از داستان توست؛ هر جمله درست، یک سپر طلایی برای آزمون است."
];
function normalizeDe(x){return String(x||"").toLowerCase().replace(/ß/g,"ss").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/[^a-z0-9§ ]+/g," ").replace(/\s+/g," ").trim();}
function examAreaBadge(task){return task&&task.areaDe?`<span class="badge">🏛️ ${esc(task.areaFa)} · <span class="de" dir="ltr">${esc(task.areaDe)}</span> · ${task.examMinutes} Min. / ${task.examWeight}%</span>`:"";}
function writingBadge(){
  const scores=Object.values((state.writing&&state.writing.scores)||{});
  const passed=scores.filter(x=>x>=60).length, gold=scores.filter(x=>x>=90).length;
  if(gold>=5)return "👑 استاد جمله‌های طلایی";
  if(passed>=10)return "🥇 نگهبان طلایی";
  if(passed>=5)return "🥈 نگهبان نقره‌ای";
  if(passed>=1)return "🥉 اولین مأموریت انجام شد";
  return "🌱 قهرمان در حال ساخته‌شدن";
}
function renderWritingHome(){
  clearInterval(writingTimer);
  const w=state.writing||{attempts:0,best:0};
  $("#view").innerHTML=`
  <section class="hero glass">
    <div class="badge">✍️ Deutsch schreiben / تایپ آلمانی</div>
    <h2>♛ مأموریت داستانی: آلمانی بنویس، یاد بگیر، برنده شو</h2>
    <p>سؤال را فارسی و آلمانی می‌بینی. اول خودت جواب را آلمانی تایپ می‌کنی؛ جواب درست فقط بعد از تحویل، زیر سؤال می‌آید. بعد معنی فارسی، لغت‌ها و نکته گرامری را یاد می‌گیری.</p>
    <div class="stats writing-stats">
      <div class="stat glass"><strong>${w.attempts||0}</strong><span>تلاش نوشتن</span></div>
      <div class="stat glass"><strong>${w.best||0}%</strong><span>بهترین نمره</span></div>
      <div class="stat glass"><strong>${writingBadge()}</strong><span>نشان تو</span></div>
    </div>
    <div class="actions">
      <button class="gold-btn big-btn" onclick="startWriting(false)">🎬 شروع مأموریت داستانی</button>
      <button class="ghost-btn big-btn" onclick="startWriting(true)">✍️⏱️ امتحان کتبی زمان‌دار / Schriftliche Prüfung — ۴ سؤال / ۶۰ دقیقه</button>
    </div>
  </section>
  <section class="panel glass" style="margin:18px 0">
    <h3>🏛️ پنج حوزه رسمی امتحان IHK · <span class="de" dir="ltr">Prüfungsbereiche</span></h3>
    <p class="small">سؤال‌ها اورجینال و به سبک امتحان‌اند، نه کپی سؤال‌های سال‌های قبل. گفت‌وگوی مشتری در اصل شفاهی است و اینجا برای آماده‌سازی کتبی تمرین می‌شود.</p>
    <div class="grid">${EXAM_AREAS.map(a=>`<article class="card mode-card"><h3>${esc(a.fa)}</h3><p class="de" dir="ltr">${esc(a.de)}</p><div class="small">⏱️ ${a.minutes} دقیقه · ${a.weight}% · ${WRITING_TASKS.filter(x=>x.area===a.id).length} سؤال کتبی</div></article>`).join("")}</div>
  </section>
  <section class="grid">${WRITING_TASKS.map((x,i)=>`
    <article class="card mode-card"><div class="mode-icon">${i%3===0?"🌙":i%3===1?"🛡️":"♛"}</div>
    <h3>${esc(x.titleFa)}</h3><p class="de" dir="ltr">${esc(x.titleDe)}</p>${examAreaBadge(x)}
    <div class="small">بهترین نمره: ${((state.writing||{}).scores||{})[x.id]||0}%</div>
    <button class="gold-btn big-btn" onclick="startWriting(false,${i})">شروع فصل ${i+1}</button></article>`).join("")}
  </section>`;
}
function startWriting(exam=false,index=null){
  const tasks=exam?shuffle(EXAM_AREAS).slice(0,4).map(a=>shuffle(WRITING_TASKS.filter(x=>x.area===a.id))[0]).filter(Boolean):[WRITING_TASKS[index??Math.floor(Math.random()*WRITING_TASKS.length)]];
  writingSession={exam,tasks,index:0,results:[],left:exam?60*60:10*60,hint:false,choice:null,combo:0,submitted:false};
  if(exam)renderWrittenExam();else renderWritingTask();
  clearInterval(writingTimer);
  writingTimer=setInterval(()=>{if(!writingSession)return;writingSession.left--;const el=$("#writingTimer");if(el)el.textContent=formatTime(Math.max(0,writingSession.left));if(writingSession.left<=0){clearInterval(writingTimer);if(writingSession.exam)submitWrittenExam(true);else submitWriting(true);}},1000);
}
/* Timed written exam: all 4 answers first, correction only after submitting all */
function renderWrittenExam(){
  const s=writingSession;
  $("#view").innerHTML=`
  <section class="panel glass writing-panel">
    <div class="mode-head"><div><span class="badge">✍️⏱️ امتحان کتبی زمان‌دار / <span class="de" dir="ltr">Schriftliche Prüfung</span></span>
    <h2>${s.section?esc(lang==="fa"?s.section.fa:s.section.de)+" · "+s.section.minutes+" Min. / "+s.section.weight+"%":(lang==="fa"?s.tasks.length+" سؤال داستانی؛ همه جواب‌ها را آلمانی بنویس":s.tasks.length+" Story-Fragen; alle Antworten auf Deutsch schreiben")}</h2></div>
    <div class="timer" id="writingTimer">${formatTime(s.left)}</div></div>
    <div class="story-box">🎯 ${lang==="fa"?"مثل امتحان کتبی واقعی: جواب نمونه و کلمات کلیدی تا قبل از تحویل دیده نمی‌شوند. هر جواب حداقل ۲۵ کلمه و ۳ جمله باشد. وقتی همه جواب‌ها آماده شد، همه را با هم تحویل بده؛ اگر وقت تمام شود، خودکار تحویل داده می‌شود.":"Wie in der echten schriftlichen Prüfung: Musterantworten und Schlüsselwörter bleiben bis zur Abgabe versteckt. Jede Antwort: mindestens 25 Wörter und 3 Sätze. Gib alle Antworten zusammen ab; bei Zeitende erfolgt die Abgabe automatisch."}</div>
    ${s.tasks.map((task,i)=>`
    <article class="card" style="margin-top:16px">
      <span class="badge">${lang==="fa"?"سؤال":"Frage"} ${i+1} ${lang==="fa"?"از":"von"} ${s.tasks.length}</span> ${examAreaBadge(task)}
      <h3>${esc(task.titleFa)} · <span class="de" dir="ltr">${esc(task.titleDe)}</span></h3>
      <h4>🇮🇷 سؤال امتحانی · <span class="de" dir="ltr" lang="de">🇩🇪 Prüfungsfrage</span></h4>
      ${bilingualQuestion(task.scenarioFa,task.scenarioDe)}
      <label for="examAnswer${i}">✍️ ${lang==="fa"?"جواب کتبی تو به آلمانی":"Deine schriftliche Antwort auf Deutsch"}</label>
      <textarea id="examAnswer${i}" class="de writing-answer" dir="ltr" lang="de" placeholder="Schreiben Sie Ihre Antwort auf Deutsch ..." oninput="updateExamWordCount(${i})"></textarea>
      <div class="writing-meta"><span id="examWordCount${i}">0 Wörter / ۰ کلمه</span><span>${lang==="fa"?"هدف: حداقل ۲۵ کلمه و ۳ جمله":"Ziel: mindestens 25 Wörter und 3 Sätze"}</span></div>
    </article>`).join("")}
    <div class="actions" style="margin-top:18px">
      <button class="gold-btn big-btn" onclick="submitWrittenExam()">📨 ${lang==="fa"?"تحویل همه جواب‌ها و تصحیح":"Alle Antworten abgeben und korrigieren"}</button>
      <button class="ghost-btn big-btn" onclick="go('exam')">${lang==="fa"?"بازگشت به شبیه‌ساز امتحان":"Zurück zum Prüfungssimulator"}</button>
    </div>
    <div id="writingCorrection"></div>
  </section>`;
  setTimeout(()=>$("#examAnswer0")?.focus(),50);
}
function updateExamWordCount(i){
  const v=($("#examAnswer"+i)?.value||"").trim();const n=v?v.split(/\s+/).length:0;
  const el=$("#examWordCount"+i);if(el)el.textContent=`${n} Wörter / ${n} کلمه`;
}
function submitWrittenExam(timeout=false){
  const s=writingSession;if(!s||s.submitted)return;s.submitted=true;
  clearInterval(writingTimer);
  s.hint=false;s.choice=null;
  state.writing=state.writing||{attempts:0,best:0,last:0,scores:{}};
  s.results=s.tasks.map((task,i)=>{
    const text=$("#examAnswer"+i)?.value||"";
    const ev=evaluateWriting(text,task),ok=ev.score>=60;
    state.writing.attempts++;state.writing.last=ev.score;state.writing.best=Math.max(state.writing.best||0,ev.score);
    state.writing.scores[task.id]=Math.max(state.writing.scores[task.id]||0,ev.score);
    state.xp+=Math.round(ev.score/5);
    record("writing",ok,{id:task.id,promptFa:task.scenarioFa,promptDe:task.scenarioDe,answerText:task.model},text.slice(0,240));
    return {task,text,ev,score:ev.score,ok};
  });
  const avg=Math.round(s.results.reduce((a,x)=>a+x.score,0)/Math.max(1,s.results.length));
  if(avg>=80)state.xp+=100;else if(avg>=60)state.xp+=50;
  /* IHK scoring: each area out of 100 points, with grade; section mock stored as best result */
  const areaPoints={};
  s.results.forEach(r=>{const id=r.task.area||"situation";(areaPoints[id]=areaPoints[id]||[]).push(r.score);});
  Object.keys(areaPoints).forEach(id=>{areaPoints[id]=Math.round(areaPoints[id].reduce((a,x)=>a+x,0)/areaPoints[id].length);saveIhkMock(id,areaPoints[id]);});
  s.areaPoints=areaPoints;
  s.certificate=fullMockCertificate()||(s.section&&avg>=50?issueCertificate({type:"mock",sectionId:s.section.id,sectionFa:s.section.fa,sectionDe:s.section.de,score:avg}):null);
  saveState();
  $("#view").innerHTML=`
  <section class="hero glass center">
    <div class="badge">✍️⏱️ امتحان کتبی زمان‌دار / <span class="de" dir="ltr">Schriftliche Prüfung</span>${timeout?" · ⏱️ "+(lang==="fa"?"وقت تمام شد":"Zeit um"):""}</div>
    <h2>${avg} / 100</h2>
    <p><b>📐 ${ihkGradeLabel(avg)}</b>${s.section?` · Teil ${s.section.teil} · ${s.section.minutes} Min. · ${lang==="fa"?"وزن":"Gewichtung"} ${s.section.weight}% · ${lang==="fa"?"سهم در نتیجه کلی":"Anteil am Gesamtergebnis"}: ${(avg*s.section.weight/100).toFixed(1)}`:""}</p>
    ${Object.keys(s.areaPoints||{}).length?`<div class="table-wrap"><table class="stats-table"><thead><tr><th>${lang==="fa"?"حوزه امتحان":"Prüfungsbereich"}</th><th>${lang==="fa"?"نمره از ۱۰۰":"Punkte / 100"}</th><th>${lang==="fa"?"وزن":"Gewicht"}</th><th>${lang==="fa"?"سهم وزن‌دار":"Gewichteter Anteil"}</th><th>${lang==="fa"?"نمره آلمانی":"Note"}</th></tr></thead><tbody>${Object.keys(s.areaPoints).map(id=>{const a=EXAM_AREAS.find(x=>x.id===id)||{fa:id,de:id,weight:0,teil:""};const pts=s.areaPoints[id];return `<tr><td>${esc(lang==="fa"?a.fa:a.de)} <span class="small">(Teil ${a.teil})</span></td><td><b>${pts}</b></td><td>${a.weight}%</td><td>${(pts*a.weight/100).toFixed(1)}</td><td>${ihkGrade(pts).grade} · ${esc(lang==="fa"?ihkGrade(pts).fa:ihkGrade(pts).de)}</td></tr>`;}).join("")}</tbody></table></div>
    <p class="small">${lang==="fa"?"نتیجه کلی کامل وقتی حساب می‌شود که هر پنج حوزه امتحان آزمایشی داشته باشند؛ در صفحه استاندارد IHK نتیجه وزن‌دار و قانون قبولی را ببین.":"Das vollständige Gesamtergebnis entsteht, wenn alle fünf Bereiche eine Probeprüfung haben; gewichtetes Ergebnis und Bestehensregeln stehen auf der IHK-Standard-Seite."}</p>
    <div class="actions center-actions"><button class="gold-btn big-btn" onclick="go('ihk')">📐 ${t("ihk")}</button>${certificateButton(s.certificate)}</div>`:""}
    <p>${avg>=80?"👑 "+(lang==="fa"?"عالی! این سطح، سطح قبولی قدرتمند در امتحان کتبی است.":"Stark! Das ist ein sicheres Bestehensniveau in der schriftlichen Prüfung."):avg>=60?"🛡️ "+(lang==="fa"?"امتحان کتبی را رد کردی؛ حالا نکته‌های جاافتاده را تکرار کن تا طلایی شوی.":"Schriftliche Prüfung bestanden; wiederhole jetzt die fehlenden Punkte."):lang==="fa"?"🌱 هنوز قبول نیست، ولی نقشه راه روشن است: جواب‌های نمونه و لغت‌ها را یاد بگیر و دوباره امتحان بده.":"🌱 Noch nicht bestanden, aber der Weg ist klar: Musterantworten und Wörter lernen und erneut versuchen."}</p>
    <div class="progress"><i style="width:${avg}%;display:block;height:100%;background:linear-gradient(90deg,#b8860b,#ffd700);border-radius:99px"></i></div>
  </section>
  ${s.results.map((r,i)=>{const learn=WRITING_LEARNING[r.task.id]||{vocab:[],grammar:""};return `
  <section class="panel glass writing-panel" style="margin-top:16px">
    <span class="badge">${lang==="fa"?"سؤال":"Frage"} ${i+1} · ${r.score}/100 · ${lang==="fa"?"نمره":"Note"} ${ihkGrade(r.score).grade} ${r.ok?"✅":"❌"}</span>
    <h3>${esc(r.task.titleFa)} · <span class="de" dir="ltr">${esc(r.task.titleDe)}</span></h3>
    ${bilingualQuestion(r.task.scenarioFa,r.task.scenarioDe)}
    <h4>✍️ ${lang==="fa"?"جواب کتبی تو":"Deine schriftliche Antwort"} (${r.ev.words} ${lang==="fa"?"کلمه":"Wörter"} · ${r.ev.sentences} ${lang==="fa"?"جمله":"Sätze"})</h4>
    <div class="sentence de" dir="ltr">${esc(r.text)||"—"}</div>
    <h4>✅ ${lang==="fa"?"کلمات/نکته‌های درست":"Richtige Schlüsselwörter/Punkte"}</h4>
    <div class="keywords" dir="ltr">${r.ev.checks.filter(x=>x.ok).map(x=>`<span class="kw-ok">✓ ${esc(x.label)}</span>`).join("")||"<span>—</span>"}</div>
    <h4>❌ ${lang==="fa"?"کلمات/نکته‌های جاافتاده":"Fehlende Schlüsselwörter/Punkte"}</h4>
    <div class="keywords" dir="ltr">${r.ev.checks.filter(x=>!x.ok).map(x=>`<span class="kw-miss">✗ ${esc(x.label)}</span>`).join("")||"<span>"+(lang==="fa"?"هیچ‌کدام؛ کامل بود 🎉":"Keine; vollständig 🎉")+"</span>"}</div>
    ${writingHints(r.text,r.task).length?`<h4>✏️ ${lang==="fa"?"اصلاح نگارش و گرامر":"Rechtschreibung und Grammatik"}</h4><ul>${writingHints(r.text,r.task).map(h=>`<li>${esc(h)}</li>`).join("")}</ul>`:""}
    <h4>🇩🇪 ${lang==="fa"?"جواب درست نمونه":"Musterantwort"}</h4>
    <div class="sentence de" dir="ltr">${esc(r.task.model)}</div>
    <h4>🇮🇷 ${lang==="fa"?"معنی فارسی جواب نمونه":"Persische Bedeutung der Musterantwort"}</h4><p>${esc(r.task.modelFa)}</p>
    <h4>📚 ${lang==="fa"?"لغت‌های طلایی":"Goldene Wörter"}</h4>
    <div class="vocab-grid">${learn.vocab.map(v=>`<div class="vocab"><b class="de" dir="ltr">${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join("")}</div>
    <h4>🧩 ${lang==="fa"?"نکته گرامری":"Grammatik-Tipp"}</h4><p>${esc(learn.grammar)}</p>
  </section>`;}).join("")}
  <section class="panel glass center" style="margin-top:16px">
    <div class="actions center-actions">
      <button class="gold-btn big-btn" onclick="startWriting(true)">↺ ${lang==="fa"?"دوباره امتحان کتبی زمان‌دار":"Schriftliche Prüfung erneut"}</button>
      <button class="ghost-btn big-btn" onclick="go('exam')">⏱️ ${lang==="fa"?"شبیه‌ساز امتحان":"Prüfungssimulator"}</button>
      <button class="ghost-btn big-btn" onclick="go('dashboard')">♛ ${lang==="fa"?"داشبورد":"Dashboard"}</button>
    </div>
  </section>`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderWritingTask(){
  const s=writingSession,task=s.tasks[s.index];
  s.hint=false;s.choice=null;s.submitted=false;
  const story=WRITING_STORIES[(s.index+task.id.length)%WRITING_STORIES.length];
  const choices=shuffle([
    {ok:true,textFa:"آرام، قانونی، فاصله و کمک و ثبت",textDe:"Ruhig und rechtlich handeln, Abstand halten, Hilfe alarmieren und dokumentieren"},
    {ok:false,textFa:"زور زیاد و دعوا برای نشان‌دادن قدرت",textDe:"Viel Gewalt und Streit, um Stärke zu zeigen"},
    {ok:false,textFa:"هیچ کاری نکنم تا خودش تمام شود",textDe:"Nichts tun und warten, bis es von selbst endet"}
  ]);
  s.choices=choices;
  $("#view").innerHTML=`
  <section class="panel glass writing-panel">
    <div class="mode-head"><div><span class="badge">${s.exam?"👑 Boss Challenge":"🎬 فصل داستانی"} ${s.index+1} از ${s.tasks.length}</span>
    <h2>${esc(task.titleFa)} · <span class="de" dir="ltr">${esc(task.titleDe)}</span></h2></div>
    <div class="timer" id="writingTimer">${formatTime(s.left)}</div></div>
    <div class="story-box"><b>${story}</b><br>🎯 هدف مأموریت: تصمیم درست بگیر، بعد توضیح آلمانی‌ات را بنویس. کمبو فعلی: <b>🔥 ${s.combo}</b> · نشان: <b>${writingBadge()}</b></div>
    <h3>🇮🇷 سؤال امتحانی · <span class="de" dir="ltr" lang="de">🇩🇪 Prüfungsfrage</span></h3>
    ${bilingualQuestion(task.scenarioFa,task.scenarioDe)}
    <h3>🎮 اول انتخاب داستانی تو چیست؟</h3>
    <div class="options">${choices.map((c,i)=>`<button type="button" class="option-btn bilingual-option" onclick="chooseWriting(${i})">${bilingualOption(opt(c.textFa,c.textDe))}</button>`).join("")}</div>
    <div id="choiceFeedback"></div>
    <label for="writingAnswer">✍️ حالا جواب را به آلمانی بنویس</label>
    <textarea id="writingAnswer" class="de writing-answer" dir="ltr" lang="de" placeholder="Schreiben Sie Ihre Antwort auf Deutsch ..." oninput="updateWordCount()"></textarea>
    <div class="writing-meta"><span id="wordCount">0 Wörter / ۰ کلمه</span><span>هدف: حداقل ۲۵ کلمه و ۳ جمله</span></div>
    <div class="actions">
      <button class="ghost-btn big-btn" onclick="showWritingHint()">💡 راهنمای کلمات کلیدی</button>
      <button class="gold-btn big-btn" onclick="submitWriting()">📨 تحویل جواب و تصحیح</button>
      <button class="ghost-btn big-btn" onclick="renderWritingHome()">فصل‌ها</button>
    </div>
    <div id="writingHint"></div>
    <div id="writingCorrection"></div>
  </section>`;
  setTimeout(()=>$("#writingAnswer")?.focus(),50);
}
function chooseWriting(i){
  const s=writingSession,c=s.choices[i];s.choice=c.ok;
  if(c.ok)s.combo++;else s.combo=0;
  $$(".option-btn").forEach((b,j)=>{b.disabled=true;if(s.choices[j].ok)b.classList.add("correct");if(j===i&&!c.ok)b.classList.add("wrong");});
  $("#choiceFeedback").innerHTML=`<div class="feedback ${c.ok?"good":"bad"}"><h4>${c.ok?"🔥 انتخاب قهرمانانه! کمبو گرفتی.":"⚠️ این انتخاب داستان را خراب می‌کند."}</h4><p>${c.ok?"حالا همین تصمیم را با جمله آلمانی ثابت کن.":"در امنیت، آرامش و قانون قدرت واقعی است. حالا جواب درست را آلمانی بنویس و جبران کن."}</p></div>`;
}
function updateWordCount(){
  const v=$("#writingAnswer").value.trim();const n=v?v.split(/\s+/).length:0;
  $("#wordCount").textContent=`${n} Wörter / ${n} کلمه`;
}
function showWritingHint(){
  const s=writingSession,task=s.tasks[s.index];s.hint=true;
  $("#writingHint").innerHTML=`<div class="feedback"><h4>💡 کلمات کلیدی آلمانی</h4><div class="keywords" dir="ltr">${esc(task.keywords).split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div><p class="small">استفاده از راهنما ۵ نمره کم می‌کند، ولی یادگیری مهم‌تر از نمره است.</p></div>`;
}
function writingHints(text,task){
  const raw=text, n=normalizeDe(text), hints=[];
  const rules=[
    [/polizei anrufen/i,"در امتحان رسمی‌تر است: die Polizei alarmieren / informieren."],
    [/abstand nehmen/i,"ترکیب درست: Abstand halten یا Abstand schaffen."],
    [/ich dokumentieren/i,"فعل باید صرف شود: Ich dokumentiere den Vorfall."],
    [/ich alarmieren/i,"فعل باید صرف شود: Ich alarmiere die Polizei."],
    [/notwehr war/i,"دفاع مشروع برای حمله فعلی است: gegenwärtiger Angriff، نه حمله تمام‌شده."],
    [/festnahme machen/i,"ترکیب درست: eine vorläufige Festnahme durchführen / den Täter festhalten."],
    [/hausrecht ich habe/i,"ترتیب درست: Ich habe Hausrecht. یا Aufgrund des Hausrechts ..."],
    [/kamera ist genug/i,"ترکیب طبیعی‌تر: Eine Kamera reicht nicht aus."],
    [/feuerwehr anrufen/i,"رسمی‌تر: die Feuerwehr unter 112 alarmieren."],
    [/ich bin sicherheit/i,"بگو: Ich bin Sicherheitskraft. یا Ich arbeite im Sicherheitsdienst."]
  ];
  rules.forEach(([re,msg])=>{if(re.test(raw))hints.push(msg);});
  if(raw && !/^[A-ZÄÖÜ]/.test(raw.trim()))hints.push("جمله آلمانی را با حرف بزرگ شروع کن.");
  if(raw && !/[.!?]\s*$/.test(raw.trim()))hints.push("آخر جواب نقطه بگذار.");
  if(!n.includes("ich"))hints.push("در جواب امتحانی از Ich استفاده کن تا اقدام خودت روشن شود.");
  return hints;
}
function evaluateWriting(text,task){
  const n=" "+normalizeDe(text)+" ";
  const stem=w=>w.replace(/(ern|en|er|es|e|t)$/,"");
  const altOk=a=>{const words=normalizeDe(a).split(" ").filter(w=>w.length>2);return n.includes(normalizeDe(a))||words.every(w=>n.includes(stem(w)));};
  const checks=task.required.map(([label,alts])=>({label,ok:alts.some(altOk)}));
  const words=text.trim()?text.trim().split(/\s+/).length:0;
  const sentences=(text.match(/[.!?]+/g)||[]).length;
  let score=Math.round(checks.filter(x=>x.ok).length/checks.length*80);
  if(words>=25)score+=10;else if(words>=15)score+=6;else if(words>=8)score+=3;
  if(sentences>=3)score+=10;else if(sentences===2)score+=6;else if(sentences===1)score+=3;
  if(writingSession.hint)score-=5;
  if(writingSession.choice)score+=5;
  return {checks,words,sentences,score:Math.max(0,Math.min(100,score))};
}
function submitWriting(timeout=false){
  const s=writingSession;if(!s||s.submitted)return;s.submitted=true;
  const task=s.tasks[s.index],text=$("#writingAnswer")?.value||"";
  const ev=evaluateWriting(text,task),ok=ev.score>=60;
  if(ok)s.combo++;else s.combo=0;
  state.writing=state.writing||{attempts:0,best:0,last:0,scores:{}};
  state.writing.attempts++;state.writing.last=ev.score;state.writing.best=Math.max(state.writing.best||0,ev.score);
  state.writing.scores[task.id]=Math.max(state.writing.scores[task.id]||0,ev.score);
  state.xp+=Math.round(ev.score/5)+(s.combo>=3?15:0);
  record("writing",ok,{id:task.id,promptFa:task.scenarioFa,promptDe:task.scenarioDe,answerText:task.model},text.slice(0,240));
  s.results.push({task,score:ev.score,text});
  const learn=WRITING_LEARNING[task.id]||{vocab:[],grammar:""};
  const praise=ev.score>=90?"👑 فوق‌العاده! این جواب بوی قبولی می‌دهد؛ هم قانون را گرفتی، هم جمله‌ات تمیز است.":
    ev.score>=75?"🔥 آفرین قهرمان! بیشتر مأموریت را درست انجام دادی؛ فقط چند کلمه کلیدی را کامل کن.":
    ev.score>=60?"🛡️ قبول شدی! داستان را نجات دادی؛ حالا جمله نمونه را بلند بخوان تا در مغزت قفل شود.":
    ev.score>=40?"🌱 شروع خوبی است؛ اشتباه‌ها دشمن نیستند، نقشه راه‌اند. لغت‌ها را یاد بگیر و دوباره بنویس.":
    "💪 اشکالی ندارد؛ هر قهرمان از فصل اول شروع می‌کند. جواب نمونه را تکه‌تکه بخوان و همین حالا دوباره تلاش کن.";
  $("#writingCorrection").innerHTML=`
  <div class="feedback ${ok?"good":"bad"} writing-correction">
    <h3>${timeout?"⏱️ وقت تمام شد · ":""}تصحیح جواب تو: ${ev.score}% ${ok?"✅":"❌"}</h3>
    <p><b>${praise}</b></p>
    <div class="progress"><i style="width:${ev.score}%"></i></div>
    <p>${ev.words} کلمه · ${ev.sentences} جمله · کمبو 🔥 ${s.combo} · نشان: ${writingBadge()}</p>
    <h4>✅ کلمات/نکته‌های درست</h4>
    <div class="keywords" dir="ltr">${ev.checks.filter(x=>x.ok).map(x=>`<span class="kw-ok">✓ ${esc(x.label)}</span>`).join("")||"<span>—</span>"}</div>
    <h4>❌ کلمات/نکته‌های جاافتاده</h4>
    <div class="keywords" dir="ltr">${ev.checks.filter(x=>!x.ok).map(x=>`<span class="kw-miss">✗ ${esc(x.label)}</span>`).join("")||"<span>هیچ‌کدام؛ کامل بود 🎉</span>"}</div>
    ${writingHints(text,task).length?`<h4>✏️ اصلاح نگارش و گرامر</h4><ul>${writingHints(text,task).map(h=>`<li>${esc(h)}</li>`).join("")}</ul>`:""}
    <h4>🇩🇪 جواب درست نمونه</h4>
    <div class="sentence de" dir="ltr">${esc(task.model)}</div>
    <h4>🇮🇷 معنی فارسی جواب نمونه</h4><p>${esc(task.modelFa)}</p>
    <h4>📚 لغت‌های طلایی این فصل</h4>
    <div class="vocab-grid">${learn.vocab.map(v=>`<div class="vocab"><b class="de" dir="ltr">${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join("")}</div>
    <h4>🧩 نکته گرامری</h4><p>${esc(learn.grammar)}</p>
    <div class="actions">
      ${s.index+1<s.tasks.length?`<button class="gold-btn big-btn" onclick="nextWriting()">فصل بعدی داستان →</button>`:
        s.exam?`<button class="gold-btn big-btn" onclick="finishWritingExam()">🏆 نتیجه Boss Challenge</button>`:
        `<button class="gold-btn big-btn" onclick="startWriting(false)">🎲 مأموریت تازه</button>`}
      <button class="ghost-btn big-btn" onclick="startWriting(false,${WRITING_TASKS.indexOf(task)})">↺ دوباره همین فصل</button>
      <button class="ghost-btn big-btn" onclick="renderWritingHome()">همه فصل‌ها</button>
    </div>
  </div>`;
  $("#writingCorrection").scrollIntoView({behavior:"smooth",block:"start"});
}
function nextWriting(){writingSession.index++;renderWritingTask();}
function finishWritingExam(){
  clearInterval(writingTimer);
  const s=writingSession,avg=Math.round(s.results.reduce((a,x)=>a+x.score,0)/Math.max(1,s.results.length));
  if(avg>=80)state.xp+=100;else if(avg>=60)state.xp+=50;saveState();
  $("#view").innerHTML=`<section class="hero glass center">
    <div class="badge">👑 Boss Challenge</div><h2>${avg}%</h2>
    <p>${avg>=80?"👑 Boss شکست خورد! این سطح، سطح قبولی قدرتمند است.":avg>=60?"🛡️ امتحان کتبی را رد کردی؛ حالا اشتباه‌ها را تکرار کن تا طلایی شوی.":"🌱 Boss هنوز زنده است، ولی تو راهش را یاد گرفتی. فصل‌ها را تمرین کن و برگرد."}</p>
    <div class="progress"><i style="width:${avg}%"></i></div>
    <div class="list">${s.results.map(r=>`<article class="mistake"><b>${esc(r.task.titleFa)}</b> · ${r.score}%<div class="sentence de" dir="ltr">${esc(r.task.model)}</div><p>${esc(r.task.modelFa)}</p></article>`).join("")}</div>
    <div class="actions center-actions"><button class="gold-btn big-btn" onclick="startWriting(true)">دوباره Boss</button>
    <button class="ghost-btn big-btn" onclick="renderWritingHome()">فصل‌های داستانی</button>
    <button class="ghost-btn big-btn" onclick="go('dashboard')">♛ داشبورد</button></div></section>`;
}

/* ---------- Language / reset / init ---------- */
function applyLang(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="fa"?"rtl":"ltr";
  $$(".lang-btn").forEach(btn=>{const active=btn.dataset.lang===lang;btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",active?"true":"false");});
  $("#appTitle").textContent="Iman Rashidi IHK Fachkraft Trainer";
  $("#appSub").textContent="Schutz & Sicherheit Academy — Deutsch / فارسی";
  $("#footerNote").textContent="Iman Rashidi IHK Fachkraft Trainer · Schutz & Sicherheit Academy — Deutsch / فارسی · "+(lang==="fa"?"یادگیری داستانی، جمله آماده آلمانی، تکرار هوشمند":"Storybasiertes Lernen, Prüfungssätze, intelligente Wiederholung");
  if(typeof updateInstallUi==="function")updateInstallUi();
  saveState(); renderNav();
}
function setLanguage(next){lang=next==="de"?"de":"fa";state.lang=lang;state.langVersion=2;applyLang();go(currentMode);}
$$(".lang-btn").forEach(btn=>btn.onclick=()=>setLanguage(btn.dataset.lang));
$("#resetBtn").onclick=()=>{if(confirm(t("reset"))){state=defaultState();state.lang=lang;state.langVersion=2;profileEditing=false;saveState();go("registration");}};
applyLang();
const certParams=new URLSearchParams(location.search);
if(certParams.get("cert"))renderCertificateVerification(certParams);else if(registrationDetails().status!=="skipped"&&!traineeReady())go("registration");else go("dashboard");

/* ---------- Flashcard memory pictures: inline SVG scene + big icon story ---------- */
const CARD_SCENES={
"Körperverletzung":["👊🩸😖","مشت + خون بینی","Faust + Nasenbluten"],
"Gefährliche Körperverletzung":["👥🏏🛡️","دو نفر + چوب + نگهبان","zwei Personen + Stock + Sicherheitskraft"],
"Schwere Körperverletzung":["👁️❌🌑","چشم + نابینایی دائمی","Auge + dauerhafte Blindheit"],
"Körperverletzung mit Todesfolge":["👊⚰️","ضربه عمدی + مرگ","Schlag + Tod"],
"Fahrlässige Körperverletzung":["🪜💥🤕","نردبان افتاد + همکار زخمی","Leiter fällt + Kollege verletzt"],
"Beteiligung an einer Schlägerei":["👥💢🚪","دعوای گروهی در ورودی","Schlägerei am Eingang"],
"Unterlassene Hilfeleistung":["🧍📱🚶","بیهوش + تلفن ۱۱۲ + رفتن","Bewusstloser + 112 + Weggehen"],
"Diebstahl":["🥷📱🎒","دزد مخفی + تلفن از کیف","heimlicher Dieb + Telefon aus Tasche"],
"Besonders schwerer Diebstahl":["🔓🏭🧰","قفل شکسته انبار + ابزار","aufgebrochenes Lager + Werkzeuge"],
"Diebstahl mit Waffen / Bande / Wohnung":["👥🔫🏠💰","گروه مسلح + خانه + پول","bewaffnete Bande + Haus + Geld"],
"Unterschlagung":["👛🤐✋","کیف پیدا شده + نگه‌داشتن","gefundene Geldbörse + Behalten"],
"Unbefugter Gebrauch eines Fahrzeugs":["🚗🔑🔄","خودروی شرکت بدون اجازه + برگشت","Firmenauto ohne Erlaubnis + Rückgabe"],
"Raub":["🔪💶😱","چاقو + پول صندوق + ترس","Messer + Kassengeld + Angst"],
"Schwerer Raub":["🔫🏦💰","اسلحه + بانک + پول","Waffe + Bank + Geld"],
"Räuberischer Diebstahl":["🥷🎒💨✋","دزدی + فرار + هل‌دادن نگهبان","Diebstahl + Flucht + Stoß"],
"Erpressung":["📸⚠️💶","عکس خصوصی + تهدید انتشار + پول","privates Foto + Drohung + Geld"],
"Räuberische Erpressung":["👊⚠️📲💶","کتک و تهدید جانی + انتقال پول","Gewalt und Lebensdrohung + Überweisung"],
"Hehlerei":["📱💸🔁","تلفن دزدی + خرید ارزان + فروش","gestohlenes Telefon + Kauf + Verkauf"],
"Sachbeschädigung":["🚗💥🪟","شیشه خودرو شکسته","zerschlagene Autoscheibe"],
"Gemeinschädliche Sachbeschädigung":["🚏🪑💥","تابلوی ایستگاه و نیمکت عمومی خراب","Haltestellenschild und öffentliche Bank kaputt"],
"Hausfriedensbruch":["🏢🚪🚫🧍","ورود بدون اجازه + نرفتن","Eintritt ohne Erlaubnis + Bleiben"],
"Schwerer Hausfriedensbruch":["👥🏢💢🪑","گروه خشونت‌آمیز در دفتر","gewalttätige Gruppe im Büro"],
"Landfriedensbruch":["👥🔥🚗","جمعیت خشمگین + حمله به خودرو","wütende Menge + Angriff auf Autos"],
"Amtsanmaßung":["🎭👮🪪","پلیس تقلبی + خواستن مدرک","falscher Polizist + Ausweis verlangen"],
"Missbrauch von Notrufen":["📞🚒❌🔥","تماس دروغ آتش‌سوزی","falscher Feueralarm"],
"Falsche Verdächtigung":["☝️😇❌🥷","بی‌گناه را دزد معرفی‌کردن","Unschuldigen als Dieb bezeichnen"],
"Begünstigung":["💰🕳️🥷","پنهان‌کردن پول دزدی برای دزد","Diebesgeld für den Dieb verstecken"],
"Strafvereitelung":["🏠🫥👮","پنهان‌کردن مجرم از پلیس","Täter vor der Polizei verstecken"],
"Freiheitsberaubung":["🚪🔒🧍","در قفل + فرد زندانی در اتاق","abgeschlossene Tür + Person im Raum"],
"Nötigung":["⚠️✍️📄","تهدید + امضای اجباری قرارداد","Drohung + erzwungene Unterschrift"],
"Bedrohung":["🗣️⚰️😨","تهدید مرگ بدون انجام کار","Todesdrohung ohne Tat"],
"Beleidigung":["🗣️💢🛡️","فحش جلوی همه به نگهبان","Beleidigung der Sicherheitskraft"],
"Üble Nachrede":["🗣️❓🥷","شایعه دزدی بدون دلیل","Gerücht über Diebstahl ohne Beweis"],
"Verleumdung":["🤥👔💰","دروغ آگاهانه درباره پول مدیر","bewusste Lüge über Geld des Chefs"],
"Verletzung der Vertraulichkeit des Wortes":["🎙️🤫👔","ضبط مخفیانه گفت‌وگوی خصوصی","heimliche Aufnahme eines privaten Gesprächs"],
"Verletzung des höchstpersönlichen Lebensbereichs durch Bildaufnahmen":["📸🔒🌐","عکس خصوصی + انتشار","privates Foto + Veröffentlichung"],
"Ausspähen von Daten":["💻🔓📧","ورود غیرمجاز به ایمیل و سیستم","unbefugter Zugang zu E-Mail und System"],
"Betrug":["🤥💶📦❌","دروغ + پول + کالای نیامده","Lüge + Geld + keine Ware"],
"Untreue":["🧾💰🤲","مسئول صندوق + برداشتن پول شرکت","Kassenverantwortlicher + Firmengeld"],
"Urkundenfälschung":["✍️📄🎭","امضای جعلی مدیر روی قرارداد","gefälschte Unterschrift auf Vertrag"],
"Fälschung technischer Aufzeichnungen":["⏰🖥️🛠️","دستکاری ساعت ثبت ورود","manipulierte Zeiterfassung"],
"Fälschung beweiserheblicher Daten":["💾✏️⚖️","تغییر فایل مهم برای اثبات","veränderte beweiserhebliche Datei"],
"Urkundenunterdrückung":["📄🫥⚖️","پنهان‌کردن سند از دادگاه","Urkunde vor Gericht verstecken"],
"Vorteilsannahme":["🏛️🎁💎","مأمور دولت + هدیه گران","Amtsträger + teures Geschenk"],
"Bestechlichkeit":["🏛️💶📜❌","مأمور + پول + مجوز خلاف قانون","Amtsträger + Geld + rechtswidrige Genehmigung"],
"Vorteilsgewährung":["🎁➡️🏛️","هدیه دادن به مأمور دولت","Geschenk an Amtsträger"],
"Bestechung":["💶➡️🏛️📜","رشوه برای مجوز غیرقانونی","Bestechung für rechtswidrige Genehmigung"],
"Brandstiftung":["🏭🔥🧨","انبار شرکت در آتش عمدی","Firmenlager absichtlich in Brand"],
"Schwere Brandstiftung":["🏠🔥👨‍👩‍👧","خانه مسکونی در آتش + خطر ساکنان","Wohnhaus in Brand + Bewohner in Gefahr"],
"Besonders schwere Brandstiftung":["🔥🤕⚠️","آتش + آسیب شدید و خطر مرگ","Feuer + schwere Verletzung und Lebensgefahr"],
"Brandstiftung mit Todesfolge":["🔥⚰️","آتش عمدی + مرگ","Brandstiftung + Tod"],
"Fahrlässige Brandstiftung":["🚬🔥🧯","سیگار روشن کنار مواد قابل اشتعال","brennende Zigarette neben brennbarem Material"],
"Herbeiführen einer Brandgefahr":["🛢️🔥⚠️","آتش کنار مخزن سوخت","Feuer neben Kraftstofftank"],
"Gefährlicher Eingriff in den Straßenverkehr":["🪨🛣️🚗💥","سنگ بزرگ وسط جاده + تصادف","großer Stein auf Straße + Unfall"],
"Trunkenheit im Verkehr":["🍺🚗🌀","راننده مست + کنترل نداشتن خودرو","betrunkener Fahrer + keine Kontrolle"],
"Vollrausch":["🍾🥴⚖️","مستی کامل + ارتکاب جرم","Vollrausch + Straftat"],
"Besitz":["📱✋","تلفن در دست تو","Telefon in deiner Hand"],
"Besitzdiener":["🛡️🚪🏢","نگهبان درها از طرف مالک","Sicherheitskraft an Türen für Eigentümer"],
"Verbotene Eigenmacht":["🔐🏭🚫","تعویض قفل انبار بدون اجازه","Schlosswechsel ohne Erlaubnis"],
"Besitzwehr / Besitzkehr":["🎒🥷↩️✋","پس‌گرفتن فوری کیف از دزد","sofortige Rücknahme der Tasche"],
"Eigentum":["👑🔑🏠","مالک و کلید مال خودش","Eigentümer mit Schlüssel"],
"Unterlassungsanspruch":["🚗⛔🏠","بستن راه ورودی مالک","blockierte Einfahrt des Eigentümers"],
"Schadensersatz":["🪟💥💶","شیشه شکسته + پرداخت خسارت","zerbrochene Scheibe + Schadenszahlung"],
"Ungerechtfertigte Bereicherung":["🏦💶↩️","پول اشتباهی در حساب + برگشت","Irrtümliche Überweisung + Rückgabe"],
"Notwehr":["🛡️👊↩️","سپر دفاع در برابر مشت مهاجم","Schild gegen Faust des Angreifers"],
"Defensiver Notstand":["🐕💢🛡️","سگ مهاجم + توقف خطر","angreifender Hund + Gefahr stoppen"],
"Aggressiver Notstand":["🪜🏠👧🔥","نردبان همسایه + نجات کودک از آتش","Leiter des Nachbarn + Kind aus Feuer retten"],
"Selbsthilfe":["💼🏃✈️📞❌","بدهکار در حال فرار + پلیس دیر می‌رسد","fliehender Schuldner + Polizei zu spät"],
"Hausrecht":["🏠👑🚪🚫","صاحب ملک + منع ورود مزاحم","Eigentümer + Zutrittsverbot"],
"Nothilfe":["🛡️🤝👊","دفاع از همکار در برابر مهاجم","Kollegen gegen Angreifer verteidigen"],
"Rechtfertigender Notstand":["👧🔥🚪💥","نجات کودک + شکستن در قفل‌شده","Kind retten + verschlossene Tür aufbrechen"],
"Einwilligung":["🎒✅🤝","رضایت آزاد برای بازرسی کیف","freiwillige Einwilligung zur Taschenkontrolle"],
"Mutmaßliche Einwilligung":["😴🤲🚑","فرد بیهوش + کمک و جابه‌جایی","Bewusstloser + Hilfe und Bewegen"],
"Vorläufige Festnahme":["🥷🏃✋👮","گرفتن دزد هنگام فرار + پلیس در راه","Dieb bei Flucht festhalten + Polizei unterwegs"],
"Besitzwehr":["🎒↩️🛡️","پس‌گرفتن فوری مال دزدیده‌شده","gestohlene Sache sofort zurücknehmen"],
"Behördliche Erlaubnis":["📜✅🚧","مجوز رسمی + بستن محدوده","behördliche Genehmigung + Absperrung"],
"Rechtfertigende Pflichtenkollision":["⚖️🆘👧🧍","دو خطر هم‌زمان + نجات خطر مرگ اول","zwei Gefahren + Lebensgefahr zuerst"],
"Wahrnehmung berechtigter Interessen":["📋🗣️👔✅","گزارش صادقانه حادثه به سرپرست","ehrlicher Bericht an Vorgesetzten"]
};
function sceneFor(name){
  return CARD_SCENES[name]||["🛡️♛","سپر امنیت و قانون","Schild für Sicherheit und Recht"];
}
function cardVisual(card,compact=false){
  const [icons,captionFa,captionDe]=card.visual||sceneFor(card.name);
  return `<figure class="card-visual ${compact?"compact":""}" role="img" aria-label="${esc(captionDe)}">
    <svg class="card-scene" viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sceneSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2b210d"/><stop offset=".55" stop-color="#100d07"/><stop offset="1" stop-color="#3a2c10"/>
        </linearGradient>
        <radialGradient id="sceneGlow" cx=".5" cy=".42" r=".55">
          <stop offset="0" stop-color="#f3d97b" stop-opacity=".55"/><stop offset="1" stop-color="#f3d97b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="300" fill="url(#sceneSky)"/>
      <circle cx="320" cy="132" r="150" fill="url(#sceneGlow)"/>
      <circle cx="548" cy="52" r="27" fill="#f3d97b" opacity=".9"/>
      <g fill="#f3d97b" opacity=".75"><circle cx="70" cy="48" r="3"/><circle cx="140" cy="82" r="2"/><circle cx="470" cy="92" r="3"/><circle cx="590" cy="120" r="2"/><circle cx="245" cy="42" r="2"/></g>
      <g fill="#171208" stroke="#d4af37" stroke-opacity=".45">
        <rect x="28" y="132" width="92" height="128"/><rect x="132" y="96" width="76" height="164"/>
        <rect x="438" y="104" width="82" height="156"/><rect x="532" y="146" width="82" height="114"/>
      </g>
      <g fill="#f3d97b" opacity=".85">
        <rect x="48" y="154" width="14" height="18"/><rect x="82" y="190" width="14" height="18"/>
        <rect x="154" y="122" width="14" height="18"/><rect x="154" y="166" width="14" height="18"/>
        <rect x="462" y="132" width="14" height="18"/><rect x="494" y="176" width="14" height="18"/>
        <rect x="558" y="172" width="14" height="18"/>
      </g>
      <path d="M0 262 L640 262 L640 300 L0 300 Z" fill="#090806"/>
      <path d="M0 262 L640 262" stroke="#d4af37" stroke-width="4"/>
      <path d="M92 282 L548 282" stroke="#f3d97b" stroke-width="5" stroke-dasharray="34 24" opacity=".65"/>
      <path d="M320 34 L366 58 L366 116 C366 158 344 184 320 198 C296 184 274 158 274 116 L274 58 Z" fill="none" stroke="#d4af37" stroke-width="5" opacity=".55"/>
    </svg>
    <div class="card-visual-icons" aria-hidden="true">${esc(icons)}</div>
    <figcaption>
      <span dir="rtl" lang="fa">🧠 تصویر ذهنی: ${esc(captionFa)}</span>
      <span class="de" dir="ltr" lang="de">Merkbild: ${esc(captionDe)}</span>
    </figcaption>
  </figure>`;
}

/* ---------- Reminder, registered plan, success chart, weakness repair ---------- */
function practicedToday(){return !!(state.days&&state.days[todayKey()]);}
function reminderBanner(){
  const done=practicedToday(), time=(state.reminder&&state.reminder.time)||"19:30";
  return `<section class="panel glass reminder-panel">
    <h3>🔔 ${lang==="fa"?"یادآوری تمرین روزانه":"Tägliche Übungserinnerung"} · <span class="de" dir="ltr">Tägliche Erinnerung</span></h3>
    <p>${done?(lang==="fa"?"✅ امروز تمرین کردی؛ آتش روزانه‌ات روشن است. فردا ساعت "+esc(time)+" دوباره برگرد.":"✅ Heute hast du schon geübt. Komm morgen um "+esc(time)+" wieder.")
      :(lang==="fa"?"🔥 امروز هنوز تمرین نکردی. فقط ۱۰ سؤال؛ پنج دقیقه کافی است تا زنجیره‌ات قطع نشود.":"🔥 Heute hast du noch nicht geübt. Nur 10 Fragen, fünf Minuten reichen.")}</p>
    <div class="actions">
      <button class="gold-btn big-btn" onclick="go('daily')">🔥 ${t("daily")}</button>
      <label class="reminder-time">${lang==="fa"?"ساعت یادآوری":"Erinnerungszeit"} <input type="time" id="reminderTime" value="${esc(time)}"></label>
      <button class="ghost-btn big-btn" onclick="saveReminderTime()">💾 ${lang==="fa"?"ثبت ساعت":"Zeit speichern"}</button>
      <button class="ghost-btn big-btn" onclick="enableNotifications()">🔔 ${lang==="fa"?"اجازه اعلان مرورگر":"Browser-Benachrichtigung erlauben"}</button>
      <button class="ghost-btn big-btn" onclick="downloadIcs()">📅 ${lang==="fa"?"دانلود یادآوری تقویم (.ics)":"Kalendererinnerung (.ics) herunterladen"}</button>
    </div>
    <p class="small">${lang==="fa"?"توجه: GitHub Pages وقتی صفحه بسته است نمی‌تواند اعلان بفرستد؛ اعلان مرورگر فقط وقتی صفحه باز است کار می‌کند. برای یادآوری واقعی روزانه، فایل تقویم را در تقویم گوشی اضافه کن.":"Hinweis: GitHub Pages kann keine Benachrichtigung senden, wenn die Seite geschlossen ist. Die Browser-Benachrichtigung funktioniert nur bei geöffneter Seite. Für eine echte tägliche Erinnerung die .ics-Datei in den Handy-Kalender importieren."}</p>
    <div id="reminderMsg"></div>
  </section>`;
}
function saveReminderTime(){
  const v=$("#reminderTime")?.value||"19:30";
  state.reminder={...(state.reminder||{}),time:v};saveState();
  const el=$("#reminderMsg");if(el)el.innerHTML=`<p class="feedback good">✅ ${lang==="fa"?"ساعت یادآوری ثبت شد:":"Erinnerungszeit gespeichert:"} <b dir="ltr">${esc(v)}</b></p>`;
}
async function enableNotifications(){
  saveReminderTime();
  const el=$("#reminderMsg");
  if(!("Notification" in window)){if(el)el.innerHTML=`<p class="feedback bad">❌ ${lang==="fa"?"این مرورگر اعلان را پشتیبانی نمی‌کند؛ فایل تقویم را دانلود کن.":"Dieser Browser unterstützt keine Benachrichtigungen; lade die Kalenderdatei herunter."}</p>`;return;}
  const perm=await Notification.requestPermission();
  state.reminder={...(state.reminder||{}),enabled:perm==="granted"};saveState();
  if(perm==="granted"){
    new Notification("Iman Rashidi IHK Fachkraft Trainer",{body:lang==="fa"?"یادآوری فعال شد. هر روز فقط ۱۰ سؤال!":"Erinnerung aktiv. Jeden Tag nur 10 Fragen!"});
    if(el)el.innerHTML=`<p class="feedback good">✅ ${lang==="fa"?"اعلان مرورگر فعال شد؛ وقتی صفحه باز باشد در ساعت انتخابی یادآوری می‌کنم.":"Browser-Benachrichtigung aktiv; bei geöffneter Seite erinnere ich zur gewählten Zeit."}</p>`;
  }else if(el)el.innerHTML=`<p class="feedback bad">⚠️ ${lang==="fa"?"اجازه اعلان داده نشد؛ فایل تقویم بهترین راه است.":"Keine Erlaubnis; die Kalenderdatei ist der beste Weg."}</p>`;
}
setInterval(()=>{
  const r=state.reminder||{};if(!r.enabled||!("Notification" in window)||Notification.permission!=="granted")return;
  const now=new Date(),hhmm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
  if(hhmm===(r.time||"19:30")&&r.lastNotified!==todayKey()&&!practicedToday()){
    state.reminder.lastNotified=todayKey();saveState();
    new Notification("🔥 IHK Fachkraft Trainer",{body:lang==="fa"?"وقت ۱۰ سؤال امروز است؛ فقط پنج دقیقه!":"Zeit für deine täglichen 10 Fragen; nur fünf Minuten!"});
  }
},60000);
function downloadIcs(){
  saveReminderTime();
  const [h,m]=((state.reminder&&state.reminder.time)||"19:30").split(":").map(Number);
  const d=new Date();d.setHours(h||19,m||30,0,0);
  const fmt=x=>x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const end=new Date(d.getTime()+30*60000);
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Iman Rashidi IHK Fachkraft Trainer//FA-DE//","BEGIN:VEVENT",
    "UID:ihk-trainer-daily-"+Date.now()+"@iman-rashidi.github.io","DTSTAMP:"+fmt(new Date()),
    "DTSTART:"+fmt(d),"DTEND:"+fmt(end),"RRULE:FREQ=DAILY;UNTIL=20270428T235959Z",
    "SUMMARY:🔥 IHK Fachkraft Trainer – 10 Fragen / ۱۰ سؤال امروز",
    "DESCRIPTION:Daily practice: https://iman-rashidi.github.io/ihk-fachkraft-trainer/",
    "BEGIN:VALARM","TRIGGER:-PT0M","ACTION:DISPLAY","DESCRIPTION:IHK Fachkraft Trainer","END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));
  a.download="iman-rashidi-ihk-trainer-daily-reminder.ics";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
const PLAN_TASKS=[
  {id:"p1",phase:0,fa:"ثبت‌نام IHK تا ۱ فوریه ۲۰۲۷ و پرداخت/پیگیری فرم",de:"IHK-Anmeldung bis 1. Februar 2027"},
  {id:"p2",phase:0,fa:"فرمول‌ها: TRS، خطر، طرح امنیتی، 5W",de:"Formeln: TRS, Gefahr, Konzept, 5W"},
  {id:"p3",phase:0,fa:"فلش‌کارت روزانه و واژگان پایه",de:"Täglich Lernkarten und Basiswortschatz"},
  {id:"p4",phase:0,fa:"نردبان جمله‌سازی: کلمات ساده تا جمله امتحانی",de:"Satzbau-Leiter: einfache Wörter bis Prüfungssatz"},
  {id:"p5",phase:1,fa:"BGB و StGB با داستان و جدول",de:"BGB und StGB mit Geschichten"},
  {id:"p6",phase:1,fa:"Rechtfertigungsgründe و دام‌های امتحان",de:"Rechtfertigungsgründe und Prüfungsfallen"},
  {id:"p7",phase:1,fa:"رفتار موقعیتی و کاهش تنش",de:"Situatives Verhalten und Deeskalation"},
  {id:"p8",phase:1,fa:"هفته‌ای یک امتحان کتبی ۶۰ دقیقه‌ای",de:"Wöchentlich schriftliche Prüfung, 60 Minuten"},
  {id:"p9",phase:2,fa:"طرح امنیتی: ریسک، نیرو، TOP، هزینه",de:"Sicherheitskonzept: Risiko, Personal, TOP, Kosten"},
  {id:"p10",phase:2,fa:"گفت‌وگوی مشتری و اعتراض‌ها",de:"Kundengespräch und Einwände"},
  {id:"p11",phase:2,fa:"WiSo: قرارداد، حقوق، بیمه اجتماعی",de:"WiSo: Vertrag, Lohn, Sozialversicherung"},
  {id:"p12",phase:2,fa:"نمونه سؤالات و تصحیح اشتباه‌ها",de:"Musterfragen und Fehlerkorrektur"},
  {id:"p13",phase:3,fa:"امتحان آزمایشی با زمان کامل هر بخش",de:"Probeprüfung mit voller Bereichszeit"},
  {id:"p14",phase:3,fa:"رفع نقطه‌ضعف‌ها از نمودار پیشرفت",de:"Schwächen aus der Fortschrittskurve beheben"},
  {id:"p15",phase:3,fa:"مرور فاصله‌دار کارت‌های سررسیدشده",de:"Fällige Karten mit Abstand wiederholen"},
  {id:"p16",phase:3,fa:"هفته آخر: مرور سبک و خواب کافی",de:"Letzte Woche: leichte Wiederholung, genug Schlaf"}
];
function togglePlan(id,checked){state.planChecks=state.planChecks||{};state.planChecks[id]=!!checked;saveState();renderStats();}
function planPanel(){
  const {phases,current}=studyPhase();
  const done=PLAN_TASKS.filter(x=>state.planChecks&&state.planChecks[x.id]).length;
  const pct=Math.round(done/PLAN_TASKS.length*100);
  const fmt=d=>d.toLocaleDateString(lang==="fa"?"fa-IR":"de-DE",{day:"numeric",month:"long",year:"numeric"});
  return `<section class="panel glass">
    <h3>🗓️✅ ${lang==="fa"?"برنامه مطالعه ثبت‌شده":"Registrierter Lernplan"} · <span class="de" dir="ltr">Lernplan mit Häkchen</span></h3>
    <p>${lang==="fa"?"هر کار را که انجام دادی تیک بزن؛ در همین مرورگر ذخیره می‌شود.":"Hake erledigte Aufgaben ab; gespeichert in diesem Browser."} <b>${done}/${PLAN_TASKS.length} · ${pct}%</b></p>
    <div class="progress"><i style="width:${pct}%"></i></div>
    ${phases.slice(0,4).map((ph,i)=>`<h4>${ph.id===current.id?"🔥":"⬜"} ${esc(lang==="fa"?ph.fa:ph.de)} <span class="small">${fmt(ph.from)} – ${fmt(ph.to)}</span></h4>
      <div class="list">${PLAN_TASKS.filter(x=>x.phase===i).map(x=>`<label class="plan-task"><input type="checkbox" ${state.planChecks&&state.planChecks[x.id]?"checked":""} onchange="togglePlan('${x.id}',this.checked)">
        <span>${esc(lang==="fa"?x.fa:x.de)}<br><span class="small ${lang==="fa"?"de":""}" ${lang==="fa"?'dir="ltr"':""}>${esc(lang==="fa"?x.de:x.fa)}</span></span></label>`).join("")}</div>`).join("")}
  </section>`;
}
function statsRows(obj){
  return Object.entries(obj||{}).map(([id,v])=>({id,answered:v.answered||0,correct:v.correct||0,wrong:(v.answered||0)-(v.correct||0),
    pct:v.answered?Math.round(v.correct/v.answered*100):0})).sort((a,b)=>b.answered-a.answered);
}
function categoryLabel(id){
  const map={stgb:"StGB جرم‌ها",bgb:"BGB مدنی",recht:"Rechtfertigung دلیل موجه",owi:"Ordnungswidrigkeit تخلف اداری",story:"Story داستان موقعیتی",situation:"Situation رفتار موقعیتی",konzept:"Konzept طرح امنیتی",kunde:"Kunde مشتری",wiso:"WiSo اقتصاد و اجتماع",grammar:"Grammatik گرامر",vocab:"Wortschatz واژگان",spelling:"Rechtschreibung املا",writing:"Schreiben نوشتن",cards:"Lernkarten فلش‌کارت",daily:"Daily روزانه",exam:"Prüfung امتحان",sentence:"Satzbau جمله‌سازی",muster:"Musterfragen نمونه سؤالات",mixed:"Gemischt ترکیبی"};
  return map[id]||id;
}
function dailySeries(days=14){
  const out=[],hist=state.history||[];
  for(let i=days-1;i>=0;i--){
    const d=new Date(Date.now()-i*86400000).toISOString().slice(0,10);
    const rows=hist.filter(x=>x.d===d),ok=rows.filter(x=>x.ok).length;
    out.push({d,n:rows.length,ok,pct:rows.length?Math.round(ok/rows.length*100):null});
  }
  return out;
}
function successChart(){
  const series=dailySeries(14),cats=statsRows(state.categories).filter(x=>x.answered>0);
  const W=720,H=240,pad=38,pts=series.map((x,i)=>{
    const px=pad+i*(W-2*pad)/13,py=x.pct===null?null:H-pad-(x.pct/100)*(H-2*pad);return {...x,px,py};
  });
  const line=pts.filter(x=>x.py!==null).map(x=>x.px+","+x.py).join(" ");
  return `<section class="panel glass">
    <h3>📈 ${lang==="fa"?"نمودار موفقیت":"Erfolgskurve"} · <span class="de" dir="ltr">Tägliche Trefferquote</span></h3>
    ${series.some(x=>x.n)?`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily success chart">
      ${[0,50,100].map(v=>{const y=H-pad-(v/100)*(H-2*pad);return `<line x1="${pad}" y1="${y}" x2="${W-pad}" y2="${y}" class="chart-grid"/><text x="4" y="${y+5}" class="chart-text">${v}%</text>`;}).join("")}
      ${line?`<polyline points="${line}" class="chart-line"/>`:""}
      ${pts.map(x=>x.py===null?"":`<circle cx="${x.px}" cy="${x.py}" r="6" class="chart-dot"><title>${x.d}: ${x.ok}/${x.n} = ${x.pct}%</title></circle>
        <text x="${x.px}" y="${H-10}" text-anchor="middle" class="chart-text">${x.d.slice(5)}</text>
        <text x="${x.px}" y="${x.py-12}" text-anchor="middle" class="chart-value">${x.pct}%</text>`).join("")}
    </svg>`:`<p>${lang==="fa"?"هنوز داده‌ای نیست؛ امروز ۱۰ سؤال بزن تا منحنی موفقیتت شروع شود.":"Noch keine Daten; mache heute 10 Fragen, dann startet deine Erfolgskurve."}</p>`}
    <h4>📊 ${lang==="fa"?"درصد موفقیت هر دسته":"Trefferquote pro Kategorie"}</h4>
    ${cats.length?cats.map(c=>`<div class="bar-row"><span>${esc(categoryLabel(c.id))}</span><div class="progress"><i style="width:${c.pct}%"></i></div><b>${c.pct}%</b><span class="small">✅ ${c.correct} · ❌ ${c.wrong}</span></div>`).join("")
      :`<p class="small">${lang==="fa"?"بعد از اولین تمرین، دسته‌ها اینجا نمودار می‌شوند.":"Nach dem ersten Training erscheinen hier die Kategorien."}</p>`}
  </section>`;
}
function weaknessData(){
  const cats=statsRows(state.categories).filter(x=>x.answered>=2).sort((a,b)=>a.pct-b.pct||b.answered-a.answered);
  const kw={};
  (state.history||[]).filter(x=>!x.ok&&x.keywords).forEach(x=>String(x.keywords).split(",").map(k=>k.trim()).filter(Boolean).forEach(k=>kw[k]=(kw[k]||0)+1));
  (state.mistakes||[]).forEach(m=>String(m.keywords||"").split(",").map(k=>k.trim()).filter(Boolean).forEach(k=>kw[k]=(kw[k]||0)+1));
  const keywords=Object.entries(kw).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const cal=state.calibration||{},sure=cal.sure||{n:0,ok:0},guess=cal.guess||{n:0,ok:0};
  const patterns=[];
  if(sure.n>=3&&sure.ok/sure.n<0.7)patterns.push(lang==="fa"?"⚠️ دام اعتمادبه‌نفس: چند بار مطمئن بودی ولی اشتباه شد؛ قبل از جواب، کلمه کلیدی قانون را چک کن.":"⚠️ Sicher, aber oft falsch: Vor der Antwort das Schlüsselwort prüfen.");
  if(guess.n>=3)patterns.push(lang==="fa"?"🎲 حدس زیاد است؛ اول فلش‌کارت و واژگان همان دسته را تمرین کن.":"🎲 Viel Raten: zuerst Lernkarten und Wortschatz dieser Kategorie üben.");
  if((state.mistakes||[]).length>=10)patterns.push(lang==="fa"?"📓 دفتر اشتباه‌ها پر شده؛ امروز فقط اشتباه‌ها را تکرار کن.":"📓 Viele gespeicherte Fehler: heute nur Fehler wiederholen.");
  if(!patterns.length)patterns.push(lang==="fa"?"🌱 الگوی خطرناکی دیده نمی‌شود؛ ادامه بده و داده جمع کن.":"🌱 Kein gefährliches Muster sichtbar; weiter üben und Daten sammeln.");
  return {cats,keywords,patterns};
}
function repairDrill(category){
  const map={stgb:()=>startQuiz("story",tagCategory(shuffle(CRIMES).slice(0,12).map(crimeQuestion),"stgb")),
    bgb:()=>startQuiz("bgb",bgbQuestions()),recht:()=>startQuiz("recht",rechtQuestions()),
    owi:()=>startQuiz("owi",owiQuestions()),story:()=>startQuiz("story",storyQuestions()),
    situation:()=>startQuiz("story",storyQuestions()),wiso:()=>startQuiz("exam",wisoQuestions()),
    grammar:()=>go("grammar"),vocab:()=>go("vocab"),spelling:()=>go("spelling"),writing:()=>go("writing"),konzept:()=>go("konzept"),
    kunde:()=>go("kunde"),cards:()=>go("cards"),sentence:()=>go("sentence"),muster:()=>go("muster")};
  (map[category]||(()=>go("mistakes")))();
}
function weaknessPanel(){
  const w=weaknessData();
  return `<section class="panel glass">
    <h3>🎯🔧 ${lang==="fa"?"نقطه‌ضعف‌ها و رفع ایراد":"Schwächen finden und beheben"}</h3>
    ${w.cats.length?w.cats.slice(0,5).map(c=>`<article class="mistake">
      <b>${c.pct<50?"🔴":c.pct<75?"🟠":"🟢"} ${esc(categoryLabel(c.id))} · ${c.pct}%</b>
      <p class="small">✅ ${c.correct} ${lang==="fa"?"درست":"richtig"} · ❌ ${c.wrong} ${lang==="fa"?"غلط":"falsch"} · ${c.answered} ${lang==="fa"?"پاسخ":"Antworten"}</p>
      <div class="progress"><i style="width:${c.pct}%"></i></div>
      <button class="gold-btn big-btn" onclick="repairDrill('${esc(c.id)}')">🔧 ${lang==="fa"?"تمرین رفع همین ضعف":"Genau diese Schwäche trainieren"}</button>
    </article>`).join(""):`<p>${lang==="fa"?"هنوز داده کافی نیست؛ حداقل در هر دسته ۲ سؤال بزن تا نقطه‌ضعف پیدا شود.":"Noch zu wenig Daten; mindestens 2 Fragen pro Kategorie beantworten."}</p>`}
    <h4>🗝️ ${lang==="fa"?"کلمات کلیدیِ بیشتر اشتباه‌شده":"Häufig verpasste Schlüsselwörter"}</h4>
    <div class="keywords" dir="ltr">${w.keywords.length?w.keywords.map(([k,n])=>`<span>${esc(k)} ×${n}</span>`).join(""):"<span>—</span>"}</div>
    <h4>🧠 ${lang==="fa"?"الگوی اشتباه تو":"Dein Fehlermuster"}</h4>
    ${w.patterns.map(x=>`<p>${esc(x)}</p>`).join("")}
    <div class="actions">
      <button class="ghost-btn big-btn" onclick="go('mistakes')">📓 ${t("mistakes")}</button>
      <button class="ghost-btn big-btn" onclick="go('cards')">🃏 ${t("cards")}</button>
      <button class="ghost-btn big-btn" onclick="go('vocab')">🗣️ ${t("vocab")}</button>
      <button class="ghost-btn big-btn" onclick="go('grammar')">📚 ${t("grammar")}</button>
    </div>
  </section>`;
}
function countsTable(title,obj,labelFn){
  const rows=statsRows(obj);
  return `<section class="panel glass"><h3>${title}</h3>
  ${rows.length?`<div class="table-wrap"><table class="stats-table"><thead><tr>
    <th>${lang==="fa"?"بخش":"Bereich"}</th><th>✅ ${lang==="fa"?"درست":"Richtig"}</th><th>❌ ${lang==="fa"?"غلط":"Falsch"}</th><th>%</th></tr></thead>
    <tbody>${rows.map(r=>`<tr><td>${esc(labelFn(r.id))}</td><td>${r.correct}</td><td>${r.wrong}</td><td><b>${r.pct}%</b></td></tr>`).join("")}</tbody></table></div>`
    :`<p class="small">${lang==="fa"?"هنوز پاسخی ثبت نشده است.":"Noch keine Antworten gespeichert."}</p>`}</section>`;
}
function renderStats(){
  const acc=state.answered?Math.round(state.correct/state.answered*100):0;
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">📊 ${t("stats")}</div>
    <h2>${lang==="fa"?"موفقیتت را ببین، ضعفت را پیدا کن، رفعش کن":"Erfolg sehen, Schwäche finden, beheben"}</h2>
    <p>${lang==="fa"?"یادآوری روزانه، برنامه ثبت‌شده، نمودار موفقیت، درست و غلط هر بخش و تمرین هدفمند رفع ضعف.":"Tägliche Erinnerung, registrierter Lernplan, Erfolgskurve, richtig/falsch pro Bereich und gezieltes Schwächen-Training."}</p>
  </section>
  <section class="stats">
    <div class="stat glass"><strong>${state.answered}</strong><span>${tBoth("answered")}</span></div>
    <div class="stat glass"><strong>${state.correct}</strong><span>✅ ${lang==="fa"?"درست":"Richtig"}</span></div>
    <div class="stat glass"><strong>${Math.max(0,state.answered-state.correct)}</strong><span>❌ ${lang==="fa"?"غلط":"Falsch"}</span></div>
    <div class="stat glass"><strong>${acc}%</strong><span>${tBoth("accuracy")}</span></div>
    <div class="stat glass"><strong>🔥 ${state.streak||0}</strong><span>${t("streak")}</span></div>
  </section>
  ${reminderBanner()}
  ${overallProgressPanel()}
  ${successChart()}
  ${weaknessPanel()}
  ${planPanel()}
  ${countsTable("🧩 "+(lang==="fa"?"درست و غلط هر حالت تمرین":"Richtig und falsch pro Modus"),state.modes,id=>t(id)==id?categoryLabel(id):t(id))}
  ${countsTable("🏷️ "+(lang==="fa"?"درست و غلط هر دسته":"Richtig und falsch pro Kategorie"),state.categories,categoryLabel)}`;
}

/* ---------- German grammar + sentence ladder for Persian speakers ---------- */
const SENTENCE_LADDER=[
  {words:"Abstand · halten",short:"Ich halte Abstand.",fa:"فاصله را حفظ می‌کنم.",exam:"Ich halte Abstand und spreche ruhig mit der Person.",examFa:"فاصله را حفظ می‌کنم و آرام با فرد صحبت می‌کنم."},
  {words:"ruhig · sprechen",short:"Ich spreche ruhig.",fa:"آرام صحبت می‌کنم.",exam:"Ich spreche ruhig und höre der Person zu.",examFa:"آرام صحبت می‌کنم و به حرف فرد گوش می‌دهم."},
  {words:"Polizei · alarmieren",short:"Ich alarmiere die Polizei.",fa:"به پلیس خبر می‌دهم.",exam:"Bei Gefahr alarmiere ich sofort die Polizei.",examFa:"هنگام خطر فوراً به پلیس خبر می‌دهم."},
  {words:"Vorfall · dokumentieren",short:"Ich dokumentiere den Vorfall.",fa:"حادثه را ثبت می‌کنم.",exam:"Danach dokumentiere ich den Vorfall genau.",examFa:"بعد حادثه را دقیق ثبت می‌کنم."},
  {words:"Personen · schützen",short:"Ich schütze die Personen.",fa:"از افراد محافظت می‌کنم.",exam:"Zuerst schütze ich die Personen und halte Abstand.",examFa:"اول از افراد محافظت می‌کنم و فاصله می‌گیرم."},
  {words:"Hilfe · rufen",short:"Ich rufe Hilfe.",fa:"کمک می‌خواهم.",exam:"Ich rufe Hilfe und informiere den Vorgesetzten.",examFa:"کمک می‌خواهم و سرپرست را خبر می‌کنم."},
  {words:"Tür · schließen",short:"Ich schließe die Tür.",fa:"در را می‌بندم.",exam:"Ich schließe die Tür und kontrolliere den Bereich.",examFa:"در را می‌بندم و محدوده را کنترل می‌کنم."},
  {words:"Bereich · kontrollieren",short:"Ich kontrolliere den Bereich.",fa:"محدوده را کنترل می‌کنم.",exam:"Ich kontrolliere den Bereich und dokumentiere alles.",examFa:"محدوده را کنترل می‌کنم و همه‌چیز را ثبت می‌کنم."}
];
const GRAMMAR_LESSONS=[
 {id:"grammar-ladder",icon:"🪜",titleFa:"نردبان جمله‌سازی از کلمات ساده",titleDe:"Satzbau-Leiter mit einfachen Wörtern",
  storyFa:"داستان: نگهبان تازه‌کار فقط چهار کلمه بلد است: Abstand، ruhig، Polizei، dokumentieren. اول جمله کوتاه می‌سازد، بعد جمله امتحانی. تو هم همین‌طور بالا می‌روی.",
  storyDe:"Geschichte: Die neue Sicherheitskraft kennt nur vier Wörter: Abstand, ruhig, Polizei, dokumentieren. Zuerst ein kurzer Satz, dann der Prüfungssatz.",
  ruleFa:"فرمول طلایی: Ich + فعل + بقیه جمله. فعل همیشه جای دوم است. جمله کوتاهِ درست، بهتر از جمله بلندِ غلط است.",
  ruleDe:"Goldene Formel: Ich + Verb + Rest. Das Verb steht an Position 2. Ein kurzer richtiger Satz ist besser als ein langer falscher.",
  examples:SENTENCE_LADDER.slice(0,4).map(x=>[x.words+" → "+x.short,x.fa+" | امتحانی: "+x.exam]),
  exerciseFa:"با کلمات ساده بنویس: فاصله می‌گیرم. آرام صحبت می‌کنم. به پلیس خبر می‌دهم. حادثه را ثبت می‌کنم.",
  exerciseDe:"Schreibe mit einfachen Wörtern: Abstand halten, ruhig sprechen, Polizei alarmieren, Vorfall dokumentieren.",
  keywords:["halte abstand","spreche ruhig","alarmiere die polizei","dokumentiere den vorfall"],
  model:"Ich halte Abstand. Ich spreche ruhig. Ich alarmiere die Polizei. Ich dokumentiere den Vorfall.",
  modelFa:"فاصله می‌گیرم. آرام صحبت می‌کنم. به پلیس خبر می‌دهم. حادثه را ثبت می‌کنم."},
 {id:"grammar-v2",icon:"🧱",titleFa:"ترتیب کلمات و جای فعل",titleDe:"Wortstellung und Verbposition",
  storyFa:"در فارسی فعل آخر می‌آید، ولی در آلمانی فعل مثل نگهبان وسط جمله می‌ایستد: جای دوم.",
  storyDe:"Im Persischen steht das Verb am Ende, im Deutschen steht es wie eine Wache in der Mitte: Position 2.",
  ruleFa:"امروز من پلیس را خبر می‌کنم = Heute alarmiere ich die Polizei. وقتی Heute اول بیاید، فعل دوم و Ich سوم است.",
  ruleDe:"Heute alarmiere ich die Polizei. Steht Heute zuerst, ist das Verb Position 2 und ich Position 3.",
  examples:[["Ich alarmiere die Polizei.","من به پلیس خبر می‌دهم."],["Heute alarmiere ich die Polizei.","امروز به پلیس خبر می‌دهم."],["Danach dokumentiere ich den Vorfall.","بعد حادثه را ثبت می‌کنم."]],
  exerciseFa:"بنویس: بعد حادثه را ثبت می‌کنم. اول از افراد محافظت می‌کنم.",
  exerciseDe:"Schreibe: Danach den Vorfall dokumentieren. Zuerst die Personen schützen.",
  keywords:["danach dokumentiere ich","zuerst schutze ich"],
  model:"Danach dokumentiere ich den Vorfall. Zuerst schütze ich die Personen.",
  modelFa:"بعد حادثه را ثبت می‌کنم. اول از افراد محافظت می‌کنم."},
 {id:"grammar-modal",icon:"🛠️",titleFa:"فعل‌های کمکی: باید، می‌توانم، اجازه دارم",titleDe:"Modalverben: müssen, können, dürfen",
  storyFa:"نگهبان باید فاصله بگیرد، می‌تواند کمک بخواهد، ولی اجازه ندارد کیف را بدون رضایت بگردد.",
  storyDe:"Die Sicherheitskraft muss Abstand halten, kann Hilfe rufen, darf aber die Tasche nicht ohne Einwilligung durchsuchen.",
  ruleFa:"فعل کمکی جای دوم، فعل اصلی آخر جمله به صورت مصدر: Ich muss Abstand halten.",
  ruleDe:"Modalverb Position 2, Hauptverb als Infinitiv am Ende: Ich muss Abstand halten.",
  examples:[["Ich muss Abstand halten.","باید فاصله بگیرم."],["Ich kann Hilfe rufen.","می‌توانم کمک بخواهم."],["Ich darf die Tasche nicht ohne Einwilligung durchsuchen.","اجازه ندارم کیف را بدون رضایت بگردم."]],
  exerciseFa:"بنویس: باید آرام صحبت کنم. اجازه ندارم کیف را بدون رضایت بگردم.",
  exerciseDe:"Schreibe: ruhig sprechen müssen; Tasche ohne Einwilligung nicht durchsuchen dürfen.",
  keywords:["muss ruhig sprechen","darf die tasche nicht","ohne einwilligung","durchsuchen"],
  model:"Ich muss ruhig sprechen. Ich darf die Tasche nicht ohne Einwilligung durchsuchen.",
  modelFa:"باید آرام صحبت کنم. اجازه ندارم کیف را بدون رضایت بگردم."},
 {id:"grammar-weil",icon:"🔗",titleFa:"جمله چون: weil و dass",titleDe:"Nebensatz mit weil und dass",
  storyFa:"وقتی آماده شدی، دلیل را اضافه کن. در جمله weil، فعل به آخر می‌رود؛ مثل فارسی!",
  storyDe:"Wenn du bereit bist, füge den Grund hinzu. Im weil-Satz geht das Verb ans Ende.",
  ruleFa:"Ich alarmiere die Polizei, weil die Person gefährlich ist. فعل ist آخر جمله آمد.",
  ruleDe:"Ich alarmiere die Polizei, weil die Person gefährlich ist. Das Verb steht am Ende.",
  examples:[["Ich halte Abstand, weil die Person aggressiv ist.","فاصله می‌گیرم، چون فرد پرخاشگر است."],["Ich dokumentiere alles, weil der Bericht wichtig ist.","همه‌چیز را ثبت می‌کنم، چون گزارش مهم است."]],
  exerciseFa:"بنویس: به پلیس خبر می‌دهم، چون فرد خطرناک است.",
  exerciseDe:"Schreibe: Polizei alarmieren, weil die Person gefährlich ist.",
  keywords:["alarmiere die polizei","weil die person gefahrlich ist"],
  model:"Ich alarmiere die Polizei, weil die Person gefährlich ist.",
  modelFa:"به پلیس خبر می‌دهم، چون فرد خطرناک است."},
 {id:"grammar-passive",icon:"🏭",titleFa:"جمله مجهول برای گزارش",titleDe:"Passiv für Berichte",
  storyFa:"در گزارش مهم نیست چه کسی در را بست؛ مهم این است که در بسته شد.",
  storyDe:"Im Bericht ist nicht wichtig, wer die Tür schloss; wichtig ist: Die Tür wurde geschlossen.",
  ruleFa:"wird/wurde + فعل سوم: Die Tür wird geschlossen. Der Vorfall wurde dokumentiert.",
  ruleDe:"wird/wurde + Partizip II: Die Tür wird geschlossen. Der Vorfall wurde dokumentiert.",
  examples:[["Die Tür wird geschlossen.","در بسته می‌شود."],["Der Bereich wird kontrolliert.","محدوده کنترل می‌شود."],["Der Vorfall wurde dokumentiert.","حادثه ثبت شد."]],
  exerciseFa:"بنویس: محدوده کنترل می‌شود. حادثه ثبت شد.",
  exerciseDe:"Schreibe: Bereich kontrolliert werden; Vorfall dokumentiert wurde.",
  keywords:["bereich wird kontrolliert","vorfall wurde dokumentiert"],
  model:"Der Bereich wird kontrolliert. Der Vorfall wurde dokumentiert.",
  modelFa:"محدوده کنترل می‌شود. حادثه ثبت شد."},
 {id:"grammar-konjunktiv",icon:"🤝",titleFa:"مودبانه با مشتری: Konjunktiv II",titleDe:"Höflich mit Kunden: Konjunktiv II",
  storyFa:"به مشتری نمی‌گویی «باید پول بدهی!»؛ مودبانه می‌گویی: «پیشنهاد ما می‌تواند امنیت را بیشتر کند.»",
  storyDe:"Zum Kunden sagt man nicht hart, sondern höflich: Unser Konzept könnte die Sicherheit verbessern.",
  ruleFa:"könnte = می‌توانست/می‌تواند مودبانه، würde = می‌خواست/پیشنهاد مودبانه، wäre = می‌بود.",
  ruleDe:"könnte, würde und wäre machen Sätze höflich und professionell.",
  examples:[["Unser Konzept könnte die Sicherheit verbessern.","طرح ما می‌تواند امنیت را بهتر کند."],["Ich würde zwei Sicherheitskräfte empfehlen.","دو نگهبان پیشنهاد می‌کنم."],["Das wäre für Sie sicherer.","این برای شما امن‌تر می‌بود."]],
  exerciseFa:"مودبانه بنویس: دو نگهبان پیشنهاد می‌کنم. طرح ما می‌تواند امنیت را بهتر کند.",
  exerciseDe:"Höflich schreiben: zwei Sicherheitskräfte empfehlen; Konzept Sicherheit verbessern können.",
  keywords:["wurde zwei sicherheitskrafte empfehlen","konnte die sicherheit verbessern"],
  model:"Ich würde zwei Sicherheitskräfte empfehlen. Unser Konzept könnte die Sicherheit verbessern.",
  modelFa:"دو نگهبان پیشنهاد می‌کنم. طرح ما می‌تواند امنیت را بهتر کند."},
 {id:"grammar-separable",icon:"✂️",titleFa:"فعل‌های جداشدنی",titleDe:"Trennbare Verben",
  storyFa:"بعضی فعل‌ها دو تکه‌اند: تکه اول فعل اصلی وسط جمله، پیشوند آخر جمله می‌رود.",
  storyDe:"Manche Verben sind zweiteilig: Der Vorsatz geht ans Satzende.",
  ruleFa:"anrufen: Ich rufe die Polizei an. feststellen: Ich stelle den Verstoß fest.",
  ruleDe:"anrufen: Ich rufe die Polizei an. feststellen: Ich stelle den Verstoß fest.",
  examples:[["Ich rufe die Polizei an.","به پلیس زنگ می‌زنم."],["Ich stelle den Verstoß fest.","تخلف را مشخص/ثبت می‌کنم."],["Ich informiere den Vorgesetzten.","سرپرست را خبر می‌کنم."]],
  exerciseFa:"بنویس: به پلیس زنگ می‌زنم. تخلف را ثبت می‌کنم و سرپرست را خبر می‌کنم.",
  exerciseDe:"Schreibe: Polizei anrufen; Verstoß feststellen; Vorgesetzten informieren.",
  keywords:["rufe die polizei an","stelle den verstoss fest","informiere den vorgesetzten"],
  model:"Ich rufe die Polizei an. Ich stelle den Verstoß fest und informiere den Vorgesetzten.",
  modelFa:"به پلیس زنگ می‌زنم. تخلف را ثبت می‌کنم و سرپرست را خبر می‌کنم."},
 {id:"grammar-templates",icon:"♛",titleFa:"قالب‌های آماده جمله امتحانی",titleDe:"Prüfungssatz-Vorlagen",
  storyFa:"در امتحان لازم نیست شاعر شوی؛ چهار قالب ساده و درست، نمره می‌آورد.",
  storyDe:"In der Prüfung musst du kein Dichter sein; vier einfache richtige Vorlagen bringen Punkte.",
  ruleFa:"قالب: Zuerst ... Dann ... Danach ... Am Ende ... و برای قانون: Das ist ... nach § ... .",
  ruleDe:"Vorlage: Zuerst ... Dann ... Danach ... Am Ende ... Recht: Das ist ... nach § ... .",
  examples:[["Zuerst schütze ich die Personen.","اول از افراد محافظت می‌کنم."],["Dann alarmiere ich die Polizei.","بعد به پلیس خبر می‌دهم."],["Am Ende dokumentiere ich den Vorfall.","در پایان حادثه را ثبت می‌کنم."],["Das ist Hausfriedensbruch nach § 123 StGB.","این ورود غیرمجاز طبق ماده ۱۲۳ است."]],
  exerciseFa:"با قالب بنویس: اول از افراد محافظت می‌کنم. بعد به پلیس خبر می‌دهم. در پایان حادثه را ثبت می‌کنم.",
  exerciseDe:"Mit Vorlage schreiben: zuerst Personen schützen, dann Polizei alarmieren, am Ende Vorfall dokumentieren.",
  keywords:["zuerst schutze ich","dann alarmiere ich","am ende dokumentiere ich"],
  model:"Zuerst schütze ich die Personen. Dann alarmiere ich die Polizei. Am Ende dokumentiere ich den Vorfall.",
  modelFa:"اول از افراد محافظت می‌کنم. بعد به پلیس خبر می‌دهم. در پایان حادثه را ثبت می‌کنم."}
];
let grammarSession=null;
function renderGrammarHome(){
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">📚 ${t("grammar")}</div>
    <h2>${lang==="fa"?"از کلمات ساده، جمله خوب و قابل فهم بساز":"Aus einfachen Wörtern gute, klare Prüfungssätze bauen"}</h2>
    <p>${lang==="fa"?"نردبان جمله‌سازی: کلمه ساده ← جمله کوتاه ← جمله امتحانی. جمله کوتاهِ درست در امتحان نمره می‌آورد؛ جمله چون‌دار را فقط وقتی آماده‌ای اضافه کن.":"Satzbau-Leiter: einfaches Wort → kurzer Satz → Prüfungssatz. Kurze richtige Sätze bringen Punkte; weil-Sätze erst, wenn du bereit bist."}</p>
    <div class="formula" dir="ltr"><span>Ich halte Abstand.</span><b>→</b><span>Ich spreche ruhig.</span><b>→</b><span>Ich alarmiere die Polizei.</span><b>→</b><span>Ich dokumentiere den Vorfall.</span></div>
  </section>
  <section class="panel glass"><h3>🪜 ${lang==="fa"?"نردبان جمله‌سازی":"Satzbau-Leiter"}</h3>
    <div class="list">${SENTENCE_LADDER.map((x,i)=>`<article class="mistake">
      <b>${i+1}. <span class="de" dir="ltr">${esc(x.words)}</span></b>
      <p class="sentence de" dir="ltr">🇩🇪 ${esc(x.short)}</p><p>🇮🇷 ${esc(x.fa)}</p>
      <p class="small">♛ ${lang==="fa"?"جمله امتحانی":"Prüfungssatz"}: <span class="de" dir="ltr">${esc(x.exam)}</span><br>🇮🇷 ${esc(x.examFa)}</p>
      ${voiceBar(x.fa+". "+x.examFa,x.words+". "+x.short+" "+x.exam)}
    </article>`).join("")}</div>
  </section>
  <section class="grid">${GRAMMAR_LESSONS.map((l,i)=>`<article class="card mode-card">
    <div class="mode-icon">${l.icon}</div><h3>${esc(lang==="fa"?l.titleFa:l.titleDe)}</h3>
    <p class="small ${lang==="fa"?"de":""}" ${lang==="fa"?'dir="ltr"':""}>${esc(lang==="fa"?l.titleDe:l.titleFa)}</p>
    <p>${esc(lang==="fa"?l.storyFa:l.storyDe)}</p>
    <div class="small">${lang==="fa"?"بهترین نمره":"Beste Punktzahl"}: ${(state.grammar&&state.grammar.scores&&state.grammar.scores[l.id])||0}%</div>
    <button class="gold-btn big-btn" onclick="startGrammar(${i})">${t("start")}</button>
  </article>`).join("")}</section>`;
}
function startGrammar(index){
  grammarSession={lesson:GRAMMAR_LESSONS[index],index,submitted:false};
  const l=grammarSession.lesson;
  $("#view").innerHTML=`<section class="panel glass writing-panel">
    <div class="mode-head"><div><span class="badge">${l.icon} ${t("grammar")}</span><h2>${esc(lang==="fa"?l.titleFa:l.titleDe)}</h2></div>
    <button class="ghost-btn big-btn" onclick="renderGrammarHome()">↩ ${lang==="fa"?"همه درس‌ها":"Alle Lektionen"}</button></div>
    ${questionProgress(index+1,GRAMMAR_LESSONS.length)}
    ${questionVisual({category:"grammar",promptFa:l.storyFa+" "+l.exerciseFa,promptDe:l.storyDe+" "+l.exerciseDe,keywords:l.keywords.join(", ")})}
    <div class="story-box">🎬 ${esc(lang==="fa"?l.storyFa:l.storyDe)}<br><span class="small ${lang==="fa"?"de":""}" ${lang==="fa"?'dir="ltr"':""}>${esc(lang==="fa"?l.storyDe:l.storyFa)}</span></div>
    <div class="feedback"><h4>🧩 ${lang==="fa"?"قانون ساده":"Einfache Regel"}</h4>
      <p>${esc(lang==="fa"?l.ruleFa:l.ruleDe)}</p>
      <p class="small ${lang==="fa"?"de":""}" ${lang==="fa"?'dir="ltr"':""}>${esc(lang==="fa"?l.ruleDe:l.ruleFa)}</p></div>
    <h4>📌 ${lang==="fa"?"مثال‌های داستانی":"Beispiele"}</h4>
    <div class="list">${l.examples.map(([de,fa])=>`<article class="mistake"><p class="sentence de" dir="ltr">🇩🇪 ${esc(de)}</p><p>🇮🇷 ${esc(fa)}</p>${voiceBar(fa,de)}</article>`).join("")}</div>
    ${voiceBar(l.storyFa+" قانون ساده: "+l.ruleFa+" مثال‌ها: "+l.examples.map(e=>e[1]).join(" "),
               l.storyDe+" Einfache Regel: "+l.ruleDe+" Beispiele: "+l.examples.map(e=>e[0]).join(" "))}
    <h4>✍️ ${lang==="fa"?"سؤال ۱/۱؛ حالا تو بنویس":"Frage 1/1; jetzt schreibst du"}</h4>
    ${bilingualQuestion(l.exerciseFa,l.exerciseDe)}
    <label for="grammarAnswer">🇩🇪 ${lang==="fa"?"جواب آلمانی تو":"Deine deutsche Antwort"}</label>
    <textarea id="grammarAnswer" class="de writing-answer" dir="ltr" lang="de" placeholder="Ich ..."></textarea>
    <div class="actions"><button class="gold-btn big-btn" onclick="submitGrammar()">✅ ${t("check")}</button></div>
    <div id="grammarCorrection"></div>
  </section>`;
  setTimeout(()=>$("#grammarAnswer")?.focus(),50);
}
function submitGrammar(){
  if(!grammarSession||grammarSession.submitted)return;
  grammarSession.submitted=true;
  const l=grammarSession.lesson,text=$("#grammarAnswer")?.value||"";
  const norm=normalizeDe(text);
  const checks=l.keywords.map(k=>({label:k,ok:norm.includes(normalizeDe(k))}));
  const score=Math.round(checks.filter(x=>x.ok).length/Math.max(1,checks.length)*100);
  const ok=score>=60;
  state.grammar=state.grammar||{attempts:0,correct:0,scores:{}};
  state.grammar.attempts++;if(ok)state.grammar.correct++;
  state.grammar.scores[l.id]=Math.max(state.grammar.scores[l.id]||0,score);
  record("grammar",ok,{id:l.id,category:"grammar",keywords:l.keywords.join(", "),promptFa:l.exerciseFa,promptDe:l.exerciseDe,answerText:l.model},text.slice(0,240),{skipSrs:true});
  $("#grammarCorrection").innerHTML=`<div class="feedback ${ok?"good":"bad"} writing-correction">
    <h4>${ok?"✅":"🌱"} ${score}% · ${ok?(lang==="fa"?"آفرین؛ جمله‌ات ساده، درست و قابل فهم است.":"Stark; dein Satz ist einfach, richtig und verständlich."):(lang==="fa"?"نزدیک شدی؛ تکه‌های جاافتاده را ببین و دوباره بنویس.":"Fast; sieh dir die fehlenden Teile an und schreibe es noch einmal.")}</h4>
    <p><b>${lang==="fa"?"درست نوشتی":"Richtig"}:</b></p>
    <div class="keywords" dir="ltr">${checks.filter(x=>x.ok).map(x=>`<span class="kw-ok">✓ ${esc(x.label)}</span>`).join("")||"<span>—</span>"}</div>
    <p><b>${lang==="fa"?"جا افتاد":"Fehlt noch"}:</b></p>
    <div class="keywords" dir="ltr">${checks.filter(x=>!x.ok).map(x=>`<span class="kw-miss">✗ ${esc(x.label)}</span>`).join("")||"<span>🎉 —</span>"}</div>
    <div class="answer-explain"><p dir="rtl" lang="fa">🇮🇷 ${esc(l.ruleFa)}</p><p class="de" dir="ltr" lang="de">🇩🇪 ${esc(l.ruleDe)}</p></div>
    <h4>♛ ${lang==="fa"?"جمله درست نمونه":"Mustersatz"}</h4>
    <div class="sentence de" dir="ltr">🇩🇪 ${esc(l.model)}</div><p>🇮🇷 ${esc(l.modelFa)}</p>
    ${voiceBar(l.modelFa,l.model)}
    <div class="actions">
      <button class="gold-btn big-btn" onclick="startGrammar(${grammarSession.index})">↺ ${lang==="fa"?"دوباره بنویس":"Noch einmal schreiben"}</button>
      ${grammarSession.index+1<GRAMMAR_LESSONS.length?`<button class="gold-btn big-btn quiz-next-btn" onclick="startGrammar(${grammarSession.index+1})">${lang==="fa"?"سؤال بعدی":"Nächste Frage"} →</button>`:""}
      <button class="ghost-btn big-btn" onclick="renderGrammarHome()">📚 ${lang==="fa"?"همه درس‌ها":"Alle Lektionen"}</button>
    </div></div>`;
  $("#grammarCorrection").scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---------- Exam vocabulary: words + sentences, search, cards, quiz, SRS ---------- */
const VOCAB_GROUPS=[
 {id:"law",fa:"قانون",de:"Recht",icon:"⚖️"},
 {id:"danger",fa:"خطر",de:"Gefahr",icon:"⚠️"},
 {id:"action",fa:"اقدام نگهبان",de:"Maßnahme",icon:"🛡️"},
 {id:"doc",fa:"ثبت و گزارش",de:"Dokumentation",icon:"📋"},
 {id:"concept",fa:"طرح امنیتی",de:"Sicherheitskonzept",icon:"🏰"},
 {id:"customer",fa:"مشتری",de:"Kunde",icon:"🤝"},
 {id:"wiso",fa:"اقتصاد و اجتماع",de:"WiSo",icon:"💶"}
];
const VOCAB=[
 ["law","die Straftat","جرم","Das ist eine Straftat.","این یک جرم است."],
 ["law","der Tatbestand","عناصر جرم","Der Tatbestand ist erfüllt.","عناصر جرم کامل است."],
 ["law","die Rechtswidrigkeit","غیرقانونی بودن","Die Tat ist rechtswidrig.","عمل غیرقانونی است."],
 ["law","die Schuld","مسئولیت کیفری","Das Kind hat keine Schuld.","کودک مسئولیت کیفری ندارد."],
 ["law","die Notwehr","دفاع مشروع","Das ist Notwehr nach § 32 StGB.","این دفاع مشروع طبق ماده ۳۲ است."],
 ["law","der gegenwärtige Angriff","حمله فعلی","Der Angriff ist gegenwärtig.","حمله همین حالا در حال انجام است."],
 ["law","das Hausrecht","حق صاحب ملک","Ich übe das Hausrecht aus.","حق صاحب ملک را اجرا می‌کنم."],
 ["law","die Einwilligung","رضایت","Ich brauche die Einwilligung.","به رضایت نیاز دارم."],
 ["law","die vorläufige Festnahme","بازداشت موقت توسط مردم","Ich nehme den Täter vorläufig fest.","مجرم را موقتاً نگه می‌دارم."],
 ["law","der Besitz","تصرف/در اختیار داشتن","Die Tasche ist in meinem Besitz.","کیف در اختیار من است."],
 ["law","das Eigentum","مالکیت","Das ist Eigentum der Firma.","این مال شرکت است."],
 ["law","die Ordnungswidrigkeit","تخلف اداری","Das ist eine Ordnungswidrigkeit.","این تخلف اداری است."],
 ["danger","die Gefahr","خطر","Es besteht eine Gefahr.","خطر وجود دارد."],
 ["danger","die Gefährdung","به خطر افتادن","Die Gefährdung ist hoch.","میزان خطر بالاست."],
 ["danger","der Täter","مجرم","Der Täter läuft weg.","مجرم فرار می‌کند."],
 ["danger","die Waffe","سلاح","Der Mann hat eine Waffe.","مرد سلاح دارد."],
 ["danger","das Feuer","آتش","Es gibt ein Feuer im Lager.","در انبار آتش هست."],
 ["danger","der Rauch","دود","Ich sehe Rauch.","دود می‌بینم."],
 ["danger","verletzt","زخمی","Die Person ist verletzt.","فرد زخمی است."],
 ["danger","bewusstlos","بیهوش","Der Mann ist bewusstlos.","مرد بیهوش است."],
 ["danger","aggressiv","پرخاشگر","Die Person ist aggressiv.","فرد پرخاشگر است."],
 ["danger","verdächtig","مشکوک","Die Tasche ist verdächtig.","کیف مشکوک است."],
 ["action","Abstand halten","فاصله گرفتن","Ich halte Abstand.","فاصله می‌گیرم."],
 ["action","ruhig sprechen","آرام صحبت کردن","Ich spreche ruhig.","آرام صحبت می‌کنم."],
 ["action","deeskalieren","آرام‌سازی تنش","Ich deeskaliere die Situation.","موقعیت را آرام می‌کنم."],
 ["action","die Polizei alarmieren","به پلیس خبر دادن","Ich alarmiere die Polizei.","به پلیس خبر می‌دهم."],
 ["action","Hilfe rufen","کمک خواستن","Ich rufe Hilfe.","کمک می‌خواهم."],
 ["action","Personen schützen","از افراد محافظت کردن","Ich schütze die Personen.","از افراد محافظت می‌کنم."],
 ["action","den Bereich kontrollieren","محدوده را کنترل کردن","Ich kontrolliere den Bereich.","محدوده را کنترل می‌کنم."],
 ["action","die Tür schließen","در را بستن","Ich schließe die Tür.","در را می‌بندم."],
 ["action","evakuieren","تخلیه کردن","Wir evakuieren das Gebäude.","ساختمان را تخلیه می‌کنیم."],
 ["action","Erste Hilfe leisten","کمک اولیه دادن","Ich leiste Erste Hilfe.","کمک اولیه می‌دهم."],
 ["doc","den Vorfall dokumentieren","حادثه را ثبت کردن","Ich dokumentiere den Vorfall.","حادثه را ثبت می‌کنم."],
 ["doc","der Bericht","گزارش","Ich schreibe den Bericht.","گزارش را می‌نویسم."],
 ["doc","den Vorgesetzten informieren","سرپرست را خبر کردن","Ich informiere den Vorgesetzten.","سرپرست را خبر می‌کنم."],
 ["doc","feststellen","مشخص/ثبت کردن","Ich stelle den Verstoß fest.","تخلف را ثبت می‌کنم."],
 ["doc","der Zeuge","شاهد","Der Zeuge sieht alles.","شاهد همه‌چیز را می‌بیند."],
 ["doc","die Uhrzeit","ساعت/زمان","Ich notiere die Uhrzeit.","زمان را یادداشت می‌کنم."],
 ["doc","genau","دقیق","Ich dokumentiere alles genau.","همه‌چیز را دقیق ثبت می‌کنم."],
 ["concept","das Schutzziel","هدف حفاظت","Das Schutzziel ist die Sicherheit der Personen.","هدف حفاظت، امنیت افراد است."],
 ["concept","die Risikoanalyse","تحلیل خطر","Ich mache eine Risikoanalyse.","تحلیل خطر انجام می‌دهم."],
 ["concept","die Maßnahme","اقدام","Die Maßnahme ist ein Kontrollgang.","اقدام، گشت کنترل است."],
 ["concept","technisch","فنی","Technische Maßnahmen sind Kameras und Schlösser.","اقدامات فنی دوربین و قفل هستند."],
 ["concept","organisatorisch","سازمانی","Organisatorische Maßnahmen sind Regeln und Pläne.","اقدامات سازمانی قانون و برنامه هستند."],
 ["concept","personell","پرسنلی/انسانی","Personelle Maßnahmen sind Sicherheitskräfte.","اقدامات پرسنلی نیروهای امنیتی هستند."],
 ["concept","die Kosten","هزینه‌ها","Die Kosten sind klar und fair.","هزینه‌ها روشن و منصفانه‌اند."],
 ["concept","das Angebot","پیشنهاد قیمت","Ich erstelle ein Angebot.","پیشنهاد قیمت تهیه می‌کنم."],
 ["customer","der Kunde","مشتری","Der Kunde braucht Sicherheit.","مشتری به امنیت نیاز دارد."],
 ["customer","der Bedarf","نیاز","Ich frage nach dem Bedarf.","درباره نیاز می‌پرسم."],
 ["customer","der Nutzen","فایده","Der Nutzen ist mehr Sicherheit.","فایده‌اش امنیت بیشتر است."],
 ["customer","der Einwand","اعتراض","Ich höre den Einwand ruhig an.","اعتراض را آرام گوش می‌دهم."],
 ["customer","empfehlen","پیشنهاد کردن","Ich würde zwei Sicherheitskräfte empfehlen.","دو نگهبان پیشنهاد می‌کنم."],
 ["customer","zuverlässig","قابل اعتماد","Wir sind zuverlässig.","ما قابل اعتماد هستیم."],
 ["wiso","der Arbeitsvertrag","قرارداد کار","Der Arbeitsvertrag ist wichtig.","قرارداد کار مهم است."],
 ["wiso","das Gehalt","حقوق","Das Gehalt kommt jeden Monat.","حقوق هر ماه می‌آید."],
 ["wiso","brutto und netto","ناخالص و خالص","Brutto ist vor Abzügen, netto ist danach.","ناخالص قبل از کسورات و خالص بعد از آن است."],
 ["wiso","die Sozialversicherung","بیمه اجتماعی","Die Sozialversicherung schützt Arbeitnehmer.","بیمه اجتماعی از کارمندان محافظت می‌کند."],
 ["wiso","die Kündigung","اخراج/فسخ قرارداد","Die Kündigung muss schriftlich sein.","فسخ باید کتبی باشد."],
 ["wiso","der Betriebsrat","شورای کارکنان","Der Betriebsrat vertritt die Arbeitnehmer.","شورای کارکنان نماینده کارمندان است."],
 ["wiso","der Tarifvertrag","قرارداد تعرفه‌ای","Der Tarifvertrag regelt Lohn und Arbeitszeit.","قرارداد تعرفه‌ای حقوق و ساعت کار را تنظیم می‌کند."]
].map((x,i)=>({id:"vocab-"+i,group:x[0],word:x[1],fa:x[2],sentence:x[3],sentenceFa:x[4]}));
let vocabSession=null;
function vocabGroupLabel(id){const g=VOCAB_GROUPS.find(x=>x.id===id);return g?g.icon+" "+(lang==="fa"?g.fa:g.de):id;}
function renderVocabHome(){
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">🗣️ ${t("vocab")}</div>
    <h2>${lang==="fa"?"کلمات و جمله‌های مهم امتحان":"Wichtige Prüfungswörter und Sätze"}</h2>
    <p>${lang==="fa"?"کلمه آلمانی، معنی فارسی، جمله ساده امتحانی و ترجمه‌اش. جست‌وجو کن، فلش‌کارت بزن یا آزمون بده؛ اشتباه‌ها با تکرار هوشمند برمی‌گردند.":"Deutsches Wort, persische Bedeutung, einfacher Prüfungssatz und Übersetzung. Suche, lerne mit Karten oder mache ein Quiz; Fehler kommen mit SRS zurück."}</p>
    <div class="actions">
      <button class="gold-btn big-btn" onclick="startVocabCards()">🃏 ${lang==="fa"?"فلش‌کارت واژگان":"Wortschatz-Karten"}</button>
      <button class="ghost-btn big-btn" onclick="startVocabQuiz()">🎯 ${lang==="fa"?"آزمون واژگان":"Wortschatz-Quiz"}</button>
    </div>
  </section>
  <section class="panel glass">
    <label for="vocabSearch">🔎 ${lang==="fa"?"جست‌وجو فارسی یا آلمانی":"Suche Persisch oder Deutsch"}</label>
    <input type="text" id="vocabSearch" placeholder="Polizei / پلیس / Gefahr / خطر" oninput="drawVocabList()">
    <div class="chips">${VOCAB_GROUPS.map(g=>`<button class="chip" onclick="filterVocab('${g.id}')">${g.icon} ${esc(lang==="fa"?g.fa:g.de)}</button>`).join("")}
    <button class="chip" onclick="filterVocab('all')">♛ ${lang==="fa"?"همه":"Alle"}</button></div>
    <div id="vocabList"></div>
  </section>`;
  vocabSession={filter:"all"};
  drawVocabList();
}
function filterVocab(group){vocabSession={filter:group};drawVocabList();}
function drawVocabList(){
  const q=normalizeDe($("#vocabSearch")?.value||""),filter=(vocabSession&&vocabSession.filter)||"all";
  const rows=VOCAB.filter(v=>(filter==="all"||v.group===filter)&&
    (!q||normalizeDe(v.word+" "+v.sentence).includes(q)||v.fa.includes($("#vocabSearch")?.value||"")||v.sentenceFa.includes($("#vocabSearch")?.value||"")));
  $("#vocabList").innerHTML=`<p class="small">${rows.length} ${lang==="fa"?"کلمه":"Wörter"}</p><div class="list">
    ${rows.map(v=>`<article class="mistake">
      <span class="badge">${esc(vocabGroupLabel(v.group))}</span>
      <h3 class="de" dir="ltr">🇩🇪 ${esc(v.word)}</h3><p>🇮🇷 ${esc(v.fa)}</p>
      <div class="sentence de" dir="ltr">${esc(v.sentence)}</div><p>${esc(v.sentenceFa)}</p>
      <p class="small">📅 ${lang==="fa"?"مرور بعدی":"Nächste Wiederholung"}: ${esc(dueLabel(state.srs[v.id]?.due))}</p>
      ${voiceBar(v.fa+". "+v.sentenceFa, v.word+". "+v.sentence)}
    </article>`).join("")||`<p>${lang==="fa"?"چیزی پیدا نشد.":"Nichts gefunden."}</p>`}</div>`;
}
function startVocabCards(){
  const due=VOCAB.filter(v=>state.srs[v.id]&&state.srs[v.id].due<=Date.now());
  const fresh=VOCAB.filter(v=>!state.srs[v.id]);
  vocabSession={mode:"cards",items:shuffle([...due,...fresh,...VOCAB]).filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i).slice(0,20),index:0,flipped:false};
  renderVocabCard();
}
function renderVocabCard(){
  const s=vocabSession,v=s.items[s.index];
  if(!v){$("#view").innerHTML=`<section class="hero glass center"><h2>🏆 ${t("finished")}</h2><div class="actions center-actions"><button class="gold-btn big-btn" onclick="startVocabCards()">${t("again")}</button><button class="ghost-btn big-btn" onclick="renderVocabHome()">🗣️ ${t("vocab")}</button></div></section>`;return;}
  $("#view").innerHTML=`<section class="panel glass">
    <div class="mode-head"><div><span class="badge">🃏 ${t("vocab")} · ${esc(vocabGroupLabel(v.group))}</span><h2>${s.index+1} ${t("of")} ${s.items.length}</h2></div></div>
    <div class="flashcard">
      <div class="big de" dir="ltr">🇩🇪 ${esc(v.word)}</div>
      ${s.flipped?`<p>🇮🇷 ${esc(v.fa)}</p><div class="sentence de" dir="ltr">${esc(v.sentence)}</div><p>${esc(v.sentenceFa)}</p>`:`<p class="small">${lang==="fa"?"اول معنی و جمله را از حافظه بگو.":"Sage zuerst Bedeutung und Satz aus dem Gedächtnis."}</p>`}
    </div>
    ${s.flipped?voiceBar(v.fa+". "+v.sentenceFa,v.word+". "+v.sentence):voiceBar("معنی این کلمه را از حافظه بگو.","Sage die Bedeutung dieses Wortes aus dem Gedächtnis: "+v.word)}
    ${s.flipped?`<div class="actions center-actions">
      <button class="gold-btn big-btn" onclick="gradeVocab(2)">✅ بلدم · <span class="de" dir="ltr">Kann ich</span></button>
      <button class="ghost-btn big-btn" onclick="gradeVocab(1)">🤔 سخت بود · <span class="de" dir="ltr">Schwer</span></button>
      <button class="ghost-btn big-btn" onclick="gradeVocab(0)">❌ بلد نیستم · <span class="de" dir="ltr">Kann ich nicht</span></button></div>`
      :`<div class="actions center-actions"><button class="gold-btn big-btn" onclick="vocabSession.flipped=true;renderVocabCard()">👁️ ${t("show")}</button></div>`}
  </section>`;
}
function gradeVocab(g){
  const v=vocabSession.items[vocabSession.index];
  scheduleSrs(v.id,g);
  record("vocab",g===2,{id:v.id,category:"vocab",keywords:v.word,promptFa:"معنی این کلمه چیست؟ "+v.word,promptDe:"Was bedeutet: "+v.word,answerText:v.word+" = "+v.fa},g===0?t("unknown"):"",{skipSrs:true});
  vocabSession.index++;vocabSession.flipped=false;renderVocabCard();
}
function startVocabQuiz(){
  const qs=shuffle(VOCAB).slice(0,12).map(v=>{
    const wrong=sample(VOCAB.filter(x=>x.group===v.group),3,v.id);
    const fill=wrong.length<3?sample(VOCAB,3-wrong.length,v.id):[];
    return mc(v.id,"معنی فارسی این کلمه چیست؟ "+v.word,"Was bedeutet auf Persisch: "+v.word+"?",
      opt(v.fa,v.word),[...wrong,...fill].map(x=>opt(x.fa,x.word)),v.sentenceFa,v.sentence,v.word,v.sentence);
  });
  qs.forEach(q=>q.category="vocab");
  startQuiz("vocab",qs);
}

/* ---------- Musterfragen: ready for user's sample questions tomorrow ---------- */
let musterSession=null;
function renderMusterHome(){
  const rows=state.musterQuestions||[];
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">📝 ${t("muster")} · <span class="de" dir="ltr">Musterfragen</span></div>
    <h2>${lang==="fa"?"نمونه سؤال‌های تو اینجا می‌آید":"Deine Musterfragen kommen hierher"}</h2>
    <p>${lang==="fa"?"فردا نمونه سؤال‌ها را بفرست؛ همه را در همین بخش می‌گذارم. هر سؤال فارسی و آلمانی می‌شود، جواب را آلمانی تایپ می‌کنی و بعد تصحیح و جواب نمونه را می‌بینی.":"Schicke morgen deine Musterfragen; ich lege alle in diesen Bereich. Jede Frage Persisch und Deutsch, Antwort auf Deutsch schreiben, danach Korrektur und Musterantwort."}</p>
  </section>
  ${rows.length?`<section class="grid">${rows.map((q,i)=>`<article class="card mode-card">
      <div class="mode-icon">📝</div><h3>${esc(q.titleFa||("سؤال "+(i+1)))}</h3>
      <p>${esc(q.promptFa)}</p><p class="small de" dir="ltr">${esc(q.promptDe)}</p>
      <button class="gold-btn big-btn" onclick="startMuster(${i})">${t("start")}</button>
      <button class="ghost-btn big-btn" onclick="deleteMuster(${i})">🗑️ ${lang==="fa"?"حذف":"Löschen"}</button>
    </article>`).join("")}</section>`
    :`<section class="panel glass center"><div style="font-size:64px">📭📝</div>
      <h3>${lang==="fa"?"هنوز نمونه سؤالی ثبت نشده است":"Noch keine Musterfragen gespeichert"}</h3>
      <p>${lang==="fa"?"این بخش آماده است. سؤال‌ها را فردا بفرست تا اینجا اضافه شوند؛ یا همین حالا خودت یک سؤال با فرم زیر ثبت کن.":"Dieser Bereich ist bereit. Schicke morgen die Fragen, oder trage jetzt selbst eine Frage ein."}</p></section>`}
  <section class="panel glass">
    <h3>➕ ${lang==="fa"?"ثبت نمونه سؤال":"Musterfrage eintragen"}</h3>
    <label>${lang==="fa"?"عنوان فارسی":"Titel Persisch"}</label><input type="text" id="musterTitleFa" placeholder="مثلاً: دزد در مغازه">
    <label>${lang==="fa"?"سؤال فارسی":"Frage Persisch"}</label><textarea id="musterPromptFa" placeholder="سؤال را فارسی بنویس"></textarea>
    <label class="de" dir="ltr">Frage Deutsch</label><textarea id="musterPromptDe" class="de" dir="ltr" placeholder="Frage auf Deutsch schreiben"></textarea>
    <label class="de" dir="ltr">Musterantwort Deutsch</label><textarea id="musterModel" class="de" dir="ltr" placeholder="Ich halte Abstand. Ich alarmiere die Polizei."></textarea>
    <label>${lang==="fa"?"معنی فارسی جواب نمونه":"Persische Bedeutung der Musterantwort"}</label><textarea id="musterModelFa"></textarea>
    <label class="de" dir="ltr">Schlüsselwörter, mit Komma</label><input type="text" id="musterKeywords" class="de" dir="ltr" placeholder="Abstand halten, Polizei alarmieren, dokumentieren">
    <div class="actions"><button class="gold-btn big-btn" onclick="addMuster()">💾 ${lang==="fa"?"ثبت سؤال":"Frage speichern"}</button></div>
    <div id="musterMsg"></div>
  </section>`;
}
function addMuster(){
  const q={id:"muster-"+Date.now(),titleFa:$("#musterTitleFa").value.trim(),
    promptFa:$("#musterPromptFa").value.trim(),promptDe:$("#musterPromptDe").value.trim(),
    model:$("#musterModel").value.trim(),modelFa:$("#musterModelFa").value.trim(),
    keywords:$("#musterKeywords").value.trim()};
  if(!q.promptFa&&!q.promptDe){$("#musterMsg").innerHTML=`<p class="feedback bad">⚠️ ${lang==="fa"?"حداقل سؤال فارسی یا آلمانی را بنویس.":"Bitte mindestens die Frage Persisch oder Deutsch schreiben."}</p>`;return;}
  state.musterQuestions=[...(state.musterQuestions||[]),q];saveState();renderMusterHome();
}
function deleteMuster(i){state.musterQuestions.splice(i,1);saveState();renderMusterHome();}
function startMuster(index){
  const q=(state.musterQuestions||[])[index];if(!q)return;
  musterSession={q,index,submitted:false};
  $("#view").innerHTML=`<section class="panel glass writing-panel">
    <div class="mode-head"><div><span class="badge">📝 ${t("muster")}</span><h2>${esc(q.titleFa||t("muster"))}</h2></div>
    <button class="ghost-btn big-btn" onclick="renderMusterHome()">↩ ${t("muster")}</button></div>
    ${bilingualQuestion(q.promptFa,q.promptDe)}
    <label for="musterAnswer">✍️ ${lang==="fa"?"جواب کتبی تو به آلمانی":"Deine schriftliche Antwort auf Deutsch"}</label>
    <textarea id="musterAnswer" class="de writing-answer" dir="ltr" lang="de" placeholder="Ich ..."></textarea>
    <div class="actions"><button class="gold-btn big-btn" onclick="submitMuster()">✅ ${t("check")}</button></div>
    <div id="musterCorrection"></div>
  </section>`;
  setTimeout(()=>$("#musterAnswer")?.focus(),50);
}
function submitMuster(){
  if(!musterSession||musterSession.submitted)return;
  musterSession.submitted=true;
  const q=musterSession.q,text=$("#musterAnswer")?.value||"",norm=normalizeDe(text);
  const keys=String(q.keywords||"").split(",").map(x=>x.trim()).filter(Boolean);
  const checks=keys.map(k=>({label:k,ok:norm.includes(normalizeDe(k))}));
  const score=checks.length?Math.round(checks.filter(x=>x.ok).length/checks.length*100):(text.trim().length>=25?70:30);
  const ok=score>=60;
  record("muster",ok,{id:q.id,category:"muster",keywords:q.keywords,promptFa:q.promptFa,promptDe:q.promptDe,answerText:q.model},text.slice(0,240),{skipSrs:true});
  $("#musterCorrection").innerHTML=`<div class="feedback ${ok?"good":"bad"} writing-correction">
    <h4>${ok?"✅":"🌱"} ${score}%</h4>
    ${checks.length?`<div class="keywords" dir="ltr">${checks.map(x=>`<span class="${x.ok?"kw-ok":"kw-miss"}">${x.ok?"✓":"✗"} ${esc(x.label)}</span>`).join("")}</div>`:""}
    <h4>♛ ${lang==="fa"?"جواب نمونه":"Musterantwort"}</h4>
    <div class="sentence de" dir="ltr">🇩🇪 ${esc(q.model||"—")}</div><p>🇮🇷 ${esc(q.modelFa||"")}</p>
    <div class="actions"><button class="gold-btn big-btn" onclick="startMuster(${musterSession.index})">↺ ${t("again")}</button>
    <button class="ghost-btn big-btn" onclick="renderMusterHome()">📝 ${t("muster")}</button></div></div>`;
}

/* ---------- Definitionen: searchable reference for StGB, BGB, Recht, OWi, Begriffe ---------- */
let definitionsSession=null;
const DEFINITION_GROUPS=[
  {id:"all",icon:"♛",fa:"همه",de:"Alle"},
  {id:"stgb",icon:"⚖️",fa:"جرم‌های StGB",de:"Straftaten StGB"},
  {id:"bgb",icon:"🏠",fa:"مواد BGB",de:"BGB-Regeln"},
  {id:"recht",icon:"🛡️",fa:"دلیل‌های موجه",de:"Rechtfertigungsgründe"},
  {id:"owi",icon:"🏛️",fa:"تخلف‌های اداری",de:"Ordnungswidrigkeiten"},
  {id:"concept",icon:"🧠",fa:"مفاهیم عمومی",de:"Allgemeine Begriffe"}
];
function definitionItems(){
  return [
    ...CRIMES.map(x=>({...x,group:"stgb"})),
    ...BGB_ITEMS.map(x=>({...x,group:"bgb"})),
    ...RECHT_ITEMS.map(x=>({...x,group:"recht"})),
    ...OWI_ITEMS.map(x=>({...x,group:"owi"})),
    ...GENERAL_CONCEPTS.map(x=>({...x,group:"concept"}))
  ];
}
function definitionGroupLabel(id){const g=DEFINITION_GROUPS.find(x=>x.id===id);return g?g.icon+" "+(lang==="fa"?g.fa:g.de):id;}
function renderDefinitionsHome(){
  const items=definitionItems();
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">📖 ${t("definitions")} · <span class="de" dir="ltr">Definitionen</span></div>
    <h2>${lang==="fa"?"همه تعریف‌ها، کامل و قابل جست‌وجو":"Alle Definitionen, vollständig und durchsuchbar"}</h2>
    <p>${lang==="fa"?`${CRIMES.length} جرم StGB، ${BGB_ITEMS.length} ماده BGB، ${RECHT_ITEMS.length} دلیل موجه، ${OWI_ITEMS.length} تخلف اداری و ${GENERAL_CONCEPTS.length} مفهوم عمومی. هر مورد: نام و پاراگراف آلمانی، تعریف فارسی، عناصر قانونی، داستان فارسی و آلمانی، میانبر حفظ‌کردن و جمله آماده امتحان.`:`${CRIMES.length} Straftaten StGB, ${BGB_ITEMS.length} BGB-Regeln, ${RECHT_ITEMS.length} Rechtfertigungsgründe, ${OWI_ITEMS.length} Ordnungswidrigkeiten und ${GENERAL_CONCEPTS.length} allgemeine Begriffe. Jeder Eintrag: deutscher Name und Paragraph, persische Definition, Tatbestandsmerkmale, Geschichte Persisch und Deutsch, Merkhilfe und Prüfungssatz.`}</p>
    <div class="actions">
      <button class="gold-btn big-btn" onclick="go('cards')">🃏 ${lang==="fa"?"فلش‌کارت تصویری":"Bild-Lernkarten"}</button>
      <button class="ghost-btn big-btn" onclick="go('trs')">🕵️ TRS Detective</button>
    </div>
  </section>
  <section class="panel glass">
    <label for="definitionSearch">🔎 ${lang==="fa"?"جست‌وجو فارسی یا آلمانی":"Suche Persisch oder Deutsch"}</label>
    <input type="text" id="definitionSearch" placeholder="Diebstahl / سرقت / §242 / Notwehr / دفاع" oninput="drawDefinitionList()">
    <div class="chips">${DEFINITION_GROUPS.map(g=>`<button class="chip" onclick="filterDefinitions('${g.id}')">${g.icon} ${esc(lang==="fa"?g.fa:g.de)}</button>`).join("")}</div>
    <div id="definitionList"></div>
  </section>`;
  definitionsSession={filter:"all"};
  drawDefinitionList();
}
function filterDefinitions(group){definitionsSession={filter:group};drawDefinitionList();}
function drawDefinitionList(){
  const raw=$("#definitionSearch")?.value||"",q=normalizeDe(raw),filter=(definitionsSession&&definitionsSession.filter)||"all";
  const rows=definitionItems().filter(x=>(filter==="all"||x.group===filter)&&
    (!q||normalizeDe([x.name,x.para,x.keywords,x.definitionDe,x.clueDe,x.sentence].join(" ")).includes(q)||
      [x.fa,x.definitionFa,x.clue,x.shortcut].join(" ").includes(raw)));
  $("#definitionList").innerHTML=`<p class="small">${rows.length} ${lang==="fa"?"تعریف":"Definitionen"}</p><div class="list">
    ${rows.map(x=>`<article class="mistake definition-card">
      <span class="badge">${esc(definitionGroupLabel(x.group))}</span>
      <h3 class="de" dir="ltr">🇩🇪 ${esc(x.name)} · ${esc(x.para)}</h3>
      <p><b>🇮🇷 ${esc(x.fa)}</b></p>
      <p>📖 <b>${lang==="fa"?"تعریف":"Definition"}:</b> ${esc(x.definitionFa||x.fa)}</p>
      <p class="small de" dir="ltr">${esc(x.definitionDe||"")}</p>
      <p>🧩 <b>${lang==="fa"?"عناصر قانونی / کلمات کلیدی":"Tatbestand / Schlüsselwörter"}:</b> <span class="de" dir="ltr">${esc(x.elements||x.keywords||"")}</span></p>
      <p>🎬 <b>${lang==="fa"?"داستان":"Geschichte"}:</b> ${esc(x.clue||"")}</p>
      <p class="small de" dir="ltr">🇩🇪 ${esc(x.clueDe||"")}</p>
      <p>🧠 <b>${lang==="fa"?"میانبر حفظ‌کردن":"Merkhilfe"}:</b> ${esc(x.shortcut||"")}</p>
      ${x.parallel?`<p>⚖️ ${esc(x.parallel)}</p>`:""}
      ${x.trap?`<p>⚠️ <b>${lang==="fa"?"دام امتحانی":"Prüfungsfalle"}:</b> ${esc(x.trap)}</p>`:""}
      <div class="sentence de" dir="ltr">✍️ ${esc(x.sentence||"")}</div>
      ${voiceBar(x.fa+". "+(x.definitionFa||x.fa)+" داستان: "+(x.clue||"")+" میانبر: "+(x.shortcut||""),
                 x.name+", "+x.para+". "+(x.definitionDe||"")+" Geschichte: "+(x.clueDe||"")+" Prüfungssatz: "+(x.sentence||""))}
    </article>`).join("")||`<p>${lang==="fa"?"چیزی پیدا نشد.":"Nichts gefunden."}</p>`}</div>`;
}


/* ---------- Rechtschreibung: spelling test for important exam words ---------- */
const SPELLING_WORDS=[
["vorläufige Festnahme","بازداشت موقت توسط مردم/نگهبان","دزد تازه از مغازه فرار می‌کند و هویتش معلوم نیست؛ او را موقت نگه می‌داری و پلیس را خبر می‌کنی."],
["Rechtfertigungsgrund","دلیل موجه قانونی","دفاع مشروع داری، پس کارت غیرقانونی نیست؛ دلیل قانونی‌ات را در امتحان می‌نویسی."],
["Sicherheitskonzept","طرح امنیتی","برای یک ساختمان، خطرها، هدف حفاظت و اقدام‌ها را در یک طرح کامل می‌نویسی."],
["Gefährdung","به خطر افتادن / میزان خطر","درِ باز انبار در شب، خطر سرقت را بالا می‌برد."],
["Maßnahmen","اقدام‌ها","دوربین، قفل و گشت؛ همه اقدام‌های حفاظتی‌اند."],
["dokumentieren","ثبت و مستند کردن","بعد از حادثه، زمان و اتفاق را دقیق در گزارش می‌نویسی."],
["unverzüglich","فوراً، بدون تأخیر","بعد از نگه‌داشتن مجرم، بدون تأخیر به پلیس زنگ می‌زنی."],
["Tatbestand","عناصر قانونی جرم","اول چک می‌کنی اتفاق با تعریف قانون جور است یا نه."],
["Rechtswidrigkeit","غیرقانونی بودن عمل","اگر دلیل موجه نباشد، عمل غیرقانونی است."],
["Schuldunfähigkeit","نداشتن مسئولیت کیفری","کودک زیر ۱۴ سال مسئولیت کیفری ندارد."],
["Hausfriedensbruch","ورود/ماندن غیرمجاز در ملک دیگری","بعد از اخطار صاحب مغازه، فرد بیرون نمی‌رود."],
["Unterschlagung","تصاحب مال پیدا‌شده/امانی","کیف پیدا‌شده را برای خودت نگه می‌داری."],
["Sachbeschädigung","خسارت زدن به مال دیگری","شیشه مغازه را عمداً می‌شکنند."],
["Körperverletzung","آسیب بدنی","یک نفر به صورت دیگری مشت می‌زند و بینی‌اش خون می‌آید."],
["Bedrohung","تهدید","مرد می‌گوید: فردا تو را می‌کشم."],
["Nötigung","اجبار با زور یا تهدید","با تهدید، دیگری را مجبور به کاری می‌کنند."],
["Erpressung","اخاذی / باج‌گیری","می‌گوید پول بده وگرنه عکس‌ها را منتشر می‌کنم."],
["Betrug","کلاهبرداری","با دروغ، پول مردم را می‌گیرد."],
["Raub","زورگیری / سرقت با خشونت","با چاقو پول صندوق را می‌گیرد."],
["Diebstahl","سرقت","مخفیانه تلفن را از کیف برمی‌دارد."],
["Notwehr","دفاع مشروع","حمله همین حالا ادامه دارد و از خودت دفاع می‌کنی."],
["Notstand","وضعیت اضطراری","برای نجات جان، شیشه درِ همسایه را می‌شکنی."],
["Besitzdiener","نگه‌دارنده مال برای دیگری","نگهبان درها را برای صاحب ساختمان کنترل می‌کند؛ مالک نیست."],
["Schadensersatz","جبران خسارت","صاحب مغازه پول شیشه شکسته را می‌خواهد."],
["Ordnungswidrigkeit","تخلف اداری","پارک ممنوع است؛ جریمه دارد، زندان ندارد."],
["Bußgeld","جریمه اداری","اداره برای تخلف، جریمه پولی می‌فرستد."],
["Kundengespräch","گفت‌وگو با مشتری","نیاز مشتری را می‌پرسی و طرح امنیتی پیشنهاد می‌دهی."],
["Deeskalation","آرام‌سازی تنش","با صدای آرام و فاصله، دعوا را کم می‌کنی."],
["Alarmierung","خبر کردن / به صدا درآوردن هشدار","در خطر، پلیس یا آتش‌نشانی را خبر می‌کنی."],
["Evakuierung","تخلیه ساختمان","هنگام آتش، همه را از ساختمان بیرون می‌بری."],
["Brandschutz","حفاظت در برابر آتش","راه خروج، خاموش‌کننده و هشدار آتش را کنترل می‌کنی."],
["Erste Hilfe","کمک‌های اولیه","فرد بیهوش است؛ ۱۱۲ و اقدام نجات‌بخش انجام می‌دهی."],
["Arbeitszeitgesetz","قانون ساعت کار","شیفت خیلی طولانی و بدون استراحت، خلاف این قانون است."],
["Datenschutz","حفاظت از داده‌های شخصی","فیلم دوربین را بدون اجازه پخش نمی‌کنی."],
["Videoüberwachung","نظارت تصویری / دوربین مداربسته","دوربین ورودی را زیر نظر داری."],
["Zugangskontrolle","کنترل ورود","کارت و اجازه ورود افراد را بررسی می‌کنی."],
["Streifengang","گشت‌زنی نگهبان","شب در محوطه راه می‌روی و درها را چک می‌کنی."],
["Wachbuch","دفتر نگهبانی","اتفاق‌های شیفت را در دفتر می‌نویسی."],
["Vorfallsbericht","گزارش حادثه","بعد از دعوا، گزارش کامل حادثه را می‌نویسی."],
["der Vorgesetzte","سرپرست / مافوق","مشکل مهم را به سرپرستت خبر می‌دهی."],
["Polizei","پلیس","در جرم و خطر فوری، ۱۱۰ را می‌گیری."],
["Feuerwehr","آتش‌نشانی","آتش و دود می‌بینی و ۱۱۲ را می‌گیری."],
["Rettungsdienst","خدمات اورژانس","فرد زخمی به آمبولانس نیاز دارد."],
["Straftat","جرم کیفری","سرقت و زورگیری جرم‌اند و مجازات دارند."],
["Schuld","مسئولیت کیفری / تقصیر","در مرحله سوم TRS، عمد و مسئولیت را بررسی می‌کنی."],
["Vorsatz","عمد","فرد می‌داند و عمداً کار را انجام می‌دهد."],
["Fahrlässigkeit","بی‌احتیاطی / سهل‌انگاری","نردبان را بد می‌گذارد و همکارش زخمی می‌شود."],
["Versuch","شروع به جرم / تلاش ناموفق","قفل را می‌شکند ولی قبل از سرقت فرار می‌کند."],
["Anstiftung","تحریک دیگری به جرم","به دوستش می‌گوید برو دزدی کن."],
["Beihilfe","کمک به جرم دیگری","برای دزد، نردبان نگه می‌دارد."],
["Mittäterschaft","مشارکت در جرم","دو نفر با هم و با نقش مشترک جرم می‌کنند."],
["Unterlassen","ترک فعل / انجام ندادن وظیفه","می‌تواند کمک کند ولی هیچ کاری نمی‌کند."],
["Einwilligung","رضایت","برای گشتن کیف، رضایت صاحب کیف لازم است."],
["Hausrecht","حق صاحب ملک","صاحب ساختمان می‌تواند فرد مزاحم را بیرون کند."],
["Besitz","تصرف / در اختیار داشتن","کیف الان دست توست، حتی اگر مال تو نباشد."],
["Eigentum","مالکیت","خانه مال صاحب‌خانه است."],
["Besitzwehr","دفاع از تصرف","دزد کیف را می‌کشد و تو همان لحظه جلویش را می‌گیری."],
["Selbsthilfe","خود‌یاری قانونی محدود","بدهکار در حال فرار است و راه دیگری برای گرفتن حق نیست."],
["Notwehrüberschreitung","زیاده‌روی در دفاع مشروع","حمله تمام شده ولی باز هم مهاجم را می‌زنی."],
["entschuldigender Notstand","اضطرار عذرآورنده","از ترس جان خودت، کار اشتباه می‌کنی؛ موضوع مسئولیت است."],
["gegenwärtiger Angriff","حمله فعلی و در حال انجام","مشت همین حالا به سمتت می‌آید."],
["Verhältnismäßigkeit","تناسب اقدام","اقدامت باید به اندازه خطر باشد، نه بیشتر."],
["Erforderlichkeit","ضرورت اقدام","فقط اقدامی را انجام می‌دهی که برای دفع خطر لازم است."],
["Gefahr","خطر","دود و آتش یعنی خطر فوری."],
["Täter","مجرم / انجام‌دهنده جرم","مجرم بعد از سرقت فرار می‌کند."],
["Zeuge","شاهد","شاهد دعوا را دیده و به پلیس می‌گوید."],
["Waffe","سلاح","چاقو و اسلحه، فاصله و پلیس می‌خواهد."],
["Messer","چاقو","مرد با چاقو تهدید می‌کند؛ نزدیک نمی‌شوی."],
["Drohung","تهدید کردن","با حرف، دیگری را می‌ترساند."],
["Gewalt","خشونت / زور","با هل‌دادن و زدن، پول را می‌گیرد."],
["Widerstand","مقاومت","مجرم هنگام نگه‌داشتن، مقاومت می‌کند."],
["Fluchtgefahr","خطر فرار","مجرم تازه جرم کرده و می‌خواهد فرار کند."],
["Identität","هویت","نام و مشخصات فرد معلوم نیست."],
["Festnahme","بازداشت / نگه‌داشتن مجرم","پلیس مجرم را بازداشت می‌کند."],
["Durchsuchung","بازرسی / گشتن","گشتن بدن و کیف کار پلیس است، نه نگهبان."],
["Taschenkontrolle","کنترل کیف","فقط با رضایت صاحب کیف، داخلش را نگاه می‌کنی."],
["Verdacht","شک / ظن","فقط شک داری؛ هنوز جرم تازه ندیده‌ای."],
["Beweismittel","مدرک / دلیل جرم","فیلم دوربین و چاقو را برای پلیس نگه می‌داری."],
["Strafanzeige","شکایت کیفری","بعد از سرقت، نزد پلیس شکایت ثبت می‌شود."],
["Ermittlung","تحقیق و بررسی پلیس","پلیس شاهدها و فیلم‌ها را بررسی می‌کند."],
["Behörde","اداره دولتی","جریمه تخلف اداری از اداره می‌آید."],
["Ordnungsamt","اداره نظم شهری","تخلف پارک و نظم عمومی را پیگیری می‌کند."],
["Verstoß","تخلف / نقض قانون","بدون اجازه وارد منطقه ممنوع می‌شود."],
["Bußgeldbescheid","برگ جریمه اداری","نامه جریمه با مبلغ و مهلت پرداخت می‌رسد."],
["Arbeitsvertrag","قرارداد کار","حقوق و ساعت کار در قرارداد نوشته شده است."],
["Kündigung","فسخ قرارداد کار","فسخ باید کتبی باشد."],
["Sozialversicherung","بیمه اجتماعی","بیمه درمان، بازنشستگی و بیکاری را پوشش می‌دهد."],
["Betriebsrat","شورای کارکنان","نماینده کارکنان در شرکت است."],
["Tarifvertrag","قرارداد تعرفه‌ای کار","حقوق و ساعت کار یک صنف را تنظیم می‌کند."],
["Arbeitszeit","ساعت کار","شیفت تو هشت ساعت است."],
["Ruhezeit","زمان استراحت بین شیفت‌ها","بعد از شیفت شب، استراحت قانونی لازم است."],
["Mindestlohn","حداقل دستمزد","کارفرما نمی‌تواند کمتر از حداقل قانونی بدهد."],
["Schutzziel","هدف حفاظت","اول جان افراد، بعد مال و ساختمان."],
["Risikoanalyse","تحلیل خطر","خطرها را پیدا و اندازه‌شان را حساب می‌کنی."],
["Risikobewertung","ارزیابی خطر","احتمال و خسارت را در ماتریس ریسک می‌گذاری."],
["Eintrittswahrscheinlichkeit","احتمال وقوع","چقدر ممکن است سرقت اتفاق بیفتد؟"],
["Schadensausmaß","میزان خسارت","اگر آتش بگیرد، خسارت چقدر بزرگ است؟"],
["Kontrollgang","گشت کنترل","درها، پنجره‌ها و راه‌های خروج را چک می‌کنی."],
["Schließdienst","خدمات قفل‌کردن ساختمان","شب همه درها را قفل و ثبت می‌کنی."],
["Schlüsselverwaltung","مدیریت کلیدها","کلیدها را با امضا تحویل می‌دهی و پس می‌گیری."],
["Alarmanlage","سیستم هشدار","درِ انبار باز می‌شود و آژیر به صدا درمی‌آید."],
["Brandmeldeanlage","سیستم اعلام حریق","دود را تشخیص می‌دهد و هشدار آتش می‌فرستد."],
["Feuerlöscher","کپسول آتش‌نشانی","آتش کوچک را با کپسول خاموش می‌کنی."],
["Notausgang","خروج اضطراری","راه خروج اضطراری همیشه باید باز باشد."],
["Fluchtweg","مسیر فرار از خطر","مسیر خروج را از وسیله خالی نگه می‌داری."],
["Sammelplatz","محل تجمع بعد از تخلیه","بعد از خروج، همه در محل تجمع جمع می‌شوند."],
["Bewusstlosigkeit","بیهوشی","فرد جواب نمی‌دهد و نفسش را چک می‌کنی."],
["Wiederbelebung","احیای قلبی","اگر نفس نمی‌کشد، ماساژ قلبی شروع می‌کنی."],
["Blutung","خونریزی","روی زخم فشار می‌آوری و کمک خبر می‌کنی."],
["Verletzung","آسیب / جراحت","دست همکارت بریده و زخمی شده است."],
["Notruf","تماس اضطراری","۱۱۲ برای آتش و اورژانس، ۱۱۰ برای پلیس."],
["Schichtübergabe","تحویل شیفت","اتفاق‌های شیفت را به نگهبان بعدی می‌گویی."],
["Dienstplan","برنامه شیفت کاری","می‌بینی چه کسی شب و چه کسی روز کار می‌کند."],
["Sicherheitskraft","نیروی امنیتی / نگهبان","تو به‌عنوان نیروی امنیتی از افراد و ساختمان حفاظت می‌کنی."],
["Objektschutz","حفاظت از ساختمان/محل","از یک کارخانه یا ساختمان نگهبانی می‌کنی."],
["Veranstaltungsschutz","امنیت مراسم","در کنسرت، ورود و جمعیت را کنترل می‌کنی."],
["Personenschutz","حفاظت از شخص","از یک فرد مهم محافظت می‌کنی."],
["Werkschutz","حراست کارخانه","دروازه و محوطه کارخانه را کنترل می‌کنی."],
["Besucherkontrolle","کنترل بازدیدکنندگان","نام و کارت مهمان‌ها را ثبت می‌کنی."],
["Ausweiskontrolle","کنترل کارت شناسایی","کارت شناسایی فرد را بررسی می‌کنی."],
["Fahrzeugkontrolle","کنترل خودرو","خودروهای ورودی کارخانه را بررسی می‌کنی."],
["Gelände","محوطه","شب محوطه شرکت را گشت می‌زنی."],
["Zaunanlage","حصار / فنس محوطه","سوراخ حصار را گزارش می‌دهی."],
["Beleuchtung","روشنایی","چراغ محوطه تاریک، خطر را بالا می‌برد."],
["Überwachung","نظارت","ورودی و دوربین‌ها را زیر نظر داری."],
["Aufzeichnung","ضبط فیلم/صدا","فیلم دوربین برای پلیس نگه داشته می‌شود."],
["Berechtigung","مجوز / حق دسترسی","فقط افراد مجاز وارد اتاق سرور می‌شوند."],
["Zutrittsberechtigung","مجوز ورود","کارت تو اجازه ورود به بخش را می‌دهد."],
["Hausverbot","ممنوعیت ورود به ساختمان","فرد مزاحم دیگر حق ورود ندارد."],
["Platzverweis","دستور ترک محل","پلیس به فرد می‌گوید محل را ترک کند."],
["Beschwerde","شکایت مشتری","مشتری از رفتار نگهبان شکایت می‌کند."],
["Einwand","اعتراض مشتری","مشتری می‌گوید قیمت طرح امنیتی زیاد است."],
["Angebot","پیشنهاد قیمت","قیمت و خدمات را کتبی به مشتری می‌دهی."],
["Kostenberechnung","محاسبه هزینه","ساعت نگهبان و دستمزد را حساب می‌کنی."],
["Personalbedarf","نیاز نیروی انسانی","برای پست ۲۴/۷ چند نفر لازم است؟"],
["Schichtdienst","کار شیفتی","روز، شب و آخر هفته شیفت داری."],
["Nachtschicht","شیفت شب","از شب تا صبح نگهبانی می‌دهی."],
["Zuverlässigkeit","قابل اعتماد بودن","مشتری به نگهبان قابل اعتماد نیاز دارد."],
["Verantwortung","مسئولیت","در شیفت، مسئولیت امنیت با توست."],
["Aufmerksamkeit","توجه و هوشیاری","صدای عجیب را زود متوجه می‌شوی."],
["Beobachtung","مشاهده دقیق","رفتار فرد مشکوک را زیر نظر می‌گیری."],
["Meldung","گزارش دادن","خطر را فوراً به سرپرست گزارش می‌دهی."]
].map((x,i)=>({id:"spelling-"+i,word:x[0],fa:x[1],storyFa:x[2]}));
let spellingSession=null;
function spellingStats(){state.spelling={...defaultState().spelling,...(state.spelling||{})};return state.spelling;}
function spellingDueWords(){const now=Date.now();return SPELLING_WORDS.filter(w=>state.srs[w.id]&&(state.srs[w.id].lapses||0)>0&&state.srs[w.id].due<=now);}
function spellingMastered(){return SPELLING_WORDS.filter(w=>(state.srs[w.id]?.level||0)>=3).length;}
function cleanSpelling(x){return String(x||"").trim().replace(/\s+/g," ");}
function spellingAlign(typed,target){
  const a=[...typed],b=[...target],n=a.length,m=b.length;
  const dp=Array.from({length:n+1},()=>Array(m+1).fill(0));
  for(let i=0;i<=n;i++)dp[i][0]=i;
  for(let j=0;j<=m;j++)dp[0][j]=j;
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)
    dp[i][j]=Math.min(dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1),dp[i-1][j]+1,dp[i][j-1]+1);
  const ops=[];let i=n,j=m;
  while(i>0||j>0){
    if(i>0&&j>0&&dp[i][j]===dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){
      ops.unshift({type:a[i-1]===b[j-1]?"match":"sub",typed:a[i-1],target:b[j-1]});i--;j--;
    }else if(i>0&&dp[i][j]===dp[i-1][j]+1){
      ops.unshift({type:"extra",typed:a[i-1],target:""});i--;
    }else{
      ops.unshift({type:"missing",typed:"",target:b[j-1]});j--;
    }
  }
  return ops;
}
function spellingHints(typed,target){
  const hints=[];
  if(typed.toLowerCase()===target.toLowerCase()&&typed!==target)
    hints.push(lang==="fa"?"🔠 حروف درست‌اند، ولی بزرگ و کوچک مهم است: اسم‌های آلمانی با حرف بزرگ شروع می‌شوند.":"🔠 Buchstaben richtig, aber Groß-/Kleinschreibung: Deutsche Nomen schreibt man groß.");
  const pairs=[["ae","ä"],["oe","ö"],["ue","ü"],["ss","ß"]];
  pairs.forEach(([plain,special])=>{
    if(target.toLowerCase().includes(special)&&typed.toLowerCase().includes(plain))
      hints.push(lang==="fa"?`✏️ در امتحان «${special}» بنویس، نه «${plain}».`:`✏️ In der Prüfung „${special}“ schreiben, nicht „${plain}“.`);
  });
  [["a","ä"],["o","ö"],["u","ü"]].forEach(([plain,special])=>{
    if(target.includes(special)&&!typed.includes(special)&&!hints.some(h=>h.includes(special)))
      hints.push(lang==="fa"?`👀 دو نقطه روی «${special}» را فراموش نکن؛ «${plain}» با «${special}» فرق دارد.`:`👀 Die Punkte auf „${special}“ nicht vergessen; „${plain}“ ist nicht „${special}“.`);
  });
  if(target.includes("ß")&&!typed.includes("ß")&&!hints.some(h=>h.includes("ß")))
    hints.push(lang==="fa"?"👀 حرف «ß» را دقیق بنویس؛ با s یا ss یکی نیست.":"👀 Das „ß“ exakt schreiben; es ist nicht s oder ss.");
  if(target.includes("sch")&&!typed.toLowerCase().includes("sch"))
    hints.push(lang==="fa"?"🧩 تکه «sch» را مثل یک صدا حفظ کن: s + c + h.":"🧩 „sch“ als einen Laut merken: s + c + h.");
  if(target.includes("ie")&&typed.toLowerCase().includes("ei"))
    hints.push(lang==="fa"?"🧩 اینجا «ie» است، نه «ei»؛ ترتیب حروف را چک کن.":"🧩 Hier steht „ie“, nicht „ei“; Reihenfolge prüfen.");
  return hints;
}
function spellingDiffHtml(typed,target){
  const ops=spellingAlign(typed,target);
  const counts={sub:0,extra:0,missing:0};
  ops.forEach(o=>{if(counts[o.type]!==undefined)counts[o.type]++;});
  const cell=(ch,cls,title)=>`<span class="spell-cell ${cls}" title="${esc(title)}">${ch===" "?"␣":esc(ch||"·")}</span>`;
  const typedRow=ops.map(o=>cell(o.typed,o.type==="match"?"spell-ok":o.type==="missing"?"spell-gap":"spell-bad",
    o.type==="match"?"richtig":o.type==="missing"?"fehlt":"falsch")).join("");
  const targetRow=ops.map(o=>cell(o.target,o.type==="match"?"spell-ok":o.type==="extra"?"spell-gap":"spell-fix",
    o.type==="match"?"richtig":o.type==="extra"?"zu viel":"so ist es richtig")).join("");
  const hints=spellingHints(typed,target);
  return `<div class="spelling-diff" dir="ltr">
    <p class="small">${lang==="fa"?"نوشته تو":"Deine Schreibweise"}:</p><div class="spell-row">${typedRow}</div>
    <p class="small">${lang==="fa"?"املای درست":"Richtige Schreibweise"}:</p><div class="spell-row">${targetRow}</div>
    <p>❌ ${counts.sub} ${lang==="fa"?"حرف اشتباه":"falsche Buchstaben"} · ➖ ${counts.missing} ${lang==="fa"?"حرف جاافتاده":"fehlende Buchstaben"} · ➕ ${counts.extra} ${lang==="fa"?"حرف اضافه":"zu viele Buchstaben"}</p>
    ${hints.map(h=>`<p>${esc(h)}</p>`).join("")}
  </div>`;
}
function renderSpellingHome(){
  const st=spellingStats(),due=spellingDueWords();
  const firstAcc=(state.modes.spelling&&state.modes.spelling.answered)?Math.round(state.modes.spelling.correct/state.modes.spelling.answered*100):0;
  $("#view").innerHTML=`
  <section class="hero glass"><div class="badge">✏️ ${t("spelling")} · <span class="de" dir="ltr">Rechtschreibung</span></div>
    <h2>${lang==="fa"?"کلمات مهم را دقیق بنویس، مثل امتحان":"Wichtige Wörter exakt schreiben, wie in der Prüfung"}</h2>
    <p>${lang==="fa"?`معنی فارسی و داستان را می‌بینی، کلمه آلمانی را تایپ می‌کنی. اگر غلط باشد، حرف‌به‌حرف نشان می‌دهم کجا اشتباه، جاافتاده یا اضافه است و تا درست ننویسی همان کلمه تکرار می‌شود. ${SPELLING_WORDS.length} کلمه مهم امتحان.`:`Persische Bedeutung und Geschichte sehen, deutsches Wort tippen. Bei Fehlern zeige ich Buchstabe für Buchstabe, was falsch, fehlend oder zu viel ist, und das Wort wird wiederholt, bis es richtig geschrieben ist. ${SPELLING_WORDS.length} wichtige Prüfungswörter.`}</p>
    <div class="actions">
      <button class="gold-btn big-btn" onclick="startSpelling(15)">✏️ ${lang==="fa"?"شروع تست املا، ۱۵ کلمه":"Rechtschreibtest starten, 15 Wörter"}</button>
      ${due.length?`<button class="ghost-btn big-btn" onclick="startSpelling(${Math.min(20,due.length)},true)">🔁 ${lang==="fa"?`فقط غلط‌های سررسیدشده (${due.length})`:`Nur fällige Fehler (${due.length})`}</button>`:""}
      <button class="ghost-btn big-btn" onclick="startSpelling(30)">🔥 ${lang==="fa"?"تمرین قدرتی، ۳۰ کلمه":"Power-Training, 30 Wörter"}</button>
    </div>
  </section>
  <section class="stats">
    <div class="stat glass"><strong>${SPELLING_WORDS.length}</strong><span>${lang==="fa"?"کلمه مهم":"wichtige Wörter"}</span></div>
    <div class="stat glass"><strong>${firstAcc}%</strong><span>${lang==="fa"?"درست در تلاش اول":"richtig beim ersten Versuch"}</span></div>
    <div class="stat glass"><strong>🔥 ${st.streak||0}</strong><span>${lang==="fa"?"زنجیره درست":"richtige Serie"} · 🏆 ${st.bestStreak||0}</span></div>
    <div class="stat glass"><strong>${due.length}</strong><span>${lang==="fa"?"غلط سررسیدشده امروز":"heute fällige Fehler"}</span></div>
    <div class="stat glass"><strong>${spellingMastered()}</strong><span>${lang==="fa"?"کلمه مسلط‌شده":"gemeisterte Wörter"}</span></div>
  </section>
  <section class="panel glass">
    <h3>👀 ${lang==="fa"?"قانون‌های طلایی املا":"Goldene Rechtschreibregeln"}</h3>
    <p>${lang==="fa"?"اسم‌ها با حرف بزرگ: <b dir=\"ltr\">die Polizei, der Täter, das Hausrecht</b>. دو نقطه‌ها مهم‌اند: <b dir=\"ltr\">ä ö ü</b> و حرف <b dir=\"ltr\">ß</b> را دقیق بنویس، نه ss. تکه‌های پرتکرار را حفظ کن: <b dir=\"ltr\">sch, ch, ie, ei, -ung, -heit, -keit, -schaft</b>. کلمه بلند را تکه‌تکه کن: <b dir=\"ltr\">Sicherheits-konzept, Rechts-fertigungs-grund, vor-läufige Fest-nahme</b>.":"Nomen groß: <b>die Polizei, der Täter, das Hausrecht</b>. Umlaute <b>ä ö ü</b> und <b>ß</b> exakt schreiben, nicht ss. Häufige Teile merken: <b>sch, ch, ie, ei, -ung, -heit, -keit, -schaft</b>. Lange Wörter teilen: <b>Sicherheits-konzept, Rechts-fertigungs-grund, vor-läufige Fest-nahme</b>."}</p>
  </section>
  <section class="panel glass">
    <h3>📚 ${lang==="fa"?"بانک کلمات برای مطالعه":"Wortbank zum Lernen"}</h3>
    <label for="spellingSearch">🔎 ${lang==="fa"?"جست‌وجو فارسی یا آلمانی":"Suche Persisch oder Deutsch"}</label>
    <input type="text" id="spellingSearch" placeholder="Festnahme / بازداشت / Gefahr / خطر" oninput="drawSpellingBank()">
    <div id="spellingBank"></div>
  </section>`;
  drawSpellingBank();
}
function drawSpellingBank(){
  const raw=$("#spellingSearch")?.value||"",q=normalizeDe(raw);
  const rows=SPELLING_WORDS.filter(w=>!q||normalizeDe(w.word).includes(q)||w.fa.includes(raw)||w.storyFa.includes(raw));
  $("#spellingBank").innerHTML=`<p class="small">${rows.length} ${lang==="fa"?"کلمه":"Wörter"}</p><div class="list">
    ${rows.map(w=>`<article class="mistake"><h3 class="de" dir="ltr">🇩🇪 ${esc(w.word)}</h3>
      <p>🇮🇷 ${esc(w.fa)}</p><p class="small">🎬 ${esc(w.storyFa)}</p>
      <p class="small">📅 ${lang==="fa"?"مرور بعدی":"Nächste Wiederholung"}: ${esc(dueLabel(state.srs[w.id]?.due))}</p></article>`).join("")}</div>`;
}
function startSpelling(count=15,onlyDue=false){
  const due=spellingDueWords(),fresh=SPELLING_WORDS.filter(w=>!state.srs[w.id]);
  const pool=onlyDue?shuffle(due):shuffle([...due,...fresh,...SPELLING_WORDS])
    .filter((w,i,a)=>a.findIndex(x=>x.id===w.id)===i);
  spellingSession={queue:pool.slice(0,count).map(w=>({word:w,tries:0,hadWrong:false,requeued:false,recorded:false})),
    total:Math.min(count,pool.length),done:0,firstTry:0,points:0,streak:0,bestStreak:0,phase:"answer",lastTyped:""};
  renderSpelling();
}
function renderSpelling(){
  const s=spellingSession,item=s&&s.queue[0];
  if(!item){
    const pct=s.total?Math.round(s.firstTry/s.total*100):0;
    $("#view").innerHTML=`<section class="hero glass center"><div style="font-size:72px">🏆✏️</div>
      <h2>${t("finished")} · ${pct}%</h2>
      <p>${lang==="fa"?`از ${s.total} کلمه، ${s.firstTry} کلمه را در تلاش اول درست نوشتی. امتیاز: ${s.points} · بهترین زنجیره: 🔥 ${s.bestStreak}. غلط‌ها با تکرار هوشمند برمی‌گردند.`:`Von ${s.total} Wörtern hast du ${s.firstTry} beim ersten Versuch richtig geschrieben. Punkte: ${s.points} · beste Serie: 🔥 ${s.bestStreak}. Fehler kommen mit SRS zurück.`}</p>
      <div class="progress"><i style="width:${pct}%"></i></div>
      <div class="actions center-actions">
        <button class="gold-btn big-btn" onclick="startSpelling(15)">↺ ${t("again")}</button>
        <button class="ghost-btn big-btn" onclick="renderSpellingHome()">✏️ ${t("spelling")}</button>
        <button class="ghost-btn big-btn" onclick="go('stats')">📊 ${t("stats")}</button>
      </div></section>`;
    return;
  }
  const w=item.word,letters=w.word.replace(/ /g,"").length;
  $("#view").innerHTML=`<section class="panel glass spelling-panel">
    <div class="mode-head"><div><span class="badge">✏️ ${t("spelling")} · <span class="de" dir="ltr">Rechtschreibung</span></span>
      <h2>${s.done+1} ${t("of")} ${s.total}</h2></div>
      <div class="timer">⭐ ${s.points} · 🔥 ${s.streak}</div></div>
    <div class="progress"><i style="width:${s.total?s.done/s.total*100:0}%"></i></div>
    <p class="retrieval-note">${lang==="fa"?"اول از حافظه بنویس؛ جواب درست را قبل از تلاش نمی‌بینی.":"Zuerst aus dem Gedächtnis schreiben; die richtige Schreibweise siehst du erst nach dem Versuch."}</p>
    <div class="story-box"><p>🇮🇷 <b>${esc(w.fa)}</b></p><p>🎬 ${esc(w.storyFa)}</p>
      <p class="small de" dir="ltr">🇩🇪 Schreibe das deutsche Wort exakt. ${letters} Buchstaben${w.word.includes(" ")?", zwei Wörter":""}.</p></div>
    <label for="spellingInput">✍️ ${lang==="fa"?"کلمه آلمانی را دقیق بنویس":"Deutsches Wort exakt schreiben"}</label>
    <input type="text" id="spellingInput" class="de spelling-input" dir="ltr" lang="de"
      autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
      placeholder="${lang==="fa"?"اینجا آلمانی بنویس...":"Hier auf Deutsch schreiben..."}"
      onkeydown="if(event.key==='Enter'){event.preventDefault();submitSpelling();}">
    <div class="actions">
      <button class="gold-btn big-btn" onclick="submitSpelling()">✅ ${t("check")}</button>
      <button class="ghost-btn big-btn" onclick="spellingHint()">💡 ${lang==="fa"?"راهنما: حرف اول":"Tipp: erster Buchstabe"}</button>
      <button class="ghost-btn big-btn" onclick="renderSpellingHome()">↩ ${t("spelling")}</button>
    </div>
    <div id="spellingHint"></div>
    <div id="spellingFeedback"></div>
  </section>`;
  setTimeout(()=>$("#spellingInput")?.focus(),50);
}
function spellingHint(){
  const item=spellingSession&&spellingSession.queue[0];if(!item)return;
  const w=item.word.word;
  const umlauts=[...w].filter(c=>"äöüÄÖÜß".includes(c));
  $("#spellingHint").innerHTML=`<div class="feedback"><p>💡 ${lang==="fa"?"حرف اول":"Erster Buchstabe"}: <b class="de" dir="ltr">${esc(w[0])}…</b> · ${w.replace(/ /g,"").length} ${lang==="fa"?"حرف":"Buchstaben"}${umlauts.length?` · ${lang==="fa"?"حرف‌های ویژه":"Sonderbuchstaben"}: <b class="de" dir="ltr">${esc([...new Set(umlauts)].join(" "))}</b>`:""}</p></div>`;
  $("#spellingInput")?.focus();
}
function submitSpelling(){
  const s=spellingSession,item=s&&s.queue[0];if(!item||s.phase==="correct")return;
  const w=item.word,typed=cleanSpelling($("#spellingInput")?.value||"");
  if(!typed){$("#spellingFeedback").innerHTML=`<div class="feedback bad">⚠️ ${lang==="fa"?"اول کلمه را بنویس.":"Bitte zuerst das Wort schreiben."}</div>`;return;}
  const st=spellingStats();st.attempts++;
  if(typed===w.word){
    const firstTry=item.tries===0&&!item.hadWrong;
    st.correct++;
    if(firstTry){st.firstTry++;s.firstTry++;st.streak=(st.streak||0)+1;s.streak++;s.points+=10;}
    else{s.points+=item.requeued?2:4;st.streak=0;s.streak=0;}
    st.bestStreak=Math.max(st.bestStreak||0,st.streak||0);
    s.bestStreak=Math.max(s.bestStreak,s.streak);
    if(!item.recorded){
      item.recorded=true;
      record("spelling",firstTry,{id:w.id,category:"spelling",keywords:w.word,
        promptFa:"املای آلمانی این معنی را بنویس: "+w.fa,promptDe:"Schreibe das deutsche Wort: "+w.fa,
        answerText:w.word},firstTry?"":s.lastTyped,{skipSrs:true});
      scheduleSrs(w.id,firstTry?2:1);saveState();
    }else{
      scheduleSrs(w.id,firstTry?2:1);saveState();
    }
    s.phase="correct";
    $("#spellingFeedback").innerHTML=`<div class="feedback good">
      <h4>${firstTry?"🏆":"✅"} ${lang==="fa"?(firstTry?"آفرین! در تلاش اول دقیق نوشتی.":"درست شد! حالا این املا در ذهنت می‌ماند."):(firstTry?"Stark! Beim ersten Versuch exakt richtig.":"Richtig! Diese Schreibweise bleibt jetzt im Kopf.")}</h4>
      <div class="sentence de" dir="ltr">🇩🇪 ${esc(w.word)}</div><p>🇮🇷 ${esc(w.fa)}</p>
      <p class="small">📅 ${lang==="fa"?"مرور بعدی":"Nächste Wiederholung"}: ${esc(dueLabel(state.srs[w.id]?.due))}</p>
      <div class="actions"><button class="gold-btn big-btn" onclick="nextSpelling()">${t("next")} →</button></div></div>`;
    return;
  }
  item.tries++;item.hadWrong=true;s.lastTyped=typed;
  st.streak=0;s.streak=0;
  if(!item.recorded){
    item.recorded=true;
    record("spelling",false,{id:w.id,category:"spelling",keywords:w.word,
      promptFa:"املای آلمانی این معنی را بنویس: "+w.fa,promptDe:"Schreibe das deutsche Wort: "+w.fa,
      answerText:w.word},typed,{skipSrs:true});
    scheduleSrs(w.id,0);saveState();
  }else saveState();
  s.phase="retry";
  $("#spellingFeedback").innerHTML=`<div class="feedback bad">
    <h4>🌱 ${lang==="fa"?"نزدیک شدی؛ حرف‌های قرمز را ببین و دوباره بنویس تا درست شود.":"Fast; sieh dir die roten Buchstaben an und schreibe es noch einmal, bis es richtig ist."}</h4>
    ${spellingDiffHtml(typed,w.word)}
    <p><b>${lang==="fa"?"حالا بدون نگاه‌کردن دوباره بنویس؛ بعد از درست‌نوشتن، کلمه آخر همین تمرین یک بار دیگر برمی‌گردد.":"Jetzt noch einmal ohne Abschreiben schreiben; nach der Korrektur kommt das Wort am Ende dieser Übung noch einmal zurück."}</b></p>
  </div>`;
  const input=$("#spellingInput");input.value="";input.focus();
}
function nextSpelling(){
  const s=spellingSession,item=s&&s.queue.shift();if(!item)return;
  s.done++;
  if(item.hadWrong&&!item.requeued){
    s.queue.push({word:item.word,tries:0,hadWrong:false,requeued:true,recorded:true});
    s.total++;
  }
  s.phase="answer";s.lastTyped="";
  renderSpelling();
}


/* ---------- PWA: installable app + offline ---------- */
let deferredInstallPrompt = null;
function isStandaloneApp(){
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}
function updateInstallUi(){
  const btn = $("#installBtn"), help = $("#installHelp");
  if(!btn) return;
  if(isStandaloneApp()){
    btn.textContent = lang === "fa" ? "✅ اپ نصب شده" : "✅ App installiert";
    btn.disabled = true;
    if(help) help.hidden = true;
    return;
  }
  btn.disabled = false;
  btn.textContent = lang === "fa" ? "📲 نصب اپ" : "📲 App installieren";
  if(help && !help.hidden) help.innerHTML = installHelpHtml();
}
function installHelpHtml(){
  return lang === "fa"
    ? `<h3>📲 نصب روی گوشی اندروید</h3>
       <p>۱) در Chrome روی سه‌نقطه ⋮ بالا بزن.</p>
       <p>۲) گزینه <b>«افزودن به صفحه اصلی» / Add to Home screen</b> یا <b>«نصب برنامه» / Install app</b> را انتخاب کن.</p>
       <p>۳) «نصب» را بزن؛ آیکون طلایی <b>IHK Trainer</b> روی صفحه گوشی می‌آید و بدون اینترنت هم باز می‌شود.</p>
       <p dir="ltr">Android Chrome: ⋮ Menü → „App installieren“ oder „Zum Startbildschirm hinzufügen“ → Installieren.</p>`
    : `<h3>📲 Auf Android installieren</h3>
       <p>1) In Chrome oben auf die drei Punkte ⋮ tippen.</p>
       <p>2) <b>„App installieren“</b> oder <b>„Zum Startbildschirm hinzufügen“</b> wählen.</p>
       <p>3) „Installieren“ tippen; das goldene Symbol <b>IHK Trainer</b> erscheint auf dem Handy und funktioniert auch offline.</p>
       <p>نصب روی گوشی: سه‌نقطه Chrome ← افزودن به صفحه اصلی / نصب برنامه ← نصب.</p>`;
}
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  updateInstallUi();
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  updateInstallUi();
});
(function initInstall(){
  const btn = $("#installBtn"), help = $("#installHelp");
  if(btn) btn.addEventListener("click", async () => {
    if(deferredInstallPrompt){
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch(e) {}
      deferredInstallPrompt = null;
      updateInstallUi();
      return;
    }
    if(help){
      help.innerHTML = installHelpHtml();
      help.hidden = !help.hidden;
      if(!help.hidden) help.scrollIntoView({behavior:"smooth", block:"nearest"});
    }
  });
  $$(".lang-btn").forEach(btn => btn.addEventListener("click", () => setTimeout(updateInstallUi, 0)));
  updateInstallUi();
})();
if("serviceWorker" in navigator && /^https?:$/.test(location.protocol)){
  const hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if(hadController && !sessionStorage.getItem("ihkTrainerSwReloaded")){
      sessionStorage.setItem("ihkTrainerSwReloaded","1");
      location.reload();
    }
  });
  window.addEventListener("load", async () => {
    try{
      const reg=await navigator.serviceWorker.register("./sw.js?v=20261226-4",{updateViaCache:"none"});
      await reg.update();
    }catch(e){}
  });
}
