# Lernstern

Lern-App für die Klassen 3 und 6 (Android). Die APK liegt unter **Releases**.

- `web/` – Oberfläche und Aufgaben
- `android/` – App-Hülle (ab Android 8)
- `windows/` – App-Hülle für Windows 10/11 (eine EXE, nutzt Microsoft Edge WebView2). Bauen: `dotnet build windows -c Release -o out/windows`. Der Workflow „Windows“ baut sie und probiert sie auf einem echten Windows aus.
- Neue Version: `versionCode` und `versionName` in `android/AndroidManifest.xml` erhöhen, nach `main` pushen und dann unter Actions → Release → Run workflow starten. Ein Push allein baut nichts.

Der Signaturschlüssel gehört nicht ins Repository (GitHub-Secrets `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`).

## Geräte-Sync (optional)

Siehe `worker/ANLEITUNG.md`. Ohne eingetragene Adresse in `web/config.js` arbeitet die App rein lokal.
