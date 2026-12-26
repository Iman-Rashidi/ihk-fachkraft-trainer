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

/* ---------- German writing / written exam tasks ---------- */
const WRITING_TASKS = [
{id:"write-notwehr",titleFa:"دفاع مشروع",titleDe:"Notwehr",
 scenarioFa:"مردی در ورودی به تو حمله می‌کند و مشت می‌زند. تو او را هل می‌دهی تا فاصله بگیری، همکار و پلیس را خبر می‌کنی و حادثه را ثبت می‌کنی. به آلمانی توضیح بده چرا کارت مجاز است و چه کار می‌کنی.",
 scenarioDe:"Ein Mann greift Sie am Eingang an und schlägt nach Ihnen. Sie stoßen ihn weg, schaffen Abstand, alarmieren Kollegen und Polizei und dokumentieren den Vorfall. Begründen Sie Ihr Handeln rechtlich.",
 keywords:"gegenwärtiger rechtswidriger Angriff, Notwehr §32 StGB, Abstand halten, Polizei alarmieren, dokumentieren",
 required:[["gegenwärtiger Angriff",["gegenwärtiger angriff","gegenwaertiger angriff","aktueller angriff"]],["rechtswidriger Angriff",["rechtswidriger angriff","rechtswidrig"]],["Notwehr §32 StGB",["notwehr","32 stgb","paragraph 32"]],["Abstand halten",["abstand halten","abstand schaffen","abstand"]],["Polizei alarmieren",["polizei alarmieren","polizei informieren","polizei rufen"]],["dokumentieren",["dokumentieren","bericht schreiben","protokollieren"]]],
 model:"Es liegt ein gegenwärtiger rechtswidriger Angriff vor. Ich handle in Notwehr nach §32 StGB. Ich halte Abstand, alarmiere Kollegen und die Polizei und dokumentiere den Vorfall.",
 modelFa:"حمله فعلی و غیرقانونی وجود دارد. طبق §32 دفاع مشروع است. فاصله می‌گیرم، همکاران و پلیس را خبر می‌کنم و حادثه را ثبت می‌کنم."},
{id:"write-hausfriedensbruch",titleFa:"ورود غیرمجاز",titleDe:"Hausfriedensbruch",
 scenarioFa:"فردی بدون اجازه وارد ساختمان شرکت شده و با وجود تذکر بیرون نمی‌رود. اقدام درست و جرم را به آلمانی بنویس.",
 scenarioDe:"Eine Person betritt ohne Erlaubnis ein Firmengebäude und geht trotz Aufforderung nicht. Beschreiben Sie die Straftat und Ihr Vorgehen.",
 keywords:"Hausfriedensbruch §123 StGB, Hausrecht, Zutritt verweigern, Polizei alarmieren, dokumentieren",
 required:[["Hausfriedensbruch §123 StGB",["hausfriedensbruch","123 stgb"]],["Hausrecht",["hausrecht"]],["ohne Erlaubnis",["ohne erlaubnis","unbefugt","ohne berechtigung"]],["Zutritt verweigern / verlassen",["zutritt verweigern","gebaeude verlassen","gebäude verlassen","hinaus"]],["Polizei alarmieren",["polizei alarmieren","polizei informieren"]],["dokumentieren",["dokumentieren","bericht"]]],
 model:"Die Person betritt das Gebäude ohne Erlaubnis und bleibt trotz Aufforderung. Das ist Hausfriedensbruch nach §123 StGB. Aufgrund des Hausrechts fordere ich sie zum Verlassen auf, alarmiere bei Bedarf die Polizei und dokumentiere den Vorfall.",
 modelFa:"فرد بدون اجازه وارد شده و با وجود تذکر مانده است؛ Hausfriedensbruch طبق §123 است. با حق صاحب ملک او را به خروج دعوت می‌کنم، در صورت نیاز پلیس را خبر می‌کنم و ثبت می‌کنم."},
{id:"write-raub",titleFa:"سرقت یا زورگیری؟",titleDe:"Diebstahl oder Raub",
 scenarioFa:"مردی با تهدید چاقو پول صندوق را می‌گیرد و فرار می‌کند. جرم را تشخیص بده و اقدام نگهبان را بنویس.",
 scenarioDe:"Ein Mann nimmt mit Drohung durch ein Messer Geld aus der Kasse und flieht. Benennen Sie die Straftat und beschreiben Sie Ihr Vorgehen.",
 keywords:"Raub §249 StGB, Drohung, fremde bewegliche Sache, Eigenschutz, Polizei alarmieren, Beschreibung dokumentieren",
 required:[["Raub §249 StGB",["raub","249 stgb"]],["Drohung / Gewalt",["drohung","gewalt","messer"]],["fremde Sache / Geld",["fremde sache","geld","eigentum"]],["Eigenschutz",["eigenschutz","abstand"]],["Polizei alarmieren",["polizei alarmieren","110"]],["Beschreibung dokumentieren",["beschreibung","dokumentieren","fluchtrichtung"]]],
 model:"Es liegt Raub nach §249 StGB vor, weil der Täter Geld mit Drohung durch ein Messer wegnimmt. Eigenschutz geht vor. Ich halte Abstand, alarmiere die Polizei und dokumentiere Beschreibung und Fluchtrichtung.",
 modelFa:"Raub طبق §249 است، چون پول با تهدید چاقو گرفته شده. حفاظت از خود اولویت دارد؛ فاصله می‌گیرم، پلیس را خبر می‌کنم و مشخصات و مسیر فرار را ثبت می‌کنم."},
{id:"write-feuer",titleFa:"آتش‌سوزی",titleDe:"Brandfall",
 scenarioFa:"در ساختمان دود می‌بینی و آژیر حریق فعال شده است. مراحل درست را به آلمانی بنویس.",
 scenarioDe:"Sie sehen Rauch im Gebäude und der Feueralarm ist aktiv. Beschreiben Sie Ihr Vorgehen.",
 keywords:"Feuerwehr 112 alarmieren, evakuieren, keinen Aufzug benutzen, Türen schließen, Feuerwehr einweisen",
 required:[["Feuerwehr 112",["feuerwehr","112"]],["alarmieren",["alarmieren","notruf"]],["evakuieren",["evakuieren","personen hinaus","gebaeude verlassen"]],["keinen Aufzug",["keinen aufzug","aufzug nicht benutzen"]],["Türen schließen",["tueren schliessen","türen schließen","tuer schliessen"]],["Feuerwehr einweisen",["einweisen","empfangen","informieren","weise feuerwehr ein"]]],
 model:"Bei Feuer alarmiere ich sofort die Feuerwehr unter 112. Ich evakuiere die Personen, benutze keinen Aufzug und schließe die Türen. Danach weise ich die Feuerwehr ein und dokumentiere den Vorfall.",
 modelFa:"هنگام آتش فوراً با ۱۱۲ آتش‌نشانی را خبر می‌کنم، افراد را تخلیه می‌کنم، از آسانسور استفاده نمی‌کنم، درها را می‌بندم، آتش‌نشانی را راهنمایی و حادثه را ثبت می‌کنم."},
{id:"write-erste-hilfe",titleFa:"کمک‌های اولیه",titleDe:"Erste Hilfe",
 scenarioFa:"فردی بیهوش است ولی نفس می‌کشد. با فرمول کمک اولیه و 5W به آلمانی توضیح بده.",
 scenarioDe:"Eine Person ist bewusstlos, atmet aber normal. Beschreiben Sie Erste Hilfe und Notruf.",
 keywords:"Eigenschutz, Notruf 112, stabile Seitenlage, Atmung überwachen, 5W, Übergabe",
 required:[["Eigenschutz",["eigenschutz","gefahr pruefen","gefahr prüfen"]],["Notruf 112",["notruf","112"]],["stabile Seitenlage",["stabile seitenlage","seitenlage"]],["Atmung überwachen",["atmung ueberwachen","atmung überwachen","atmung kontrollieren"]],["5W / Wo Was",["wo","was ist passiert","wie viele"]],["Übergabe",["uebergabe","übergabe","rettungsdienst"]]],
 model:"Zuerst achte ich auf Eigenschutz und wähle den Notruf 112. Ich nenne Wo, Was, Wie viele Personen und welche Verletzungen. Die Person bringe ich in die stabile Seitenlage, überwache die Atmung und übergebe sie dem Rettungsdienst.",
 modelFa:"اول حفاظت از خود و تماس ۱۱۲؛ مکان، حادثه، تعداد و آسیب‌ها را می‌گویم. فرد را در وضعیت پهلو می‌گذارم، تنفس را کنترل و به امداد تحویل می‌دهم."},
{id:"write-tasche",titleFa:"کیف مشکوک",titleDe:"Verdächtige Tasche",
 scenarioFa:"کیف بدون صاحب و مشکوک در ورودی پیدا می‌کنی. اقدام درست را بنویس.",
 scenarioDe:"Sie finden eine herrenlose, verdächtige Tasche am Eingang. Beschreiben Sie Ihr Vorgehen.",
 keywords:"nicht berühren, Bereich absperren, Personen entfernen, Polizei alarmieren, dokumentieren",
 required:[["nicht berühren",["nicht beruehren","nicht berühren","nicht anfassen"]],["Bereich absperren",["bereich absperren","absperren","sicherheitsabstand","sperre bereich ab"]],["Personen entfernen",["personen entfernen","personen weg","bereich raeumen","bereich räumen"]],["Polizei alarmieren",["polizei alarmieren","110"]],["dokumentieren",["dokumentieren","bericht"]]],
 model:"Ich berühre die verdächtige Tasche nicht. Ich sperre den Bereich ab, entferne die Personen, alarmiere die Polizei und dokumentiere den Vorfall.",
 modelFa:"به کیف مشکوک دست نمی‌زنم، محدوده را می‌بندم، افراد را دور می‌کنم، پلیس را خبر می‌کنم و ثبت می‌کنم."},
{id:"write-durchsuchung",titleFa:"بازرسی کیف و رضایت",titleDe:"Durchsuchung und Einwilligung",
 scenarioFa:"مشتری می‌خواهد کیف بازدیدکننده بدون رضایت او بازرسی شود. بازدیدکننده قبول نمی‌کند. پاسخ قانونی را بنویس.",
 scenarioDe:"Ein Kunde verlangt die Durchsuchung einer Besuchertasche ohne Einwilligung. Der Besucher lehnt ab. Begründen Sie Ihr Vorgehen.",
 keywords:"Einwilligung, keine Polizeibefugnisse, Durchsuchung, Polizei, dokumentieren, Hausrecht",
 required:[["Einwilligung",["einwilligung","zustimmung","erlaubnis"]],["keine Polizeibefugnisse",["keine polizeibefugnisse","keine polizeilichen befugnisse"]],["Durchsuchung nur mit Einwilligung",["durchsuchung nur","nur mit einwilligung"]],["Polizei",["polizei"]],["Hausrecht",["hausrecht","zutritt verweigern"]],["dokumentieren",["dokumentieren","bericht"]]],
 model:"Eine Durchsuchung ist nur mit Einwilligung oder durch die Polizei möglich. Sicherheitskräfte haben keine Polizeibefugnisse. Ich kann den Zutritt aufgrund des Hausrechts verweigern und dokumentiere den Vorfall.",
 modelFa:"بازرسی فقط با رضایت یا توسط پلیس ممکن است. نگهبان اختیارات پلیس ندارد. می‌توانم با Hausrecht ورود را منع کنم و حادثه را ثبت کنم."},
{id:"write-kind",titleFa:"کودک زیر ۱۴ سال",titleDe:"Kind unter 14 Jahren",
 scenarioFa:"کودک ۱۲ ساله از مغازه شکلات برمی‌دارد. مسئولیت کیفری و اقدام نگهبان را توضیح بده.",
 scenarioDe:"Ein zwölfjähriges Kind nimmt Schokolade aus einem Geschäft. Erklären Sie Schuld und Ihr Vorgehen.",
 keywords:"unter 14 Jahren, schuldunfähig §19 StGB, Eltern, Polizei / Jugendamt, keine Gewalt, dokumentieren",
 required:[["unter 14 Jahren",["unter 14","12 jahre","zwölf","zwoelf"]],["schuldunfähig §19 StGB",["schuldunfaehig","schuldunfähig","19 stgb"]],["Eltern informieren",["eltern informieren","eltern"]],["Polizei / Jugendamt",["polizei","jugendamt"]],["keine Gewalt",["keine gewalt","ruhig bleiben","verhaeltnismaessig"]],["dokumentieren",["dokumentieren","bericht"]]],
 model:"Ein Kind unter 14 Jahren ist nach §19 StGB schuldunfähig. Ich bleibe ruhig, wende keine Gewalt an, informiere die Eltern und bei Bedarf Polizei oder Jugendamt und dokumentiere den Vorfall.",
 modelFa:"کودک زیر ۱۴ سال طبق §19 مسئولیت کیفری ندارد. آرام می‌مانم، خشونت نمی‌کنم، والدین و در صورت نیاز پلیس/اداره جوانان را خبر می‌کنم و ثبت می‌کنم."},
{id:"write-besitzwehr",titleFa:"دفاع از تصرف",titleDe:"Besitzwehr",
 scenarioFa:"دزد همان لحظه کیف شرکت را برمی‌دارد و می‌خواهد فرار کند. تو کیف را فوری پس می‌گیری. مبنای قانونی را بنویس.",
 scenarioDe:"Ein Dieb nimmt sofort eine Firmentasche und will fliehen. Sie nehmen die Tasche sofort zurück. Begründen Sie dies rechtlich.",
 keywords:"Besitzwehr §859 BGB, Besitz, sofort, verbotene Eigenmacht §858 BGB, verhältnismäßig, Polizei",
 required:[["Besitzwehr §859 BGB",["besitzwehr","859 bgb","besitzkehr"]],["Besitz",["besitz"]],["sofort",["sofort","unmittelbar"]],["verbotene Eigenmacht §858 BGB",["verbotene eigenmacht","858 bgb"]],["verhältnismäßig",["verhaeltnismaessig","verhältnismäßig","keine gewalt"]],["Polizei / dokumentieren",["polizei","dokumentieren"]]],
 model:"Die Wegnahme ist verbotene Eigenmacht nach §858 BGB. Ich darf den Besitz sofort durch Besitzwehr nach §859 BGB verteidigen und die Tasche zurücknehmen. Die Maßnahme muss verhältnismäßig sein. Danach informiere ich die Polizei und dokumentiere den Vorfall.",
 modelFa:"گرفتن مال تصرف غیرقانونی طبق §858 BGB است. می‌توانم فوری با Besitzwehr طبق §859 از تصرف دفاع و کیف را پس بگیرم؛ اقدام باید متناسب باشد. بعد پلیس و ثبت."},
{id:"write-notstand",titleFa:"ضرورت و نجات کودک",titleDe:"Rechtfertigender Notstand",
 scenarioFa:"برای نجات کودک از آتش، در قفل‌شده مغازه را می‌شکنی. چرا مجاز است؟",
 scenarioDe:"Um ein Kind aus einem Feuer zu retten, brechen Sie eine verschlossene Ladentür auf. Begründen Sie Ihr Handeln.",
 keywords:"gegenwärtige Gefahr, Leben retten, Notstand §34 StGB, Interessenabwägung, Feuerwehr 112, Sachbeschädigung gerechtfertigt",
 required:[["gegenwärtige Gefahr",["gegenwaertige gefahr","gegenwärtige gefahr","lebensgefahr"]],["Leben retten",["leben retten","kind retten","rettung","leben des kindes"]],["Notstand §34 StGB",["notstand","34 stgb"]],["Interessenabwägung",["interessenabwaegung","interessenabwägung","leben ist wichtiger"]],["Feuerwehr 112",["feuerwehr","112"]],["Sachbeschädigung gerechtfertigt",["sachbeschaedigung","sachbeschädigung","gerechtfertigt"]]],
 model:"Es besteht eine gegenwärtige Gefahr für das Leben des Kindes. Nach §34 StGB liegt ein rechtfertigender Notstand vor, weil das Leben wichtiger ist als die Tür. Die Sachbeschädigung ist gerechtfertigt. Ich alarmiere die Feuerwehr unter 112 und dokumentiere den Vorfall.",
 modelFa:"خطر فعلی برای جان کودک وجود دارد. طبق §34 ضرورت موجه است، چون جان مهم‌تر از در است. خسارت توجیه می‌شود؛ آتش‌نشانی ۱۱۲ و ثبت."},
{id:"write-kunde",titleFa:"گفت‌وگو با مشتری",titleDe:"Kundengespräch",
 scenarioFa:"مشتری می‌گوید نگهبان شب گران است و دوربین کافی است. پاسخ حرفه‌ای آلمانی بنویس.",
 scenarioDe:"Ein Kunde sagt: Ein Nachtdienst ist zu teuer, eine Kamera reicht aus. Antworten Sie professionell und erklären Sie den Nutzen.",
 keywords:"Kamera dokumentiert, Personal reagiert sofort, Risiko reduzieren, Eigentum schützen, Schritt für Schritt, Bericht",
 required:[["Kamera dokumentiert",["kamera dokumentiert","kamera zeichnet auf"]],["Personal reagiert sofort",["sofort reagieren","personal reagiert","sicherheitskraft reagiert"]],["Risiko reduzieren",["risiko reduzieren","risiken reduzieren","schaden reduzieren","schaeden verhindern","schäden verhindern"]],["Eigentum / Mitarbeiter schützen",["eigentum schuetzen","eigentum schützen","mitarbeiter schuetzen","personen schuetzen"]],["Schritt für Schritt",["schritt fuer schritt","schritt für schritt","groessten risiken","größten risiken"]],["Bericht / dokumentieren",["bericht","dokumentieren","kontrollgaenge"]]],
 model:"Eine Kamera dokumentiert nur. Sicherheitspersonal kann sofort reagieren, Hilfe alarmieren, Schäden verhindern und Eigentum und Mitarbeiter schützen. Wir beginnen mit den größten Risiken und erweitern das Konzept Schritt für Schritt. Alle Kontrollgänge werden dokumentiert, und Sie erhalten einen Bericht.",
 modelFa:"دوربین فقط ثبت می‌کند؛ نیروی امنیتی همان لحظه واکنش نشان می‌دهد، کمک خبر می‌کند و از خسارت جلوگیری می‌کند. از بزرگ‌ترین خطرها شروع می‌کنیم و همه گشت‌ها ثبت و گزارش داده می‌شود."},
{id:"write-konzept",titleFa:"طرح امنیتی",titleDe:"Sicherheitskonzept",
 scenarioFa:"برای یک مرکز اقامت شبانه با در پشتی خراب و دوربین خاموش، طرح امنیتی کوتاه بنویس.",
 scenarioDe:"Erstellen Sie ein kurzes Sicherheitskonzept für eine Unterkunft mit defekter Hintertür und ausgefallener Kamera.",
 keywords:"Ausgangslage, Schutzziele, Gefährdungen, Maßnahmen, Ablauf, Kontrolle, Kontrollgänge, Mängel melden",
 required:[["Ausgangslage",["ausgangslage"]],["Schutzziele",["schutzziele","schutz von personen"]],["Gefährdungen",["gefaehrdungen","gefährdungen","risiko"]],["Maßnahmen",["massnahmen","maßnahmen","personell","technisch","organisatorisch"]],["Ablauf",["ablauf","kontrollgaenge","kontrollgänge"]],["Kontrolle / Mängel melden",["kontrolle","maengel melden","mängel melden","wachbuch","dokumentieren"]]],
 model:"Ausgangslage: Die Hintertür ist defekt und eine Kamera ist ausgefallen. Schutzziele sind der Schutz von Personen, Eigentum und Ordnung. Gefährdungen sind unbefugter Zutritt und Gewalt. Maßnahmen sind die Sicherung der Hintertür, Kontrollgänge, Reparatur und bei Bedarf zusätzliches Personal. Der Ablauf wird im Wachbuch dokumentiert und regelmäßig kontrolliert. Mängel melde ich sofort.",
 modelFa:"وضعیت: در پشتی خراب و دوربین خاموش. هدف: حفاظت افراد، اموال و نظم. خطر: ورود غیرمجاز و خشونت. اقدام: امن‌کردن در، گشت، تعمیر و نیروی کمکی. روند در دفتر نگهبانی ثبت و کنترل می‌شود و خرابی فوراً گزارش می‌شود."},
{id:"write-festnahme",titleFa:"بازداشت موقت",titleDe:"Vorläufige Festnahme",
 scenarioFa:"دزد را هنگام سرقت می‌بینی، هویتش معلوم نیست و می‌خواهد فرار کند. شرایط نگه‌داشتن او تا آمدن پلیس را بنویس.",
 scenarioDe:"Sie sehen einen Dieb bei frischer Tat. Seine Identität ist unbekannt und er will fliehen. Erklären Sie die vorläufige Festnahme.",
 keywords:"frische Tat, Fluchtgefahr, Identität unbekannt, vorläufige Festnahme §127 StPO, Polizei alarmieren, verhältnismäßig",
 required:[["frische Tat",["frische tat","auf frischer tat"]],["Fluchtgefahr",["fluchtgefahr","fliehen"]],["Identität unbekannt",["identitaet unbekannt","identität unbekannt","unbekannt"]],["vorläufige Festnahme §127 StPO",["vorlaeufige festnahme","vorläufige festnahme","127 stpo"]],["Polizei alarmieren",["polizei alarmieren","polizei informieren"]],["verhältnismäßig",["verhaeltnismaessig","verhältnismäßig","nur festhalten"]]],
 model:"Der Täter wird auf frischer Tat angetroffen, seine Identität ist unbekannt und es besteht Fluchtgefahr. Eine vorläufige Festnahme nach §127 StPO ist möglich. Ich halte ihn nur verhältnismäßig fest, alarmiere sofort die Polizei und dokumentiere den Vorfall.",
 modelFa:"مجرم هنگام جرم دیده شده، هویتش نامعلوم و خطر فرار هست؛ بازداشت موقت طبق §127 StPO ممکن است. فقط متناسب نگه می‌دارم، فوراً پلیس را خبر و ثبت می‌کنم."},
{id:"write-hausrecht",titleFa:"حق صاحب ملک",titleDe:"Hausrecht",
 scenarioFa:"فرد مزاحم و مست می‌خواهد وارد ساختمان شود. با Hausrecht و کاهش تنش پاسخ بده.",
 scenarioDe:"Eine alkoholisierte, aggressive Person will das Gebäude betreten. Beschreiben Sie Hausrecht, Deeskalation und Ihr Vorgehen.",
 keywords:"Hausrecht, Zutritt verweigern, Abstand halten, ruhig bleiben, deeskalieren, Polizei alarmieren, dokumentieren",
 required:[["Hausrecht",["hausrecht"]],["Zutritt verweigern",["zutritt verweigern","eintritt verweigern","nicht betreten"]],["Abstand halten",["abstand halten","abstand schaffen"]],["ruhig bleiben / deeskalieren",["ruhig bleiben","deeskalieren","ruhig sprechen"]],["Polizei alarmieren",["polizei alarmieren","bei gefahr polizei"]],["dokumentieren",["dokumentieren","bericht"]]],
 model:"Aufgrund des Hausrechts verweigere ich den Zutritt. Ich halte Abstand, bleibe ruhig und deeskaliere die Situation. Bei Gefahr alarmiere ich die Polizei und dokumentiere den Vorfall.",
 modelFa:"با Hausrecht اجازه ورود نمی‌دهم. فاصله می‌گیرم، آرام می‌مانم و تنش را کم می‌کنم. هنگام خطر پلیس را خبر و حادثه را ثبت می‌کنم."},
{id:"write-situation-deeskalation",area:"situation",titleFa:"رفتار موقعیتی: دعوا در اقامتگاه",titleDe:"Situationsgerechtes Verhalten: Konflikt in der Unterkunft",
 scenarioFa:"ساعت ۲۲:۳۰ در اقامتگاه دو نفر دعوا می‌کنند، یکی صندلی بلند کرده، حدود ۲۰ نفر جمع شده‌اند و کودکی گریه می‌کند. خطر، اقدام اول، کاهش تنش، کمک و ثبت را به آلمانی بنویس.",
 scenarioDe:"Um 22:30 Uhr streiten zwei Bewohner in einer Unterkunft. Einer hebt einen Stuhl, etwa 20 Personen stehen herum und ein Kind weint. Beschreiben Sie Gefahr, erste Maßnahme, Deeskalation, Alarmierung und Dokumentation.",
 keywords:"Gefahr erkennen, Personen schützen, Abstand halten, deeskalieren, trennen, Polizei / Vorgesetzten alarmieren, dokumentieren",
 required:[["Gefahr erkennen",["gefahr erkennen","gefahr","verletzungsgefahr"]],["Personen schützen",["personen schuetzen","personen schützen","kind schuetzen","zuschauer entfernen"]],["Abstand / Eigenschutz",["abstand halten","eigenschutz"]],["deeskalieren / trennen",["deeskalieren","trennen","ruhig sprechen","ruhig bleiben"]],["Polizei / Vorgesetzten alarmieren",["polizei alarmieren","vorgesetzten informieren","kollegen alarmieren","110"]],["dokumentieren",["dokumentieren","wachbuch","bericht"]]],
 model:"Ich erkenne die Verletzungsgefahr durch den Stuhl und die Menschenmenge. Zuerst schütze ich das Kind und die Zuschauer und halte Abstand. Ich spreche ruhig, trenne die Personen und deeskaliere die Situation. Ich alarmiere Kollegen und bei Gewalt die Polizei. Danach dokumentiere ich den Vorfall im Wachbuch.",
 modelFa:"خطر آسیب با صندلی و جمعیت را تشخیص می‌دهم. اول کودک و تماشاچیان را امن و فاصله را حفظ می‌کنم. آرام صحبت، افراد را جدا و تنش را کم می‌کنم. همکار و هنگام خشونت پلیس را خبر می‌کنم و در دفتر نگهبانی ثبت می‌کنم."},
{id:"write-situation-handover",area:"situation",titleFa:"رفتار موقعیتی: تحویل شیفت و تیم",titleDe:"Situationsgerechtes Verhalten: Schichtübergabe und Team",
 scenarioFa:"در پایان شیفت، در پشتی خراب است، یک حادثه رخ داده و همکار بعدی دیر می‌رسد. تحویل شیفت حرفه‌ای و ارتباط تیمی را بنویس.",
 scenarioDe:"Am Schichtende ist die Hintertür defekt, es gab einen Vorfall und die Ablösung kommt zu spät. Beschreiben Sie eine professionelle Schichtübergabe und Teamkommunikation.",
 keywords:"Wachbuch, Vorfall, Mängel melden, Schlüssel übergeben, Vorgesetzten informieren, Posten nicht verlassen, Übergabe bestätigen",
 required:[["Wachbuch / dokumentieren",["wachbuch","dokumentieren","bericht"]],["Vorfall und Mängel",["vorfall","maengel","mängel","hintertuer","hintertür"]],["Schlüssel übergeben",["schluessel uebergeben","schlüssel übergeben","schluessel","funkgeraet"]],["Vorgesetzten informieren",["vorgesetzten informieren","einsatzleitung informieren"]],["Posten nicht verlassen",["posten nicht verlassen","bleibe auf dem posten","nicht verlassen"]],["Übergabe bestätigen",["uebergabe bestaetigen","übergabe bestätigen","unterschrift"]]],
 model:"Ich dokumentiere den Vorfall und die defekte Hintertür im Wachbuch und melde den Mangel sofort. Ich informiere den Vorgesetzten über die verspätete Ablösung und verlasse den Posten nicht ohne Übergabe. Schlüssel und Funkgerät übergebe ich persönlich und lasse die Übergabe mit Unterschrift bestätigen.",
 modelFa:"حادثه و در خراب را در دفتر ثبت و خرابی را فوراً گزارش می‌کنم. سرپرست را از تأخیر همکار خبر می‌کنم و بدون تحویل پست را ترک نمی‌کنم. کلید و بی‌سیم را شخصاً تحویل و با امضا تأیید می‌گیرم."},
{id:"write-recht-34a",area:"recht",titleFa:"مبانی حقوقی: §34a و حدود اختیارات",titleDe:"Rechtsgrundlagen: §34a GewO und Befugnisse",
 scenarioFa:"مشتری می‌گوید نگهبان باید مثل پلیس همه را بازرسی و جریمه کند. حدود اختیارات نگهبان، §34a و حقوق عمومی را توضیح بده.",
 scenarioDe:"Ein Kunde sagt, die Sicherheitskraft müsse wie die Polizei alle durchsuchen und Bußgelder verhängen. Erklären Sie §34a GewO, Jedermannsrechte und die Grenzen der Befugnisse.",
 keywords:"§34a GewO, Sachkundeprüfung, keine Polizeibefugnisse, Jedermannsrechte, Notwehr §32 StGB, Hausrecht, Einwilligung, Polizei",
 required:[["§34a GewO",["34a gewo","34a","sachkundepruefung","sachkundeprüfung"]],["keine Polizeibefugnisse",["keine polizeibefugnisse","keine polizeilichen befugnisse","nicht wie die polizei"]],["Jedermannsrechte",["jedermannsrechte","jedermannsrecht"]],["Notwehr / Hausrecht",["notwehr","hausrecht","32 stgb"]],["Durchsuchung nur mit Einwilligung",["nur mit einwilligung","einwilligung","durchsuchung"]],["kein Bußgeld / Polizei",["kein bussgeld","kein bußgeld","polizei","ordnungsamt"]]],
 model:"Die Sachkundeprüfung nach §34a GewO erlaubt die Bewachung, gibt aber keine Polizeibefugnisse. Ich habe nur Jedermannsrechte wie Notwehr nach §32 StGB, das Hausrecht des Auftraggebers und die vorläufige Festnahme nach §127 StPO. Eine Durchsuchung ist nur mit Einwilligung oder durch die Polizei möglich. Bußgelder darf ich nicht verhängen.",
 modelFa:"§34a اجازه نگهبانی می‌دهد، نه اختیارات پلیس. فقط حقوق عمومی مثل Notwehr، Hausrecht و بازداشت موقت §127 را دارم. بازرسی فقط با رضایت یا پلیس ممکن است و جریمه نمی‌توانم بدهم."},
{id:"write-recht-video-datenschutz",area:"recht",titleFa:"مبانی حقوقی: دوربین و حفاظت داده",titleDe:"Rechtsgrundlagen: Videoüberwachung und Datenschutz",
 scenarioFa:"مدیر می‌خواهد فیلم دوربین یک بازدیدکننده را در گروه پیام‌رسان بفرستی. پاسخ قانونی درباره حفاظت داده و مدرک را بنویس.",
 scenarioDe:"Ein Vorgesetzter möchte, dass Sie ein Video eines Besuchers in eine Messenger-Gruppe senden. Erklären Sie Datenschutz, Zweckbindung und Beweissicherung.",
 keywords:"Datenschutz, DSGVO, Zweckbindung, keine Weitergabe, nur Berechtigte, Polizei, Beweise sichern, dokumentieren",
 required:[["Datenschutz / DSGVO",["datenschutz","dsgvo","personenbezogene daten"]],["Zweckbindung",["zweckbindung","nur fuer den zweck","nur für den zweck","sicherheit"]],["keine Weitergabe",["keine weitergabe","nicht senden","nicht weitergeben","messenger"]],["nur Berechtigte",["nur berechtigte","berechtigte personen","auftraggeber"]],["Polizei / Beweise sichern",["polizei","beweise sichern","aufzeichnung sichern"]],["dokumentieren",["dokumentieren","bericht"]]],
 model:"Videoaufnahmen sind personenbezogene Daten und unterliegen dem Datenschutz nach der DSGVO. Sie dürfen nur für den Sicherheitszweck und nur von Berechtigten genutzt werden. Ich sende das Video nicht in eine Messenger-Gruppe. Bei einer Straftat sichere ich die Aufzeichnung für Auftraggeber und Polizei und dokumentiere den Vorgang.",
 modelFa:"فیلم دوربین داده شخصی و مشمول DSGVO است؛ فقط برای هدف امنیتی و افراد مجاز. آن را در گروه پیام‌رسان نمی‌فرستم. هنگام جرم، فیلم را برای کارفرما و پلیس حفظ و روند را ثبت می‌کنم."},
{id:"write-konzept-risikomatrix",area:"konzept",titleFa:"طرح امنیتی: محاسبه ماتریس ریسک",titleDe:"Sicherheitskonzept: Risikowert berechnen",
 scenarioFa:"در انبار، ورود غیرمجاز احتمال ۴ از ۵ و خسارت ۵ از ۵ دارد. مقدار ریسک را حساب کن، سطح آن را بگو، اقدام بنویس و ریسک باقی‌مانده با احتمال ۲ را حساب کن.",
 scenarioDe:"In einem Lager hat unbefugter Zutritt die Eintrittswahrscheinlichkeit 4 von 5 und das Schadensausmaß 5 von 5. Berechnen Sie den Risikowert, bewerten Sie ihn, nennen Sie Maßnahmen und berechnen Sie das Restrisiko bei Wahrscheinlichkeit 2.",
 keywords:"Eintrittswahrscheinlichkeit 4, Schadensausmaß 5, Risikowert 20, hoch / rot, Maßnahmen, Restrisiko 10",
 required:[["Eintrittswahrscheinlichkeit 4",["eintrittswahrscheinlichkeit 4","wahrscheinlichkeit 4","4 von 5"]],["Schadensausmaß 5",["schadensausmass 5","schadensausmaß 5","ausmass 5","ausmaß 5"]],["Risikowert 20 (4 x 5)",["risikowert 20","4 x 5","4 mal 5","20"]],["hoch / rot",["hoch","rot","kritisch","dringend"]],["Maßnahmen",["massnahmen","maßnahmen","zutrittskontrolle","kamera","kontrollgaenge","beleuchtung"]],["Restrisiko 10 (2 x 5)",["restrisiko 10","2 x 5","2 mal 5","10"]]],
 model:"Die Eintrittswahrscheinlichkeit ist 4 und das Schadensausmaß ist 5. Der Risikowert beträgt 4 mal 5 gleich 20 und ist damit hoch beziehungsweise rot. Maßnahmen sind Zutrittskontrolle, Beleuchtung, Kamera und Kontrollgänge. Sinkt die Wahrscheinlichkeit auf 2, beträgt das Restrisiko 2 mal 5 gleich 10.",
 modelFa:"احتمال ۴ و خسارت ۵ است؛ مقدار ریسک ۴×۵=۲۰ و بالا/قرمز است. اقدام‌ها کنترل ورود، روشنایی، دوربین و گشت است. با احتمال ۲، ریسک باقی‌مانده ۲×۵=۱۰ می‌شود."},
{id:"write-konzept-personal-247",area:"konzept",titleFa:"طرح امنیتی: محاسبه نیروی ۲۴/۷",titleDe:"Sicherheitskonzept: Personalbedarf 24/7 berechnen",
 scenarioFa:"یک پست باید شبانه‌روزی و هر روز هفته با یک نفر پوشش داده شود. ساعت هفتگی، نیروی تمام‌وقت نظری با هفته ۴۰ ساعته و نیروی واقعی با مرخصی و بیماری را حساب کن.",
 scenarioDe:"Ein Posten muss rund um die Uhr an jedem Wochentag mit einer Person besetzt sein. Berechnen Sie die Wochenstunden, den theoretischen Personalbedarf bei 40 Stunden pro Woche und den realistischen Bedarf mit Urlaub und Krankheit.",
 keywords:"24 Stunden, 7 Tage, 168 Stunden pro Woche, 40 Stunden, 4,2 Vollzeitkräfte, Urlaub, Krankheit, mindestens 5 Personen",
 required:[["168 Stunden pro Woche",["168 stunden","168"]],["24 x 7",["24 mal 7","24 x 7","24 stunden","7 tage","rund um die uhr"]],["40 Stunden pro Person",["40 stunden","40"]],["4,2 Vollzeitkräfte",["4,2","4.2","vier komma zwei"]],["Urlaub und Krankheit",["urlaub","krankheit","weiterbildung","ausfall"]],["mindestens 5 Personen",["mindestens 5","mindestens fuenf","mindestens fünf","5 personen","5,5","6 personen"]]],
 model:"Ein 24/7-Posten braucht 24 Stunden mal 7 Tage gleich 168 Stunden pro Woche. Eine Vollzeitkraft arbeitet 40 Stunden, also sind rechnerisch 168 geteilt durch 40 gleich 4,2 Vollzeitkräfte nötig. Wegen Urlaub, Krankheit und Weiterbildung braucht man realistisch mindestens 5, besser 5,5 bis 6 Personen.",
 modelFa:"پست ۲۴/۷ یعنی ۲۴×۷=۱۶۸ ساعت در هفته. نیروی تمام‌وقت ۴۰ ساعت کار می‌کند؛ ۱۶۸÷۴۰=۴٫۲ نفر نظری. با مرخصی، بیماری و آموزش، واقعی حداقل ۵ و بهتر ۵٫۵ تا ۶ نفر لازم است."},
{id:"write-konzept-top",area:"konzept",titleFa:"طرح امنیتی: اقدامات TOP",titleDe:"Sicherheitskonzept: TOP-Maßnahmen",
 scenarioFa:"برای انبار با خطر سرقت و آسیب، اقدامات را با اصل TOP بنویس: فنی، سازمانی، شخصی؛ ترتیب اولویت را هم توضیح بده.",
 scenarioDe:"Beschreiben Sie für ein Lager mit Diebstahl- und Verletzungsgefahr Maßnahmen nach dem TOP-Prinzip: technisch, organisatorisch, persönlich. Erklären Sie auch die Reihenfolge.",
 keywords:"TOP-Prinzip, technisch, organisatorisch, persönlich, Kamera / Beleuchtung, Zutrittsregeln / Kontrollgänge, PSA / Unterweisung",
 required:[["TOP-Prinzip",["top-prinzip","top prinzip","technisch organisatorisch persoenlich"]],["technisch",["technisch","kamera","beleuchtung","zaun","alarm"]],["organisatorisch",["organisatorisch","zutrittsregeln","kontrollgaenge","kontrollgänge","wachbuch","dienstplan"]],["persönlich",["persoenlich","persönlich","psa","unterweisung","schutzkleidung"]],["Reihenfolge / zuerst technisch",["zuerst technisch","reihenfolge","technische massnahmen zuerst","quelle"]],["Kontrolle",["kontrolle","kontrollieren","dokumentieren"]]],
 model:"Nach dem TOP-Prinzip kommen zuerst technische Maßnahmen, dann organisatorische und zuletzt persönliche. Technisch sind Zaun, Beleuchtung, Kamera und Alarm. Organisatorisch sind Zutrittsregeln, Kontrollgänge, Dienstplan und Wachbuch. Persönlich sind PSA, Unterweisung und Eigenschutz. Alle Maßnahmen werden kontrolliert und dokumentiert.",
 modelFa:"طبق TOP اول فنی، بعد سازمانی، آخر شخصی. فنی: حصار، روشنایی، دوربین و آلارم. سازمانی: قوانین ورود، گشت، برنامه شیفت و دفتر. شخصی: تجهیزات حفاظت، آموزش و حفاظت از خود. همه کنترل و ثبت می‌شوند."},
{id:"write-konzept-angebot-kosten",area:"konzept",titleFa:"طرح امنیتی: هزینه و پیشنهاد قیمت",titleDe:"Sicherheitskonzept: Kosten und Angebot",
 scenarioFa:"مشتری پست ۲۴/۷ می‌خواهد. مبنای پیشنهاد قیمت را بنویس و حساب کن: ۱۶۸ ساعت در هفته با نرخ ۲۵ یورو، جمع خالص و با مالیات ۱۹٪ چقدر می‌شود؟",
 scenarioDe:"Ein Kunde wünscht einen 24/7-Posten. Erklären Sie die Grundlagen eines Kostenangebots und berechnen Sie: 168 Stunden pro Woche zu 25 Euro, netto und brutto mit 19 Prozent Mehrwertsteuer.",
 keywords:"Personalkosten, Stundensatz, Zuschläge, Sozialversicherung, Gemeinkosten, Gewinn, 168 x 25 = 4200 Euro netto, Mehrwertsteuer 19%, 4998 Euro brutto",
 required:[["Personalkosten / Stundensatz",["personalkosten","stundensatz","lohnkosten"]],["Zuschläge Nacht/Wochenende",["zuschlaege","zuschläge","nachtzuschlag","wochenendzuschlag"]],["Sozialversicherung / Gemeinkosten",["sozialversicherung","gemeinkosten","versicherung","kleidung","funkgeraet"]],["Gewinn / Angebot",["gewinn","angebot","kalkulation"]],["4200 Euro netto",["4200","4.200","168 mal 25","168 x 25"]],["4998 Euro brutto / 19% MwSt",["4998","4.998","mehrwertsteuer","19 prozent","19%"]]],
 model:"Ein Angebot enthält Personalkosten mit Stundensatz, Nacht- und Wochenendzuschläge, Sozialversicherung, Gemeinkosten für Kleidung und Funkgeräte sowie Gewinn. Die Rechnung lautet 168 Stunden mal 25 Euro gleich 4200 Euro netto pro Woche. Mit 19 Prozent Mehrwertsteuer sind es 4998 Euro brutto.",
 modelFa:"پیشنهاد شامل هزینه پرسنل و نرخ ساعتی، اضافه‌کار شب/آخر هفته، بیمه اجتماعی، هزینه‌های عمومی لباس و بی‌سیم و سود است. ۱۶۸×۲۵=۴۲۰۰ یورو خالص در هفته؛ با ۱۹٪ مالیات ۴۹۹۸ یورو ناخالص."},
{id:"write-wiso-brutto-netto",area:"wiso",titleFa:"اقتصاد و اجتماعی: حقوق خالص و بیمه‌ها",titleDe:"Wirtschafts- und Sozialkunde: Brutto, Netto und Sozialversicherung",
 scenarioFa:"حقوق ناخالص نگهبان ۳۰۰۰ یورو است. فرق Brutto و Netto، کسرها و پنج بیمه اجتماعی را به آلمانی بنویس.",
 scenarioDe:"Das Bruttogehalt einer Sicherheitskraft beträgt 3000 Euro. Erklären Sie Brutto und Netto, Abzüge und die fünf Sozialversicherungen.",
 keywords:"Brutto 3000 Euro, Abzüge, Steuern, Netto, Krankenversicherung, Pflegeversicherung, Rentenversicherung, Arbeitslosenversicherung, Unfallversicherung",
 required:[["Brutto",["brutto","3000"]],["Abzüge / Steuern",["abzuege","abzüge","steuern","lohnsteuer"]],["Netto",["netto","ausgezahlt","ueberwiesen"]],["Kranken- und Pflegeversicherung",["krankenversicherung","pflegeversicherung"]],["Renten- und Arbeitslosenversicherung",["rentenversicherung","arbeitslosenversicherung"]],["Unfallversicherung",["unfallversicherung","berufsgenossenschaft","arbeitgeber"]]],
 model:"Brutto ist das Gehalt vor Abzügen, hier 3000 Euro. Abgezogen werden Lohnsteuer und Sozialversicherungsbeiträge. Netto ist der Betrag, der ausgezahlt wird. Die fünf Sozialversicherungen sind Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung. Die Unfallversicherung zahlt allein der Arbeitgeber.",
 modelFa:"Brutto حقوق قبل از کسر است، اینجا ۳۰۰۰ یورو. مالیات و سهم بیمه اجتماعی کم می‌شود و Netto مبلغ پرداختی است. پنج بیمه: درمانی، مراقبت، بازنشستگی، بیکاری و حوادث؛ بیمه حوادث را فقط کارفرما می‌پردازد."},
{id:"write-wiso-arbeitsvertrag",area:"wiso",titleFa:"اقتصاد و اجتماعی: قرارداد و اخراج",titleDe:"Wirtschafts- und Sozialkunde: Arbeitsvertrag und Kündigung",
 scenarioFa:"کارمند جدید می‌پرسد قرارداد کار، دوره آزمایشی، اخراج و شورای کارکنان چیست. کوتاه و درست به آلمانی توضیح بده.",
 scenarioDe:"Ein neuer Mitarbeiter fragt nach Arbeitsvertrag, Probezeit, Kündigung und Betriebsrat. Erklären Sie die Begriffe kurz und richtig.",
 keywords:"Arbeitsvertrag, Rechte und Pflichten, Probezeit, Kündigungsfrist, schriftlich, Betriebsrat, Tarifvertrag",
 required:[["Arbeitsvertrag",["arbeitsvertrag"]],["Rechte und Pflichten",["rechte und pflichten","rechte","pflichten","lohn","arbeitszeit"]],["Probezeit",["probezeit"]],["Kündigung schriftlich / Frist",["kuendigung","kündigung","schriftlich","kuendigungsfrist","kündigungsfrist"]],["Betriebsrat",["betriebsrat"]],["Tarifvertrag",["tarifvertrag","mindestlohn"]]],
 model:"Im Arbeitsvertrag stehen Rechte und Pflichten, Lohn, Arbeitszeit und Urlaub. In der Probezeit können beide Seiten mit kurzer Frist kündigen. Eine Kündigung muss schriftlich erfolgen und die Kündigungsfrist muss eingehalten werden. Der Betriebsrat vertritt die Arbeitnehmer. Ein Tarifvertrag regelt zum Beispiel Lohn und Arbeitszeit für eine Branche.",
 modelFa:"در قرارداد حقوق و وظایف، دستمزد، ساعت کار و مرخصی نوشته می‌شود. در دوره آزمایشی مهلت اخراج کوتاه‌تر است. اخراج باید کتبی و با مهلت قانونی باشد. شورای کارکنان نماینده کارمندان و قرارداد جمعی دستمزد و ساعت کار صنف را تنظیم می‌کند."},
{id:"write-kunde-angebot",area:"kunde",titleFa:"گفت‌وگوی مشتری: ارائه پیشنهاد",titleDe:"Kundengespräch: Angebot präsentieren",
 scenarioFa:"برای گفت‌وگوی شفاهی آماده شو: مشتری انبار، نگران سرقت است و قیمت را بالا می‌داند. نیاز، طرح، فایده، پاسخ به اعتراض و پایان را بنویس.",
 scenarioDe:"Bereiten Sie das Kundengespräch vor: Ein Lagerkunde hat Angst vor Diebstahl und findet den Preis hoch. Schreiben Sie Bedarf, Konzept, Nutzen, Einwandbehandlung und Abschluss.",
 keywords:"Begrüßung, Bedarf, Sicherheitskonzept, Nutzen, Einwand, Preis, Schritt für Schritt, Abschluss / Angebot",
 required:[["Begrüßung / Bedarf",["guten tag","bedarf","ihre sorgen","diebstahl"]],["Sicherheitskonzept",["sicherheitskonzept","kontrollgaenge","kamera","zutrittskontrolle"]],["Nutzen",["nutzen","schaden verhindern","eigentum schuetzen","risiko reduzieren"]],["Einwand Preis",["preis","kosten","einwand","teuer"]],["Schritt für Schritt",["schritt fuer schritt","schritt für schritt","groessten risiken","größten risiken"]],["Abschluss / Angebot",["angebot","abschluss","termin","schriftlich"]]],
 model:"Guten Tag, ich habe Ihren Bedarf verstanden: Sie möchten Diebstahl im Lager verhindern. Unser Sicherheitskonzept verbindet Zutrittskontrolle, Kamera und Kontrollgänge. Der Nutzen ist, Schäden zu verhindern und Eigentum zu schützen. Zum Preis: Wir beginnen Schritt für Schritt mit den größten Risiken. Ich sende Ihnen ein schriftliches Angebot und wir vereinbaren einen Termin.",
 modelFa:"سلام، نیاز شما را فهمیدم: جلوگیری از سرقت انبار. طرح ما کنترل ورود، دوربین و گشت را ترکیب می‌کند. فایده‌اش جلوگیری از خسارت و حفاظت اموال است. درباره قیمت، قدم‌به‌قدم از بزرگ‌ترین خطرها شروع می‌کنیم. پیشنهاد کتبی می‌فرستم و قرار می‌گذاریم."}

];
/* Official IHK Prüfungsbereiche: original practice tasks in the same style, not copied past papers */
/* Official IHK structure (Ausbildungsordnung Fachkraft für Schutz und Sicherheit):
   Teil 1 = 40% (Situation 60/20 + Recht 90/20), Teil 2 = 60% (Konzept 90/30 + WiSo 60/10 + Kundengespräch max. 30/20).
   Written areas are ungebundene schriftliche Aufgaben (free written answers), not multiple choice.
   Each Prüfungsbereich is scored out of 100 points. */
