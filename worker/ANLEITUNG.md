# Lernstern-Sync einrichten (einmalig, ca. 5 Minuten)

Der Worker speichert Sternezahlen und (für den Besuch bei den Geschwistern) die Bauwelten der Kinder unter einem Hash des Familien-Codes. Keine Namen im Klartext, keine Fotos, keine Taler.

## Variante A: im Cloudflare-Dashboard

1. **Workers & Pages → KV → Create a namespace**, Name: `lernstern`.
2. **Workers & Pages → Create → Create Worker**, Name: `lernstern-sync` → **Deploy**.
3. **Edit code**: den kompletten Inhalt von `worker.js` einfügen → **Deploy**.
4. Im Worker: **Settings → Bindings → Add → KV namespace**. Variablenname **`KV`**, Namespace `lernstern`.
5. Die Adresse des Workers kopieren (`https://lernstern-sync.<dein-name>.workers.dev`).

## Variante B: mit wrangler

```
cd worker
npx wrangler kv namespace create KV     # die ausgegebene id in wrangler.toml eintragen
npx wrangler deploy
```

## Danach

- Adresse in `web/config.js` bei `SYNC_URL` eintragen (oder Claude schicken), neue Version bauen.
- In der App: Startbildschirm → **Geräte-Sync einrichten** → Eltern-Passwort.
  Erstes Gerät: **Neuen Familien-Code erzeugen**. Weitere Geräte: denselben Code eingeben.
- Der Code ist die einzige Zugangsberechtigung. Nicht veröffentlichen.

Kostenlos reicht: KV erlaubt 1000 Schreibzugriffe pro Tag, der Worker schreibt nur bei Änderungen.

## Worker aktualisieren (für „Besuch bei den Geschwistern“)

Die Funktion braucht die neue `worker.js` (zusätzliche Adresse `/welt`). Die Sterne-Daten bleiben dabei erhalten.

1. Cloudflare-Dashboard → **Workers & Pages** → `lernstern-sync` öffnen.
2. **Edit code** (oben rechts), den alten Code ganz löschen und den kompletten Inhalt der neuen `worker.js` einfügen.
3. **Deploy** drücken. Fertig, die KV-Bindung `KV` bleibt wie sie ist.

Oder mit wrangler: `cd worker && npx wrangler deploy`.

Die Kinder sind standardmäßig offline. In „Meine Bauwelt“ drückt ein Kind **🔌 Verbinden**, um online zu gehen, und **⏻ Trennen**, um wieder offline zu sein (dabei wird seine geteilte Welt vom Server gelöscht).

Solange der alte Worker läuft, zeigt die App beim Besuch „Der Sync-Server muss noch aktualisiert werden“.

Schreibzugriffe: siehe „Tageslimit“ unten.

## Worker aktualisieren (für „Taler schenken“)

Damit ein Taler-Geschenk aus der Elterneinstellung auch auf den anderen Geräten ankommt, braucht der Sync-Worker die neue `worker.js` (er gibt jetzt zusätzlich `g` durch: wie viele Taler jedes Kind insgesamt geschenkt bekommen hat). Hochladen genauso wie oben: **Edit code** → alles ersetzen → **Deploy**. Sterne und Welten bleiben erhalten.

Solange der alte Worker läuft, kommt das Geschenk nur auf dem Gerät an, auf dem es verschenkt wurde, und die Elterneinstellung sagt das.

## Worker aktualisieren (für Level und Abzeichen)

Damit Level und Abzeichen auf allen Geräten gleich sind, braucht der Sync-Worker die neue `worker.js` (zusätzliche Abschnitte `lb`, `bd`, `bs`, `aq`, `aqb`). Hochladen genauso wie oben: **Edit code** → alles ersetzen → **Deploy**. Alle Daten bleiben erhalten.

Solange der alte Worker läuft, bleiben Level-Reset und Abzeichen auf dem einzelnen Gerät, und die Seite „Geräte-Sync“ sagt das.

## Worker aktualisieren (für verpasste Tagesziele)

Ein verpasstes Tagesziel kostet Taler. Damit das auf mehreren Geräten nur einmal gebucht wird, braucht der Sync-Worker die neue `worker.js` (Abschnitte `pa`, `pe` für die Pause und das Feld `mz` im Stadt-Stand). Hochladen genauso wie oben: **Edit code** → alles ersetzen → **Deploy**. Alle Daten bleiben erhalten, ältere Apps laufen weiter.

Solange der alte Worker läuft, bucht die App mit eingeschaltetem Geräte-Sync nichts ab, und die Elterneinstellung sagt das.

## Tageslimit (ab App v1.30)

Cloudflare KV erlaubt kostenlos 1000 Schreibzugriffe am Tag für alle Geräte zusammen (Neustart um 0 Uhr UTC). Die App lädt deshalb die erste Änderung gleich hoch und danach Sterne, Stadt und Bauwelt je höchstens jede Minute, außerdem beim Verlassen der App. Nach 150 Uploads an einem Tag wartet ein Gerät 5 Minuten, nach 250 Uploads 20 Minuten. „Online“ beim Besuch wird je Kind höchstens alle 5 Minuten gespeichert.

Ist das Limit trotzdem erreicht, bleibt alles auf dem Gerät gespeichert und wird später abgeglichen. Dafür die neue `worker.js` hochladen (wie oben). Alte Apps laufen damit weiter.

## Umzug auf D1 (höheres Tageslimit)

Mit der neuen `worker.js` kann der Worker statt in KV in einer D1-Datenbank speichern. Dort sind kostenlos 100.000 geschriebene Zeilen am Tag erlaubt statt 1000 Schreibzugriffe. Ein Upload schreibt eine Zeile. Die App bleibt gleich.

Am besten machen, wenn gerade niemand spielt:

1. Cloudflare-Dashboard → **Workers & Pages** → `lernstern-sync` → **Edit code** → alles durch die neue `worker.js` ersetzen → **Deploy**. Bis Schritt 3 läuft alles weiter wie bisher über KV.
2. Seite **D1 SQL database** → **Create Database**, Name `lernstern` → **Create**.
3. **Workers & Pages** → `lernstern-sync` → **Bindings** → **Add binding** → **D1 database**. Variablenname **`DB`**, Datenbank `lernstern` → **Add binding**.

Die Tabelle legt der Worker selbst an. Alte Daten holt er beim ersten Zugriff aus KV.

- Die KV-Bindung `KV` und den Namespace nicht löschen: Was noch nicht umgezogen ist, liegt nur dort.
- Die Bindung `DB` danach nicht mehr entfernen: Der Worker würde sonst wieder den alten Stand aus KV benutzen.
