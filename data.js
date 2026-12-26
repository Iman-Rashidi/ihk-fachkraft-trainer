/* IHK Fachkraft Trainer data — Persian story clues + German keywords */
const CRIMES = [
["Körperverletzung","§223 StGB","ضرب‌وجرح","مردی عمداً به همکارش مشت می‌زند و بینی او خون می‌آید.","körperlich misshandeln, Gesundheit schädigen","بدن آسیب دید"],
["Gefährliche Körperverletzung","§224 StGB","ضرب‌وجرح خطرناک","دو نفر با چوب به نگهبان حمله می‌کنند و او را زخمی می‌کنند.","Waffe, gefährliches Werkzeug, gemeinschaftlich","آسیب + سلاح/خطر بیشتر"],
["Schwere Körperverletzung","§226 StGB","ضرب‌وجرح شدید","ضربه باعث نابینایی دائمی یک چشم قربانی می‌شود.","Verlust des Sehvermögens, schwere Folge","آسیب دائمی شدید"],
["Körperverletzung mit Todesfolge","§227 StGB","ضرب‌وجرح منجر به مرگ","فرد عمداً دیگری را می‌زند و قربانی بر اثر آسیب می‌میرد.","Körperverletzung, Tod als Folge","آسیب عمدی، مرگ نتیجه شد"],
["Fahrlässige Körperverletzung","§229 StGB","آسیب از بی‌احتیاطی","کارگر بدون نگاه‌کردن نردبان را می‌اندازد و همکارش زخمی می‌شود.","fahrlässig, Sorgfaltspflicht","قصد نداشت، بی‌احتیاط بود"],
["Beteiligung an einer Schlägerei","§231 StGB","شرکت در دعوای گروهی","چند نفر در ورودی با هم درگیر می‌شوند و یکی به‌شدت زخمی می‌شود.","Schlägerei, Beteiligung","در درگیری گروهی شرکت کرد"],
["Unterlassene Hilfeleistung","§323c StGB","ترک کمک","مردی کنار فرد بیهوش می‌ایستد، می‌تواند ۱۱۲ بگیرد ولی می‌رود.","Unglücksfall, Hilfe leisten, zumutbar","می‌توانست کمک کند، نکرد"],
["Diebstahl","§242 StGB","سرقت","مردی مخفیانه تلفن دیگری را از کیفش برمی‌دارد و می‌رود.","fremde bewegliche Sache, Wegnahme, Zueignungsabsicht","مال + برداشتن + بدون خشونت"],
["Besonders schwerer Diebstahl","§243 StGB","سرقت سنگین","دزد قفل انبار را می‌شکند و ابزارها را می‌برد.","Einbruch, verschlossenes Behältnis","سرقت + شکستن قفل/ورود"],
["Diebstahl mit Waffen / Bande / Wohnung","§244 StGB","سرقت با سلاح، گروهی یا از خانه","گروهی مسلح وارد خانه می‌شوند و پول و طلا می‌برند.","Waffe, Bande, Wohnungseinbruch","سرقت + سلاح/گروه/خانه"],
["Unterschlagung","§246 StGB","تصاحب مال","کیف پول پیدا شده را برای خودش نگه می‌دارد و تحویل نمی‌دهد.","gefundene Sache, sich zueignen","مال دستش است، پس نمی‌دهد"],
["Unbefugter Gebrauch eines Fahrzeugs","§248b StGB","استفاده غیرمجاز از خودرو","بدون اجازه خودروی شرکت را برمی‌دارد، دور می‌زند و برمی‌گرداند.","Fahrzeug, gegen den Willen, Gebrauch","خودرو بدون اجازه استفاده شد"],
["Raub","§249 StGB","زورگیری","با تهدید چاقو پول صندوق را می‌گیرد.","Gewalt, Drohung, Wegnahme","سرقت + خشونت/تهدید"],
["Schwerer Raub","§250 StGB","زورگیری سنگین","با اسلحه و تهدید مرگ، پول بانک را می‌گیرد.","Waffe, Lebensgefahr, Raub","زورگیری + سلاح/خطر جانی"],
["Räuberischer Diebstahl","§252 StGB","سرقت همراه خشونت هنگام فرار","اول دزدی می‌کند، هنگام فرار نگهبان را هل می‌دهد تا مال را نگه دارد.","auf frischer Tat, Gewalt, Beute sichern","دزدید، هنگام فرار خشونت کرد"],
["Erpressung","§253 StGB","اخاذی","تهدید می‌کند عکس خصوصی را منتشر می‌کند مگر پول بگیرد.","Drohung, Vermögensvorteil, Nötigung","تهدید + گرفتن پول/منفعت"],
["Räuberische Erpressung","§255 StGB","اخاذی با خشونت","با کتک و تهدید جانی مجبورش می‌کند پول منتقل کند.","Gewalt, Drohung mit Lebensgefahr, Erpressung","اخاذی + خشونت/تهدید جانی"],
["Hehlerei","§259 StGB","خریدوفروش مال دزدی","می‌داند تلفن دزدی است، ارزان می‌خرد و می‌فروشد.","Diebesgut, ankaufen, verkaufen","مال دزدی را معامله کرد"],
["Sachbeschädigung","§303 StGB","خسارت به مال","عمداً شیشه خودروی شرکت را می‌شکند.","fremde Sache, beschädigen, zerstören","مال خراب شد، برداشته نشد"],
["Gemeinschädliche Sachbeschädigung","§304 StGB","خسارت به اموال عمومی","تابلوی ایستگاه و نیمکت عمومی را خراب می‌کند.","öffentliche Sache, Gemeinwohl","اموال عمومی خراب شد"],
["Hausfriedensbruch","§123 StGB","ورود غیرمجاز به ملک","بدون اجازه وارد ساختمان می‌شود و با تذکر هم بیرون نمی‌رود.","eindringen, ohne Befugnis, Hausrecht","ورود/ماندن بدون اجازه"],
["Schwerer Hausfriedensbruch","§124 StGB","ورود غیرمجاز گروهی خشونت‌آمیز","گروهی با تهدید وارد دفتر می‌شوند و وسایل را به هم می‌ریزند.","Menschenmenge, Gewalt, eindringen","گروه وارد شد و خشونت کرد"],
["Landfriedensbruch","§125 StGB","برهم‌زدن صلح عمومی","جمعیت خشمگین به افراد و خودروها حمله می‌کند.","Menschenmenge, Gewalt, öffentliche Sicherheit","جمعیت خشونت‌آمیز"],
["Amtsanmaßung","§132 StGB","جعل عنوان دولتی","خودش را پلیس معرفی می‌کند و از مردم مدرک می‌خواهد.","öffentliches Amt, sich ausgeben","خودش را مأمور دولت جا زد"],
["Missbrauch von Notrufen","§145 StGB","سوءاستفاده از تماس اضطراری","عمداً به آتش‌نشانی خبر دروغ آتش‌سوزی می‌دهد.","Notruf, falscher Alarm, absichtlich","خبر اضطراری دروغ"],
["Falsche Verdächtigung","§164 StGB","اتهام دروغ","می‌داند همکارش بی‌گناه است ولی او را دزد معرفی می‌کند.","falsch verdächtigen, wider besseres Wissen","بی‌گناه را عمداً متهم کرد"],
["Begünstigung","§257 StGB","کمک به مجرم برای حفظ منفعت جرم","بعد از سرقت، پول دزدی را برای دزد پنهان می‌کند.","Vorteile sichern, nach der Tat helfen","بعد از جرم منفعت را حفظ کرد"],
["Strafvereitelung","§258 StGB","پنهان‌کردن مجرم از مجازات","مجرم را در خانه پنهان می‌کند تا پلیس پیدایش نکند.","Strafverfolgung vereiteln, verbergen","مجرم/مدرک را پنهان کرد"],
["Freiheitsberaubung","§239 StGB","سلب آزادی","در اتاق را قفل می‌کند و نمی‌گذارد فرد بیرون برود.","Freiheit entziehen, einsperren","آزادی حرکت گرفته شد"],
["Nötigung","§240 StGB","اجبار","با تهدید مجبورش می‌کند قرارداد را امضا کند.","Gewalt, Drohung, zu einer Handlung nötigen","تهدید برای مجبور کردن"],
["Bedrohung","§241 StGB","تهدید","می‌گوید فردا تو را می‌کشم، ولی هنوز کاری نکرده است.","mit Verbrechen drohen, Angst","فقط تهدید، انجام نشده"],
["Beleidigung","§185 StGB","توهین","جلوی همه به نگهبان فحش ناموسی می‌دهد.","Ehre verletzen, beleidigen","حیثیت آسیب دید"],
["Üble Nachrede","§186 StGB","بدگویی اثبات‌نشده","شایعه دزدی همکار را پخش می‌کند و دلیلی ندارد.","Tatsache behaupten, nicht erweislich wahr","حرف بد، اثبات نشده"],
["Verleumdung","§187 StGB","افترا","می‌داند دروغ است ولی می‌گوید مدیر پول دزدیده است.","wider besseres Wissen, unwahre Tatsache","می‌دانست دروغ است و گفت"],
["Verletzung der Vertraulichkeit des Wortes","§201 StGB","ضبط غیرمجاز صدا","گفت‌وگوی خصوصی مدیر را مخفیانه ضبط می‌کند.","nichtöffentliches Wort, aufnehmen","صدای خصوصی ضبط شد"],
["Verletzung des höchstpersönlichen Lebensbereichs durch Bildaufnahmen","§201a StGB","عکس غیرمجاز از حریم خصوصی","بدون اجازه از فرد در وضعیت خصوصی عکس می‌گیرد و منتشر می‌کند.","Bildaufnahme, höchstpersönlicher Lebensbereich","عکس خصوصی بدون اجازه"],
["Ausspähen von Daten","§202a StGB","دسترسی غیرمجاز به داده","بدون اجازه وارد ایمیل و سیستم شرکت می‌شود.","Daten, Zugang verschaffen, unbefugt","بدون اجازه وارد داده شد"],
["Betrug","§263 StGB","کلاهبرداری","با دروغ پول می‌گیرد و کالا نمی‌فرستد.","Täuschung, Irrtum, Vermögensschaden","دروغ + خسارت مالی"],
["Untreue","§266 StGB","خیانت در امانت مالی","مسئول صندوق شرکت پول را برای خودش برمی‌دارد.","Vermögensbetreuungspflicht, Nachteil","مسئول مال بود، خسارت زد"],
["Urkundenfälschung","§267 StGB","جعل سند","امضای مدیر را روی قرارداد جعل می‌کند.","unechte Urkunde, herstellen, gebrauchen","سند دروغین"],
["Fälschung technischer Aufzeichnungen","§268 StGB","جعل ثبت فنی","داده دستگاه ثبت ساعت را دستکاری می‌کند.","technische Aufzeichnung, fälschen","ثبت دستگاه جعل شد"],
["Fälschung beweiserheblicher Daten","§269 StGB","جعل داده مهم","فایل مهم برای اثبات را تغییر می‌دهد تا مثل اصل دیده شود.","beweiserhebliche Daten, speichern, verändern","داده مهم جعل شد"],
["Urkundenunterdrückung","§274 StGB","پنهان‌کردن سند","سند مهم دیگری را پنهان می‌کند تا در دادگاه استفاده نشود.","Urkunde unterdrücken, Nachteil","سند مهم پنهان/نابود شد"],
["Vorteilsannahme","§331 StGB","گرفتن مزیت توسط مأمور دولت","مأمور دولتی برای کار اداری هدیه گران می‌گیرد.","Amtsträger, Vorteil annehmen","مأمور مزیت گرفت"],
["Bestechlichkeit","§332 StGB","رشوه‌گرفتن مأمور دولت","مأمور برای صدور مجوز خلاف قانون پول می‌گیرد.","Amtsträger, pflichtwidrige Diensthandlung","مأمور برای کار خلاف پول گرفت"],
["Vorteilsgewährung","§333 StGB","دادن مزیت به مأمور دولت","به مأمور دولتی هدیه می‌دهد تا کارش جلو بیفتد.","Amtsträger, Vorteil gewähren","به مأمور مزیت داد"],
["Bestechung","§334 StGB","رشوه‌دادن","به مأمور پول می‌دهد تا مجوز غیرقانونی صادر کند.","bestechen, pflichtwidrige Diensthandlung","برای کار خلاف رشوه داد"],
["Brandstiftung","§306 StGB","آتش‌سوزی عمدی","عمداً انبار شرکت را آتش می‌زند.","Gebäude, in Brand setzen, vorsätzlich","آتش عمدی"],
["Schwere Brandstiftung","§306a StGB","آتش‌سوزی سنگین","خانه مسکونی را آتش می‌زند و جان ساکنان در خطر است.","Wohnung, Menschenleben, Brandstiftung","آتش + محل سکونت/خطر انسان"],
["Besonders schwere Brandstiftung","§306b StGB","آتش‌سوزی بسیار سنگین","آتش عمدی باعث آسیب شدید و خطر مرگ چند نفر می‌شود.","schwere Gesundheitsschädigung, Lebensgefahr","آتش + آسیب شدید/خطر مرگ"],
["Brandstiftung mit Todesfolge","§306c StGB","آتش‌سوزی منجر به مرگ","آتش عمدی باعث مرگ یک نفر می‌شود.","Brandstiftung, Tod verursachen","آتش عمدی و مرگ"],
["Fahrlässige Brandstiftung","§306d StGB","آتش‌سوزی از بی‌احتیاطی","سیگار روشن را کنار مواد قابل اشتعال می‌اندازد و آتش می‌گیرد.","fahrlässig, Feuer verursachen","قصد آتش نداشت، بی‌احتیاط بود"],
["Herbeiführen einer Brandgefahr","§306f StGB","ایجاد خطر آتش‌سوزی","کنار مخزن سوخت آتش روشن می‌کند و خطر بزرگ می‌سازد.","Brandgefahr, feuergefährdete Anlage","خطر آتش ایجاد شد"],
["Gefährlicher Eingriff in den Straßenverkehr","§315b StGB","مداخله خطرناک در ترافیک","سنگ بزرگ وسط جاده می‌گذارد تا خودروها تصادف کنند.","Straßenverkehr, Hindernis, Gefahr","عمداً برای ترافیک خطر ساخت"],
["Trunkenheit im Verkehr","§316 StGB","رانندگی در مستی","مست رانندگی می‌کند و توان کنترل خودرو ندارد.","alkoholbedingt fahruntüchtig, Fahrzeug führen","مست رانندگی کرد"],
["Vollrausch","§323a StGB","مستی کامل و ارتکاب جرم","آن‌قدر مست است که مسئولیتش از بین رفته و در همان حال جرم می‌کند.","Rausch, Schuldunfähigkeit, Straftat","مستی کامل + جرم"]
].map((a,i)=>({id:"crime-"+i,name:a[0],para:a[1],fa:a[2],clue:a[3],keywords:a[4],shortcut:a[5],group:Math.floor(i/10)}));