const EXAM_AREAS=[
{id:"situation",teil:1,form:"schriftlich",fa:"رفتار موقعیتی و اقدام درست",de:"Situationsgerechtes Verhalten und Handeln",minutes:60,weight:20},
{id:"recht",teil:1,form:"schriftlich",fa:"کاربرد مبانی حقوقی",de:"Anwendung von Rechtsgrundlagen für Sicherheitsdienste",minutes:90,weight:20},
{id:"konzept",teil:2,form:"schriftlich",fa:"طرح‌های حفاظت و امنیت",de:"Konzepte für Schutz und Sicherheit",minutes:90,weight:30},
{id:"wiso",teil:2,form:"schriftlich",fa:"اقتصاد و اجتماعی",de:"Wirtschafts- und Sozialkunde",minutes:60,weight:10},
{id:"kunde",teil:2,form:"mündlich",fa:"گفت‌وگوی مشتری",de:"Sicherheitsorientiertes Kundengespräch",minutes:30,weight:20}
];
const IHK_GRADE_KEY=[
{min:92,max:100,grade:1,de:"sehr gut",fa:"خیلی خوب"},
{min:81,max:91,grade:2,de:"gut",fa:"خوب"},
{min:67,max:80,grade:3,de:"befriedigend",fa:"رضایت‌بخش"},
{min:50,max:66,grade:4,de:"ausreichend",fa:"کافی / قبولی"},
{min:30,max:49,grade:5,de:"mangelhaft",fa:"ناقص"},
{min:0,max:29,grade:6,de:"ungenügend",fa:"ناکافی"}
];
const WRITING_AREA_BY_ID={"write-notwehr":"recht","write-hausfriedensbruch":"recht","write-raub":"recht","write-feuer":"situation","write-erste-hilfe":"situation","write-tasche":"situation","write-durchsuchung":"recht","write-kind":"recht","write-besitzwehr":"recht","write-notstand":"recht","write-kunde":"kunde","write-konzept":"konzept","write-festnahme":"recht","write-hausrecht":"recht"};
WRITING_TASKS.forEach(t=>{t.area=t.area||WRITING_AREA_BY_ID[t.id]||"situation";const a=EXAM_AREAS.find(x=>x.id===t.area);t.areaFa=a?a.fa:"";t.areaDe=a?a.de:"";t.examMinutes=a?a.minutes:0;t.examWeight=a?a.weight:0;});


