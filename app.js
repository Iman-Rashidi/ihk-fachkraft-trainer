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

function defaultState(){return {lang:"fa",xp:0,answered:0,correct:0,modes:{},mistakes:[],srs:{},lastDay:"",streak:0,days:{},writing:{attempts:0,best:0,last:0,scores:{}}};}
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
function record(mode, ok, item, chosen){
  touchDay();
  state.answered++; if(ok){state.correct++; state.xp+=12;} else state.xp+=3;
  state.modes[mode]=state.modes[mode]||{answered:0,correct:0};
  state.modes[mode].answered++; if(ok)state.modes[mode].correct++;
  if(!ok && item){
    const m={id:item.id||item.promptFa||Math.random().toString(36),mode,prompt:item.promptFa||item.clue||item.q||"",answer:item.answerText||item.answer||"",chosen:chosen||"",at:new Date().toISOString()};
    state.mistakes=[m,...state.mistakes.filter(x=>x.id!==m.id)].slice(0,120);
  }
  saveState();
}
function modeAccuracy(mode){const m=state.modes[mode];return m&&m.answered?Math.round(m.correct/m.answered*100):0;}
function masteredCount(){return Object.values(state.srs).filter(x=>(x.level||0)>=4).length;}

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
    kunde:renderKunde,writing:renderWritingHome,exam:()=>startQuiz("exam",examQuestions(),{timed:15*60}),mistakes:renderMistakes};
  (views[mode]||renderDashboard)();
  $("#view").focus({preventScroll:true}); window.scrollTo({top:0,behavior:"smooth"});
}

