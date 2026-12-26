# Iman Rashidi IHK Fachkraft Trainer

## Schutz & Sicherheit Academy — Deutsch / فارسی

Premium black-and-gold Persian/German learning platform by **Iman Rashidi** for the IHK examination **Fachkraft für Schutz und Sicherheit**. Persian is the default language on first load; the compact header always shows a visible **فارسی | Deutsch** switch and the chosen language is saved in `localStorage`. Navigation and key dashboard labels are bilingual, and every question is bilingual: Persian plus the German translation directly underneath (German first in DE mode).

## What it trains

- **Story Mode** — Persian security stories; recognise the crime or correct action
- **TRS Detective** — Tatbestand → Rechtswidrigkeit → Schuld
- **BGB oder StGB** — civil law vs. criminal law
- **Rechtfertigungsgründe** — Notwehr, Notstand, Hausrecht, vorläufige Festnahme and more
- **Ordnungswidrigkeiten** — administrative offences, Bußgeld and the security guard's duty
- **Picture flashcards with spaced repetition** — every card front has a large memorable inline-SVG scene with an icon story and Persian/German memory caption; wrong answers return sooner
- **German Sentence Builder** — build ready-made German exam sentences
- **Sicherheitskonzept Builder** — Ausgangslage → Schutzziele → Gefährdungen → Maßnahmen → Ablauf → Kontrolle
- **Kundengespräch** — professional answers to customer objections
- **Timed Exam Simulator** — full mock exam per Prüfungsbereich with official time, scored out of 100 points with IHK grade and weighted share, plus a timed written exam (**امتحان کتبی زمان‌دار / Schriftliche Prüfung**). The 20 multiple-choice questions in 15 minutes are learning training only: the real IHK written exam uses **ungebundene schriftliche Aufgaben** (open written tasks, free German answers), not multiple choice
- **Time-based preparation dashboard** — countdown to registration deadline 1 February 2027 and written exam 27–28 April 2027, dated study phases, today's mission and recommended session length, weekly plan, timed-practice progression (untimed → 10 min/chapter → 60-min written exam → full section timing 60/90/90/60/30) and readiness % per Prüfungsbereich
- **Interactive greeting header** — live clock `HH:MM:SS`, Persian and German date, time-based greeting for Iman (صبح بخیر/Guten Morgen, روز بخیر/Guten Tag, عصر بخیر/Guten Abend, شب بخیر/Gute Nacht), today's mission with start button and daily streak; clock updates every second and greeting/date/mission every minute
- **Daily 10**, mistake notebook, XP, level and streak
- First aid 5W, fire procedure, situational behaviour and WiSo basics

## Content

- 56 important StGB crimes with Persian story clues and German keywords
- BGB §§854, 855, 858, 859, 903, 1004, 823, 812, 227, 228, 904, 229 and Hausrecht
- 14 Rechtfertigungsgründe with conditions, traps and German exam sentences
- 17 Ordnungswidrigkeiten
- 12 situational scenarios, 12 German sentences, 10 WiSo questions, 5 customer-dialogue steps and a 6-step security-concept builder

## Use

Open `index.html` in a browser, or publish this folder with GitHub Pages.

No account or password. On first entry a bilingual Persian/German welcome/registration screen asks only for first name, surname and year of birth (Vorname, Nachname, Geburtsjahr) for the certificate, with a skip option; no email or address is collected; the profile can be edited in the dashboard. Registration, progress, XP, streak, mistakes and flashcard repetition are stored only locally in the browser with `localStorage` and are not sent to a server. After a valid registration submit, a bilingual success screen (**ثبت‌نام انجام شد / Registrierung erfolgreich**) shows the saved name/year-of-birth summary and states clearly that no confirmation email is sent because no email is collected and the data stays local; a **شروع آموزش / Lernen starten** button opens the learning sections.

## Files

- `index.html` — page shell
- `styles.css` — premium black-and-gold glass design, mobile-first
- `data.js` — structured learning content
- `app.js` — modes, quiz engine, scoring, SRS, timer and progress

---

**Iman Rashidi IHK Fachkraft Trainer**  
**Schutz & Sicherheit Academy — Deutsch / فارسی**

## Deutsch schreiben / تایپ آلمانی

