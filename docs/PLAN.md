# Bible Runner: Plan und Storyboard

Status: Startbildschirm und alle 29 Kapitel (Schöpfung bis Neue Schöpfung) sind spielbar. Schrift: Jersey 10 (SIL Open Font License, `src/font/LICENSE`). Start mit `npm install` und `npm run dev`, Test mit `npm test`.

## 1. Idee

Ein Endlos-Läufer wie das Chrome-Dino-Spiel, aber mit Ziel: Man läuft in 29 Kapiteln vom Garten Eden bis zur neuen Schöpfung. Gesteuert wird mit einer einzigen Taste: Springen, kurz getippt niedrig, lang gehalten hoch. Jedes Kapitel bringt genau **eine** neue Spielidee, die aus der Geschichte selbst kommt.

**Roter Faden:** Gottes Plan und seine Bünde. Eine Leiste am oberen Rand füllt sich mit fünf Bundeszeichen: Regenbogen (Noah), Stern (Abraham), Steintafeln (Mose), Krone (David), Kelch (neuer Bund).

## 2. Spielgefühl: Werte des Originals

Aus dem Chromium-Quellcode (`components/neterror/resources/dino_game`), als Startwerte:

| Größe | Wert |
|---|---|
| Spielfläche | 600 × 150 Pixel, 60 Bilder/s |
| Figur | 44 × 47 (das Ducken des Originals gibt es hier nicht) |
| Kleines / großes Hindernis | 17 × 35 / 25 × 50 |
| Fliegendes Hindernis | 46 × 40, drei Höhen |
| Schwerkraft / Absprung | 0,6 / −10 (bei hohem Tempo etwas stärker) |
| Tempo | Start 6, Maximum 13, Zuwachs 0,001 pro Bild |

Farbe: eine feste Palette für das ganze Spiel, pro Kapitel höchstens 8 Farben daraus. Alle Grafiken zeichnen wir selbst.

## 3. Regeln für alle Kapitel

- Jedes Kapitel hat dieselben Lernelemente (Texte in `src/chapters/`, Bilder in `src/scenes/`): Einstiegsdialog mit einer Handlung zum Mitmachen, sechs Fundstücke, zwei Entscheidungsfragen und am Ende eine Schatztruhe, die zeigt, wie die Geschichte auf Jesus Christus hinweist.
- Höchstens 1000 Punkte: Fundstücke 600, Fragen 200, Mitmach-Handlung 100, ohne Stolpern 100 (in Kapitel 1, 5 und 7 stattdessen alle Funken, Sterne oder Körner, in Kapitel 9 genau genug Manna).
- Geschaffte Level, beste Punktzahl je Level und Ton an/aus bleiben im Browser des Geräts gespeichert (`localStorage`), nirgends sonst.
- Länge 60 bis 90 Sekunden, zusammen rund 30 Minuten.
- Ablauf: ein Satz Einleitung, Lauf, Schlussbild mit Bibelstelle.
- Bei einem Fehler geht es am letzten Kontrollpunkt weiter, nicht am Kapitelanfang.
- Drei bis sieben knifflige Stellen je Kapitel (`tricks`), mindestens eine pro Abschnitt, die man üben muss (außer in Kapitel 21 und 25). Jede erzählt ein Ereignis aus dem Text und nennt ihre Bibelstelle (`source`). Keine schwebenden oder fahrenden Steine: Stufen und Felsen stehen auf dem Boden. Wer scheitert, beginnt genau dort neu. Ein Test prüft, dass jede schaffbar ist und dass man sie nicht ohne Springen übersteht.
- Hindernisse kommen in Gruppen, die im Abschnitt und von Level zu Level länger werden. Nach der Eingewöhnung rollen oder hüpfen manche, und unter niedrigen Zweigen hilft nur ein kurzes Tippen. Jedes Level beginnt etwas schneller als das vorige.
- Das nächste Level öffnet sich ab 900 Punkten (`NEEDED`). Am Kreuz reicht das Ankommen. Schon geschaffte Level bleiben offen.
- Drei Herzen: Jeder Fehler kostet eins. Sind alle weg, kommt eine Bibelfrage (`rescue`, drei je Level). Richtig: Mit vollen Herzen am letzten Kontrollpunkt weiter. Falsch: Das Level beginnt von vorn. Auch eine gelöste Entscheidungsfrage füllt die Herzen. Das Extra kostet keine.
- Anzeige, Texte, Fragen und Menüs liegen im Spielbild, nie daneben. Eine einzige Leiste zeigt Weg, Fundstücke und Verfolger.
- Heilige Momente sind keine Punktejagd: In Kapitel 21 und 25 kann man nicht scheitern.
- Wo die Bibel nichts sagt, erfindet das Spiel keine Aussage. Spielerische Zutaten bleiben als solche erkennbar.
- Jesus wird nie gesteuert. Man spielt Menschen, die ihm begegnen.