function dashboardCards(){
  const desc={
    fa:{daily:"۱۰ سؤال ترکیبی امروز؛ آتش روزانه‌ات را روشن نگه دار.",story:"داستان نگهبانی را بخوان و جرم یا اقدام درست را پیدا کن.",trs:"با Tatbestand، Rechtswidrigkeit و Schuld مثل کارآگاه تحلیل کن.",bgb:"تشخیص بده موضوع مدنی BGB است یا جرم StGB.",recht:"Notwehr، Notstand، Hausrecht و بقیه دلیل‌های موجه.",owi:"تخلف اداری، جریمه و وظیفه نگهبان.",cards:"کارت هوشمند؛ اشتباه‌ها زودتر برمی‌گردند.",sentence:"جمله آلمانی امتحان را تکه‌تکه بساز.",writing:"سؤال فارسی و آلمانی؛ جواب را آلمانی بنویس و تصحیح بگیر.",konzept:"طرح امنیتی کامل با فرمول شش‌مرحله‌ای.",kunde:"جواب حرفه‌ای به اعتراض مشتری.",exam:"۲۰ سؤال، ۱۵ دقیقه، مثل امتحان.",mistakes:"اشتباه‌هایت را دوباره تمرین کن."},
    de:{daily:"10 gemischte Fragen für heute.",story:"Lies die Geschichte und erkenne Straftat oder Maßnahme.",trs:"Analysiere wie ein Detektiv mit Tatbestand, Rechtswidrigkeit und Schuld.",bgb:"Erkenne BGB oder StGB.",recht:"Notwehr, Notstand, Hausrecht und weitere Gründe.",owi:"Bußgeld, Behörde und Aufgabe der Sicherheitskraft.",cards:"Intelligente Karten: Fehler kommen früher zurück.",sentence:"Baue prüfungssichere deutsche Sätze.",writing:"Frage Persisch und Deutsch; antworte schriftlich auf Deutsch und erhalte Korrektur.",konzept:"Sicherheitskonzept in sechs Schritten.",kunde:"Professionell auf Kundeneinwände antworten.",exam:"20 Fragen in 15 Minuten.",mistakes:"Wiederhole deine Fehler."}
  }[lang];
  return MODES.filter(([id])=>id!=="dashboard").map(([id,icon])=>`
    <article class="card mode-card">
      <div class="mode-icon">${icon}</div><h3>${esc(t(id))}</h3><p>${esc(desc[id]||"")}</p>
      <div class="progress"><i style="width:${modeAccuracy(id)}%"></i></div>
      <div class="small">${t("accuracy")}: ${modeAccuracy(id)}%</div>
      <button class="gold-btn big-btn" onclick="go('${id}')">${t("start")}</button>
    </article>`).join("");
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
    <div class="actions">
      <button class="gold-btn big-btn" onclick="go('daily')">🔥 ${t("daily")}</button>
      <button class="ghost-btn big-btn" onclick="go('exam')">⏱️ ${t("exam")}</button>
      <button class="ghost-btn big-btn" onclick="go('cards')">🃏 ${t("cards")}</button>
      <button class="gold-btn big-btn" onclick="go('writing')">✍️ ${t("writing")}</button>
    </div>
  </section>
  <section class="stats">
    <div class="stat glass"><strong>${state.answered}</strong><span>${t("answered")}</span></div>
    <div class="stat glass"><strong>${acc}%</strong><span>${t("accuracy")}</span></div>
    <div class="stat glass"><strong>${masteredCount()}</strong><span>${t("mastered")}</span></div>
    <div class="stat glass"><strong>${state.mistakes.length}</strong><span>${t("mistakeCount")}</span></div>
  </section>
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

/* ---------- Question builders ---------- */
function mc(id,promptFa,promptDe,correct,distractors,explainFa,explainDe,keywords,sentence){
  const options=shuffle([correct,...distractors.slice(0,3)]);
  return {id,promptFa,promptDe,options,answer:options.indexOf(correct),answerText:correct,explainFa,explainDe,keywords,sentence};
}
function crimeQuestion(c){
  const wrong=sample(CRIMES,3,c.id).map(x=>`${x.name} ${x.para}`);
  return mc(c.id,
    `داستان: ${c.clue}\nچه جرمی است؟`,
    `Fall: Erkenne die Straftat. Schlüssel: ${c.keywords}. Welche Straftat liegt vor?`,
    `${c.name} ${c.para}`,wrong,
    `${c.fa}. میانبر: ${c.shortcut}. بررسی TRS: اول عناصر جرم، بعد دلیل موجه، بعد عمد و مسئولیت.`,
    `${c.name} ${c.para}. Prüfung: Tatbestand, Rechtswidrigkeit, Schuld.`,
    c.keywords,
    `Es liegt ${c.name} nach ${c.para} vor. Zuerst prüfe ich den Tatbestand, danach die Rechtswidrigkeit und zuletzt die Schuld.`);
}
function scenarioQuestion(s){
  const wrong=sample(SCENARIOS,3,s.id).map(x=>x.answer);
  return mc(s.id,`موقعیت: ${s.clue}\nاقدام درست چیست؟`,`Situation: ${s.keywords}. Was ist richtig?`,s.answer,wrong,
    "فرمول: خطر را تشخیص بده، افراد را امن کن، فاصله بگیر، تنش را کم کن، کمک خبر کن، ثبت کن.",
    "Gefahr erkennen, Personen schützen, Abstand halten, deeskalieren, Hilfe alarmieren, dokumentieren.",
    s.keywords,s.keywords+".");
}
function storyQuestions(){return shuffle([...shuffle(CRIMES).slice(0,14).map(crimeQuestion),...SCENARIOS.map(scenarioQuestion)]).slice(0,18);}
function trsQuestions(){
  const base=[
    mc("trs-1","در فرمول TRS، حرف T یعنی چه؟","Was bedeutet T in TRS?","Tatbestand — عناصر قانونی جرم",["Rechtswidrigkeit — غیرقانونی بودن","Schuld — مسئولیت","Täter — مجرم"],"Tatbestand یعنی اتفاق با تعریف قانون جور است یا نه.","Tatbestand: Erfüllt die Handlung die gesetzlichen Merkmale?","Tatbestand, Merkmale, Handlung","Zuerst prüfe ich den Tatbestand."),
    mc("trs-2","در فرمول TRS، حرف R یعنی چه؟","Was bedeutet R in TRS?","Rechtswidrigkeit — آیا دلیل موجه وجود دارد؟",["Tatbestand — عناصر جرم","Schuld — مسئولیت","Recht — قانون"],"در R دنبال Notwehr، Notstand، Einwilligung و دلیل موجه می‌گردیم.","Rechtswidrigkeit entfällt bei einem Rechtfertigungsgrund.","Rechtswidrigkeit, Rechtfertigungsgrund, Notwehr","Danach prüfe ich die Rechtswidrigkeit."),
    mc("trs-3","در فرمول TRS، حرف S یعنی چه؟","Was bedeutet S in TRS?","Schuld — عمد و مسئولیت فرد",["Straftat — جرم","Sicherheit — امنیت","Sachbeschädigung — خسارت"],"Schuld یعنی فرد عمداً و با توانایی فهم کار را انجام داده است.","Schuld bedeutet Vorsatz und Schuldfähigkeit.","Schuld, Vorsatz, Schuldfähigkeit","Zuletzt prüfe ich die Schuld."),
    mc("trs-4","مهاجم حمله می‌کند و برای دفاع او را هل می‌دهی. این در کدام مرحله بررسی می‌شود؟","Notwehr wird in welcher Stufe geprüft?","R — Rechtswidrigkeit",["T — Tatbestand","S — Schuld","هیچ‌کدام"],"Notwehr دلیل موجه است و Rechtswidrigkeit را از بین می‌برد.","Notwehr ist ein Rechtfertigungsgrund.","Notwehr §32 StGB, Rechtfertigungsgrund","Ich handle in Notwehr nach §32 StGB."),
    mc("trs-5","کودک خردسال مال دیگری را برمی‌دارد. مشکل اصلی در کدام مرحله است؟","Ein kleines Kind nimmt eine fremde Sache. Welche Stufe ist problematisch?","S — Schuld",["T — Tatbestand","R — Rechtswidrigkeit","Hausrecht"],"کودک خردسال مسئولیت کیفری ندارد؛ موضوع Schuld است.","Kinder unter 14 Jahren sind schuldunfähig.","Schuldunfähigkeit, Kind, §19 StGB","Es fehlt an der Schuld.")
  ];
  return shuffle([...base,...shuffle(CRIMES).slice(0,12).map(crimeQuestion)]);
}
function bgbQuestions(){
  const items=BGB_ITEMS.map(b=>{
    const wrong=sample(BGB_ITEMS,3,b.id).map(x=>`${x.name} ${x.para}`);
    return mc(b.id,`داستان: ${b.clue}\nکدام ماده BGB است؟`,`Fall: ${b.keywords}. Welche BGB-Regel passt?`,`${b.name} ${b.para}`,wrong,
      `${b.fa}. میانبر: ${b.shortcut}. ${b.parallel}.`,`${b.name} ${b.para}: ${b.keywords}.`,b.keywords,`Hier gilt ${b.name} nach ${b.para}.`);
  });
  const classify=[
    mc("bgb-class-1","شیشه مغازه شکسته؛ صاحب مغازه پول خسارت می‌خواهد. این بخش چیست؟","Schadensersatz ist welcher Bereich?","BGB §823 — جبران خسارت مدنی",["StGB §303 — فقط جرم","Ordnungswidrigkeit","§127 StPO"],"پول خسارت BGB است؛ خود شکستن شیشه می‌تواند §303 StGB هم باشد.","Schadensersatz: §823 BGB. Sachbeschädigung: §303 StGB.","Schadensersatz, unerlaubte Handlung","Der Schaden ist nach §823 BGB zu ersetzen."),
    mc("bgb-class-2","دزد با تهدید چاقو پول صندوق را می‌گیرد. این چیست؟","Raub ist welcher Bereich?","StGB §249 — جرم زورگیری",["BGB §812","BGB §854","Ordnungswidrigkeit"],"گرفتن مال با تهدید جرم Raub است.","Raub nach §249 StGB.","Raub, Gewalt, Drohung","Es liegt Raub nach §249 StGB vor."),
    mc("bgb-class-3","نگهبان از طرف صاحب ساختمان درها را کنترل می‌کند. او چیست؟","Die Sicherheitskraft kontrolliert Türen für den Eigentümer. Sie ist ...","Besitzdiener §855 BGB",["Eigentümer §903 BGB","Polizei","Täter"],"نگهبان مالک نیست؛ Besitzdiener است.","Die Sicherheitskraft ist Besitzdiener nach §855 BGB.","Besitzdiener, für einen anderen","Die Sicherheitskraft ist Besitzdiener nach §855 BGB.")
  ];
  return shuffle([...items,...classify]);
}
function rechtQuestions(){
  return shuffle(RECHT_ITEMS.map(r=>{
    const wrong=sample(RECHT_ITEMS,3,r.id).map(x=>`${x.name} ${x.para}`);
    return mc(r.id,`داستان: ${r.clue}\nدلیل موجه چیست؟`,`Fall: ${r.keywords}. Welcher Rechtfertigungsgrund liegt vor?`,`${r.name} ${r.para}`,wrong,
      `${r.fa}. کلید: ${r.shortcut}. دام امتحانی: ${r.trap}.`,`${r.name} ${r.para}. Schlüssel: ${r.keywords}.`,r.keywords,r.sentence);
  }));
}
function owiQuestions(){
  const items=OWI_ITEMS.map(o=>{
    const wrong=sample(OWI_ITEMS,3,o.id).map(x=>`${x.name} (${x.para})`);
    return mc(o.id,`موقعیت: ${o.fa}. این تخلف مربوط به کدام حوزه است؟`,`Fall: ${o.keywords}. Welcher Bereich ist betroffen?`,`${o.name} (${o.para})`,wrong,
      "تخلف اداری معمولاً Bußgeld دارد، زندان ندارد. نگهبان ثبت و گزارش می‌کند، جریمه صادر نمی‌کند.",
      "Ordnungswidrigkeit: Bußgeld, keine Freiheitsstrafe. Feststellen, dokumentieren, melden.",
      o.keywords,"Ich stelle den Verstoß fest, dokumentiere ihn und informiere den Vorgesetzten.");
  });
  const classify=mc("owi-class","جریمه پولی اداره، بدون زندان و سابقه جرم، چیست؟","Bußgeld ohne Freiheitsstrafe ist ...","Ordnungswidrigkeit — تخلف اداری",["Straftat — جرم کیفری","BGB §823","Notwehr"],
    "Ordnungswidrigkeit یعنی تخلف اداری و Bußgeld.","Ordnungswidrigkeit bedeutet Bußgeld.","Bußgeld, Behörde, Ordnungsamt","Es handelt sich um eine Ordnungswidrigkeit.");
  return shuffle([...items,classify]);
}
function wisoQuestions(){
  return WISO.map(w=>{
    const wrong=sample(WISO,3,w.id).map(x=>x.answer);
    return mc(w.id,`${w.q}\n(${w.fa})`,w.q,w.answer,wrong,`پاسخ: ${w.answer}.`,`Antwort: ${w.answer}.`,w.keywords,`${w.answer}.`);
  });
}
function dailyQuestions(){
  const seed=[...todayKey()].reduce((a,c)=>a+c.charCodeAt(0),0);
  const all=[...storyQuestions(),...trsQuestions(),...bgbQuestions(),...rechtQuestions(),...owiQuestions(),...wisoQuestions()];
  return shuffle(all).slice(seed%7,seed%7+10).length===10?shuffle(all).slice(0,10):shuffle(all).slice(0,10);
}
function examQuestions(){
  return shuffle([...shuffle(CRIMES).slice(0,8).map(crimeQuestion),...shuffle(BGB_ITEMS).slice(0,4).map(b=>bgbQuestions().find(q=>q.id===b.id)),
    ...shuffle(RECHT_ITEMS).slice(0,4).map(r=>rechtQuestions().find(q=>q.id===r.id)),...shuffle(SCENARIOS).slice(0,2).map(scenarioQuestion),...shuffle(wisoQuestions()).slice(0,2)]).filter(Boolean).slice(0,20);
}

/* ---------- Quiz engine ---------- */
function startQuiz(mode,questions,opts={}){
  quiz={mode,questions,index:0,score:0,answered:false,timed:opts.timed||0,left:opts.timed||0};
  renderQuestion();
  if(quiz.timed){
    clearInterval(examTimer);
    examTimer=setInterval(()=>{quiz.left--; const el=$("#timer"); if(el)el.textContent=formatTime(quiz.left); if(quiz.left<=0){clearInterval(examTimer);finishQuiz(true);}},1000);
  }
}
function formatTime(s){return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;}
function renderQuestion(){
  const q=quiz.questions[quiz.index];
  if(!q)return finishQuiz();
  const prompt=lang==="fa"?q.promptFa:q.promptDe;
  $("#view").innerHTML=`
  <section class="panel glass quiz-panel">
    <div class="mode-head">
      <div><span class="badge">${esc(t(quiz.mode))}</span><h2>${t("question")} ${quiz.index+1} ${t("of")} ${quiz.questions.length}</h2></div>
      ${quiz.timed?`<div class="timer" id="timer">${formatTime(quiz.left)}</div>`:`<div class="badge">⭐ ${quiz.score}</div>`}
    </div>
    <div class="progress"><i style="width:${quiz.index/quiz.questions.length*100}%"></i></div>
    <p class="question ${lang==="fa"?"fa":"de"}">${esc(prompt).replace(/\n/g,"<br>")}</p>
    <div class="keywords" dir="ltr">${esc(q.keywords||"").split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div>
    <div class="options">
      ${q.options.map((o,i)=>`<button type="button" class="option-btn ${/[\u0600-\u06FF]/.test(o)?"fa":"de"}" data-i="${i}">${esc(o)}</button>`).join("")}
    </div>
    <div id="feedback"></div>
  </section>`;
  $$(".option-btn").forEach(b=>b.onclick=()=>answerQuestion(Number(b.dataset.i)));
}
function answerQuestion(i){
  if(quiz.answered)return; quiz.answered=true;
  const q=quiz.questions[quiz.index]; const ok=i===q.answer;
  if(ok)quiz.score++;
  record(quiz.mode,ok,q,q.options[i]);
  $$(".option-btn").forEach((b,j)=>{b.disabled=true;if(j===q.answer)b.classList.add("correct");if(j===i&&!ok)b.classList.add("wrong");});
  $("#feedback").innerHTML=`
    <div class="feedback ${ok?"good":"bad"}">
      <h4>${ok?"✅ "+t("correct"):"❌ "+t("wrong")}</h4>
      <p><b>${t("answer")}:</b> <span class="de">${esc(q.answerText)}</span></p>
      <p>${esc(lang==="fa"?q.explainFa:q.explainDe)}</p>
      ${q.sentence?`<div class="sentence de" dir="ltr">🇩🇪 ${esc(q.sentence)}</div>`:""}
      <div class="actions"><button class="gold-btn big-btn" id="nextBtn">${quiz.index+1>=quiz.questions.length?t("finished"):t("next")} →</button></div>
    </div>`;
  $("#nextBtn").onclick=()=>{quiz.index++;quiz.answered=false;renderQuestion();};
}
function finishQuiz(timeout=false){
  clearInterval(examTimer);
  const total=quiz.questions.length, pct=total?Math.round(quiz.score/total*100):0;
  if(pct>=80)state.xp+=50; else if(pct>=50)state.xp+=25; saveState();
  $("#view").innerHTML=`
  <section class="hero glass center">
    <div class="badge">${timeout?"⏱️ Time":"🏆 "+t("finished")}</div>
    <h2>${quiz.score} / ${total} · ${pct}%</h2>
    <p>${pct>=80?(lang==="fa"?"قدرتمند! همین مسیر قبولی است.":"Stark! Das ist Prüfungstempo."):pct>=50?(lang==="fa"?"خوب است؛ اشتباه‌ها را تکرار کن و دوباره بزن.":"Gut. Wiederhole die Fehler und versuch es erneut."):(lang==="fa"?"اشکالی ندارد؛ کارت‌ها و دفتر اشتباه‌ها تو را بالا می‌کشند.":"Kein Problem. Lernkarten und Fehlerheft bringen dich nach oben.")}</p>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <div class="actions center-actions">
      <button class="gold-btn big-btn" onclick="go('${quiz.mode}')">${t("again")}</button>
      <button class="ghost-btn big-btn" onclick="go('mistakes')">📓 ${t("mistakes")}</button>
      <button class="ghost-btn big-btn" onclick="go('dashboard')">♛ ${t("dashboard")}</button>
    </div>
  </section>`;
}

/* ---------- Flashcards SRS ---------- */
function allCards(){
  return [
    ...CRIMES.map(c=>({id:c.id,frontFa:c.clue,frontDe:`Welche Straftat? ${c.keywords}`,back:`${c.name} ${c.para}`,fa:c.fa,shortcut:c.shortcut,keywords:c.keywords})),
    ...BGB_ITEMS.map(b=>({id:b.id,frontFa:b.clue,frontDe:`Welche BGB-Regel? ${b.keywords}`,back:`${b.name} ${b.para}`,fa:b.fa,shortcut:b.shortcut,keywords:b.keywords})),
    ...RECHT_ITEMS.map(r=>({id:r.id,frontFa:r.clue,frontDe:`Welcher Rechtfertigungsgrund? ${r.keywords}`,back:`${r.name} ${r.para}`,fa:r.fa,shortcut:r.shortcut,keywords:r.keywords,sentence:r.sentence}))
  ];
}
function renderCards(){
  const now=Date.now();
  const cards=allCards().sort((a,b)=>{
    const sa=state.srs[a.id]||{level:0,due:0},sb=state.srs[b.id]||{level:0,due:0};
    return (sa.due-now)-(sb.due-now)||sa.level-sb.level;
  });
  cardSession={cards,index:0,shown:false};
  renderCard();
}
function renderCard(){
  const c=cardSession.cards[cardSession.index%cardSession.cards.length];
  const s=state.srs[c.id]||{level:0};
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">🃏 ${t("cards")}</span><h2>${cardSession.index+1} · Level ${s.level||0}</h2></div><div class="badge">${masteredCount()} ${t("mastered")}</div></div>
    <div class="flashcard" id="flashcard">
      ${cardSession.shown?`
        <div class="big de" dir="ltr">${esc(c.back)}</div>
        <p>${esc(c.fa)} · ${esc(c.shortcut)}</p>
        <div class="keywords" dir="ltr">${esc(c.keywords).split(",").map(k=>`<span>${esc(k.trim())}</span>`).join("")}</div>
        ${c.sentence?`<div class="sentence de" dir="ltr">🇩🇪 ${esc(c.sentence)}</div>`:""}
      `:`
        <div class="big">${esc(lang==="fa"?c.frontFa:c.frontDe)}</div>
        <p class="small">${lang==="fa"?"اول در ذهنت جواب بده، بعد کارت را برگردان.":"Antworte zuerst im Kopf, dann drehe die Karte um."}</p>
      `}
    </div>
    <div class="actions center-actions">
      ${cardSession.shown?`
        <button class="ghost-btn big-btn" onclick="gradeCard(0)">❌ ${t("unknown")}</button>
        <button class="ghost-btn big-btn" onclick="gradeCard(1)">😐 ${t("hard")}</button>
        <button class="gold-btn big-btn" onclick="gradeCard(2)">✅ ${t("known")}</button>
      `:`<button class="gold-btn big-btn" onclick="flipCard()">👁️ ${t("show")}</button>`}
    </div>
  </section>`;
}
function flipCard(){cardSession.shown=true;renderCard();}
function gradeCard(g){
  const c=cardSession.cards[cardSession.index%cardSession.cards.length];
  const old=state.srs[c.id]||{level:0,due:0};
  const level=g===0?0:g===1?Math.max(1,old.level):Math.min(6,(old.level||0)+1);
  const minutes=[1,10,60,1440,4320,10080,20160][level];
  state.srs[c.id]={level,due:Date.now()+minutes*60000};
  record("cards",g===2,g===0?{id:c.id,promptFa:c.frontFa,answerText:c.back}:null,g===0?t("unknown"):"");
  cardSession.index++;cardSession.shown=false;renderCard();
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
    <p class="question">${esc(s.item.fa)}</p>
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
  record("sentence",ok,{id:s.item.id,promptFa:s.item.fa,answerText:s.item.de},built);
  drawSentence(`<div class="feedback ${ok?"good":"bad"}"><h4>${ok?"✅ "+t("correct"):"❌ "+t("wrong")}</h4><div class="sentence de" dir="ltr">🇩🇪 ${esc(s.item.de)}</div></div>`);
}

/* ---------- Konzept builder ---------- */
function renderKonzept(){
  $("#view").innerHTML=`
  <section class="panel glass">
    <div class="mode-head"><div><span class="badge">🏰 ${t("konzept")}</span><h2>Sicherheitskonzept</h2></div></div>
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
  record("konzept",pct>=60,{id:"konzept",promptFa:"Sicherheitskonzept",answerText:"Ausgangslage → Schutzziele → Gefährdungen → Maßnahmen → Ablauf → Kontrolle"},pct+"%");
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
      <p>${esc(m.prompt)}</p>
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
"write-hausrecht":{vocab:[["das Hausrecht","حق صاحب ملک"],["den Zutritt verweigern","اجازه ورود ندادن"],["deeskalieren","کم‌کردن تنش"],["bei Gefahr","هنگام خطر"]],grammar:"Aufgrund des Hausrechts: aufgrund + Genitiv."}
};
const WRITING_STORIES=[
"🌙 شیفت شب شروع شده؛ تو سرپرست شیفتی و تیم به تصمیم درست تو نگاه می‌کند.",
"🏰 درِ ورودی آرام است، اما یک اتفاق کوچک می‌تواند کل شب را عوض کند.",
"♛ مأموریت تو: هم آدم‌ها را امن نگه دار، هم جمله آلمانی‌ات را مثل حرفه‌ای‌ها بنویس.",
"🔥 آژیر ذهنی روشن است؛ قهرمان داستان کسی است که آرام، قانونی و دقیق عمل می‌کند.",
"🛡️ این فصل از داستان توست؛ هر جمله درست، یک سپر طلایی برای آزمون است."
];
function normalizeDe(x){return String(x||"").toLowerCase().replace(/ß/g,"ss").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/[^a-z0-9§ ]+/g," ").replace(/\s+/g," ").trim();}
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
      <button class="ghost-btn big-btn" onclick="startWriting(true)">👑 Boss: امتحان کتبی ۴ سؤال / ۶۰ دقیقه</button>
    </div>
  </section>
  <section class="grid">${WRITING_TASKS.map((x,i)=>`
    <article class="card mode-card"><div class="mode-icon">${i%3===0?"🌙":i%3===1?"🛡️":"♛"}</div>
    <h3>${esc(x.titleFa)}</h3><p class="de" dir="ltr">${esc(x.titleDe)}</p>
    <div class="small">بهترین نمره: ${((state.writing||{}).scores||{})[x.id]||0}%</div>
    <button class="gold-btn big-btn" onclick="startWriting(false,${i})">شروع فصل ${i+1}</button></article>`).join("")}
  </section>`;
}
function startWriting(exam=false,index=null){
  const tasks=exam?shuffle(WRITING_TASKS).slice(0,4):[WRITING_TASKS[index??Math.floor(Math.random()*WRITING_TASKS.length)]];
  writingSession={exam,tasks,index:0,results:[],left:exam?60*60:10*60,hint:false,choice:null,combo:0,submitted:false};
  renderWritingTask();
  clearInterval(writingTimer);
  writingTimer=setInterval(()=>{if(!writingSession)return;writingSession.left--;const el=$("#writingTimer");if(el)el.textContent=formatTime(Math.max(0,writingSession.left));if(writingSession.left<=0){clearInterval(writingTimer);submitWriting(true);}},1000);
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
    <h3>🇮🇷 سؤال امتحانی</h3><p class="question">${esc(task.scenarioFa)}</p>
    <h3>🇩🇪 Prüfungsfrage</h3><p class="question de" dir="ltr">${esc(task.scenarioDe)}</p>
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
  record("writing",ok,{id:task.id,promptFa:task.scenarioFa,answerText:task.model},text.slice(0,240));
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