const BGB_ITEMS = [
["Besitz","§854 BGB","تصرف مال","تلفن در دست توست؛ فعلاً تو متصرف آن هستی.","tatsächliche Sachherrschaft","مال دست چه کسی است؟","خودش جرم نیست؛ دزدیدن آن §242 می‌شود"],
["Besitzdiener","§855 BGB","نگهبان از طرف صاحب مال","نگهبان درها را کنترل می‌کند ولی مالک ساختمان نیست.","für einen anderen, Weisungen","از طرف صاحب مال عمل می‌کند","زور بیش از حد: §223/§240/§239"],
["Verbotene Eigenmacht","§858 BGB","گرفتن یا مزاحمت غیرقانونی برای تصرف","بدون اجازه قفل انبار را عوض می‌کند و صاحب مال را بیرون نگه می‌دارد.","Besitz entziehen, stören, ohne Willen","تصرف به‌هم خورد","هم‌زمان ممکن است §123/§242/§303"],
["Besitzwehr / Besitzkehr","§859 BGB","دفاع از تصرف و پس‌گرفتن فوری","دزد همان لحظه کیف را می‌گیرد و نگهبان فوری پس می‌گیرد.","Besitzwehr, sofort, frische Tat","پس‌گرفتن فوری و متناسب","دیر یا زور زیاد: §223/§239/§240"],
["Eigentum","§903 BGB","حق مالک","مالک می‌تواند درباره مال خودش تصمیم بگیرد.","Eigentümer, nach Belieben verfahren","حق مالک","خراب‌کردن مال دیگری §303"],
["Unterlassungsanspruch","§1004 BGB","توقف مزاحمت مالکیت","همسایه هر روز راه ورودی مالک را می‌بندد.","Beeinträchtigung, Unterlassung verlangen","مزاحمت را متوقف کن","ورود بدون اجازه ممکن است §123"],
["Schadensersatz","§823 BGB","جبران خسارت","شیشه مغازه را می‌شکند و باید پولش را بدهد.","unerlaubte Handlung, Schaden ersetzen","شبه‌جرم مدنی: خسارت بده","همان کار ممکن است §303 هم باشد"],
["Ungerechtfertigte Bereicherung","§812 BGB","داراشدن بدون دلیل","پول اشتباهی به حسابش آمده و باید برگرداند.","ohne rechtlichen Grund, herausgeben","منفعت را پس بده","با دروغ گرفته باشد §263"],
["Notwehr","§227 BGB","دفاع مشروع مدنی","مهاجم حمله می‌کند و برای دفاع او را هل می‌دهی.","gegenwärtiger rechtswidriger Angriff, Verteidigung","مثل §32 StGB","دفاع بیش از حد: §223"],
["Defensiver Notstand","§228 BGB","خسارت به شیء خطرساز","سگ مهاجم حمله می‌کند و برای توقفش به سگ آسیب می‌زنی.","Gefahr durch eine Sache, erforderlich","خود شیء خطر ساخته","نامتناسب باشد §303"],
["Aggressiver Notstand","§904 BGB","استفاده از مال دیگری برای نجات","نردبان همسایه را برای نجات کودک از آتش برمی‌داری.","fremde Sache, Notstand, Schadensersatz","مال بی‌گناه برای نجات","ضرورت نباشد §303/§123"],
["Selbsthilfe","§229 BGB","خودیاری برای حفظ طلب","بدهکار در حال فرار است و پلیس به‌موقع نمی‌رسد.","Anspruch, Fluchtgefahr, keine Obrigkeit","طلب + فرار + نبود کمک دولت","شرایط نباشد §239/§240"],
["Hausrecht","BGB / Hausrecht","حق صاحب ملک","صاحب ساختمان می‌گوید فرد مزاحم حق ورود ندارد.","Hausrecht, Zutritt verweigern, Hausverbot","اجازه یا منع ورود","نرفتن فرد ممکن است §123 شود"]
].map((a,i)=>({id:"bgb-"+i,name:a[0],para:a[1],fa:a[2],clue:a[3],keywords:a[4],shortcut:a[5],parallel:a[6]}));