- **Schlüsselmoment je Level** (`deeds`): Man bleibt stehen und spielt eine Szene aus dem Text mit der einen Taste. Vier Arten: `catch` (im richtigen Moment tippen, manches darf man nicht antippen), `hold` (halten und loslassen, bis es im goldenen Bereich bleibt), `guard` (arbeiten und bei Gefahr halten), `pull` (schnell tippen). Höchstens drei Fehler zählen als Stolpern, Herzen kosten sie nicht, und wer sich schwertut, bekommt Hilfe. David, Elia, Daniel, Wirken und Auferstehung haben schon einen eigenen (Schleuder, Stille, Löwen, Brot, Wettlauf). Kreuz und Neue Schöpfung haben keinen, weil man dort nicht scheitern kann.
- Die Kapitelnummer im Code bleibt für immer gleich, weil der Spielstand sie kennt. Später eingefügte Level liegen dazwischen (Hiob 7.5, Gideon 10.5, Ester 16.5, Der verlorene Sohn 19.5). Im Spiel zählt die Reihenfolge.

- **Etwas Eigenes je Level:** Jedes Level außer dem Kreuz hat eine Zusatzstrecke (`extra` im Kapitel): zweiter Akt, Rückweg, Prüfung in drei Stufen, geheime Tür, Helfer-Auftrag, Begleiter, Nacht, Bibelvers oder Wind. Sie kostet keine Punkte.

## 4. Storyboard

### Akt I: Anfang

| # | Kapitel | Stelle | Man spielt | Neue Spielidee | Bild | Roter Faden |
|---|---|---|---|---|---|---|
| 1 | Schöpfung | 1Mo 1–2 | Ein Lichtfunke (Adam gibt es erst am sechsten Tag) | Funken sammeln, Hindernisse nur an den kniffligen Stellen, die Welt entsteht Tag für Tag | Schwarz, dann volle Farben | Gott schafft alles gut |
| 2 | Sündenfall | 1Mo 3 | Adam und Eva | Erste Dornen, die Farben verblassen beim Laufen | Garten wird karg | Erste Verheißung (3,15) |
| 3 | Noah | 1Mo 6–9 | Noah | Tierpaare einsammeln, das Wasser steigt hinter einem | Regen, dann Regenbogen | **Bund mit Noah** (9,8–17) |
| 4 | Babel | 1Mo 11,1–9 | Ein Bauarbeiter | Vertraute Symbole werden plötzlich unlesbar | Ziegelrot, Turm im Hintergrund | Die Völker werden zerstreut |

### Akt II: Verheißung

| # | Kapitel | Stelle | Man spielt | Neue Spielidee | Bild | Roter Faden |
|---|---|---|---|---|---|---|
| 5 | Abraham | 1Mo 12; 15; 17; 22 | Abraham | Man sieht nur ein kurzes Stück Weg, Sterne geben Licht | Wüste bei Nacht | **Bund mit Abraham** (15; 17) |
| 6 | Jakob | 1Mo 28; 32 | Jakob | Mehrere Ebenen: die Himmelsleiter | Blau und Gold | Die Verheißung geht weiter (28,13–15) |
| 7 | Josef | 1Mo 37–50 | Josef | Korn in guten Jahren sammeln, in mageren verbrauchen | Grube, Kerker, Palast | Gott wendet Böses zum Guten (50,20) |
| 7.5 | Hiob | Hi 1–2; 19; 38–42 | Hiob | Festhalten: die Herden verschwinden, die Farben weichen, im Sturm redet Gott | Erst grün, dann Staub und Asche | „Mein Erlöser lebt“ (19,25) |

