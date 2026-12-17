# Lernstern-Sync einrichten (einmalig, ca. 5 Minuten)

Der Worker speichert nur Sternezahlen unter einem Hash des Familien-Codes. Keine Namen, keine Fotos.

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