const RECHT_ITEMS = [
["Notwehr","§32 StGB / §227 BGB","دفاع مشروع","مردی با چاقو حمله می‌کند؛ عقب می‌روی و برای دفاع او را هل می‌دهی.","gegenwärtiger rechtswidriger Angriff","حمله فعلی و غیرقانونی","Ich handle in Notwehr nach §32 StGB.","حمله تمام شده باشد، دیگر Notwehr نیست"],
["Nothilfe","§32 StGB","دفاع از دیگری","مهاجم همکارت را می‌زند؛ برای نجات همکار مداخله متناسب می‌کنی.","Angriff auf einen anderen, Nothilfe","دفاع از شخص دیگر","Ich leiste Nothilfe nach §32 StGB.","انتقام بعد از حمله مجاز نیست"],
["Rechtfertigender Notstand","§34 StGB","ضرورت موجه","برای نجات کودک از آتش، در قفل‌شده مغازه را می‌شکنی.","gegenwärtige Gefahr, Interessenabwägung","خطر کمتر برای جلوگیری از خطر بزرگ‌تر","Nach §34 StGB ist die Handlung gerechtfertigt.","خسارت باید کمتر و لازم باشد"],
["Defensiver Notstand","§228 BGB","ضرورت دفاعی","سگ خطرناک حمله می‌کند و برای توقفش به آن آسیب می‌زنی.","Gefahr durch eine Sache","خود شیء/حیوان خطر ساخته","Es liegt ein defensiver Notstand nach §228 BGB vor.","آسیب نامتناسب مجاز نیست"],
["Aggressiver Notstand","§904 BGB","ضرورت تهاجمی","نردبان همسایه را برای نجات از آتش استفاده می‌کنی.","fremde Sache, Schadensersatz","مال بی‌گناه برای نجات","Nach §904 BGB darf ich die Sache benutzen.","خسارت مالک را باید جبران کنی"],
["Einwilligung","Rechtfertigungsgrund","رضایت","بازدیدکننده خودش اجازه می‌دهد کیفش بررسی شود.","Einwilligung, freiwillig","رضایت واقعی و آزاد","Die Durchsuchung erfolgt mit Einwilligung.","رضایت با تهدید معتبر نیست"],
["Mutmaßliche Einwilligung","Rechtfertigungsgrund","رضایت فرضی","فرد بیهوش است و برای کمک او را جابه‌جا می‌کنی.","mutmaßliche Einwilligung, Notfall","معلوم است قبول می‌کرد","Ich handle mit mutmaßlicher Einwilligung.","اگر مخالفتش معلوم باشد، مجاز نیست"],
["Vorläufige Festnahme","§127 StPO","بازداشت موقت","دزد را هنگام فرار می‌گیری، هویتش معلوم نیست و پلیس در راه است.","frische Tat, Fluchtgefahr, unbekannte Identität","جرم تازه + خطر فرار/هویت نامعلوم","Die vorläufige Festnahme erfolgt nach §127 StPO.","فقط مشکوک بودن کافی نیست"],
["Selbsthilfe","§229 BGB","خودیاری قانونی","بدهکار در حال فرار از کشور است و کمک دولت به‌موقع نمی‌رسد.","Anspruch, Flucht, keine Obrigkeit","حفظ طلب در شرایط سخت","Selbsthilfe nach §229 BGB ist zulässig.","شرایطش خیلی سخت است"],
["Besitzwehr","§859 BGB","دفاع از تصرف","مال دزدیده‌شده را همان لحظه پس می‌گیری.","Besitz, sofort, Besitzkehr","پس‌گرفتن فوری مال","Ich übe Besitzwehr nach §859 BGB aus.","روز بعد خودت پس گرفتن مجاز نیست"],
["Hausrecht","Hausrecht","حق صاحب ملک","صاحب ساختمان ورود فرد مزاحم را ممنوع می‌کند.","Hausrecht, Hausverbot, Zutritt verweigern","اجازه یا منع ورود","Nach dem Hausrecht verweigere ich den Zutritt.","زور بیش از حد مجاز نیست"],
["Behördliche Erlaubnis","Erlaubnis","اجازه رسمی","طبق مجوز رسمی محدوده را برای عملیات می‌بندی.","behördliche Genehmigung, Erlaubnis","اجازه اداره/قانون","Die Maßnahme erfolgt mit behördlicher Erlaubnis.","مجوز باید معتبر و مربوط باشد"],
["Rechtfertigende Pflichtenkollision","Pflichtenkollision","برخورد دو وظیفه","دو نفر هم‌زمان در خطرند؛ اول فرد در خطر مرگ را نجات می‌دهی.","zwei Pflichten, höhere Pflicht","وظیفه مهم‌تر اول","Es liegt eine Pflichtenkollision vor.","باید واقعاً هر دو هم‌زمان ممکن نباشند"],
["Wahrnehmung berechtigter Interessen","§193 StGB","حفظ منفعت مشروع","حادثه را صادقانه و لازم به سرپرست گزارش می‌دهی.","berechtigtes Interesse, sachlich","گزارش لازم و صادقانه","Ich nehme berechtigte Interessen nach §193 StGB wahr.","توهین و دروغ را پوشش نمی‌دهد"]
].map((a,i)=>({id:"recht-"+i,name:a[0],para:a[1],fa:a[2],clue:a[3],keywords:a[4],shortcut:a[5],sentence:a[6],trap:a[7]}));