### Akt III: Befreiung

| # | Kapitel | Stelle | Man spielt | Neue Spielidee | Bild | Roter Faden |
|---|---|---|---|---|---|---|
| 8 | Auszug | 2Mo 12–15 | Mose | Verfolgung: Streitwagen holen auf, Wasserwände links und rechts | Nacht, Feuersäule, Meer | Das Passalamm rettet |
| 9 | Sinai und Wüste | 2Mo 16–24; 32 | Eine Israelitin | Manna: Ist der Korb voll, springt man darüber. Wer zu viel nimmt, wird langsam (16,16–20) | Sand, Berg im Rauch | **Bund am Sinai** (24,3–8) |
| 10 | Jericho | Jos 2–6 | Josua | Sieben Tage um die Stadt, jeder dichter | Lehmgelb, Mauern | Das Land wird gegeben |
| 10.5 | Gideon | Ri 6–7 | Gideon | Das Heer im Hintergrund wird immer kleiner, am Ende Horn, Krug und Fackel | Felder, dann Zelte bei Nacht | Der Friedefürst (Jes 9,3–5) |

### Akt IV: Königreich

| # | Kapitel | Stelle | Man spielt | Neue Spielidee | Bild | Roter Faden |
|---|---|---|---|---|---|---|
| 11 | Richter und Rut | Ri 2; Rut 1–4 | Rut | Der Weg läuft im Kreis, Treue (Ähren sammeln) öffnet den Ausgang | Erntegold | Rut wird Davids Urgroßmutter |
| 12 | David | 1Sam 16–17; 2Sam 7 | David | Schleuder: ein Wurf mit gutem Zeitpunkt | Grünes Tal | **Bund mit David** (2Sam 7,12–16) |
| 13 | Salomo und Teilung | 1Kön 6–12 | Ein Bote | Der Weg teilt sich in zwei Reiche | Tempelgold, dann Riss | Das Königtum versagt |
| 14 | Elia | 1Kön 18–19 | Elia | Wettlauf mit Ahabs Wagen (18,46), dann Stillstehen beim leisen Säuseln | Regen, Sturm, Stille | Gott lässt sein Volk nicht los |
| 15 | Jona | Jona 1–4 | Jona | Man läuft falsch herum, im Fisch dreht sich die Richtung | Meer, Fischbauch | Gnade auch für Ninive |

### Akt V: Verlust und Hoffnung

| # | Kapitel | Stelle | Man spielt | Neue Spielidee | Bild | Roter Faden |
|---|---|---|---|---|---|---|
| 16 | Exil | 2Kön 25; Jer 31; Dan 6 | Daniel | Schleichen zwischen Löwen: langsam statt schnell | Grau, Babylonblau | Neuer Bund **angekündigt** (Jer 31,31–34) |
| 16.5 | Ester | Est 1–9 | Ester | Mut vor dem Thron, bis der König das Zepter ausstreckt | Säulenhalle mit blauen und weißen Tüchern | Jesus tritt für uns ein (Röm 8,34) |
| 17 | Rückkehr | Esr 1–3; Neh 2–6 | Nehemia | Gesammelte Steine schließen Mauerlücken vor einem | Trümmer werden Stadt | Warten auf den König |

### Akt VI: Jesus