/* ---------- Bilingual question text: German version of every story clue ---------- */
const CRIME_CLUES_DE=[
"Ein Mann schlägt absichtlich seinen Kollegen; dessen Nase blutet.",
"Zwei Personen greifen eine Sicherheitskraft mit einem Stock an und verletzen sie.",
"Ein Schlag führt dazu, dass das Opfer auf einem Auge dauerhaft blind wird.",
"Eine Person schlägt absichtlich eine andere; das Opfer stirbt an der Verletzung.",
"Ein Arbeiter lässt unachtsam eine Leiter fallen und verletzt seinen Kollegen.",
"Mehrere Personen geraten am Eingang in eine Schlägerei; eine Person wird schwer verletzt.",
"Ein Mann steht neben einer bewusstlosen Person, könnte 112 wählen, geht aber weg.",
"Ein Mann nimmt heimlich das Telefon einer anderen Person aus deren Tasche und geht weg.",
"Ein Dieb bricht das Schloss eines Lagers auf und nimmt Werkzeuge mit.",
"Eine bewaffnete Gruppe betritt ein Haus und nimmt Geld und Gold mit.",
"Jemand behält eine gefundene Geldbörse und gibt sie nicht ab.",
"Jemand nimmt ohne Erlaubnis ein Firmenfahrzeug, fährt damit herum und bringt es zurück.",
"Mit Drohung durch ein Messer nimmt jemand Geld aus der Kasse.",
"Mit einer Waffe und Todesdrohung nimmt jemand Geld aus einer Bank.",
"Jemand stiehlt zuerst und stößt bei der Flucht die Sicherheitskraft, um die Beute zu behalten.",
"Jemand droht, ein privates Foto zu veröffentlichen, wenn er kein Geld bekommt.",
"Mit Schlägen und Lebensdrohung zwingt jemand eine Person, Geld zu überweisen.",
"Jemand weiß, dass ein Telefon gestohlen ist, kauft es billig und verkauft es weiter.",
"Jemand zerschlägt absichtlich die Scheibe eines Firmenfahrzeugs.",
"Jemand beschädigt ein Haltestellenschild und eine öffentliche Bank.",
"Jemand betritt ohne Erlaubnis ein Gebäude und geht trotz Aufforderung nicht.",
"Eine Gruppe betritt mit Drohungen ein Büro und verwüstet die Einrichtung.",
"Eine wütende Menschenmenge greift Personen und Fahrzeuge an.",
"Jemand gibt sich als Polizist aus und verlangt von Menschen Ausweise.",
"Jemand meldet absichtlich einen falschen Brand bei der Feuerwehr.",
"Jemand weiß, dass sein Kollege unschuldig ist, bezeichnet ihn aber als Dieb.",
"Nach einem Diebstahl versteckt jemand das gestohlene Geld für den Dieb.",
"Jemand versteckt einen Täter im Haus, damit die Polizei ihn nicht findet.",
"Jemand schließt eine Tür ab und lässt eine Person nicht aus dem Raum.",
"Mit einer Drohung zwingt jemand eine Person, einen Vertrag zu unterschreiben.",
"Jemand sagt: „Morgen töte ich dich“, hat aber noch nichts getan.",
"Vor allen beleidigt jemand eine Sicherheitskraft schwer.",
"Jemand verbreitet ohne Beweis das Gerücht, ein Kollege habe gestohlen.",
"Jemand weiß, dass es falsch ist, sagt aber, der Chef habe Geld gestohlen.",
"Jemand nimmt heimlich ein privates Gespräch des Chefs auf.",
"Jemand fotografiert ohne Erlaubnis eine Person in einer privaten Situation und veröffentlicht das Bild.",
"Jemand verschafft sich ohne Erlaubnis Zugang zu E-Mails und zum Firmensystem.",
"Jemand nimmt durch eine Lüge Geld und schickt keine Ware.",
"Der Verantwortliche für die Firmenkasse nimmt Geld für sich selbst.",
"Jemand fälscht die Unterschrift des Chefs auf einem Vertrag.",
"Jemand manipuliert die Daten eines Zeiterfassungsgeräts.",
"Jemand verändert eine beweiserhebliche Datei, damit sie wie das Original aussieht.",
"Jemand versteckt eine wichtige Urkunde einer anderen Person, damit sie vor Gericht nicht benutzt wird.",
"Ein Amtsträger nimmt für eine behördliche Handlung ein teures Geschenk an.",
"Ein Amtsträger nimmt Geld, um eine rechtswidrige Genehmigung zu erteilen.",
"Jemand schenkt einem Amtsträger etwas, damit sein Anliegen schneller bearbeitet wird.",
"Jemand zahlt einem Amtsträger Geld, damit dieser eine rechtswidrige Genehmigung erteilt.",
"Jemand setzt absichtlich ein Firmenlager in Brand.",
"Jemand setzt ein Wohnhaus in Brand; das Leben der Bewohner ist in Gefahr.",
"Ein absichtlich gelegtes Feuer verursacht schwere Verletzungen und Lebensgefahr für mehrere Personen.",
"Ein absichtlich gelegtes Feuer verursacht den Tod einer Person.",
"Jemand wirft eine brennende Zigarette neben leicht entzündliches Material; es entsteht ein Feuer.",
"Jemand macht neben einem Kraftstofftank ein Feuer und schafft eine große Gefahr.",
"Jemand legt einen großen Stein auf die Straße, damit Fahrzeuge verunglücken.",
"Jemand fährt betrunken und kann das Fahrzeug nicht sicher führen.",
"Jemand ist so betrunken, dass er schuldunfähig ist, und begeht in diesem Zustand eine Straftat."
];
CRIMES.forEach((c,i)=>{c.clueDe=CRIME_CLUES_DE[i]||c.keywords;});

