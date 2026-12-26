# Iman Rashidi IHK Fachkraft Trainer

## Schutz & Sicherheit Academy — Deutsch / فارسی

Premium black-and-gold Persian/German learning platform by **Iman Rashidi** for the IHK examination **Fachkraft für Schutz und Sicherheit**. Every question is bilingual: Persian plus the German translation directly underneath (German first in DE mode).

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
- **Timed Exam Simulator** — 20 multiple-choice questions in 15 minutes plus a clearly labelled timed written exam (**امتحان کتبی زمان‌دار / Schriftliche Prüfung**): 4 bilingual story questions, German written answers, 60-minute countdown, submit all, then correction and model answers
- **Time-based preparation dashboard** — countdown to registration deadline 1 February 2027 and written exam 27–28 April 2027, dated study phases, today's mission and recommended session length, weekly plan, timed-practice progression (untimed → 10 min/chapter → 60-min written exam → full section timing 60/90/90/60/30) and readiness % per Prüfungsbereich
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

No login. Progress, XP, streak, mistakes and flashcard repetition are stored locally in the browser with `localStorage`.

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