const OWI_ITEMS = [
["Bewachungsgewerbe","§34a GewO / BewachV","نگهبانی بدون اجازه یا بدون کارت شناسایی خدمتی","Erlaubnis, Sachkunde, Dienstausweis"],
["Waffengesetz","WaffG","حمل چاقو یا سلاح تقلبی در محل ممنوع","Waffe, Waffenverbotszone, Anscheinswaffe"],
["Versammlungsgesetz","VersammlG","پوشاندن صورت یا وسیله حفاظتی ممنوع در تجمع","Versammlung, Vermummung, Schutzwaffe"],
["Sprengstoffgesetz","SprengG","آتش‌بازی غیرمجاز در زمان ممنوع","Feuerwerk, Sprengstoff, Erlaubnis"],
["Datenschutz","DSGVO / BDSG","انتشار فیلم دوربین یا اطلاعات شخصی بدون دلیل","personenbezogene Daten, Videoüberwachung"],
["Straßenverkehrsordnung","StVO","پارک در مسیر آتش‌نشانی","Rettungsweg, Halteverbot, Feuerwehrzufahrt"],
["Brandschutz / Bauordnung","BauO / Brandschutz","بستن راه فرار یا قفل‌کردن در اضطراری","Fluchtweg, Notausgang, Brandschutz"],
["Arbeitsschutz","ArbSchG","نبود آموزش ایمنی و وسیله حفاظتی","Gefährdungsbeurteilung, Unterweisung, PSA"],
["Arbeitszeit","ArbZG","شیفت بیش از حد و استراحت ندادن","Arbeitszeit, Ruhezeit, Pause"],
["Jugendschutz","JuSchG","فروش الکل به نوجوان","Jugendliche, Alkohol, Altersgrenze"],
["Nichtraucherschutz","Landesgesetz","سیگار در محل ممنوع","Rauchverbot, Nichtraucherschutz"],
["Lärmschutz","Nachtruhe / BImSchG","صدای زیاد در شب","Nachtruhe, Lärm, Ruhestörung"],
["Schwarzarbeit / Mindestlohn","SchwarzArbG / MiLoG","کار بدون ثبت یا کمتر از حداقل دستمزد","Mindestlohn, Arbeitszeit dokumentieren"],
["Gewerbeordnung","GewO","فعالیت تجاری بدون ثبت یا اجازه","Gewerbe anmelden, Erlaubnis"],
["Drohnen","LuftVO","پرواز پهپاد در منطقه ممنوع","Drohne, Flugverbot, Registrierung"],
["Infektionsschutz","IfSG","رعایت‌نکردن دستور بهداشتی رسمی","Gesundheitsamt, Anordnung, Hygiene"],
["Meldegesetz","BMG","ثبت‌نکردن آدرس در مهلت قانونی","Wohnsitz anmelden, Meldefrist"]
].map((a,i)=>({id:"owi-"+i,name:a[0],para:a[1],fa:a[2],keywords:a[3]}));