const BGB_CLUES_DE=[
"Das Telefon ist in deiner Hand; im Moment hast du den Besitz daran.",
"Die Sicherheitskraft kontrolliert die Türen, ist aber nicht Eigentümer des Gebäudes.",
"Jemand wechselt ohne Erlaubnis das Schloss eines Lagers und hält den Besitzer draußen.",
"Ein Dieb nimmt sofort eine Tasche; die Sicherheitskraft nimmt sie sofort zurück.",
"Der Eigentümer darf über seine eigene Sache entscheiden.",
"Ein Nachbar blockiert jeden Tag die Einfahrt des Eigentümers.",
"Jemand zerschlägt eine Ladenscheibe und muss dafür bezahlen.",
"Geld wurde irrtümlich auf ein Konto überwiesen und muss zurückgegeben werden.",
"Ein Angreifer greift an; zur Verteidigung stößt du ihn weg.",
"Ein angreifender Hund greift an; um ihn zu stoppen, verletzt du den Hund.",
"Du nimmst die Leiter des Nachbarn, um ein Kind aus einem Feuer zu retten.",
"Ein Schuldner flieht und die Polizei kann nicht rechtzeitig kommen.",
"Der Gebäudeeigentümer sagt, eine störende Person dürfe nicht eintreten."
];
BGB_ITEMS.forEach((b,i)=>{b.clueDe=BGB_CLUES_DE[i]||b.keywords;});

