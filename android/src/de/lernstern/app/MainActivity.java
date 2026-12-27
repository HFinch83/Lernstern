package de.lernstern.app;
import android.app.Activity;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.TextView;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Locale;
public class MainActivity extends Activity {
  private WebView web;
  private Voice voice;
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
  @Override protected void onPause() { super.onPause(); if (voice != null) voice.pause(); }
  @Override protected void onDestroy() { if (voice != null) voice.shutdown(); super.onDestroy(); }
  @Override public void onBackPressed() {
    if (web == null) { finish(); return; }
    web.evaluateJavascript("window.back()", r -> { if (!"true".equals(r)) finish(); });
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