| # | Kapitel | Stelle | Man spielt | Neue Spielidee | Bild | Roter Faden |
|---|---|---|---|---|---|---|
| 18 | Geburt | Lk 2,1–20 | Ein Hirte | Dem Licht folgen, es zeigt sichere Wege | Nacht, warmes Licht | Der Sohn Davids kommt |
| 19 | Wirken | Mk 1–6; Joh 6 | Ein Jünger | Sturm auf dem See, dann Brot austeilen statt sammeln | Seeblau | Das Reich Gottes ist nahe |
| 19.5 | Der verlorene Sohn | Lk 15,11–32 | Der jüngere Sohn | Erst weg von zu Hause, dann umkehren und dem Vater entgegenlaufen | Bunt, grau, wieder bunt | Jesus sucht Verlorene (Lk 19,10) |
| 20 | Jerusalem | Lk 19; 22 | Ein Jünger | Vom Jubel in die Stille, der Lauf wird immer langsamer | Palmgrün, dann Nacht | **Neuer Bund** (Lk 22,20) |
| 21 | Kreuz | Mk 15; Lk 23 | Simon von Kyrene | Nur gehen. Kein Sprung, keine Punkte, kein Scheitern | Fast ohne Farbe | Der Vorhang zerreißt (Mk 15,38) |
| 22 | Auferstehung | Joh 20,1–18 | Johannes | Wettlauf mit Petrus zum Grab (20,4) | Morgenrot, Farben kehren zurück | Der Tod ist besiegt |

### Akt VII: Bis ans Ende

| # | Kapitel | Stelle | Man spielt | Neue Spielidee | Bild | Roter Faden |
|---|---|---|---|---|---|---|
| 23 | Pfingsten | Apg 2 | Petrus | Die unlesbaren Symbole aus Babel werden verständlich | Feuer, viele Farben | Der Geist wird ausgegossen |
| 24 | Paulus | Apg 9; 13–28 | Paulus | Straße, Schiff und Sturm: alle Techniken kombiniert | Mittelmeer | Das Evangelium geht zu den Völkern |
| 25 | Neue Schöpfung | Offb 21–22 | Eine Schar aus allen Kapiteln | Kapitel 1 ohne Hindernisse, alle laufen mit | Alle Farben | Gott wohnt bei den Menschen (21,3) |

## 5. Technik

| Bereich | Wahl | Grund |
|---|---|---|
| Sprache | TypeScript | 29 Kapitel mit gemeinsamem Datenformat, Fehler fallen früh auf |
| Darstellung | Canvas 2D, ohne Spiel-Engine | Das Original kommt ebenfalls ohne Engine aus, volle Kontrolle über das Laufgefühl |
| Werkzeug | Vite | Entwicklungsserver und fertiger Build ohne viel Einrichtung |
| Grafik | Eigene Sprites als Textraster im Code (`src/sprites.ts`) | Ein Bildpunkt ist 2 × 2 Pixel wie beim Dino, keine fremden Rechte |
| Ton | Web Audio | Kurze Retro-Töne ohne Bibliothek |
| Spielstand | localStorage | Kein Konto, kein Server |
| Tests | Node-Testrunner spielt das Kapitel mit 200 Zufallsverläufen durch | Wenig zusätzliche Abhängigkeiten |
| Veröffentlichung | Statische Webseite, Handy und PC | Ein Link genügt |

Phaser wäre die Alternative, falls später aufwendige Physik oder viele Effekte nötig werden. Bisher verlangt kein Kapitel das.

Bewusst weggelassen: Konten, Online-Bestenliste, App-Store-Version, Level-Editor, weitere Sprachen.

## 6. Reihenfolge

1. **Storyboard freigeben.**
2. **Probekapitel 8 (Auszug)** komplett mit Grafik und Ton. Es prüft Laufgefühl, Verfolgung und Farbstil.
3. **Spielen und nachschärfen.** Erst wenn es Spaß macht, geht es weiter.
4. **Kapitel 1 bis 7**, dann Akt für Akt.
5. **Feinschliff:** Schwierigkeit, Handy-Bedienung, Barrierefreiheit (langsamer Modus, abschaltbare Effekte).

## 7. Quellen und Rechte

- **Dino-Spiel:** Der Code trägt einen BSD-Lizenzhinweis. Wir übernehmen Maße und Spielgefühl, keine Grafiken.
- **CrossPaint:** Der Kurs [Die Bibel im Überblick](https://www.crosspaint.tv/video-kurse/bibel-ueberblick) passt zum Thema. Die Videos wurden für diesen Entwurf **nicht** ausgewertet. Als Inspiration geeignet, Bilder und Texte nur mit Erlaubnis.
- **Bibeltext:** Moderne Übersetzungen sind meist geschützt. Vorschlag: Luther 1912, sie gilt als gemeinfrei.