const RECHT_CLUES_DE=[
"Ein Mann greift mit einem Messer an; du weichst zurück und stößt ihn zur Verteidigung weg.",
"Ein Angreifer schlägt deinen Kollegen; du greifst verhältnismäßig ein, um den Kollegen zu retten.",
"Um ein Kind aus einem Feuer zu retten, brichst du eine verschlossene Ladentür auf.",
"Ein gefährlicher Hund greift an; um ihn zu stoppen, verletzt du den Hund.",
"Du benutzt die Leiter des Nachbarn, um jemanden aus einem Feuer zu retten.",
"Ein Besucher erlaubt selbst, dass seine Tasche durchsucht wird.",
"Eine Person ist bewusstlos; du bewegst sie, um ihr zu helfen.",
"Du hältst einen Dieb bei der Flucht fest; seine Identität ist unbekannt und die Polizei ist unterwegs.",
"Ein Schuldner flieht ins Ausland und staatliche Hilfe kommt nicht rechtzeitig.",
"Du nimmst eine gestohlene Sache sofort zurück.",
"Der Gebäudeeigentümer verbietet einer störenden Person den Zutritt.",
"Nach einer behördlichen Genehmigung sperrst du einen Bereich für einen Einsatz ab.",
"Zwei Personen sind gleichzeitig in Gefahr; du rettest zuerst die Person in Lebensgefahr.",
"Du meldest einen Vorfall ehrlich und sachlich an deinen Vorgesetzten."
];
RECHT_ITEMS.forEach((r,i)=>{r.clueDe=RECHT_CLUES_DE[i]||r.keywords;});

