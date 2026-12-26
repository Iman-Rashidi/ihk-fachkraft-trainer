/* Iman Rashidi IHK Fachkraft Trainer — Schutz & Sicherheit Academy — Deutsch / فارسی */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const sample = (arr,n,excludeId) => shuffle(arr.filter(x=>x.id!==excludeId)).slice(0,n);
const todayKey = () => new Date().toISOString().slice(0,10);

const I18N = {
  fa:{dashboard:"داشبورد",story:"داستان",trs:"TRS Detective",bgb:"BGB یا StGB",recht:"دلیل موجه",owi:"تخلف اداری",cards:"کارت یادگیری",sentence:"جمله‌سازی آلمانی",writing:"تایپ آلمانی",konzept:"طرح امنیتی",kunde:"گفت‌وگو با مشتری",exam:"امتحان زمان‌دار",mistakes:"دفتر اشتباه‌ها",daily:"۱۰ سؤال امروز",
  start:"شروع",next:"بعدی",back:"بازگشت",correct:"درست است",wrong:"اشتباه شد",answer:"پاسخ",explain:"توضیح",keywords:"کلمات کلیدی آلمانی",score:"امتیاز",progress:"پیشرفت",reset:"پیشرفت پاک شود؟",
  heroTitle:"Iman Rashidi IHK Fachkraft Trainer",heroSub:"Schutz & Sicherheit Academy — Deutsch / فارسی",
  heroText:"یادگیری داستانی و قدرتمند برای آزمون Fachkraft für Schutz und Sicherheit؛ جرم را پیدا کن، قانون را تشخیص بده، جمله آلمانی امتحان را بساز و هر روز قوی‌تر شو.",
  level:"سطح",xp:"XP",streak:"روز پیاپی",accuracy:"دقت",answered:"پاسخ داده‌شده",mastered:"کارت مسلط",mistakeCount:"اشتباه ثبت‌شده",
  choose:"گزینه درست را انتخاب کن",finished:"تمام شد",again:"دوباره تمرین کن",show:"نمایش پاسخ",known:"بلدم",hard:"سخت بود",unknown:"بلد نیستم",
  copy:"کپی متن آلمانی",check:"بررسی کن",build:"ساختن متن",time:"زمان",question:"سؤال",of:"از"},
  de:{dashboard:"Dashboard",story:"Story Mode",trs:"TRS Detective",bgb:"BGB oder StGB",recht:"Rechtfertigungsgründe",owi:"Ordnungswidrigkeiten",cards:"Lernkarten",sentence:"Satzbau",writing:"Deutsch schreiben",konzept:"Sicherheitskonzept",kunde:"Kundengespräch",exam:"Prüfungssimulator",mistakes:"Fehlerheft",daily:"Tägliche 10",
  start:"Start",next:"Weiter",back:"Zurück",correct:"Richtig",wrong:"Nicht richtig",answer:"Antwort",explain:"Erklärung",keywords:"Deutsche Schlüsselwörter",score:"Punkte",progress:"Fortschritt",reset:"Fortschritt löschen?",
  heroTitle:"Iman Rashidi IHK Fachkraft Trainer",heroSub:"Schutz & Sicherheit Academy — Deutsch / فارسی",
  heroText:"Starkes, storybasiertes Training für die IHK-Prüfung Fachkraft für Schutz und Sicherheit: Straftaten erkennen, Rechtsgrundlagen anwenden und prüfungssichere deutsche Sätze formulieren.",
  level:"Level",xp:"XP",streak:"Tage-Serie",accuracy:"Genauigkeit",answered:"Beantwortet",mastered:"Gemeisterte Karten",mistakeCount:"Gespeicherte Fehler",
  choose:"Wähle die richtige Antwort",finished:"Fertig",again:"Noch einmal üben",show:"Antwort zeigen",known:"Kann ich",hard:"Schwer",unknown:"Kann ich nicht",
  copy:"Deutschen Text kopieren",check:"Prüfen",build:"Text erstellen",time:"Zeit",question:"Frage",of:"von"}
};

const MODES = [
  ["dashboard","♛"],["daily","🔥"],["story","🎬"],["trs","🕵️"],["bgb","⚖️"],["recht","🛡️"],["owi","🏛️"],
  ["cards","🃏"],["sentence","🧩"],["writing","✍️"],["konzept","🏰"],["kunde","🤝"],["exam","⏱️"],["mistakes","📓"]
];

let state = loadState();
let lang = state.lang || "fa";
let currentMode = "dashboard";
let quiz = null;
let cardSession = null;
let sentenceSession = null;
let writingSession = null;
let writingTimer = null;
let examTimer = null;

