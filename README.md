# Song-Voting

## Lokal ausprobieren (Demo-Modus)

    python -m http.server 8124

`http://localhost:8124` in mehreren Tabs öffnen. Jeder Tab ist ein Spieler.

## Für echte Handys

1. https://console.firebase.google.com → Projekt erstellen (Analytics kann aus bleiben).
2. „Realtime Database“ → Datenbank erstellen (Standort Europa, gesperrter Modus).
3. Reiter „Regeln“: Inhalt von `database.rules.json` einfügen und veröffentlichen.
4. Projekteinstellungen → „Web-App hinzufügen“ → das `firebaseConfig`-Objekt kopieren.
5. In `config.js` eintragen: `export default { apiKey: '…', databaseURL: '…', … };`
   `databaseURL` muss dabei sein.
6. Ordner in ein GitHub-Repository laden → Settings → Pages → Branch `main`.

Diese Konfiguration darf öffentlich sein. Der Schutz kommt aus den Regeln: Wer den
Raumcode kennt (oder errät), kann in dem Raum lesen und schreiben. Für eine
Freundesrunde reicht das, für vertrauliche Daten nicht.

## Test

    npm test
