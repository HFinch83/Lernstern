# Lernstern

Lern-App für die Klassen 3 und 6 (Android). Die APK liegt unter **Releases**.

- `web/` – Oberfläche und Aufgaben
- `android/` – App-Hülle
- Neue Version: `versionCode` und `versionName` in `android/AndroidManifest.xml` erhöhen, nach `main` pushen und dann unter Actions → Release → Run workflow starten. Ein Push allein baut nichts.

Der Signaturschlüssel gehört nicht ins Repository (GitHub-Secrets `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`).
