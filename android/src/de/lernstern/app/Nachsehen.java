package de.lernstern.app;
import android.Manifest;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
// Benachrichtigung für Papas Handy (web/chat.js): Android startet diese Klasse etwa alle 15 Minuten, auch wenn die App zu ist.
// Kürzer erlaubt Android es nicht, im Stromsparmodus dauert es länger. Es wird nur gelesen, nie geschrieben.
// Eigene Datei, weil Android nur öffentliche Klassen starten kann.
public class Nachsehen extends JobService {
  @Override public boolean onStartJob(JobParameters p) {
    new Thread(() -> {
      try { Melder.nachsehen(this); } catch (Exception e) { /* offline: beim nächsten Mal */ }
      jobFinished(p, false);
    }).start();
    return true;
  }
  @Override public boolean onStopJob(JobParameters p) { return false; }
}
// Einstellungen und Benachrichtigung
class Melder {
  static final int JOB = 1, NR = 1;
  static final String KANAL = "chat";
  static volatile boolean sichtbar;   // App ist offen: dann zeigt sie neue Nachrichten selbst
  // Enthält den Schlüssel der Familie, deshalb nicht im Google-Backup
  static File datei(Context c, String name) { return new File(c.getNoBackupFilesDir(), name); }
  static synchronized JSONObject lesen(Context c, String name) {
    try { return new JSONObject(new String(Files.readAllBytes(datei(c, name).toPath()), StandardCharsets.UTF_8)); }
    catch (IOException | JSONException e) { return null; }
  }
  static synchronized void schreiben(Context c, String name, String s) throws IOException {
    try (OutputStream o = new FileOutputStream(datei(c, name))) { o.write(s.getBytes(StandardCharsets.UTF_8)); }
  }
  static NotificationManager nm(Context c) { return c.getSystemService(NotificationManager.class); }
  static void kanal(Context c) { nm(c).createNotificationChannel(new NotificationChannel(KANAL, "Nachrichten der Kinder", NotificationManager.IMPORTANCE_HIGH)); }
  static void planen(Context c) {
    JobScheduler s = c.getSystemService(JobScheduler.class);
    if (s.getPendingJob(JOB) != null) return;   // neu planen würde die Wartezeit von vorn beginnen
    s.schedule(new JobInfo.Builder(JOB, new ComponentName(c, Nachsehen.class)).setPeriodic(15 * 60000L)
      .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true).build());
  }
  static void nachsehen(Context c) throws Exception {
    JSONObject e = lesen(c, "melden.json"), alt = lesen(c, "gemeldet.json");
    if (e == null) return;
    if (alt == null) alt = new JSONObject();
    JSONArray k = e.getJSONArray("kinder");
    StringBuilder namen = new StringBuilder();
    boolean neu = false; int n = 0;
    for (int i = 0; i < k.length(); i++) {
      String slot = k.getJSONObject(i).getString("slot");
      long t = Briefkasten.neueste(Briefkasten.holen(e.getString("url"), e.getString("id"), slot), slot, e.getString("key"));
      if (t == 0) continue;
      if (n++ > 0) namen.append(" und ");
      namen.append(k.getJSONObject(i).getString("name"));
      if (t > alt.optLong(slot)) { neu = true; alt.put(slot, t); }
    }
    if (lesen(c, "melden.json") == null) return;   // inzwischen ausgeschaltet
    if (n == 0) { nm(c).cancel(NR); return; }   // schon auf einem anderen Gerät gelesen
    if (!neu || sichtbar) return;
    // Nur der Name, kein Text: Die Meldung steht auch auf dem Sperrbildschirm
    zeigen(c, namen + (n > 1 ? " haben" : " hat") + " dir geschrieben");
    schreiben(c, "gemeldet.json", alt.toString());
  }
  static void zeigen(Context c, String text) {
    kanal(c);
    Intent i = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
    nm(c).notify(NR, new Notification.Builder(c, KANAL).setSmallIcon(android.R.drawable.stat_notify_chat)
      .setContentTitle("Lernstern").setContentText(text).setAutoCancel(true)
      .setContentIntent(PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_IMMUTABLE)).build());
  }
}
// Holt einen Chat vom Server und entschlüsselt ihn. Aufbau und Verschlüsselung stehen in web/chat.js
class Briefkasten {
  static String holen(String url, String id, String slot) throws IOException, JSONException {
    HttpURLConnection v = (HttpURLConnection) new URL(url + "/stadt").openConnection();
    try {
      v.setConnectTimeout(15000); v.setReadTimeout(15000); v.setDoOutput(true);
      v.setRequestProperty("Content-Type", "text/plain");
      try (OutputStream o = v.getOutputStream()) { o.write(new JSONObject().put("id", id).put("kid", slot).toString().getBytes(StandardCharsets.UTF_8)); }
      if (v.getResponseCode() != 200) throw new IOException("http " + v.getResponseCode());
      ByteArrayOutputStream b = new ByteArrayOutputStream();
      byte[] p = new byte[8192]; int n;
      try (InputStream in = v.getInputStream()) { while ((n = in.read(p)) > 0) { b.write(p, 0, n); if (b.size() > 1000000) throw new IOException("zu groß"); } }
      return new String(b.toByteArray(), StandardCharsets.UTF_8);
    } finally { v.disconnect(); }
  }
  // Zeit der neuesten Nachricht des Kindes, die Papa noch nicht gelesen hat, sonst 0
  static long neueste(String antwort, String slot, String key) throws Exception {
    JSONObject st = new JSONObject(antwort).optJSONObject("state");
    JSONArray lib = st == null ? null : st.optJSONArray("lib");
    String[] s = lib == null ? new String[0] : lib.optString(0).split("\\.");
    if (s.length != 3 || !s[0].equals("1")) return 0;
    byte[] k = new byte[32];
    for (int i = 0; i < 32; i++) k[i] = (byte) Integer.parseInt(key.substring(2 * i, 2 * i + 2), 16);
    Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
    c.init(Cipher.DECRYPT_MODE, new SecretKeySpec(k, "AES"), new GCMParameterSpec(128, Base64.getDecoder().decode(s[1])));
    c.updateAAD(slot.getBytes(StandardCharsets.UTF_8));
    JSONObject o = new JSONObject(new String(c.doFinal(Base64.getDecoder().decode(s[2])), StandardCharsets.UTF_8));
    long gelesen = o.getJSONObject("r").optLong("p"), t = 0;
    JSONArray m = o.getJSONArray("m");
    for (int i = 0; i < m.length(); i++) {
      JSONObject x = m.getJSONObject(i);
      if (x.getString("w").equals("k") && x.getLong("t") > gelesen) t = Math.max(t, x.getLong("t"));
    }
    return t;
  }
}
// Schalter im Chat. In JavaScript als window.LernMelde, nach der Frage von Android kommt window.meldeFertig().
class Melde {
  static final int FRAGE = 73;
  private final Activity act;
  private final WebView web;
  Melde(Activity act, WebView web) { this.act = act; this.web = web; }
  // 0 = aus, 1 = an, 2 = an, aber Android erlaubt der App keine Benachrichtigungen
  @JavascriptInterface public int stand() {
    if (!Melder.datei(act, "melden.json").exists()) return 0;
    NotificationChannel k = Melder.nm(act).getNotificationChannel(Melder.KANAL);
    return Melder.nm(act).areNotificationsEnabled() && (k == null || k.getImportance() != NotificationManager.IMPORTANCE_NONE) ? 1 : 2;
  }
  // e = {url, id, key, kinder:[{name, slot}]}
  @JavascriptInterface public boolean an(String e, boolean fragen) {
    try { Melder.schreiben(act, "melden.json", e); } catch (IOException x) { return false; }
    Melder.kanal(act); Melder.planen(act);
    if (fragen && Build.VERSION.SDK_INT >= 33 && act.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
      act.runOnUiThread(() -> act.requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, FRAGE));
    return true;
  }
  @JavascriptInterface public void aus() {
    act.getSystemService(JobScheduler.class).cancel(Melder.JOB);
    Melder.datei(act, "melden.json").delete(); Melder.datei(act, "gemeldet.json").delete();
    Melder.nm(act).cancel(Melder.NR);
  }
  @JavascriptInterface public void einstellung() {
    act.runOnUiThread(() -> {
      try { act.startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, act.getPackageName())); }
      catch (RuntimeException x) { /* Seite gibt es auf diesem Gerät nicht */ }
    });
  }
  void fertig() { web.evaluateJavascript("window.meldeFertig&&window.meldeFertig()", null); }
}
