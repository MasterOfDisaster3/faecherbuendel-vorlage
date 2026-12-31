# Fächerbündel – Vorlage

**Ein Lernspiel, das mit dir mitwächst.** Du beantwortest Fragen zu deinen Fächern, und je besser du
wirst, desto schwieriger werden die Antworten: Am Anfang sind die falschen Antworten klar daneben,
später unterscheiden sie sich nur noch in einem Detail, ganz oben schreibst du die Antwort frei wie in
der echten Prüfung. Dazu gibt es Karteikarten, eine Prüfungssimulation und Übungen zum Aufbau von
Antworten (zum Beispiel: Wie ist eine Erörterung aufgebaut?).

Diese Vorlage ist **leer**: Sie enthält die App, den Generator für Fragen und zwei kleine, erfundene
Beispielfächer („Sonnensystem“ und „Deutsch“). Deine eigenen Fächer spielst du selbst ein, am
einfachsten zusammen mit einer KI (Claude, Codex, ChatGPT …), die nach [`AGENTS.md`](AGENTS.md) arbeitet.

- Kein Server, keine Installation, kein Konto: `index.html` doppelklicken (Chrome, Safari, Firefox, Edge).
- Funktioniert am Computer und am Handy.
- Dein Lernstand bleibt in deinem Browser.
- MIT-Lizenz: frei verwenden, verändern, weitergeben ([`LICENSE`](LICENSE)).

---

## Inhalt