Story-based German writing missions: the exam question is shown in Persian and German, the learner first types the answer in German, and only after submitting sees the correction below the question — score, correct/missing keywords, spelling/grammar hints, model German answer, Persian meaning, key vocabulary with Persian meanings and a grammar note. Keywords are hidden behind an optional hint button. Includes 25 writing chapters modelled on the five official IHK Prüfungsbereiche (original questions in the same style, not copied past papers): Situationsgerechtes Verhalten 60 min/20%, Rechtsgrundlagen 90/20%, Konzepte für Schutz und Sicherheit 90/30%, Wirtschafts- und Sozialkunde 60/10%, Kundengespräch 30/20% (oral exam, practised here in writing). Sicherheitskonzept tasks include risk-matrix calculation, 24/7 personnel calculation, TOP measures and cost-offer basics. XP, combo, badges and a 4-question / 60-minute timed written exam with one question from four different areas. Attempts and best scores are saved in localStorage.


## Learning science built in

Based on Dunlosky et al. (2013): retrieval practice and distributed practice have the highest utility; interleaving, self-explanation and elaborative interrogation add moderate gains; dual coding pairs words with pictures.

- **Spaced repetition (SRS):** known cards return after 1 / 3 / 7 / 14 / 30 days; hard cards tomorrow; wrong items are due again today. The dashboard shows today's due count.
- **Interleaved Daily 10:** story, StGB, BGB, Rechtfertigung and Ordnungswidrigkeiten mixed in two rounds, due items first.
- **Retrieval first:** keywords and answers stay hidden until you attempt; you rate confidence (مطمئنم / شک دارم / حدس زدم) before feedback and get calibration feedback.
- **Self-explanation:** after every answer, «چرا؟» — write your reason in one sentence, then reveal the model why, keywords and German exam sentence.
- **Dual-coding picture flashcards:** large inline-SVG memory scene plus bilingual caption on every card.
- **Successive relearning:** a wrong item returns later in the same session until you get it right once.
- **Adaptive difficulty:** three correct in a row raises difficulty; two wrong lowers it.
- **Mastery gamification:** XP and badges reward calibrated correct answers, self-explanation, relearning and growing SRS intervals — not mere clicks. The dashboard lets you choose today's mission.

## Fortschritt, Erinnerung, Grammatik, Wortschatz, Musterfragen

- **Tägliche Erinnerung:** Banner in der App, wählbare Uhrzeit, optionale Browser-Benachrichtigung bei geöffneter Seite und herunterladbare `.ics`-Kalendererinnerung. GitHub Pages kann bei geschlossener Seite keine Push-Benachrichtigung senden.
- **Registrierter Lernplan:** datierte Phasen bis zur Prüfung am 27.–28. April 2027 mit abhakbaren Aufgaben, gespeichert in `localStorage`.
- **Erfolgskurve:** tägliche Trefferquote der letzten 14 Tage als SVG-Liniendiagramm, Kategorie-Balken sowie richtig/falsch pro Modus und Kategorie.
- **Schwächen erkennen und beheben:** niedrigste Kategorien, häufig verpasste Schlüsselwörter, Fehlermuster und gezielte Reparatur-Drills.
- **Grammatik & Satzbau-Leiter für persischsprachige Lernende:** einfache Wörter → kurzer Satz → Prüfungssatz, z. B. *Ich halte Abstand. Ich spreche ruhig. Ich alarmiere die Polizei. Ich dokumentiere den Vorfall.* Dazu Wortstellung, Modalverben, weil/dass, Passiv, Konjunktiv II, trennbare Verben und Prüfungssatz-Vorlagen mit Schreibübungen und Korrektur.
- **Prüfungswortschatz:** 60 wichtige Wörter und Sätze in 7 Gruppen (Recht, Gefahr, Maßnahme, Dokumentation, Sicherheitskonzept, Kunde, WiSo), Deutsch + persische Bedeutung + Prüfungssatz + Übersetzung, Suche, Lernkarten, Quiz und SRS.
- **Musterfragen / نمونه سؤالات:** vorbereiteter Bereich für die Musterfragen des Lernenden; Frage Persisch + Deutsch, schriftliche deutsche Antwort, Korrektur und Musterantwort. Fragen können auch direkt in der App eingetragen werden.