const OWI_CLUES_DE=[
"Als Sicherheitskraft arbeiten ohne Erlaubnis oder ohne Dienstausweis.",
"Ein Messer oder eine Anscheinswaffe an einem verbotenen Ort mitführen.",
"Bei einer Versammlung das Gesicht verdecken oder eine verbotene Schutzwaffe tragen.",
"Feuerwerk ohne Erlaubnis zu einer verbotenen Zeit benutzen.",
"Ein Kameravideo oder personenbezogene Daten ohne Grund veröffentlichen.",
"Auf einer Feuerwehrzufahrt parken.",
"Den Fluchtweg blockieren oder eine Notausgangstür abschließen.",
"Keine Sicherheitsunterweisung und keine Schutzausrüstung bereitstellen.",
"Die Schicht ist zu lang und es gibt keine Pause.",
"Alkohol an einen Jugendlichen verkaufen.",
"In einem Rauchverbotsbereich rauchen.",
"Nachts sehr laute Geräusche verursachen.",
"Ohne Anmeldung arbeiten oder weniger als den Mindestlohn zahlen.",
"Ein Gewerbe ohne Anmeldung oder Erlaubnis betreiben.",
"Eine Drohne in einem Flugverbotsgebiet fliegen lassen.",
"Eine offizielle Hygieneanordnung nicht beachten.",
"Die Adresse nicht innerhalb der gesetzlichen Frist anmelden."
];
OWI_ITEMS.forEach((o,i)=>{o.clueDe=OWI_CLUES_DE[i]||o.keywords;});
const OWI_NAMES_FA=["نگهبانی و خدمات امنیتی","قانون سلاح","قانون تجمعات","قانون مواد منفجره و آتش‌بازی","حفاظت از داده‌ها","قوانین ترافیک جاده‌ای","حفاظت در برابر آتش و ساختمان","حفاظت از کار","ساعات کاری","حفاظت از جوانان","حفاظت از غیرسیگاری‌ها","حفاظت در برابر صدا","کار سیاه و حداقل دستمزد","قانون تجارت و کسب‌وکار","پهپادها","حفاظت در برابر عفونت","قانون ثبت آدرس"];
OWI_ITEMS.forEach((o,i)=>{o.nameFa=OWI_NAMES_FA[i]||o.fa;});

const SCENARIO_CLUES_DE=[
"Zwei Bewohner streiten; einer hält einen Stuhl und etwa 20 Personen haben sich versammelt.",
"Eine betrunkene und aggressive Person will das Gebäude betreten.",
"Im Gebäude gibt es Rauch und der Feueralarm ist aktiv.",
"Am Eingang steht eine verdächtige Tasche ohne Besitzer.",
"Dein Kollege schläft im Dienst und der Bereich ist nicht besetzt.",
"Eine Person ist bewusstlos, atmet aber.",
"Ein Kind ist im Gebäude verschwunden und die Mutter ist in Panik.",
"Ein entlassener Mitarbeiter ist mit einer alten Zutrittskarte eingetreten.",
"Die Hintertür ist defekt und eine Kamera ist ausgefallen.",
"Ein Kunde fragt: Warum soll ich für mehr Sicherheit zahlen?",
"Eine Person kommt mit einem Messer auf dich zu.",
"Ein Besucher erlaubt die Durchsuchung seiner Tasche nicht."
];
SCENARIOS.forEach((s,i)=>{s.clueDe=SCENARIO_CLUES_DE[i]||s.keywords;});
const SCENARIO_ANSWERS_DE=[
"Abstand halten und Personen schützen, ruhig trennen, Kollegen und bei Gefahr die Polizei alarmieren, Vorfall dokumentieren",
"Zutritt verweigern, ruhig sprechen, Abstand halten, bei Gefahr Kollegen oder Polizei alarmieren",
"112 anrufen, Personen evakuieren, keinen Aufzug benutzen, Feuerwehr einweisen",
"Nicht berühren, Bereich absperren, Personen entfernen, Polizei alarmieren",
"Sicherheit wiederherstellen, dokumentieren, Vorgesetzten informieren",
"112 anrufen, stabile Seitenlage, Atmung überwachen, bis zum Eintreffen des Rettungsdienstes betreuen",
"Beruhigen, Beschreibung des Kindes aufnehmen, Ausgänge nach Dienstanweisung kontrollieren, Vorgesetzten und Polizei informieren",
"Zutritt verweigern, Zutrittskarte nach Dienstanweisung sichern, Verantwortlichen informieren",
"Schwachstelle vorläufig sichern, dokumentierte Kontrollgänge organisieren, Reparatur und Unterstützung sofort melden",
"Den Nutzen erklären: weniger Risiken und Schäden, mehr Sicherheit für Mitarbeiter und Kunden",
"Zurückweichen, Barriere und Abstand schaffen, Polizei 110 alarmieren, Personen entfernen",
"Keine Durchsuchung erzwingen; Gehen erlauben, dokumentieren und Vorgesetzten informieren"
];
SCENARIOS.forEach((s,i)=>{s.answerDe=SCENARIO_ANSWERS_DE[i]||s.keywords;});