1. [Der Gedanke dahinter](#der-gedanke-dahinter)
2. [Schnellstart](#schnellstart)
3. [So spielst du](#so-spielst-du)
4. [Eigene Fächer einspielen](#eigene-fächer-einspielen)
5. [Gute Fragen schreiben](#gute-fragen-schreiben)
6. [Schwierigkeit und Antwortstufen](#schwierigkeit-und-antwortstufen)
7. [Das Punktesystem](#das-punktesystem)
8. [Schemata (Aufbau-Übungen)](#schemata-aufbau-übungen)
9. [Lernstand sichern und übertragen](#lernstand-sichern-und-übertragen)
10. [Aufbau des Repositorys](#aufbau-des-repositorys)
11. [Online stellen und teilen](#online-stellen-und-teilen)
12. [Datenschutz](#datenschutz)
13. [Tests](#tests)

---

## Der Gedanke dahinter

Fächerbündel ist entstanden, weil Karteikarten allein für Prüfungen mit offenen Fragen nicht reichen.
Man „kennt“ eine Antwort schnell, kann sie aber in der Prüfung nicht sauber hinschreiben. Drei Ideen
stecken deshalb in der App:

1. **Training statt Auswendiglernen.** Wie beim Puzzletraining im Schach ist jede Frage eine kleine
   „Partie“: Richtig bringt Punkte, falsch kostet Punkte, und die nächste Frage passt zu deinem Niveau.
   Man lernt nebenbei, weil es Spaß macht, besser zu werden.
2. **Die Antworten werden mit dir schwerer.** Leicht zu erkennen ist eine richtige Antwort nur, solange
   die falschen weit weg sind. Je höher deine Wertung, desto ähnlicher werden die falschen Antworten
   der richtigen (sogenannte **Fallen**). Am Ende musst du die Antwort selbst formulieren können.
3. **Jede Antwort ist ein ganzer Satz.** So, wie Lehrpersonen die Antwort in der Prüfung erwarten.
   Wer in ganzen Sätzen übt, schreibt in der Prüfung auch in ganzen Sätzen.

Damit das funktioniert, müssen die Fragen gut gemacht sein: Fallen dürfen sich nicht durch ihre Länge
verraten, unsichere Inhalte werden nicht abgefragt, und jede Frage behält für immer dieselbe ID, damit
dein Lernstand nicht durcheinanderkommt. Der **Generator** im Ordner `generator/` achtet auf diese
Regeln und warnt, wenn etwas nicht passt.

## Schnellstart

1. Repository herunterladen: oben auf **Code → Download ZIP** klicken und entpacken
   (oder `git clone`). Wer eine eigene Kopie auf GitHub will: **Use this template** bzw. **Fork**.
2. `index.html` doppelklicken. Die zwei Beispielfächer erscheinen.
3. **♟ Training** drücken und ein paar Fragen beantworten. Tasten `1`–`5` wählen, `Enter` geht weiter.
4. Eigene Fächer einspielen: siehe [unten](#eigene-fächer-einspielen) oder einer KI sagen:
   *„Lies AGENTS.md und richte das Fächerbündel für mich ein.“*

## So spielst du

Alle Spielmodi gibt es für alle Fächer gemischt oder für ein einzelnes Fach.

| Modus | Worum es geht |
|---|---|
| **♟ Training** | Endlos. Jede Antwort verändert deine Wertung. Die nächste Frage liegt nahe deinem Niveau (wählbar: leichter, normal, schwerer). Drei schnelle richtige Antworten in Folge machen es schwerer, zwei Fehler in Folge leichter. Falsch beantwortete Fragen kommen fünf Fragen später noch einmal. |
| **🔥 Serie** | So viele richtige Antworten wie möglich in Folge, jede etwas schwerer. Ein Joker überspringt eine Frage, beim ersten Fehler ist Schluss. |
| **⚡ Sprint** | 1 oder 3 Minuten gegen die Uhr. Serien geben Zeit dazu, Fehler kosten Zeit. |
| **Karteikarten** | Leitner-System mit 5 Boxen (Wiederholung nach 0, 1, 3, 7 und 16 Tagen). Freie Antwort, dann selbst bewerten. |
| **Prüfungssimulation** | 10, 20 oder alle Fragen mit freier Antwort und Auswertung. |
| **Schema** | Aufbau-Übungen mit Sternen (siehe [Schemata](#schemata-aufbau-übungen)). |

Auf jeder Fachseite: Themen filtern, nur angekündigte Prüfungsfragen, **Nur schwache** und
**Alle durchsehen** (Liste mit Suche). Unter **Fortschritt & Daten** stehen Wertungen, Rekorde,
Lerntage in Folge und die Sicherung.

## Eigene Fächer einspielen

Ein Fach ist eine Datei in `daten/`, zum Beispiel `daten/biologie.js`. Diese Datei schreibst du **nicht
von Hand**, sondern lässt sie vom Generator erzeugen. Der Generator braucht nur Python 3 (keine
Zusatzpakete).

**Mit einer KI (empfohlen):** Öffne das Repository mit einem KI-Assistenten (z. B. Claude Code oder
Codex) und gib ihm deine Unterlagen (Hefteinträge, Schulbuchseiten, Mitschriften). Der Assistent liest
[`AGENTS.md`](AGENTS.md), stellt dir zuerst ein paar Fragen (Schule, Klasse, Fächer, Prüfungsart),
passt die Bezeichnungen an und schreibt die Fragen nach den Regeln unten.

**Selbst, Schritt für Schritt:**

1. Vorlage kopieren: `cd generator && cp neues_fach_vorlage.py bio.py`
2. In `bio.py` Präfix (`bio`), Dateiname (`biologie.js`) und Fachname eintragen.
3. Grundfragen mit `k(thema, frage, antwort, stufe)` eintragen:

   ```python
   T = 'Zelle'
   k(T, 'Was ist die Aufgabe des Zellkerns?',
     'Der Zellkern **steuert die Zelle** und enthält die Erbinformation (DNA).', 2)
   ```

4. Auswahlantworten in `inhalt/bio-1.txt` schreiben. Die ID ist Präfix plus Nummer in der Reihenfolge
   der `k(...)`-Aufrufe (`bio-001`, `bio-002`, …):

   ```
   @bio-001
   K: Der Zellkern steuert die Zelle und enthält die Erbinformation.
   X: Der Zellkern erzeugt die Energie der Zelle und speichert Fett.
   X: Der Zellkern schützt die Zelle nach außen und regelt den Stoffaustausch.
   X: Der Zellkern stellt mit Licht Traubenzucker für die Zelle her.
   X: Der Zellkern speichert Wasser und gibt der Pflanzenzelle Festigkeit.
   ```

   | Kürzel | Bedeutung |
   |---|---|
   | `K:` | richtige Auswahlantwort (ganzer Satz) |
   | `X:` | Falle, also falsche Antwort (mindestens vier) |
   | `A:` | Musterantwort ersetzen (weitere Zeilen gehören dazu) |
   | `F:` | Fragetext ändern (nur Tippfehler, siehe ID-Schutz) |
   | `S:` | Stufe 1–5 ändern |
   | `T:` | Thema ändern |
   | `V:` | IDs verwandter Karten (werden nie als falsche Antwort gezeigt) |

5. `python3 bio.py` ausführen. Der Generator schreibt `daten/biologie.js` und meldet Auffälligkeiten.
   Warnungen beheben, bis keine mehr kommen.
6. Die Datei in `daten/faecher.js` eintragen. `index.html` neu laden – fertig.
7. Später neue Fragen: **immer hinten anhängen** und `python3 alle.py` laufen lassen.

Die Beispielfächer kannst du löschen: `generator/so.py`, `generator/de.py`, `generator/inhalt/so-1.txt`,
`generator/inhalt/de-1.txt`, `generator/schemata/bsp-eroerterung.json`, `daten/sonnensystem.js`,
`daten/deutsch.js`, die Einträge in `daten/faecher.js` und in `generator/ids.json`.

### ID-Schutz

Dein Lernstand (Wertung jeder Frage, Karteikasten-Box) hängt an der **ID** der Frage. Die ID ergibt sich
aus der Position im Fach-Skript. Würde man eine Frage in der Mitte einschieben, bekämen alle
folgenden Fragen eine neue ID, und der Lernstand passte nicht mehr. Deshalb merkt sich
`generator/ids.json` zu jeder ID die Grundfrage. Ändert sich eine, **bricht der Generator ab, ohne
etwas zu schreiben**. Eine gewollte Änderung bestätigst du mit `FB_IDS_NEU=1 python3 bio.py`.
`ids.json` gehört deshalb mit ins Repository.

### Kartenformat

So sieht eine fertige Karte in `daten/<fach>.js` aus (vom Generator erzeugt):

```js
{
  "id": "bio-001",          // eindeutig, nie ändern (daran hängt der Lernstand)
  "thema": "Zelle",
  "frage": "Was ist die Aufgabe des Zellkerns?",
  "antwort": "Musterantwort in Markdown: **fett**, *kursiv*, Listen mit -, Tabellen mit |",
  "kurz": "Richtige Auswahlantwort als ganzer Satz.",
  "fallen": ["Falsche Antwort in derselben Satzform.", "…"],
  "verwandt": ["bio-014"],  // Karten mit gleicher Antwort: nie als falsche Antwort zeigen
  "stufe": 2,               // 1 (leicht) bis 5 (schwer), Startwert der Kartenwertung
  "pruefungsfrage": true,   // optional: als Prüfungsfrage angekündigt
  "quelle": "Unterricht vom 12.03., eigene Ausarbeitung"
}
```

Ein Fach hat außerdem `id`, `name`, `untertitel`, `farbe`, `pruefung` (z. B. „Test am 14.05.“),
`hinweis` (Markdown-Kasten auf der Fachseite) und optional `schemata`.

## Gute Fragen schreiben

Diese Regeln haben sich bewährt. Der Generator prüft die mit ✓ markierten automatisch.

- **Ganze Sätze.** Die richtige Antwort (`K`) und alle Fallen (`X`) sind vollständige Sätze mit Punkt. ✓
- **Mindestens vier Fallen je Frage.** Nur dann kann die App auf den hohen Stufen genug Fallen zeigen. ✓
- **Fallen in derselben Satzform.** Eine Falle sieht aus wie die richtige Antwort und ist nur in einem
  Detail falsch: anderes Wort, andere Zahl, vertauschte Reihenfolge, typischer Denkfehler.
  Beispiel: *„Bei einer Sonnenfinsternis schiebt sich **die Erde** zwischen Sonne und Mond.“*
  (das wäre die Mondfinsternis).
- **Länge verrät nichts.** Mindestens zwei Fallen sind mindestens 90 % so lang wie die richtige
  Antwort. ✓ Die richtige Antwort ist in weniger als 30 % der Fragen eines Fachs die längste. ✓
  (Ziel um 20 %: Ist sie nie die längste, verrät umgekehrt die längste Antwort, dass sie falsch ist.)
- **Eindeutig falsch.** Eine Falle muss laut Unterlagen klar falsch sein, nicht „auch irgendwie richtig“.
- **Unsicheres nicht abfragen.** Was in den Unterlagen unklar ist, wird nicht als feste Tatsache abgefragt.
- **Fachbegriffe erklären.** „Photosynthese, also die Herstellung von Zucker mit Licht“.
- **Musterantwort beginnt mit einem Hauptsatz**, nicht mit „Weil …“. Wichtiges **fett**.
- **Verwandte Karten verknüpfen** (`V:`), wenn zwei Fragen dieselbe Antwort haben. Sonst taucht eine
  richtige Antwort bei der anderen Frage als „falsche“ auf.
- **Quellen neutral angeben**: „Unterricht vom 12.03., eigene Ausarbeitung“, „Schulbuch S. 45“.

Ausführlicher, mit Beispielen für gute und schlechte Fallen: [`docs/FRAGEN-ERSTELLEN.md`](docs/FRAGEN-ERSTELLEN.md).

## Schwierigkeit und Antwortstufen

Es gibt zwei Arten von Schwierigkeit:

**1. Die Stufe der Frage (1–5)** sagt, wie schwer der Inhalt ist. Sie ist nur ein Startwert: Jede Frage
bekommt eine eigene Wertung (Stufe 1 = 800, 2 = 1000, 3 = 1200, 4 = 1400, 5 = 1600), die sich mit jeder
Antwort anpasst. Fragen, die oft richtig beantwortet werden, werden „leichter“ und bringen weniger Punkte.

| Stufe | Gedacht für |
|---|---|
| 1 | Grundwissen, das alle können müssen (Begriffe, einfache Fakten) |
| 2 | Standardwissen aus dem Unterricht |
| 3 | Zusammenhänge, Unterscheidungen, Anwenden |
| 4 | Begründen, typische Prüfungsfrage mit Stolperfalle |
| 5 | Feinheiten, Ausnahmen, Transfer |

**2. Die Antwortstufe** hängt von **deiner** Wertung ab und bestimmt, wie die Antworten aussehen:

| Antwortstufe (Standardname) | ab Wertung | So sehen die Antworten aus |
|---|---|---|
| Einstieg | 0 | 3 Antworten, die falschen stammen aus anderen Fächern (bei nur einem Fach: aus anderen Themen) und sind klar daneben |
| Grundlagen | 1100 | 4 Antworten aus demselben Fach, eine davon ist eine Falle |
| Vertiefung | 1300 | 2 Fallen, die der richtigen Antwort ähneln |
| Nuancen | 1500 | alle falschen Antworten sind Fallen im Detail |
| Feinheiten | 1700 | 5 Antworten, nur noch Nuancen |
| Freie Antwort | 1850 | du schreibst selbst und bewertest dich |

Die **Namen** der Antwortstufen und der **Ränge** stellst du in [`daten/einstellungen.js`](daten/einstellungen.js)
ein, passend zu dir: In der Volksschule klingt „Feinheiten“ anders als im Studium. Die KI-Anleitung
in `AGENTS.md` fragt das als Erstes ab und schlägt passende Namen vor.

## Das Punktesystem

Vorbild ist das Puzzletraining von Lichess (vereinfachtes Glicko-2). Jede Antwort ist eine Partie
**du gegen die Frage**:

- **Startwert 1000.** Am Anfang springt die Wertung stark (K-Faktor 40 in den ersten 20 Antworten,
  Anzeige mit „?“ als vorläufig), dann immer ruhiger (K 32 bis 60 Antworten, K 24 bis 150, danach 16).
  Nach 14 Tagen Pause wird die Wertung wieder etwas beweglicher.
- **Raten wird herausgerechnet.** Bei 4 Antworten trifft man jede vierte durch Glück. Die erwartete
  Trefferquote ist deshalb `1/n + (1 − 1/n) × Elo-Erwartung`. Bei gleich starker Frage braucht man
  etwa 62 % Treffer, um die Wertung zu halten.
- **Schnell und richtig zählt ×1,1** (schneller als die halbe Sollzeit).
- **Lernschutz:** Nur ganz unten (unter 1000) kosten Fehler die Hälfte.
- **Rang-Druck:** Je höher der Rang, desto weniger bringt ein Treffer und desto mehr kostet ein Fehler
  (ab 1400 ×0,9 / ×1,1, ab 1600 ×0,8 / ×1,2, ab 1800 ×0,7 / ×1,3).
- **Schwerere Antwortstufen zählen als schwerere Partie** (Aufschlag −200 bis +300).
- Training in einem Fach zählt auch für die Gesamtwertung „Alle Fächer“.

**Warum so streng?** In einer früheren Fassung brachte eine richtige Antwort auf mittlerem Rang rund
**+20 Punkte, eine falsche kostete nur −6**. Man konnte praktisch nicht mehr absteigen, die Wertung sagte
nichts mehr aus. Rate-Korrektur, Rang-Druck und kleinere Sprünge mit wachsender Erfahrung sorgen dafür,
dass die Wertung ehrlich bleibt: Wer oben steht, muss die Fallen wirklich durchschauen.

Mehr dazu: [`docs/PUNKTESYSTEM.md`](docs/PUNKTESYSTEM.md).

## Schemata (Aufbau-Übungen)

Manche Prüfungen verlangen einen bestimmten **Aufbau**: eine Erörterung, eine Textaufgabe in Mathe,
ein Versuchsprotokoll, ein Prüfungsschema im Recht. Dafür gibt es Schemata. Ein Schema hat bis zu
drei Übungen, jede mit 1–3 Sternen (3 = ohne Fehler):

- **① Teile einordnen:** Bausteine der richtigen Ebene zuordnen (Einleitung, Hauptteil, Schluss).
- **② Wortlaut:** Lücken in einem Merksatz, einer Regel oder Definition füllen.
- **③ Aufgabe lösen:** Schritt für Schritt die beste Formulierung wählen. Die falschen Optionen sind
  typische Fehler, jeweils mit Erklärung.
- **📖 Ansehen:** Aufbau, Wortlaut, Begriffe, Formulierungshilfen und Musterlösung zum Nachlesen.

Beispiel: [`generator/schemata/bsp-eroerterung.json`](generator/schemata/bsp-eroerterung.json).
Ein Schema hängt am Fach über `schreibe(..., schemata=['bsp-eroerterung'])`. Prüfen mit
`python3 schemata.py`; der Generator schreibt nichts, solange ein Schema Fehler hat.

<details><summary>Schemaformat im Detail</summary>

```js
{
  "id": "bsp-eroerterung",            // eindeutig, nie ändern (daran hängen die Sterne)
  "titel": "Aufbau einer Erörterung",
  "gruppe": "Textsorten",             // Überschrift in der Schemaliste
  "kurz": "Ein Satz für die Übersicht.",
  "quelle": "…",
  "einleitung": "Worum es geht (Markdown).",
  "aufbau": [ { "ebene": "Einleitung", "punkte": [ { "t": "Hinführung", "d": "Erklärung" } ] } ],
  "gesetz": [ { "norm": "Merksatz", "text": "…", "woertlich": true } ],   // false = „sinngemäß“
  "definitionen": [ { "begriff": "Behauptung", "text": "…" } ],
  "formulierung": [ "Formulierungshilfe …" ],
  "einordnen": { "aufgabe": "…", "hinweis": "…", "ebenen": ["Einleitung", "Hauptteil", "Schluss"],
                 "merkmale": [ { "t": "Streitfrage nennen", "e": 0, "d": "Erklärung" } ] },  // e = Index der Ebene
  "wortlaut": { "norm": "Merksatz", "luecken": [ { "vor": "…", "loesung": "Behauptung",
                "optionen": ["Behauptung", "Meinung"], "nach": "…", "erklaerung": "…" } ] },
  "fall": { "titel": "…", "sachverhalt": "…", "frage_hin": "…",
            "schritte": [ { "frage": "…?", "optionen": [ { "t": "richtig.", "richtig": true },
                                                       { "t": "typischer Fehler.", "tag": "unbegruendet", "d": "warum falsch" } ] } ],
            "loesung": "Musterlösung (Markdown)" }
}
```

`einordnen`, `wortlaut`, `fall`, `gesetz`, `definitionen`, `formulierung` sind optional. Jeder
Fall-Schritt hat genau eine richtige Option; falsche Optionen brauchen eine Erklärung `d`.
</details>

## Lernstand sichern und übertragen

Der Lernstand liegt im `localStorage` deines Browsers (Schlüssel `faecherbuendel.v1`). Das heißt:
Jeder Browser und jedes Gerät hat seinen eigenen Stand, und wer die Browserdaten löscht, löscht ihn mit.

Unter **Fortschritt & Daten**:

- **Lernstand kopieren** → auf dem anderen Gerät **Lernstand einfügen** (z. B. per Nachricht an dich selbst).
- **Als Datei sichern** / **Datei einspielen** (JSON).
- **Schwache Fragen für die KI kopieren**: eine Liste deiner schwachen Fragen, die du in einen KI-Chat
  einfügst. Die KI fragt dich dann gezielt genau dazu ab.

Neue Fragen ändern den Lernstand nicht, solange die IDs gleich bleiben (siehe ID-Schutz).

## Aufbau des Repositorys

```
index.html              Startdatei: doppelklicken
app.js, app.css         die App (ein Skript, keine Abhängigkeiten)
daten/
  einstellungen.js      Titel, Ränge, Namen der Antwortstufen, Texte – an dich anpassen
  faecher.js            Liste der Fach-Dateien (Reihenfolge = Startseite)
  <fach>.js             ein Fach, vom Generator geschrieben (nicht von Hand ändern)
generator/              Python 3, ohne Zusatzpakete
  common.py             schreibe(), Prüfungen, ID-Schutz
  schemata.py           Schemata laden und prüfen
  alle.py               alle Fächer neu bauen
  neues_fach_vorlage.py Vorlage für ein neues Fach
  so.py, de.py          die beiden Beispielfächer
  inhalt/<präfix>-N.txt Auswahlantworten (K, X, V …)
  schemata/<id>.json    Schemata
  ids.json              Gedächtnis des ID-Schutzes
docs/                   ausführliche Anleitungen
tests/test.js           Browsertest (Playwright)
AGENTS.md               Anleitung für KI-Assistenten
```

## Online stellen und teilen

Die App ist eine statische Webseite. Am einfachsten mit **GitHub Pages**: im eigenen Repository unter
*Settings → Pages* den Branch `main` und den Ordner `/ (root)` wählen. Nach einer Minute ist die App
unter `https://<name>.github.io/<repository>/` erreichbar, auch am Handy.

Achtung: Dann sind **alle Fragen öffentlich lesbar**. Für private Inhalte das Repository privat lassen
und die App nur lokal öffnen (oder einen Hoster mit Passwortschutz verwenden).

**Eigene Kopie veröffentlichen:** Du bist für deine eigene Veröffentlichung verantwortlich. Die
Impressums- und Datenschutzhinweise der öffentlichen Vorlage von Fabian Martin gelten nicht automatisch
für deine Kopie. Trage in `rechtliches.html` eigene, für dein Land, deine Nutzung und deinen Hoster
passende Angaben ein und passe die Anzeige in `rechtliches.js` an. Prüfe insbesondere Hosting,
Speicherung und etwaige weitere Dienste; lass offene Rechtsfragen bei Bedarf fachlich prüfen.
Die Vorlage enthält keine fertige Datenschutzerklärung für fremde Veröffentlichungen.

Zwei Regeln halten die App überall lauffähig: App-Ansichten nutzen einfache Adressen (`#training`,
`#fach-deutsch`), und es gibt keine Browser-Dialoge (`alert`, `confirm`); Rückfragen laufen auf der
Seite selbst. Die Rechtshinweise stehen in einer eigenen HTML-Datei.

## Datenschutz

- In dieses Repository gehören **Fragen und Antworten**, keine Rohunterlagen: keine Mitschriften,
  Fotos von Heften, Aufnahmen, Skripten mit Urheberrecht anderer.
- **Keine persönlichen Daten** anderer Menschen (Namen von Mitschüler:innen, Noten, Adressen).
- Ist dein Repository öffentlich, ist alles darin öffentlich, auch die Git-Historie.
- Der Lernstand verlässt den Browser nie von selbst.

## Tests

```bash
cd generator && python3 alle.py && python3 schemata.py   # Fächer bauen, Schemata prüfen
cd .. && node tests/test.js                                # Browsertest, braucht: npm i -g playwright
```

Der Browsertest öffnet die App, spielt Training auf allen Antwortstufen, alle Schema-Übungen und
prüft Lernstand kopieren/einfügen.

---

Lizenz: MIT, siehe [`LICENSE`](LICENSE). Viel Erfolg beim Lernen!