- **Definitionen / تعریف‌ها:** durchsuchbare Referenz mit allen 56 Straftaten StGB, 13 BGB-Regeln, 14 Rechtfertigungsgründen, 17 Ordnungswidrigkeiten und 10 allgemeinen Begriffen (Versuch, Anstiftung, Beihilfe, Mittäterschaft, Unterlassen, Fahrlässigkeit, Vorsatz, Schuldunfähigkeit §19, Notwehrüberschreitung §33, entschuldigender Notstand §35). Jeder Eintrag: deutscher Name und Paragraph, persische Definition, Tatbestandsmerkmale, Geschichte Persisch und Deutsch, Merkhilfe und Prüfungssatz.
- **Rechtschreibung / املای کلمات مهم:** spelling test with 142 important exam words. Persian meaning and story first, then type the German word exactly. Wrong attempts show a letter-by-letter diff (wrong / missing / extra letters), umlaut/ß and capitalisation guidance, and the word must be rewritten correctly and returns once more in the same session. Misspelled words enter SRS due today; first-try accuracy, score and streak are saved in `localStorage`. Includes a searchable word bank for study.

## Five exam-section paths, schedule and 0–100% progress

- **5 Prüfungsbereiche / ۵ بخش امتحان:** separate locked path per section — Situationsgerechtes Verhalten 60 min/20%, Rechtsgrundlagen 90/20%, Sicherheitskonzept 90/30%, WiSo 60/10%, Kundengespräch oral 30/20%. Recommended order 1–5, section dashboard with readiness and next-step button.
- Each section has 8 steps: basics → important notes/traps → story learning → visual flashcards → vocabulary/spelling → typed German writing → timed section exam → weakness repair. Existing modes/content are reused and linked per section (section-specific story questions, cards, vocabulary group, writing tasks, timed exam and repair drill).
- **Locked lesson flow:** every step teaches first (FA+DE explanation and important notes), then a visual SVG/emoji memory scene, then a flashcard, then practice, then a 3-question mini-exam. Pass threshold 2/3 unlocks the next step; failure shows corrections, retry and weakness repair.
- **Zeitplan / برنامه زمان‌بندی:** dated plan from now to registration deadline 1 February 2027 and written exam 27–28 April 2027, weekly timetable with each of the 5 sections on its own day (Mon situation, Tue law, Wed concept, Thu WiSo, Fri customer, Sat mock exam, Sun light review), daily session minutes and session breakdown, dated milestones and mock-exam dates (3/10/17/24 April 2027), oral Kundengespräch preparation after the written exam (May–June/July 2027, exact date from IHK invitation). Milestone checkboxes are saved in `localStorage`, today and the current phase are highlighted, and the full schedule plus milestones can be exported as an `.ics` calendar file with reminders.
- **Progress 0–100%:** first-use start date and daily readiness snapshots are stored in `localStorage`; line chart from 0% on day 1 to 100% with a dashed target line to 27 April 2027, per-section progress bars, and 25/50/75/100% milestones. Overall readiness is weighted by exam-section weight from completed steps and written-task scores.
- **IWCF-style sequential course:** the five Fachkraft sections are modules in order. Every lesson is five slides — DE+FA explanation, visual/diagram slide with clickable gold hotspots that reveal keyword cards (German word, Persian meaning, exam sentence), key flashcard, practice, and a knowledge check (pass 2/3) that unlocks the next lesson. Each module ends with a timed 10-question final exam (pass 70%); passing unlocks the next module, failing keeps it locked and routes to weakness repair. Existing progress in a module is grandfathered so nothing already earned is re-locked.
- **🎓 آموزش مرحله‌به‌مرحله / Lernen Schritt für Schritt:** the teaching section is the first navigation item and a huge button at the top of the dashboard, with a direct **درس امروز** button that opens today's scheduled lesson and starts autoplay.
- **▶️🎧 صحبت کن و جلو برو / Sprich und geh weiter (autoplay):** speaks the explanation in Persian then German (or only FA / only DE), automatically advances through explanation → visual hotspots → key card, shows a progress bar, and stops at practice and at the quiz so the learner answers. Large pause/resume and stop controls.
- **Sprachlehre / آموزش صوتی:** voice teaching with the browser's built-in `speechSynthesis` (no external service). Every lesson slide, definition, flashcard, vocabulary item and grammar lesson has 🔊 فارسی and 🔊 Deutsch buttons: Persian explanation with an `fa-IR` voice when available, German text with a `de-DE` voice, plus pause/resume, stop and slow/normal speed (saved in `localStorage`). If the device has no Persian voice, the app says so plainly, the Persian text stays readable and the German voice still works.