const WISO_QUESTIONS_FA=[
"عرضه و تقاضا عمدتاً چه چیزی را تعیین می‌کنند؟",
"حقوق ناخالص منهای کسورات یعنی چه؟",
"هنگام حادثه کاری کدام بیمه پرداخت می‌کند؟",
"چه کسی نماینده کارکنان در شرکت است؟",
"قرارداد تعرفه‌ای چه چیزی را تنظیم می‌کند؟",
"قرارداد کار چیست؟",
"هنگام بیماری کدام بیمه کمک می‌کند؟",
"بیمه مراقبت در پیری کدام است؟",
"فسخ قرارداد کار یعنی چه؟",
"چرا بیمه اجتماعی وجود دارد؟"
];
WISO.forEach((w,i)=>{w.qFa=WISO_QUESTIONS_FA[i]||w.fa;});

/* ---------- Definitionen: klare Definition für jeden Eintrag ---------- */
const CRIME_DEFINITIONS_FA=[
"عمداً بدن دیگری را آزار دهد یا به سلامتی او آسیب بزند.",
"ضرب‌وجرح با سلاح یا ابزار خطرناک، به‌صورت گروهی، از کمین یا با روش خطرناک.",
"ضرب‌وجرح عمدی با پیامد بسیار شدید و ماندگار، مثل نابینایی یا از دست‌دادن عضو.",
"ضرب‌وجرح عمدی که بدون قصد قتل، به مرگ قربانی می‌انجامد.",
"آسیب بدنی از بی‌احتیاطی و نقض وظیفه مراقبت، بدون قصد آسیب‌زدن.",
"شرکت در درگیری گروهی که در آن مرگ یا آسیب شدید رخ می‌دهد.",
"در حادثه یا خطر، با وجود توانایی و بدون خطر جدی برای خود، کمک لازم را انجام ندهد.",
"مال متحرک دیگری را بدون اجازه بردارد تا برای خودش نگه دارد.",
"سرقت با شرایط سنگین، مثل ورود به محل بسته، شکستن قفل یا سوءاستفاده از ناتوانی قربانی.",
"سرقت همراه سلاح، به‌صورت باند یا با ورود به خانه مسکونی.",
"مالی را که در اختیار دارد، مثل مال پیدا‌شده یا سپرده‌شده، برای خودش تصاحب کند.",
"وسیله نقلیه دیگری را برخلاف میل مالک، موقتاً استفاده کند.",
"مال دیگری را با خشونت یا تهدید به خطر جانی یا بدنی بگیرد.",
"زورگیری با سلاح، خطر مرگ یا آسیب شدید، یا به‌صورت باند.",
"بعد از سرقت تازه، برای نگه‌داشتن مال دزدی هنگام فرار خشونت یا تهدید کند.",
"با خشونت یا تهدید، دیگری را مجبور کند کاری مالی انجام دهد و خسارت ببیند.",
"اخاذی با خشونت یا تهدید به خطر جانی یا بدنی.",
"مال حاصل از جرم دیگری را بخرد، بفروشد، پنهان یا معامله کند.",
"مال دیگری را عمداً خراب، نابود یا غیرقابل استفاده کند.",
"اموال عمومی یا مورد استفاده عمومی را خراب کند.",
"بدون اجازه وارد خانه، ساختمان یا ملک دیگری شود یا بعد از تذکر بیرون نرود.",
"جمعیت خشمگین با نیروی مشترک وارد ملک دیگری شود و خشونت کند.",
"شرکت در جمعیت خشونت‌آمیزی که امنیت عمومی را با حمله به اشخاص یا اموال تهدید می‌کند.",
"خود را بدون حق، مأمور دولت یا صاحب سمت رسمی معرفی کند.",
"عمداً تماس اضطراری دروغ بگیرد یا علامت خطر جعلی بدهد.",
"آگاهانه فرد بی‌گناه را نزد پلیس یا اداره به جرم متهم کند.",
"بعد از جرم، به مجرم کمک کند منفعت حاصل از جرم را حفظ کند.",
"مانع تعقیب یا مجازات مجرم شود؛ مثلاً او یا مدرک را پنهان کند.",
"آزادی حرکت دیگری را با حبس یا روش دیگر سلب کند.",
"با خشونت یا تهدید جدی، دیگری را مجبور به انجام، تحمل یا ترک کاری کند.",
"دیگری را تهدید به ارتکاب جرم سنگین علیه او یا نزدیکانش کند.",
"با فحش یا رفتار تحقیرآمیز به حیثیت دیگری آسیب بزند.",
"ادعای بد درباره دیگری پخش کند که درستی آن ثابت نشده باشد.",
"آگاهانه ادعای دروغ و زیان‌بار درباره دیگری بگوید یا پخش کند.",
"گفت‌وگوی غیرعمومی دیگری را بدون اجازه ضبط یا منتشر کند.",
"از حریم بسیار خصوصی دیگری بدون اجازه عکس بگیرد یا منتشر کند.",
"بدون اجازه به داده‌های محافظت‌شده دیگری دسترسی پیدا کند.",
"با فریب، دیگری را به اشتباه بیندازد تا مال یا پولش خسارت ببیند.",
"کسی که مسئول مال دیگری است، با سوءاستفاده از اختیار به او خسارت مالی بزند.",
"سند جعلی بسازد، سند واقعی را تغییر دهد یا سند جعلی را استفاده کند.",
"ثبت فنی دستگاه را جعل یا تغییر دهد تا نتیجه نادرست نشان دهد.",
"داده مهم برای اثبات را طوری تغییر یا ذخیره کند که مثل داده واقعی دیده شود.",
"سند یا داده مهم دیگری را پنهان، نابود یا غیرقابل استفاده کند تا به او زیان برسد.",
"مأمور دولت در ارتباط با سمتش مزیت یا هدیه قبول کند.",
"مأمور دولت برای انجام کار خلاف وظیفه، رشوه یا مزیت قبول کند.",
"به مأمور دولت در ارتباط با سمتش مزیت بدهد.",
"به مأمور دولت برای کار خلاف وظیفه رشوه بدهد.",
"عمداً ساختمان، وسیله یا محل مهم را آتش بزند یا با آتش نابود کند.",
"آتش‌سوزی در خانه مسکونی یا محل حضور انسان، یا همراه خطر جانی.",
"آتش‌سوزی عمدی با آسیب شدید، خطر مرگ یا شرایط بسیار سنگین.",
"آتش‌سوزی عمدی که باعث مرگ انسان شود.",
"از بی‌احتیاطی آتش‌سوزی ایجاد کند.",
"در محل خطرناک، عمداً یا از بی‌احتیاطی خطر آتش‌سوزی ایجاد کند.",
"عمداً در ترافیک جاده‌ای مانع یا خطر بسازد و جان یا مال را تهدید کند.",
"به علت الکل یا ماده مخدر ناتوان از رانندگی ایمن باشد و خودرو براند.",
"خود را کاملاً مست کند و در آن حال جرم انجام دهد، در حالی که مسئولیتش از بین رفته است."
];
CRIMES.forEach((c,i)=>{
  c.definitionFa=CRIME_DEFINITIONS_FA[i]||c.fa;
  c.definitionDe=`Definition: ${c.name} (${c.para}). Entscheidende Merkmale: ${c.keywords}.`;
  c.elements=c.keywords;
  c.sentence=`Es liegt ${c.name} nach ${c.para} vor. Zuerst prüfe ich den Tatbestand, danach die Rechtswidrigkeit und zuletzt die Schuld.`;
});

const BGB_DEFINITIONS_FA=[
"تصرف یعنی سلطه واقعی بر یک مال؛ مال فعلاً دست چه کسی است، حتی اگر مالک نباشد.",
"نگهبان یا کارمند از طرف صاحب مال و طبق دستور او بر مال نظارت می‌کند؛ خودش مالک نیست.",
"گرفتن تصرف یا مزاحمت برای متصرف بدون رضایت او و بدون اجازه قانون.",
"دفاع فوری از تصرف و پس‌گرفتن مال در همان لحظه جرم، با نیروی لازم و متناسب.",
"حق مالک برای استفاده و تصمیم‌گیری درباره مال خودش، تا جایی که قانون و حق دیگران اجازه می‌دهد.",
"مالک می‌تواند توقف مزاحمت برای مالکیتش را بخواهد و از ادامه آن جلوگیری کند.",
"کسی که عمداً یا از بی‌احتیاطی به جان، بدن، سلامتی، آزادی یا مال دیگری آسیب بزند، باید خسارت بدهد.",
"کسی که بدون دلیل قانونی منفعت یا مال دیگری را گرفته است، باید آن را برگرداند.",
"دفاع لازم در برابر حمله فعلی و غیرقانونی؛ در حقوق مدنی هم عمل دفاعی غیرقانونی نیست.",
"آسیب‌زدن به شیء یا حیوانی که خودش خطر ساخته است، اگر برای رفع خطر لازم و متناسب باشد.",
"استفاده یا آسیب به مال بی‌گناه دیگری برای رفع خطر فوری؛ خسارت مالک باید جبران شود.",
"در شرایط سخت، برای حفظ طلب می‌توان بدهکار در حال فرار را نگه داشت، اگر کمک دولت به‌موقع نرسد.",
"حق صاحب یا مسئول ملک برای اجازه‌دادن یا ممنوع‌کردن ورود و تعیین شرایط حضور."
];
BGB_ITEMS.forEach((b,i)=>{
  b.definitionFa=BGB_DEFINITIONS_FA[i]||b.fa;
  b.definitionDe=`Definition: ${b.name} (${b.para}). Entscheidende Merkmale: ${b.keywords}.`;
  b.elements=b.keywords;
  b.sentence=`Hier gilt ${b.name} nach ${b.para}. Entscheidend ist: ${b.keywords}.`;
});

