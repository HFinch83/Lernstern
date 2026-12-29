package de.lernstern.app;
import android.app.ActionBar;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.TextView;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
public class MainActivity extends Activity {
  private WebView web;
  private Voice voice;
  private Datei datei;
  private Melde melde;   // Nachsehen.java
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    try { start(); } catch (Throwable t) { showError(t); }
  }
  private void start() {
    web = new WebView(this);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    voice = new Voice(this, web);
    web.addJavascriptInterface(voice, "LernTTS");
    datei = new Datei(this, web);
    web.addJavascriptInterface(datei, "LernDatei");
    web.addJavascriptInterface(new Info(this), "LernInfo");
    melde = new Melde(this, web);
    web.addJavascriptInterface(melde, "LernMelde");
    setContentView(web);
    web.loadUrl("file:///android_asset/index.html");
  }
  // Statt still abzustürzen: Fehler anzeigen (z. B. fehlende Web-Ansicht auf alten Geräten)
  private void showError(Throwable t) {
    StringWriter w = new StringWriter(); t.printStackTrace(new PrintWriter(w));
    TextView v = new TextView(this); v.setPadding(32, 32, 32, 32); v.setTextIsSelectable(true);
    v.setText("Lernstern konnte nicht starten.\nBitte ein Foto davon an die Eltern schicken.\n\n" + w);
    setContentView(v);
  }
  @Override protected void onActivityResult(int req, int res, Intent d) {
    super.onActivityResult(req, res, d);
    if (datei != null) datei.ergebnis(req, res, d);
  }
  @Override public void onRequestPermissionsResult(int req, String[] p, int[] r) {
    super.onRequestPermissionsResult(req, p, r);
    if (req == Melde.FRAGE && melde != null) melde.fertig();
  }
  @Override protected void onResume() {
    super.onResume(); Melder.sichtbar = true; Melder.nm(this).cancel(Melder.NR);
    if (melde != null) melde.fertig();   // vielleicht aus den Einstellungen zurück
  }
  @Override protected void onPause() { super.onPause(); Melder.sichtbar = false; if (voice != null) voice.pause(); }
  @Override protected void onDestroy() { if (voice != null) voice.shutdown(); super.onDestroy(); }
  @Override public void onBackPressed() {
    if (web == null) { finish(); return; }
    web.evaluateJavascript("window.back()", r -> { if (!"true".equals(r)) finish(); });
  }
}
// Die installierte Version (versionName aus AndroidManifest.xml) für die Startseite und die Titelzeile. In JavaScript als window.LernInfo.
class Info {
  private final Activity act;
  Info(Activity act) { this.act = act; }
  @JavascriptInterface public String version() {
    try { return act.getPackageManager().getPackageInfo(act.getPackageName(), 0).versionName; }
    catch (PackageManager.NameNotFoundException e) { return ""; }
  }
  // Große Stadtansicht (web/bauwelt.js): die Titelzeile macht Platz
  @JavascriptInterface public void gross(boolean an) {
    act.runOnUiThread(() -> { ActionBar b = act.getActionBar(); if (b != null) { if (an) b.hide(); else b.show(); } });
  }
}
// Vorlese-Stimme: die Sprachausgabe des Geräts (funktioniert offline). In JavaScript als window.LernTTS.
// Deutsch zum Vorlesen (speak), Englisch für die Hör-Aufgaben (speakEn, siehe web/hoeren.js).
class Voice extends UtteranceProgressListener implements TextToSpeech.OnInitListener {
  private static final String DE = "lernstern", EN = "en";
  private final Activity act;
  private final WebView web;
  private TextToSpeech tts;
  private int state = 0; // 0 = startet, 1 = bereit, -1 = keine Sprachausgabe
  private String lang = ""; // zuletzt eingestellte Sprache
  private Runnable pending;
  Voice(Activity act, WebView web) { this.act = act; this.web = web; }
  @Override public void onInit(int status) {
    state = status == TextToSpeech.SUCCESS ? 1 : -1;
    if (state == 1) tts.setOnUtteranceProgressListener(this);
    if (pending != null) { Runnable r = pending; pending = null; r.run(); }
  }
  private boolean set(Locale l) {
    int r = tts.setLanguage(l);
    return r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
  }
  // id: DE oder EN + laufende Nummer
  private void say(String text, String id, float rate) {
    String l = id.equals(DE) ? DE : EN;
    if (state == 1 && !l.equals(lang)) lang = (l.equals(DE) ? set(Locale.GERMANY) : set(Locale.UK) || set(Locale.US)) ? l : "";
    if (state != 1 || !l.equals(lang)) { end(id, false); return; }
    tts.setSpeechRate(rate);
    if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) != TextToSpeech.SUCCESS) end(id, false);
  }
  private void start(String text, String id, float rate) {
    act.runOnUiThread(() -> {
      if (tts == null) tts = new TextToSpeech(act, this);
      if (state == 0) pending = () -> say(text, id, rate); else say(text, id, rate);
    });
  }
  private void end(String id, boolean ok) {
    if (id.equals(DE)) js(ok ? "ttsDone" : "ttsErr", ""); else js("hoerEnde", id.substring(EN.length()) + "," + ok);
  }
  private void js(String fn, String args) { act.runOnUiThread(() -> web.evaluateJavascript("window." + fn + "&&window." + fn + "(" + args + ")", null)); }
  @JavascriptInterface public void speak(String text) { start(text, DE, 0.9f); }
  @JavascriptInterface public void speakEn(String text, boolean slow, int nr) { start(text, EN + nr, slow ? 0.6f : 0.9f); }
  @JavascriptInterface public void stop() {
    act.runOnUiThread(() -> { pending = null; if (state == 1) tts.stop(); });
  }
  void pause() { if (state == 1) tts.stop(); }
  void shutdown() { if (tts != null) tts.shutdown(); }
  @Override public void onStart(String id) {}
  @Override public void onDone(String id) { end(id, true); }
  @Override public void onStop(String id, boolean interrupted) { if (!id.equals(DE)) end(id, true); }
  @Override public void onError(String id) { end(id, id.equals(DE)); }
}
// Datensicherung: Datei speichern und öffnen über das Datei-Fenster von Android (ohne Berechtigung, auch Google Drive).
// In JavaScript als window.LernDatei, die Antwort kommt in window.dateiFertig(1 fertig, 0 Fehler, -1 abgebrochen).
class Datei {
  private static final int SPEICHERN = 71, OEFFNEN = 72, MAX = 8000000;
  private final Activity act;
  private final WebView web;
  private volatile String text = "";
  Datei(Activity act, WebView web) { this.act = act; this.web = web; }
  // Der Inhalt wartet in einer Datei: Android kann die App beenden, solange das Fenster offen ist
  private File warte() { return new File(act.getCacheDir(), "sicherung.json"); }
  private void fertig(int r) { act.runOnUiThread(() -> web.evaluateJavascript("window.dateiFertig&&window.dateiFertig(" + r + ")", null)); }
  private void fenster(String aktion, String typ, String name, int req) {
    Intent i = new Intent(aktion).addCategory(Intent.CATEGORY_OPENABLE).setType(typ);
    if (name != null) i.putExtra(Intent.EXTRA_TITLE, name);
    act.runOnUiThread(() -> { try { act.startActivityForResult(i, req); } catch (RuntimeException e) { fertig(0); } });
  }
  @JavascriptInterface public void speichern(String name, String inhalt) {
    try (OutputStream o = new FileOutputStream(warte())) { o.write(inhalt.getBytes(StandardCharsets.UTF_8)); }
    catch (IOException e) { fertig(0); return; }
    fenster(Intent.ACTION_CREATE_DOCUMENT, "application/json", name, SPEICHERN);
  }
  @JavascriptInterface public void oeffnen() { fenster(Intent.ACTION_OPEN_DOCUMENT, "*/*", null, OEFFNEN); }
  @JavascriptInterface public String inhalt() { String t = text; text = ""; return t; }
  void ergebnis(int req, int res, Intent d) {
    if (req != SPEICHERN && req != OEFFNEN) return;
    Uri u = res == Activity.RESULT_OK && d != null ? d.getData() : null;
    if (u == null) { if (req == SPEICHERN) warte().delete(); fertig(-1); return; }
    new Thread(() -> {   // Google Drive kann dauern
      try { if (req == SPEICHERN) schreiben(u); else text = lesen(u); fertig(1); }
      catch (IOException | RuntimeException e) { fertig(0); }
    }).start();
  }
  private OutputStream ziel(Uri u) throws IOException {
    // "wt" kürzt eine schon vorhandene längere Datei, das kann aber nicht jeder Speicherort
    try { return act.getContentResolver().openOutputStream(u, "wt"); }
    catch (IOException | RuntimeException e) { return act.getContentResolver().openOutputStream(u, "w"); }
  }
  private void schreiben(Uri u) throws IOException {
    try (InputStream in = new FileInputStream(warte()); OutputStream o = ziel(u)) {
      if (o == null) throw new IOException("kein Ziel");
      kopieren(in, o);
    }
    warte().delete();
  }
  private String lesen(Uri u) throws IOException {
    ByteArrayOutputStream o = new ByteArrayOutputStream();
    try (InputStream in = act.getContentResolver().openInputStream(u)) {
      if (in == null) throw new IOException("keine Datei");
      kopieren(in, o);
    }
    return new String(o.toByteArray(), StandardCharsets.UTF_8);
  }
  private static void kopieren(InputStream in, OutputStream o) throws IOException {
    byte[] b = new byte[65536]; int n, sum = 0;
    while ((n = in.read(b)) > 0) { sum += n; if (sum > MAX) throw new IOException("zu groß"); o.write(b, 0, n); }
    o.flush();
  }
}