## IHK-Standard / استاندارد رسمی IHK

Structure follows the official IHK examination for **Fachkraft für Schutz und Sicherheit** (Ausbildungsordnung / IHK Prüfungsordnung):

| Teil | Prüfungsbereich | Form / Zeit | Gewichtung |
|---|---|---|---|
| Teil 1 (40%) | Situationsgerechtes Verhalten und Handeln | schriftlich, 60 Min. | 20% |
| Teil 1 (40%) | Anwendung von Rechtsgrundlagen für Sicherheitsdienste | schriftlich, 90 Min. | 20% |
| Teil 2 (60%) | Konzepte für Schutz und Sicherheit | schriftlich, 90 Min. | 30% |
| Teil 2 (60%) | Wirtschafts- und Sozialkunde | schriftlich, 60 Min. | 10% |
| Teil 2 (60%) | Sicherheitsorientiertes Kundengespräch | mündlich, max. 30 Min. | 20% |

- Written areas are **ungebundene schriftliche Aufgaben** — open written tasks with free German answers, **not multiple choice**. Multiple-choice questions in this app are training only.
- Each Prüfungsbereich is scored out of **100 points**; the overall result is the weighted total.
- **Notenschlüssel:** 92–100 = 1 (sehr gut), 81–91 = 2 (gut), 67–80 = 3 (befriedigend), 50–66 = 4 (ausreichend), 30–49 = 5 (mangelhaft), 0–29 = 6 (ungenügend).
- **Bestehensregeln:** overall result at least ausreichend (≥50), Teil 2 at least ausreichend (≥50), Konzepte für Schutz und Sicherheit at least ausreichend (≥50), and no Teil 2 area ungenügend (<30).
- **Mündliche Ergänzungsprüfung:** if only one Teil 2 area is weak and a supplementary oral exam could still lead to passing, the IHK may invite the candidate; it is not guaranteed.
- In the app: **📐 IHK-Standard / استاندارد IHK** page with Teil 1/Teil 2 tables, grade key, pass rules and a result calculator (prefilled with the best stored mock per area). Mock exams show points /100, grade, weight and weighted share; best mock per area is saved in `localStorage`. All practice questions are original, in the same style, not copied past papers.

- Quiz-UX: Jede Frage einzeln und vertikal (Fortschritt „Frage 1/3“), großes Merkbild zur Geschichte, Frage und Antworten Persisch + Deutsch, sofort grün/rot nach dem Antippen, richtige Antwort mit kurzer Erklärung Persisch + Deutsch und Knopf „Nächste Frage“. Gilt für Wissenschecks, Story/Tägliche 10/Bereichs-Quiz, Modul-Abschlussprüfung, Wortschatz-Quiz, Grammatik und Satzbau. Die zeitbegrenzte schriftliche Prüfung bleibt unverändert.

## نصب به‌صورت اپلیکیشن (PWA) / Als App installieren

- **فارسی:** لینک را در Chrome اندروید باز کن، دکمه **«📲 نصب اپ»** بالای صفحه را بزن؛ اگر پنجره نصب نیامد: سه‌نقطه ⋮ ← «افزودن به صفحه اصلی» / «نصب برنامه» ← نصب. آیکون طلایی **IHK Trainer** روی گوشی می‌آید و برنامه بدون اینترنت هم کار می‌کند.
- **Deutsch:** Link in Android Chrome öffnen und oben **„📲 App installieren“** tippen; sonst ⋮ Menü → „App installieren“ / „Zum Startbildschirm hinzufügen“. Die App läuft danach eigenständig und offline.
- Dateien: `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` (alle im Repository-Root hochladen).
- **Update/Compact fix (20261226-2):** viewport `width=device-width, initial-scale=1, viewport-fit=cover`, compact grid header (buttons in their own small row, no title overlap), compact greeting/nav/cards for 360px phones, live clock boots immediately in `index.html` and in `app.js`, versioned CSS/JS URLs and service-worker cache `ihk-trainer-v2-20261226-2` with network-first app shell so an installed PWA updates instead of mixing new HTML with stale CSS/JS.