const SCENARIOS = [
["دو ساکن دعوا می‌کنند، یکی صندلی برداشته و ۲۰ نفر جمع شده‌اند.","فاصله و امنیت افراد، جداسازی آرام، خبرکردن همکار و پلیس در صورت خطر، ثبت حادثه","Gefahr erkennen, Abstand halten, deeskalieren, Hilfe alarmieren, dokumentieren"],
["فرد مست و عصبانی می‌خواهد وارد ساختمان شود.","ورود را متوقف کن، آرام صحبت کن، فاصله بگیر، همکار/پلیس را در صورت خطر خبر کن","Zutritt verweigern, ruhig bleiben, Abstand halten"],
["دود و آژیر حریق در ساختمان فعال شده است.","۱۱۲، تخلیه افراد، استفاده نکردن از آسانسور، راهنمایی آتش‌نشانی","Feuerwehr alarmieren, evakuieren, keinen Aufzug benutzen"],
["کیف مشکوک بدون صاحب در ورودی است.","دست نزن، محدوده را ببند، افراد را دور کن، پلیس را خبر کن","Gegenstand nicht berühren, Bereich absperren, Polizei alarmieren"],
["همکارت در شیفت خوابیده و محل بدون پوشش مانده است.","پوشش را برقرار کن، ثبت کن، به سرپرست گزارش بده","Sicherheit wiederherstellen, dokumentieren, Vorgesetzten informieren"],
["فرد بیهوش است ولی نفس می‌کشد.","۱۱۲، وضعیت پهلو، کنترل تنفس، مراقبت تا رسیدن امداد","Notruf 112, stabile Seitenlage, Atmung überwachen"],
["کودک در ساختمان گم شده و مادرش وحشت کرده است.","آرام‌سازی، مشخصات کودک، بستن خروجی‌ها طبق دستورالعمل، خبرکردن سرپرست/پلیس","ruhig bleiben, Beschreibung aufnehmen, Ausgänge kontrollieren"],
["کارمند اخراج‌شده با کارت قدیمی وارد شده است.","ورود را متوقف کن، کارت را طبق دستورالعمل بگیر، مسئول را خبر کن","Zutritt verweigern, Zutrittskarte sichern, Verantwortlichen informieren"],
["در پشتی خراب و دوربین یک بخش خاموش است.","نقطه ضعف را موقت امن کن، گشت ثبت‌شده، گزارش فوری تعمیر و نیروی کمکی","Schwachstelle sichern, Kontrollgänge organisieren, Mängel melden"],
["مشتری می‌گوید چرا برای امنیت بیشتر پول بدهم؟","فایده را بگو: خطر و خسارت کمتر، امنیت کارکنان و مشتریان بیشتر","Mehr Sicherheit reduziert Risiken und schützt Mitarbeiter und Eigentum."],
["فردی با چاقو به سمت تو می‌آید.","عقب برو، مانع و فاصله بساز، پلیس ۱۱۰، افراد را دور کن","Eigenschutz geht vor. Abstand schaffen und Polizei alarmieren."],
["بازدیدکننده اجازه بازرسی کیف نمی‌دهد.","بازرسی اجباری نکن؛ خروج را اجازه بده، ثبت کن و سرپرست را خبر کن","Eine Durchsuchung ist nur mit Einwilligung oder durch die Polizei möglich."]
].map((a,i)=>({id:"scenario-"+i,clue:a[0],answer:a[1],keywords:a[2]}));