function defaultState(){return {lang:"fa",xp:0,answered:0,correct:0,modes:{},mistakes:[],srs:{},lastDay:"",streak:0,days:{},writing:{attempts:0,best:0,last:0,scores:{}},calibration:{sure:{n:0,ok:0},unsure:{n:0,ok:0},guess:{n:0,ok:0}},badges:[]};}
function loadState(){
  try{return {...defaultState(), ...(JSON.parse(localStorage.getItem("imanRashidiIhkTrainer")||"{}"))};}
  catch(e){return defaultState();}
}
function saveState(){state.lang=lang;localStorage.setItem("imanRashidiIhkTrainer",JSON.stringify(state));}
function t(k){return I18N[lang][k]||k;}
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
function record(mode, ok, item, chosen, opts={}){
  touchDay();
  state.answered++; if(ok){state.correct++; state.xp+=12;}
  state.modes[mode]=state.modes[mode]||{answered:0,correct:0};
  state.modes[mode].answered++; if(ok)state.modes[mode].correct++;
  if(item && item.id && !opts.skipSrs) scheduleSrs(item.id, ok?2:0);
  if(!ok && item){
    const m={id:item.id||item.promptFa||Math.random().toString(36),mode,prompt:item.promptFa||item.clue||item.qFa||"",promptDe:item.promptDe||item.clueDe||item.q||item.scenarioDe||"",answer:item.answerText||item.answer||"",chosen:chosen||"",at:new Date().toISOString()};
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
  const ids=new Set([...CRIMES,...BGB_ITEMS,...RECHT_ITEMS].map(x=>x.id));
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

function renderNav(){
  $("#mainNav").innerHTML = MODES.map(([id,icon])=>`<button type="button" data-mode="${id}" class="${id===currentMode?"active":""}">${icon} ${esc(t(id))}</button>`).join("");
  $$("#mainNav button").forEach(b=>b.onclick=()=>go(b.dataset.mode));
}
function go(mode){
  currentMode=mode; clearInterval(examTimer); clearInterval(writingTimer);
  renderNav();
  const views={dashboard:renderDashboard,daily:()=>startQuiz("daily",dailyQuestions()),story:()=>startQuiz("story",storyQuestions()),
    trs:()=>startQuiz("trs",trsQuestions()),bgb:()=>startQuiz("bgb",bgbQuestions()),recht:()=>startQuiz("recht",rechtQuestions()),
    owi:()=>startQuiz("owi",owiQuestions()),cards:renderCards,sentence:renderSentence,konzept:renderKonzept,
    kunde:renderKunde,writing:renderWritingHome,exam:renderExamHome,mistakes:renderMistakes};
  (views[mode]||renderDashboard)();
  $("#view").focus({preventScroll:true}); window.scrollTo({top:0,behavior:"smooth"});
}

function dashboardCards(){
  const desc={
    fa:{daily:"۱۰ سؤال ترکیبی امروز؛ آتش روزانه‌ات را روشن نگه دار.",story:"داستان نگهبانی را بخوان و جرم یا اقدام درست را پیدا کن.",trs:"با Tatbestand، Rechtswidrigkeit و Schuld مثل کارآگاه تحلیل کن.",bgb:"تشخیص بده موضوع مدنی BGB است یا جرم StGB.",recht:"Notwehr، Notstand، Hausrecht و بقیه دلیل‌های موجه.",owi:"تخلف اداری، جریمه و وظیفه نگهبان.",cards:"کارت هوشمند؛ اشتباه‌ها زودتر برمی‌گردند.",sentence:"جمله آلمانی امتحان را تکه‌تکه بساز.",writing:"سؤال فارسی و آلمانی؛ جواب را آلمانی بنویس و تصحیح بگیر.",konzept:"طرح امنیتی کامل با فرمول شش‌مرحله‌ای.",kunde:"جواب حرفه‌ای به اعتراض مشتری.",exam:"دو بخش: ۲۰ سؤال تستی در ۱۵ دقیقه + امتحان کتبی زمان‌دار / Schriftliche Prüfung با ۴ سؤال داستانی و نوشتن آلمانی در ۶۰ دقیقه.",mistakes:"اشتباه‌هایت را دوباره تمرین کن."},
    de:{daily:"10 gemischte Fragen für heute.",story:"Lies die Geschichte und erkenne Straftat oder Maßnahme.",trs:"Analysiere wie ein Detektiv mit Tatbestand, Rechtswidrigkeit und Schuld.",bgb:"Erkenne BGB oder StGB.",recht:"Notwehr, Notstand, Hausrecht und weitere Gründe.",owi:"Bußgeld, Behörde und Aufgabe der Sicherheitskraft.",cards:"Intelligente Karten: Fehler kommen früher zurück.",sentence:"Baue prüfungssichere deutsche Sätze.",writing:"Frage Persisch und Deutsch; antworte schriftlich auf Deutsch und erhalte Korrektur.",konzept:"Sicherheitskonzept in sechs Schritten.",kunde:"Professionell auf Kundeneinwände antworten.",exam:"Zwei Teile: 20 Fragen in 15 Minuten + Schriftliche Prüfung / امتحان کتبی زمان‌دار: 4 Story-Fragen, Antworten auf Deutsch, 60 Minuten.",mistakes:"Wiederhole deine Fehler."}
  }[lang];
  return MODES.filter(([id])=>id!=="dashboard").map(([id,icon])=>`
    <article class="card mode-card">
      <div class="mode-icon">${icon}</div><h3>${esc(t(id))}</h3><p>${esc(desc[id]||"")}</p>
      <div class="progress"><i style="width:${modeAccuracy(id)}%"></i></div>
      <div class="small">${t("accuracy")}: ${modeAccuracy(id)}%</div>
      <button class="gold-btn big-btn" onclick="go('${id}')">${t("start")}</button>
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

function renderDashboard(){
  const acc=state.answered?Math.round(state.correct/state.answered*100):0;
  $("#view").innerHTML=`
  <section class="hero glass">
    <div class="hero-glow"></div>
    <div class="badge">♛ ${esc(t("heroSub"))}</div>
    <h2>${esc(t("heroTitle"))}</h2>
    <p>${esc(t("heroText"))}</p>
    <div class="formula" dir="ltr"><span>Tatbestand</span><b>→</b><span>Rechtswidrigkeit</span><b>→</b><span>Schuld</span></div>
    <div class="level-box">
      <div><strong>${t("level")} ${level()}</strong><span>${state.xp} ${t("xp")} · 🔥 ${state.streak||0} ${t("streak")}</span></div>
      <div class="progress xp-progress"><i style="width:${levelProgress()}%"></i></div>
    </div>
    <div class="mission-choice">
      <h3>🎮 ${lang==="fa"?"مأموریت امروز را خودت انتخاب کن":"Wähle deine heutige Mission"}</h3>
      <p class="small">${lang==="fa"?"مرور سررسیدشده حافظه را قوی می‌کند؛ سؤال ترکیبی تشخیص را.":"Fällige Wiederholung stärkt das Gedächtnis; gemischte Fragen stärken die Unterscheidung."}</p>
      <div class="actions">
        <button class="gold-btn big-btn" onclick="go('cards')">🃏 ${lang==="fa"?`مرور سررسیدشده (${dueCount()})`:`Fällige Karten (${dueCount()})`}</button>
        <button class="gold-btn big-btn" onclick="go('daily')">🔥 ${t("daily")}</button>
        <button class="ghost-btn big-btn" onclick="go('story')">🎬 ${t("story")}</button>
        <button class="ghost-btn big-btn" onclick="go('writing')">✍️ ${t("writing")}</button>
        <button class="ghost-btn big-btn" onclick="go('exam')">⏱️ ${t("exam")}</button>
        <button class="gold-btn big-btn" onclick="startWriting(true)">✍️⏱️ امتحان کتبی زمان‌دار / Schriftliche Prüfung</button>
      </div>
      ${(state.badges||[]).length?`<div class="badges">${state.badges.map(b=>`<span>${esc(b)}</span>`).join("")}</div>`:""}
    </div>
  </section>
  <section class="stats">
    <div class="stat glass"><strong>${state.answered}</strong><span>${t("answered")}</span></div>
    <div class="stat glass"><strong>${acc}%</strong><span>${t("accuracy")}</span></div>
    <div class="stat glass"><strong>${masteredCount()}</strong><span>${t("mastered")}</span></div>
    <div class="stat glass"><strong>${dueCount()}</strong><span>${lang==="fa"?"کارت سررسیدشده امروز":"heute fällige Karten"}</span></div>
    <div class="stat glass"><strong>${state.mistakes.length}</strong><span>${t("mistakeCount")}</span></div>
  </section>
  ${timePlanPanel()}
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
    <p>${lang==="fa"?"دو بخش داری: سؤال‌های تستی زمان‌دار و بخش نوشتن جواب کتبی با زمان‌بندی. در بخش کتبی، هر ۴ سؤال داستانی فارسی و آلمانی را می‌بینی، جواب‌ها را آلمانی می‌نویسی و همه را با هم تحویل می‌دهی؛ تصحیح و جواب نمونه فقط بعد از تحویل می‌آید.":"Zwei Teile: zeitbegrenzte Auswahlfragen und die schriftliche Prüfung mit Zeitlimit. Bei der schriftlichen Prüfung siehst du 4 Story-Fragen auf Persisch und Deutsch, schreibst alle Antworten auf Deutsch und gibst alles zusammen ab; Korrektur und Musterantworten kommen erst danach."}</p>
  </section>
  <section class="grid">
    <article class="card mode-card">
      <div class="mode-icon">⏱️</div>
      <h3>${lang==="fa"?"امتحان تستی زمان‌دار":"Auswahlfragen mit Zeitlimit"}</h3>
      <p>${lang==="fa"?"۲۰ سؤال ترکیبی در ۱۵ دقیقه؛ با بازخورد و دلیل «چرا؟».":"20 gemischte Fragen in 15 Minuten, mit Feedback und Begründung."}</p>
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
function mc(id,promptFa,promptDe,correct,distractors,explainFa,explainDe,keywords,sentence){
  const options=shuffle([correct,...distractors.slice(0,3)]);
  const difficulty=Math.min(3,1+Math.floor(((keywords||"").length+(promptDe||"").length)/90));
  return {id,promptFa,promptDe,options,answer:options.indexOf(correct),answerText:correct,explainFa,explainDe,keywords,sentence,category:"mixed",difficulty};
}
function crimeQuestion(c){
  const wrong=sample(CRIMES,3,c.id).map(x=>`${x.name} ${x.para}`);
  return mc(c.id,
    `داستان: ${c.clue}\nچه جرمی است؟`,
    `Fall: ${c.clueDe}\nWelche Straftat liegt vor?`,
    `${c.name} ${c.para}`,wrong,
    `${c.fa}. میانبر: ${c.shortcut}. بررسی TRS: اول عناصر جرم، بعد دلیل موجه، بعد عمد و مسئولیت.`,
    `${c.name} ${c.para}. Prüfung: Tatbestand, Rechtswidrigkeit, Schuld.`,
    c.keywords,
    `Es liegt ${c.name} nach ${c.para} vor. Zuerst prüfe ich den Tatbestand, danach die Rechtswidrigkeit und zuletzt die Schuld.`);
}
function scenarioQuestion(s){
  const wrong=sample(SCENARIOS,3,s.id).map(x=>x.answer);
  return mc(s.id,`موقعیت: ${s.clue}\nاقدام درست چیست؟`,`Situation: ${s.clueDe}\nWas ist die richtige Maßnahme?`,s.answer,wrong,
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
    mc("trs-4","مهاجم حمله می‌کند و برای دفاع او را هل می‌دهی. این در کدام مرحله بررسی می‌شود؟","Notwehr wird in welcher Stufe geprüft?","R — Rechtswidrigkeit",["T — Tatbestand","S — Schuld","هیچ‌کدام"],"Notwehr دلیل موجه است و Rechtswidrigkeit را از بین می‌برد.","Notwehr ist ein Rechtfertigungsgrund.","Notwehr §32 StGB, Rechtfertigungsgrund","Ich handle in Notwehr nach §32 StGB."),
    mc("trs-5","کودک خردسال مال دیگری را برمی‌دارد. مشکل اصلی در کدام مرحله است؟","Ein kleines Kind nimmt eine fremde Sache. Welche Stufe ist problematisch?","S — Schuld",["T — Tatbestand","R — Rechtswidrigkeit","Hausrecht"],"کودک خردسال مسئولیت کیفری ندارد؛ موضوع Schuld است.","Kinder unter 14 Jahren sind schuldunfähig.","Schuldunfähigkeit, Kind, §19 StGB","Es fehlt an der Schuld.")
  ];
  return shuffle([...tagCategory(base,"trs"),...tagCategory(shuffle(CRIMES).slice(0,12).map(crimeQuestion),"stgb")]);
}
function bgbQuestions(){
  const items=BGB_ITEMS.map(b=>{
    const wrong=sample(BGB_ITEMS,3,b.id).map(x=>`${x.name} ${x.para}`);
    return mc(b.id,`داستان: ${b.clue}\nکدام ماده BGB است؟`,`Fall: ${b.clueDe}\nWelche BGB-Regel passt?`,`${b.name} ${b.para}`,wrong,
      `${b.fa}. میانبر: ${b.shortcut}. ${b.parallel}.`,`${b.name} ${b.para}: ${b.keywords}.`,b.keywords,`Hier gilt ${b.name} nach ${b.para}.`);
  });
  const classify=[
    mc("bgb-class-1","شیشه مغازه شکسته؛ صاحب مغازه پول خسارت می‌خواهد. این بخش چیست؟","Schadensersatz ist welcher Bereich?","BGB §823 — جبران خسارت مدنی",["StGB §303 — فقط جرم","Ordnungswidrigkeit","§127 StPO"],"پول خسارت BGB است؛ خود شکستن شیشه می‌تواند §303 StGB هم باشد.","Schadensersatz: §823 BGB. Sachbeschädigung: §303 StGB.","Schadensersatz, unerlaubte Handlung","Der Schaden ist nach §823 BGB zu ersetzen."),
    mc("bgb-class-2","دزد با تهدید چاقو پول صندوق را می‌گیرد. این چیست؟","Raub ist welcher Bereich?","StGB §249 — جرم زورگیری",["BGB §812","BGB §854","Ordnungswidrigkeit"],"گرفتن مال با تهدید جرم Raub است.","Raub nach §249 StGB.","Raub, Gewalt, Drohung","Es liegt Raub nach §249 StGB vor."),
    mc("bgb-class-3","نگهبان از طرف صاحب ساختمان درها را کنترل می‌کند. او چیست؟","Die Sicherheitskraft kontrolliert Türen für den Eigentümer. Sie ist ...","Besitzdiener §855 BGB",["Eigentümer §903 BGB","Polizei","Täter"],"نگهبان مالک نیست؛ Besitzdiener است.","Die Sicherheitskraft ist Besitzdiener nach §855 BGB.","Besitzdiener, für einen anderen","Die Sicherheitskraft ist Besitzdiener nach §855 BGB.")
  ];
  return shuffle([...tagCategory(items,"bgb"),...tagCategory(classify,"bgb")]);
}
function rechtQuestions(){
  return tagCategory(shuffle(RECHT_ITEMS.map(r=>{
    const wrong=sample(RECHT_ITEMS,3,r.id).map(x=>`${x.name} ${x.para}`);
    return mc(r.id,`داستان: ${r.clue}\nدلیل موجه چیست؟`,`Fall: ${r.clueDe}\nWelcher Rechtfertigungsgrund liegt vor?`,`${r.name} ${r.para}`,wrong,
      `${r.fa}. کلید: ${r.shortcut}. دام امتحانی: ${r.trap}.`,`${r.name} ${r.para}. Schlüssel: ${r.keywords}.`,r.keywords,r.sentence);
  })),"recht");
}
function owiQuestions(){
  const items=OWI_ITEMS.map(o=>{
    const wrong=sample(OWI_ITEMS,3,o.id).map(x=>`${x.name} (${x.para})`);
    return mc(o.id,`موقعیت: ${o.fa}. این تخلف مربوط به کدام حوزه است؟`,`Situation: ${o.clueDe}\nZu welchem Bereich gehört dieser Verstoß?`,`${o.name} (${o.para})`,wrong,
      "تخلف اداری معمولاً Bußgeld دارد، زندان ندارد. نگهبان ثبت و گزارش می‌کند، جریمه صادر نمی‌کند.",
      "Ordnungswidrigkeit: Bußgeld, keine Freiheitsstrafe. Feststellen, dokumentieren, melden.",
      o.keywords,"Ich stelle den Verstoß fest, dokumentiere ihn und informiere den Vorgesetzten.");
  });
  const classify=mc("owi-class","جریمه پولی اداره، بدون زندان و سابقه جرم، چیست؟","Bußgeld ohne Freiheitsstrafe ist ...","Ordnungswidrigkeit — تخلف اداری",["Straftat — جرم کیفری","BGB §823","Notwehr"],
    "Ordnungswidrigkeit یعنی تخلف اداری و Bußgeld.","Ordnungswidrigkeit bedeutet Bußgeld.","Bußgeld, Behörde, Ordnungsamt","Es handelt sich um eine Ordnungswidrigkeit.");
  return tagCategory(shuffle([...items,classify]),"owi");
}
function wisoQuestions(){
  return tagCategory(WISO.map(w=>{
    const wrong=sample(WISO,3,w.id).map(x=>x.answer);
    return mc(w.id,w.qFa,w.q,w.answer,wrong,`پاسخ: ${w.answer}.`,`Antwort: ${w.answer}.`,w.keywords,`${w.answer}.`);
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
    <div class="progress"><i style="width:${quiz.index/quiz.questions.length*100}%"></i></div>
    <p class="retrieval-note">🧠 ${lang==="fa"?"اول از حافظه‌ات جواب بده؛ کلمات کلیدی بعد از تلاشت نشان داده می‌شوند.":"Antworte zuerst aus dem Gedächtnis; Schlüsselwörter erscheinen erst nach deinem Versuch."}</p>
    ${bilingualQuestion(q.promptFa,q.promptDe)}
    <div class="options">
      ${q.options.map((o,i)=>`<button type="button" class="option-btn ${/[\u0600-\u06FF]/.test(o)?"fa":"de"}" data-i="${i}">${esc(o)}</button>`).join("")}
    </div>
    <div id="confidence"></div>
    <div id="feedback"></div>
  </section>`;
  $$(".option-btn").forEach(b=>b.onclick=()=>selectAnswer(Number(b.dataset.i)));
}
function selectAnswer(i){
  if(quiz.answered)return;
  quiz.selected=i;
  $$(".option-btn").forEach((b,j)=>b.classList.toggle("selected",j===i));
  $("#confidence").innerHTML=`
    <div class="confidence-box">
      <h4>🎯 ${lang==="fa"?"قبل از دیدن جواب: چقدر مطمئنی؟":"Vor der Auflösung: Wie sicher bist du?"}</h4>
      <div class="actions center-actions">
        <button class="gold-btn big-btn" onclick="answerQuestion('sure')">💪 ${lang==="fa"?"مطمئنم":"Sicher"}</button>
        <button class="ghost-btn big-btn" onclick="answerQuestion('unsure')">🤔 ${lang==="fa"?"شک دارم":"Unsicher"}</button>
        <button class="ghost-btn big-btn" onclick="answerQuestion('guess')">🎲 ${lang==="fa"?"حدس زدم":"Geraten"}</button>
      </div>
    </div>`;
  $("#confidence").scrollIntoView({behavior:"smooth",block:"nearest"});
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
  state.calibration=state.calibration||{sure:{n:0,ok:0},unsure:{n:0,ok:0},guess:{n:0,ok:0}};
  const cal=state.calibration[confidence]||(state.calibration[confidence]={n:0,ok:0});
  cal.n++; if(ok)cal.ok++;
  if(confidence!=="guess"&&ok)state.xp+=3; /* calibrated mastery, not clicks */
  record(quiz.mode,ok,q,q.options[i]);
  adaptDifficulty(ok);
  if(!ok){
    /* successive relearning: same item returns later in this session until correct once */
    const retry={...q,retry:true,options:shuffle(q.options)};
    retry.answer=retry.options.indexOf(q.answerText);
    const insertAt=Math.min(quiz.questions.length,quiz.index+4);
    quiz.questions.splice(insertAt,0,retry);
  }
  $$(".option-btn").forEach((b,j)=>{b.disabled=true;if(j===q.answer)b.classList.add("correct");if(j===i&&!ok)b.classList.add("wrong");});
  $("#confidence").innerHTML="";
  const due=state.srs[q.id]?.due;
  $("#feedback").innerHTML=`
    <div class="feedback ${ok?"good":"bad"}">
      <h4>${ok?"✅ "+t("correct"):"❌ "+t("wrong")}</h4>
      <p>${esc(calibrationText(confidence,ok))}</p>
      <p><b>${t("answer")}:</b> <span class="de">${esc(q.answerText)}</span>
      ${!ok?`<br><span class="small">❌ ${lang==="fa"?"انتخاب تو":"Deine Wahl"}: ${esc(q.options[i])} · 🔁 ${lang==="fa"?"همین سؤال در همین جلسه دوباره می‌آید تا یک بار درست بزنی.":"Diese Frage kommt in dieser Sitzung wieder, bis du sie einmal richtig hast."}</span>`:""}
      <br><span class="small">📅 ${lang==="fa"?"مرور بعدی":"Nächste Wiederholung"}: ${esc(dueLabel(due))} · ${difficultyLabel()}</span></p>
      <div class="why-box">
        <h4>🤔 ${lang==="fa"?"چرا؟ دلیلت را در یک جمله بنویس":"Warum? Schreibe deine Begründung in einem Satz"}</h4>
        <textarea id="whyAnswer" placeholder="${lang==="fa"?"چون ...":"Weil ..."}"></textarea>
        <div class="actions"><button class="ghost-btn big-btn" id="whyBtn">👁️ ${lang==="fa"?"دلیل نمونه را نشان بده":"Musterbegründung zeigen"}</button></div>
        <div id="whyModel"></div>
      </div>
      <div class="actions"><button class="gold-btn big-btn" id="nextBtn" disabled>${quiz.index+1>=quiz.questions.length?t("finished"):t("next")} →</button></div>
    </div>`;
  $("#whyBtn").onclick=()=>{
    const mine=$("#whyAnswer").value.trim();
    if(mine)state.xp+=4; /* self-explanation effort */
    saveState();
    $("#whyModel").innerHTML=`
      ${lang==="de"
        ?`<p class="de" dir="ltr" lang="de">🇩🇪 ${esc(q.explainDe||"")}</p><p dir="rtl" lang="fa">🇮🇷 ${esc(q.explainFa||"")}</p>`
        :`<p dir="rtl" lang="fa">🇮🇷 ${esc(q.explainFa||"")}</p><p class="de" dir="ltr" lang="de">🇩🇪 ${esc(q.explainDe||"")}</p>`}
      <div class="keywords" dir="ltr">${esc(q.keywords||"").split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div>
      ${q.sentence?`<div class="sentence de" dir="ltr">🇩🇪 ${esc(q.sentence)}</div>`:""}`;
    $("#whyBtn").disabled=true;
    $("#nextBtn").disabled=false;
  };
  $("#nextBtn").onclick=()=>{quiz.index++;renderQuestion();};
}
function finishQuiz(timeout=false){
  clearInterval(examTimer);
  const total=quiz.firstTotal||quiz.questions.length, pct=total?Math.round(quiz.score/total*100):0;
  if(pct>=80)state.xp+=50; else if(pct>=50)state.xp+=25;
  checkBadges(); saveState();
  $("#view").innerHTML=`
  <section class="hero glass center">
    <div class="badge">${timeout?"⏱️ Time":"🏆 "+t("finished")}</div>
    <h2>${quiz.score} / ${total} · ${pct}%</h2>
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
    ...CRIMES.map(c=>({id:c.id,name:c.name,visual:sceneFor(c.name),frontFa:`${c.clue}\nچه جرمی است؟`,frontDe:`${c.clueDe}\nWelche Straftat liegt vor?`,back:`${c.name} ${c.para}`,fa:c.fa,shortcut:c.shortcut,keywords:c.keywords})),
    ...BGB_ITEMS.map(b=>({id:b.id,name:b.name,visual:sceneFor(b.name),frontFa:`${b.clue}\nکدام ماده BGB است؟`,frontDe:`${b.clueDe}\nWelche BGB-Regel passt?`,back:`${b.name} ${b.para}`,fa:b.fa,shortcut:b.shortcut,keywords:b.keywords})),
    ...RECHT_ITEMS.map(r=>({id:r.id,name:r.name,visual:sceneFor(r.name),frontFa:`${r.clue}\nدلیل موجه چیست؟`,frontDe:`${r.clueDe}\nWelcher Rechtfertigungsgrund liegt vor?`,back:`${r.name} ${r.para}`,fa:r.fa,shortcut:r.shortcut,keywords:r.keywords,sentence:r.sentence}))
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
    const cat=c.id.startsWith("crime")?"stgb":c.id.startsWith("bgb")?"bgb":"recht";
    (byCat[cat]=byCat[cat]||[]).push(c);
  });
  const queue=[];
  let added=true;
  while(added&&queue.length<20){
    added=false;
    for(const cat of ["stgb","bgb","recht"]){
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
        <p class="memory-trick">🧠 ${lang==="de"?"Merktrick":"ترفند حفظ‌کردن"}: ${esc(c.shortcut)}</p>
        <div class="keywords" dir="ltr">${esc(c.keywords).split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div>
        ${c.sentence?`<div class="sentence de" dir="ltr">🇩🇪 ${esc(c.sentence)}</div>`:""}
      `:`
        ${cardVisual(c)}
        ${bilingualQuestion(c.frontFa,c.frontDe)}
        <p class="small">🧠 ${lang==="fa"?"اول جواب را از حافظه بگو؛ بعد اعتمادبه‌نفست را انتخاب کن تا کارت برگردد.":"Antworte zuerst aus dem Gedächtnis; wähle dann deine Sicherheit, um die Karte zu drehen."}</p>
      `}
    </div>
    <div class="actions center-actions">
      ${cardSession.shown?`
        <button class="ghost-btn big-btn" onclick="gradeCard(0)">❌ ${t("unknown")} · ${lang==="fa"?"امروز دوباره":"heute wieder"}</button>
        <button class="ghost-btn big-btn" onclick="gradeCard(1)">😐 ${t("hard")} · ${lang==="fa"?"فردا":"morgen"}</button>
        <button class="gold-btn big-btn" onclick="gradeCard(2)">✅ ${t("known")} · ${SRS_DAYS[Math.min(4,(s.level||0))]} ${lang==="fa"?"روز دیگر":"Tage"}</button>
      `:`
        <button class="gold-btn big-btn" onclick="flipCard('sure')">💪 ${lang==="fa"?"مطمئنم":"Sicher"}</button>
        <button class="ghost-btn big-btn" onclick="flipCard('unsure')">🤔 ${lang==="fa"?"شک دارم":"Unsicher"}</button>
        <button class="ghost-btn big-btn" onclick="flipCard('guess')">🎲 ${lang==="fa"?"حدس زدم":"Geraten"}</button>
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
  record("cards",g===2,g===0?{id:c.id,promptFa:c.frontFa,promptDe:c.frontDe,answerText:c.back}:null,g===0?t("unknown"):"",{skipSrs:true});
  if(g===0){
    /* successive relearning inside the same session */
    const retry={...c,retry:true};
    cardSession.cards.splice(Math.min(cardSession.cards.length,cardSession.index+5),0,retry);
  }
  cardSession.index++;cardSession.shown=false;cardSession.confidence=null;renderCard();
}

/* ---------- Sentence builder ---------- */
function renderSentence(){
  const item=SENTENCES[Math.floor(Math.random()*SENTENCES.length)];
  const words=item.de.replace(/[.]$/,"").split(" ");
  sentenceSession={item,words,chosen:[],pool:shuffle(words.map((w,i)=>({w,i})))};
  drawSentence();
}
function drawSentence(feedback=""){
  const s=sentenceSession;
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">🧩 ${t("sentence")}</span><h2>${lang==="fa"?"جمله آلمانی را بساز":"Baue den deutschen Satz"}</h2></div></div>
    ${bilingualQuestion(`جمله آلمانیِ این معنی را بساز: ${s.item.fa}`,"Baue den deutschen Satz zu dieser Bedeutung. Ordne die Wörter in der richtigen Reihenfolge.")}
    <div class="answer-line de" dir="ltr">${s.chosen.length?esc(s.chosen.map(x=>x.w).join(" ")):"…"}</div>
    <div class="chips" dir="ltr">${s.pool.map((x,i)=>`<button class="chip ${s.chosen.includes(x)?"used":""}" onclick="pickWord(${i})">${esc(x.w)}</button>`).join("")}</div>
    <div class="actions">
      <button class="ghost-btn big-btn" onclick="undoWord()">↩</button>
      <button class="gold-btn big-btn" onclick="checkSentence()">${t("check")}</button>
      <button class="ghost-btn big-btn" onclick="renderSentence()">${t("next")}</button>
    </div>
    ${feedback}
  </section>`;
}
function pickWord(i){const x=sentenceSession.pool[i];if(!sentenceSession.chosen.includes(x))sentenceSession.chosen.push(x);drawSentence();}
function undoWord(){sentenceSession.chosen.pop();drawSentence();}
function checkSentence(){
  const s=sentenceSession, built=s.chosen.map(x=>x.w).join(" ")+".", ok=built===s.item.de;
  record("sentence",ok,{id:s.item.id,promptFa:`جمله آلمانیِ این معنی را بساز: ${s.item.fa}`,promptDe:"Baue den deutschen Satz zu dieser Bedeutung.",answerText:s.item.de},built);
  drawSentence(`<div class="feedback ${ok?"good":"bad"}"><h4>${ok?"✅ "+t("correct"):"❌ "+t("wrong")}</h4><div class="sentence de" dir="ltr">🇩🇪 ${esc(s.item.de)}</div></div>`);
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
    const wrong=sample(KUNDE_STEPS.map((x,j)=>({id:"kunde-"+j,answer:x[1]})),3,"kunde-"+i).map(x=>x.answer);
    return mc("kunde-"+i,k[0],germanPrompts[i],k[1],wrong,"فرمول مشتری: نیاز، طرح، فایده، پاسخ به اعتراض، جمع‌بندی.","Bedarf, Konzept, Nutzen, Einwand, Abschluss.","Kundengespräch, Nutzen, Sicherheit",k[2]);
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
  saveState();
  $("#view").innerHTML=`
  <section class="hero glass center">
    <div class="badge">✍️⏱️ امتحان کتبی زمان‌دار / <span class="de" dir="ltr">Schriftliche Prüfung</span>${timeout?" · ⏱️ "+(lang==="fa"?"وقت تمام شد":"Zeit um"):""}</div>
    <h2>${avg}%</h2>
    <p>${avg>=80?"👑 "+(lang==="fa"?"عالی! این سطح، سطح قبولی قدرتمند در امتحان کتبی است.":"Stark! Das ist ein sicheres Bestehensniveau in der schriftlichen Prüfung."):avg>=60?"🛡️ "+(lang==="fa"?"امتحان کتبی را رد کردی؛ حالا نکته‌های جاافتاده را تکرار کن تا طلایی شوی.":"Schriftliche Prüfung bestanden; wiederhole jetzt die fehlenden Punkte."):lang==="fa"?"🌱 هنوز قبول نیست، ولی نقشه راه روشن است: جواب‌های نمونه و لغت‌ها را یاد بگیر و دوباره امتحان بده.":"🌱 Noch nicht bestanden, aber der Weg ist klar: Musterantworten und Wörter lernen und erneut versuchen."}</p>
    <div class="progress"><i style="width:${avg}%;display:block;height:100%;background:linear-gradient(90deg,#b8860b,#ffd700);border-radius:99px"></i></div>
  </section>
  ${s.results.map((r,i)=>{const learn=WRITING_LEARNING[r.task.id]||{vocab:[],grammar:""};return `
  <section class="panel glass writing-panel" style="margin-top:16px">
    <span class="badge">${lang==="fa"?"سؤال":"Frage"} ${i+1} · ${r.score}% ${r.ok?"✅":"❌"}</span>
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
    {ok:true,text:"آرام، قانونی، فاصله و کمک و ثبت"},
    {ok:false,text:"زور زیاد و دعوا برای نشان‌دادن قدرت"},
    {ok:false,text:"هیچ کاری نکنم تا خودش تمام شود"}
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
    <div class="options">${choices.map((c,i)=>`<button type="button" class="option-btn" onclick="chooseWriting(${i})">${esc(c.text)}</button>`).join("")}</div>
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
  $("#langToggle").textContent=lang==="fa"?"DE":"فارسی";
  $("#appTitle").textContent="Iman Rashidi IHK Fachkraft Trainer";
  $("#appSub").textContent="Schutz & Sicherheit Academy — Deutsch / فارسی";
  $("#footerNote").textContent="Iman Rashidi IHK Fachkraft Trainer · Schutz & Sicherheit Academy — Deutsch / فارسی · "+(lang==="fa"?"یادگیری داستانی، جمله آماده آلمانی، تکرار هوشمند":"Storybasiertes Lernen, Prüfungssätze, intelligente Wiederholung");
  saveState(); renderNav();
}
$("#langToggle").onclick=()=>{lang=lang==="fa"?"de":"fa";applyLang();go(currentMode);};
$("#resetBtn").onclick=()=>{if(confirm(t("reset"))){state=defaultState();state.lang=lang;saveState();go("dashboard");}};
applyLang();
go("dashboard");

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
