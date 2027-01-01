# Wildvorrat

Web-App (PWA) für den Überblick über Wildbret in Gefriertruhen: einlagern, entnehmen, Inventur, sichern.
Leitsatz: **„Erleichterung, kein Stress“.**

## Entschieden

- Es heißt **„Beutel“**, nicht „Paket“ (im Code heißt der Speicher weiter `pakete`, nicht umbenennen).
- Die Spracheingabe läuft auf iPhone und Android gleich: über das Mikrofon der Tastatur. Danach prüft und bestätigt der Nutzer.
- Feedback kommt über das Teilen-Menü des Handys.
- Bis Mitte Januar 2027 nur Fehler beheben, keine neuen Funktionen. Danach die Tester fragen.

## Aufbau

- `index.html`: die ganze App (HTML, CSS, JavaScript), ohne Build und ohne Abhängigkeiten.
- `sw.js`: Offline-Start, erst Netz, dann Speicher.
- `fonts/`: Schriften, lokal statt von Google. Neue Dateien auch in `FILES` in `sw.js` eintragen.
- `manifest.json`, `icon-*.png`: Installation auf dem Handy.

## Daten

- Alles liegt nur im `localStorage` des Handys (`wildvorrat-v1`). Einzige Sicherung ist die Datei über „Sichern“.
- Bestehende Daten und alte Sicherungen müssen nach jeder Änderung lesbar bleiben. Ändert sich das Format, beim Start umwandeln (siehe `mig` in `index.html`).
- Ist der Speicher nicht lesbar, kommen die Rohdaten nach `wildvorrat-v1-defekt` und `persist()` schreibt nichts, bis der Nutzer eine Sicherung lädt oder leer anfängt.
- Vor jedem Schreiben `laden()` aufrufen, sonst überschreiben sich zwei offene Fenster.

## Bei Änderungen

- Texte in der App und Commits auf Deutsch, kurz und einfach.
- `VERSION` in `index.html` erhöhen, Commit beginnt mit „Version 0.xx: …“.
- Im Browser in Handygröße testen: einlagern, entnehmen, rückgängig, neu laden. Es gibt keine Tests im Repo.
- Das Repo ist öffentlich: keine persönlichen Daten ablegen.

## Offen

- Spracheingabe geht auf einem Android-Handy nicht. Vermutung: Der Tastatur fehlt die Mikrofon-Erlaubnis.
- Risiko: Daten liegen nur im Handy.