const SENTENCES = [
["Ich halte Abstand und bleibe ruhig.","فاصله می‌گیرم و آرام می‌مانم."],
["Ich verweigere den Zutritt und informiere den Vorgesetzten.","اجازه ورود نمی‌دهم و سرپرست را خبر می‌کنم."],
["Eigenschutz geht vor.","حفاظت از خودم اولویت دارد."],
["Ich alarmiere die Polizei und dokumentiere den Vorfall.","پلیس را خبر می‌کنم و حادثه را ثبت می‌کنم."],
["Bei Feuer alarmiere ich die Feuerwehr unter 112.","هنگام آتش با ۱۱۲ آتش‌نشانی را خبر می‌کنم."],
["Ich evakuiere die Personen und benutze keinen Aufzug.","افراد را تخلیه می‌کنم و از آسانسور استفاده نمی‌کنم."],
["Eine Durchsuchung ist nur mit Einwilligung möglich.","بازرسی فقط با رضایت ممکن است."],
["Sicherheitskräfte haben keine Polizeibefugnisse.","نیروهای امنیتی خصوصی اختیارات پلیس ندارند."],
["Notwehr ist nur gegen einen gegenwärtigen Angriff erlaubt.","دفاع مشروع فقط در برابر حمله فعلی مجاز است."],
["Ich sichere die Schwachstelle und melde die Mängel sofort.","نقطه ضعف را امن می‌کنم و خرابی‌ها را فوراً گزارش می‌کنم."],
["Mehr Sicherheit reduziert Risiken und schützt Eigentum.","امنیت بیشتر خطرها را کم و از اموال محافظت می‌کند."],
["Zuerst prüfe ich den Tatbestand und danach die Rechtswidrigkeit.","اول عناصر جرم و بعد غیرقانونی بودن را بررسی می‌کنم."]
].map((a,i)=>({id:"sentence-"+i,de:a[0],fa:a[1]}));