## Teilnahmebescheinigung

- **🏅 Teilnahmebescheinigung / گواهی مشارکت:** after passing a module final exam (at least 70%) or the complete mock exam across all five Prüfungsbereiche under the IHK pass rules, the app creates an elegant white portrait A4 participation certificate (original IDK layout with globe watermark, dark-blue/gold wave, QR/ref. and round IDK seal), German text only, with the registered participant name, course **Fachkraft für Schutz und Sicherheit**, section, **Kurs**, **Dauer (16 Wochen)**, **Unterrichtsstunden (132 Stunden)**, course start (when recorded) and issue date, all five **Inhalte** (Situationsgerechtes Verhalten und Handeln; Anwendung von Rechtsgrundlagen für Sicherheitsdienste; Konzepte für Schutz und Sicherheit; Wirtschafts- und Sozialkunde; Sicherheitsorientiertes Kundengespräch), score /100, grade, unique stored certificate number in the format `IR-IHK-2026-XXXXXX`, verification code, QR code and verification link.
- Certificates are stored in `localStorage` and can be reopened from the certificate section, printed or saved as PDF via `window.print()` (A4 portrait print layout), and shared via the device share sheet or clipboard fallback.
- Honest wording on the certificate: **Interne Trainingsbescheinigung — kein offizielles IHK-Zertifikat.**

- **Issuer, logo and verification:** certificate issuer is exactly **IDK Academy**, shown with an original circular navy-and-gold globe logo with latitude/longitude grid, segmented outer ring, open-book mark and `IDK` in the center. Each certificate number is unique and stored in `localStorage`; the QR code and share link open the app with certificate number and verification code, and the app shows a bilingual verified / not-verified result.

## مشخصات آموزش‌گیرنده و گواهی / Angaben und Bescheinigung

- در اولین ورود، صفحه خوش‌آمد و ثبت‌نام فارسی/آلمانی نمایش داده می‌شود: فقط نام، نام خانوادگی و سال تولد برای گواهی؛ ایمیل و آدرس گرفته نمی‌شود و گزینه «فعلاً رد کن» هم هست تا آموزش بدون ثبت‌نام شروع شود.
- پروفایل در داشبورد قابل مشاهده و ویرایش است؛ نام ثبت‌شده برای گواهی پایان هر بخش استفاده می‌شود. اگر ثبت‌نام رد شده باشد، قبل از صدور گواهی فرم مشخصات دوباره نمایش داده می‌شود.
- مشخصات فقط در `localStorage` همین گوشی/مرورگر ذخیره می‌شود؛ حساب کاربری، رمز عبور و ارسال به سرور وجود ندارد. بعد از ثبت‌نام معتبر، صفحه تأیید دوزبانه **«ثبت‌نام انجام شد / Registrierung erfolgreich»** با خلاصه نام/سال تولد می‌آید و صریح می‌گوید ایمیل تأیید ارسال نمی‌شود، چون ایمیل گرفته نمی‌شود و داده فقط محلی است؛ دکمه **«شروع آموزش / Lernen starten»** بخش‌های آموزش را باز می‌کند.
- روی گواهی نام و سال تولد (Geburtsjahr) چاپ می‌شود؛ ایمیل و آدرس گرفته و چاپ نمی‌شود.
- Beim ersten Öffnen erscheint ein zweisprachiger Willkommens-/Registrierungsbildschirm (Persisch/Deutsch) nur mit Vorname, Nachname und Geburtsjahr für die Bescheinigung sowie einer Überspringen-Option; E-Mail und Adresse werden nicht abgefragt. Das Profil ist im Dashboard editierbar, der registrierte Name wird für die Bescheinigung jedes Bereichs verwendet, und alle Angaben bleiben nur im `localStorage` dieses Geräts — kein Konto, kein Passwort, keine Serverübertragung.
