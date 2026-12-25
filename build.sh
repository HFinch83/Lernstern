#!/usr/bin/env bash
# Baut out/Lernstern.apk. Braucht ANDROID_HOME, KEYSTORE (Pfad) und KEYSTORE_PASSWORD.
set -euo pipefail
T="$ANDROID_HOME/build-tools/34.0.0"; J="$ANDROID_HOME/platforms/android-34/android.jar"
rm -rf build out; mkdir -p build/classes out
"$T/aapt2" compile --dir android/res -o build/res.zip
# Web-App für ältere Web-Ansichten (ab Android 8, Chrome 58) übersetzen: neue Schreibweisen wie ?. und ?? werden umgeschrieben
cp -r web build/web
for f in build/web/*.js; do esbuild "$f" --target=chrome58 --charset=utf8 --log-level=warning --outfile="$f.tmp" --allow-overwrite && mv "$f.tmp" "$f"; done
"$T/aapt2" link -o build/base.apk -I "$J" --manifest android/AndroidManifest.xml -A build/web build/res.zip
javac -nowarn --release 11 -cp "$J" -d build/classes android/src/de/lernstern/app/MainActivity.java
"$T/d8" --min-api 26 --lib "$J" --output build $(find build/classes -name '*.class')
(cd build && zip -q base.apk classes.dex)
"$T/zipalign" -f 4 build/base.apk build/aligned.apk
"$T/apksigner" sign --ks "$KEYSTORE" --ks-key-alias lernstern --ks-pass env:KEYSTORE_PASSWORD --out out/Lernstern.apk build/aligned.apk
"$T/apksigner" verify out/Lernstern.apk