const WISO = [
["Angebot und Nachfrage bestimmen hauptsächlich was?","قیمت","Preis","Angebot, Nachfrage, Preis"],
["Was bedeutet Brutto minus Abzüge?","حقوق خالص","Netto","Brutto, Abzüge, Netto"],
["Welche Versicherung zahlt bei Arbeitsunfall?","بیمه حوادث کار","Unfallversicherung","Arbeitsunfall, Berufsgenossenschaft"],
["Wer vertritt Arbeitnehmer im Betrieb?","شورای کارکنان","Betriebsrat","Arbeitnehmer, Mitbestimmung"],
["Was regelt ein Tarifvertrag?","دستمزد و شرایط کار گروهی","Lohn und Arbeitsbedingungen","Tarifvertrag, Gewerkschaft, Arbeitgeber"],
["Was ist ein Arbeitsvertrag?","قرارداد کار","Vertrag zwischen Arbeitgeber und Arbeitnehmer","Arbeitsvertrag, Pflichten, Rechte"],
["Welche Versicherung hilft bei Krankheit?","بیمه درمانی","Krankenversicherung","Krankheit, Behandlung, Krankenkasse"],
["Welche Versicherung ist für Pflege im Alter?","بیمه مراقبت","Pflegeversicherung","Pflege, Alter, Hilfe"],
["Was bedeutet Kündigung?","پایان قرارداد کار","Beendigung des Arbeitsverhältnisses","Kündigung, Frist, Arbeitsverhältnis"],
["Warum gibt es Sozialversicherung?","حمایت در بیماری، بیکاری، پیری و حادثه","Schutz bei Krankheit, Arbeitslosigkeit, Alter und Unfall","Sozialversicherung, Solidarität"]
].map((a,i)=>({id:"wiso-"+i,q:a[0],fa:a[1],answer:a[2],keywords:a[3]}));