const RECHT_DEFINITIONS_FA=[
"دفاع لازم و متناسب در برابر حمله فعلی و غیرقانونی به خود.",
"دفاع لازم و متناسب از شخص دیگری در برابر حمله فعلی و غیرقانونی.",
"برای جلوگیری از خطر فعلی، آسیب کمتر و لازم وارد شود؛ منفعت نجات‌یافته مهم‌تر باشد.",
"آسیب به شیء یا حیوان خطرساز برای رفع خطری که خودش ایجاد کرده است.",
"استفاده از مال بی‌گناه دیگری برای نجات از خطر فوری، همراه جبران خسارت.",
"رضایت آزاد و واقعی شخص، کاری را که بدون رضایت ممنوع بود مجاز می‌کند.",
"در اضطرار، وقتی شخص نمی‌تواند رضایت بدهد ولی معلوم است قبول می‌کرد.",
"نگه‌داشتن موقت مجرم تازه‌کار تا رسیدن پلیس، اگر خطر فرار یا هویت نامعلوم باشد.",
"حفظ طلب در برابر بدهکار در حال فرار، وقتی کمک دولت به‌موقع ممکن نیست.",
"دفاع فوری از تصرف و پس‌گرفتن مال در همان لحظه.",
"حق صاحب ملک برای اجازه یا منع ورود و اخراج فرد مزاحم با نیروی متناسب.",
"انجام کاری که اداره یا قانون رسماً اجازه داده است، در حدود همان اجازه.",
"وقتی دو وظیفه هم‌زمان ممکن نیستند، وظیفه مهم‌تر انجام می‌شود.",
"گزارش یا اظهار لازم، صادقانه و متناسب برای حفظ منفعت مشروع."
];
RECHT_ITEMS.forEach((r,i)=>{
  r.definitionFa=RECHT_DEFINITIONS_FA[i]||r.fa;
  r.definitionDe=`Definition: ${r.name} (${r.para}). Entscheidende Merkmale: ${r.keywords}.`;
  r.elements=r.keywords;
});

const OWI_DEFINITIONS_FA=[
"کار نگهبانی بدون اجازه رسمی، آموزش یا کارت شناسایی خدمتی؛ جریمه اداری دارد.",
"حمل یا نگهداری سلاح و اشیای ممنوع برخلاف قانون سلاح.",
"رفتار ممنوع در تجمع، مثل پوشاندن صورت یا حمل وسیله حفاظتی ممنوع.",
"استفاده از آتش‌بازی یا مواد منفجره بدون اجازه یا در زمان و مکان ممنوع.",
"پردازش، انتشار یا نگهداری اطلاعات شخصی و فیلم دوربین بدون دلیل قانونی.",
"نقض قوانین ترافیک، مثل پارک در مسیر آتش‌نشانی یا محل توقف ممنوع.",
"بستن راه فرار، قفل‌کردن در اضطراری یا نقض مقررات آتش و ساختمان.",
"انجام‌ندادن ارزیابی خطر، آموزش ایمنی یا تأمین وسیله حفاظتی کارکنان.",
"ساعت کار بیش از حد، استراحت ناکافی یا ثبت‌نکردن درست زمان کار.",
"دادن الکل یا کالای ممنوع به نوجوان برخلاف حد سنی قانونی.",
"سیگارکشیدن در محل ممنوع و نقض حمایت از غیرسیگاری‌ها.",
"ایجاد صدای زیاد و مزاحم، به‌ویژه در ساعت آرامش شب.",
"کار بدون ثبت قانونی یا پرداخت کمتر از حداقل دستمزد.",
"فعالیت تجاری بدون ثبت یا اجازه لازم.",
"پرواز پهپاد در منطقه ممنوع یا بدون ثبت و رعایت فاصله قانونی.",
"رعایت‌نکردن دستور رسمی بهداشت و کنترل عفونت.",
"ثبت‌نکردن آدرس محل سکونت در مهلت قانونی."
];
OWI_ITEMS.forEach((o,i)=>{
  o.clue=o.fa;
  o.definitionFa=OWI_DEFINITIONS_FA[i]||o.fa;
  o.definitionDe=`Definition: ${o.name} (${o.para}). Ordnungswidrigkeit mit Bußgeld; entscheidende Merkmale: ${o.keywords}.`;
  o.elements=o.keywords;
  o.shortcut="Bußgeld, keine Freiheitsstrafe";
  o.sentence=`Es handelt sich um eine Ordnungswidrigkeit: ${o.name} (${o.para}). Ich stelle den Verstoß fest, dokumentiere ihn und informiere den Vorgesetzten.`;
});

/* Allgemeine Begriffe, die in der Prüfung oft als Falle kommen */
const GENERAL_CONCEPTS=[
["Versuch","§§22, 23 StGB","شروع به جرم","شخص تصمیم جرم دارد و مستقیم شروع می‌کند، ولی جرم کامل نمی‌شود؛ مثلاً دستش را برای دزدیدن کیف دراز می‌کند و نگهبان می‌رسد.","Die Person hat den Entschluss zur Tat und setzt unmittelbar zur Tat an, die Tat wird aber nicht vollendet.","Er hat den Entschluss und setzt unmittelbar zur Tat an; das ist ein Versuch.","Tatentschluss, unmittelbares Ansetzen, keine Vollendung","شروع کرد ولی کامل نشد","Es liegt ein Versuch nach §22 StGB vor, weil der Täter unmittelbar zur Tat angesetzt hat."],
["Anstiftung","§26 StGB","تحریک به جرم","شخص دیگری را عمداً وادار می‌کند جرم انجام دهد؛ مثلاً به دوستش می‌گوید کیف را بدزد.","Jemand bestimmt einen anderen vorsätzlich zu einer rechtswidrigen Tat.","Er überredet seinen Freund, eine Tasche zu stehlen.","einen anderen bestimmen, Vorsatz, Haupttat","دیگری را به جرم وادار کرد","Es liegt Anstiftung nach §26 StGB vor."],
["Beihilfe","§27 StGB","کمک به جرم","شخص عمداً به مجرم کمک می‌کند؛ مثلاً هنگام دزدی نگهبانی می‌دهد یا ابزار می‌دهد.","Jemand leistet einem anderen vorsätzlich Hilfe zu einer rechtswidrigen Tat.","Er steht Schmiere, während sein Freund stiehlt.","Hilfe leisten, Vorsatz, Haupttat","به مجرم کمک کرد","Es liegt Beihilfe nach §27 StGB vor."],
["Mittäterschaft","§25 Abs. 2 StGB","مشارکت در جرم","دو یا چند نفر با برنامه مشترک جرم را با هم انجام می‌دهند.","Mehrere begehen die Tat gemeinschaftlich aufgrund eines gemeinsamen Tatplans.","Zwei Personen brechen gemeinsam ein Lager auf.","gemeinsamer Tatplan, gemeinschaftlich","با هم و با برنامه مشترک","Es liegt Mittäterschaft nach §25 Abs. 2 StGB vor."],
["Unterlassen","§13 StGB","ترک فعل","شخص وظیفه قانونی برای جلوگیری از نتیجه دارد ولی کاری نمی‌کند؛ مثلاً مسئول ایمنی خطر را می‌بیند و اقدام نمی‌کند.","Jemand verhindert einen Erfolg nicht, obwohl er rechtlich dafür einzustehen hat (Garantenstellung).","Die verantwortliche Person sieht die Gefahr und tut nichts.","Garantenstellung, Erfolg verhindern, Unterlassen","وظیفه داشت، کاری نکرد","Es liegt ein Unterlassen nach §13 StGB vor, weil eine Garantenstellung besteht."],
["Fahrlässigkeit","§15 StGB","بی‌احتیاطی","شخص قصد جرم ندارد، ولی وظیفه مراقبت را نقض می‌کند و نتیجه قابل پیش‌بینی رخ می‌دهد.","Der Täter handelt ohne Vorsatz, verletzt aber eine Sorgfaltspflicht; der Erfolg war vorhersehbar.","Er wirft eine Leiter um, ohne zu schauen, und verletzt einen Kollegen.","kein Vorsatz, Sorgfaltspflicht, Vorhersehbarkeit","قصد نداشت، مراقب نبود","Der Täter handelt fahrlässig, weil er eine Sorgfaltspflicht verletzt."],
["Vorsatz","§15 StGB","عمد","شخص می‌داند چه می‌کند و نتیجه را می‌خواهد یا دست‌کم قبول می‌کند.","Der Täter kennt die Umstände und will den Erfolg oder nimmt ihn billigend in Kauf.","Er schlägt den Kollegen absichtlich.","Wissen und Wollen der Tat","می‌دانست و می‌خواست","Der Täter handelt vorsätzlich."],
["Schuldunfähigkeit","§19 StGB","نبود مسئولیت کیفری کودک","کودک زیر ۱۴ سال مسئولیت کیفری ندارد؛ پلیس، والدین و اداره جوانان درگیر می‌شوند.","Kinder unter 14 Jahren sind schuldunfähig und können nicht bestraft werden.","Ein 12-jähriges Kind nimmt ein Handy weg.","Kind unter 14 Jahren, keine Schuld","زیر ۱۴ سال، مجازات ندارد","Kinder unter 14 Jahren sind nach §19 StGB schuldunfähig."],
["Notwehrüberschreitung","§33 StGB","زیاده‌روی در دفاع از ترس یا آشفتگی","شخص هنگام دفاع، از ترس، وحشت یا آشفتگی بیش از حد لازم دفاع می‌کند؛ موضوع Schuld است، نه Rechtfertigung.","Der Täter überschreitet die Grenzen der Notwehr aus Verwirrung, Furcht oder Schrecken; er wird nicht bestraft.","Aus Angst schlägt er den Angreifer zu stark.","Notwehr, Furcht, Schrecken, Schuld","دفاع زیاد از ترس؛ مرحله S","Es liegt eine Notwehrüberschreitung nach §33 StGB vor."],
["Entschuldigender Notstand","§35 StGB","ضرورت عذرآور","شخص برای نجات جان خود یا نزدیکانش از خطر فعلی جرم می‌کند؛ عمل موجه نیست، ولی ممکن است مجازات نشود.","Der Täter begeht eine Tat, um eine gegenwärtige Gefahr für Leben, Leib oder Freiheit von sich oder einer nahestehenden Person abzuwenden.","Er bricht eine Tür auf, um sein Kind aus Lebensgefahr zu retten.","Gefahr für Leben oder Leib, nahestehende Person, Schuld","نجات خود/نزدیکان؛ مرحله S، نه R","Es liegt ein entschuldigender Notstand nach §35 StGB vor."]
].map((a,i)=>({id:"concept-"+i,name:a[0],para:a[1],fa:a[2],definitionFa:a[3],definitionDe:a[4],clue:a[3],clueDe:a[5],keywords:a[6],elements:a[6],shortcut:a[7],sentence:a[8]}));