const KONZEPT_STEPS = [
["Ausgangslage","وضعیت موجود","Objekt, Personen, Zeiten, Schwachstellen beschreiben.","Das Objekt ist ... Es gibt ... Personen. Eine Schwachstelle ist ..."],
["Schutzziele","هدف‌های حفاظت","Leben, Gesundheit, Eigentum und Ordnung schützen.","Schutzziele sind der Schutz von Personen, Eigentum und Ordnung."],
["Gefährdungen","خطرها","Diebstahl, Gewalt, Feuer, unbefugter Zutritt analysieren.","Gefährdungen sind ... Das Risiko ist hoch, weil ..."],
["Maßnahmen","اقدام‌ها","personell, technisch, organisatorisch, baulich","Maßnahmen: Personal ..., Technik ..., Organisation ..., Bau ..."],
["Ablauf","روند اجرا","Zutrittskontrolle, Kontrollgänge, Alarmierung, Übergabe","Der Ablauf ist: Kontrolle, Rundgang, Meldung, Übergabe."],
["Kontrolle","کنترل و ثبت","Wachbuch, Berichte, Prüfung und Verbesserung","Die Kontrolle erfolgt durch Wachbuch, Berichte und regelmäßige Prüfung."]
];

const KUNDE_STEPS = [
["مشتری: چرا باید نگهبان شب داشته باشیم؟","چون شب خطر ورود غیرمجاز و خسارت بیشتر است؛ گشت و کنترل، خطر را کم می‌کند.","Nachts ist das Risiko höher. Kontrollgänge reduzieren Schäden und schützen Ihr Eigentum."],
["مشتری: دوربین کافی نیست؟","دوربین ثبت می‌کند، ولی نگهبان می‌تواند همان لحظه واکنش نشان دهد و کمک خبر کند.","Eine Kamera dokumentiert. Sicherheitspersonal kann sofort reagieren und Hilfe alarmieren."],
["مشتری: قیمت بالاست.","طرح را مرحله‌ای می‌کنیم: اول نقاط پرخطر، بعد ارزیابی و توسعه.","Wir beginnen mit den größten Risiken und erweitern das Konzept Schritt für Schritt."],
["مشتری: اگر حادثه شود چه کار می‌کنید؟","افراد را امن می‌کنیم، پلیس/آتش‌نشانی را خبر می‌کنیم و همه‌چیز را ثبت می‌کنیم.","Wir schützen Personen, alarmieren Hilfe und dokumentieren den Vorfall."],
["مشتری: از کجا بدانم گشت انجام شده؟","گشت‌ها با زمان و گزارش ثبت می‌شوند و شما گزارش دریافت می‌کنید.","Alle Kontrollgänge werden dokumentiert. Sie erhalten einen Bericht."]
];
