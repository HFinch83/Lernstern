// Windows-Hülle für Lernstern: ein Fenster mit WebView2 (Microsoft Edge), die Web-App steckt in der EXE.
using System;
using System.Collections.Generic;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

static class Program {
  internal static readonly string Daten = Path.Combine(
    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Lernstern");

  internal static byte[] Res(string name) {
    using (var s = Assembly.GetExecutingAssembly().GetManifestResourceStream(name)) {
      if (s == null) return null;
      var m = new MemoryStream(); s.CopyTo(m); return m.ToArray();
    }
  }

  [STAThread] static void Main() {
    // Die WebView2-Bibliotheken liegen in der EXE, damit eine einzige Datei reicht
    AppDomain.CurrentDomain.AssemblyResolve += (o, e) => {
      var b = Res("lib/" + new AssemblyName(e.Name).Name + ".dll");
      return b == null ? null : Assembly.Load(b);
    };
    Application.EnableVisualStyles();
    Application.SetCompatibleTextRenderingDefault(false);
    // Nur ein Fenster: zwei würden sich gegenseitig den Spielstand überschreiben
    bool neu;
    using (var zeigen = new EventWaitHandle(false, EventResetMode.AutoReset, @"Local\LernsternZeigen", out neu)) {
      if (!neu) { zeigen.Set(); return; }
      try { Start(zeigen); } catch (Exception e) { Fehler(e); }
    }
  }

  [MethodImpl(MethodImplOptions.NoInlining)] static void Start(EventWaitHandle zeigen) {
    var bin = Path.Combine(Daten, "bin"); Directory.CreateDirectory(bin);
    var dll = Path.Combine(bin, "WebView2Loader.dll"); var soll = Res("lib/WebView2Loader.dll");
    if (!File.Exists(dll) || new FileInfo(dll).Length != soll.Length) File.WriteAllBytes(dll, soll);
    CoreWebView2Environment.SetLoaderDllFolderPath(bin);
    Application.Run(new Fenster(zeigen));
  }

  [MethodImpl(MethodImplOptions.NoInlining)] internal static void Fehler(Exception e) {
    if (e is WebView2RuntimeNotFoundException) {
      if (MessageBox.Show("Lernstern braucht „Microsoft Edge WebView2“. Das ist kostenlos von Microsoft.\n\nJetzt die Download-Seite öffnen?",
          "Lernstern", MessageBoxButtons.YesNo, MessageBoxIcon.Information) == DialogResult.Yes)
        System.Diagnostics.Process.Start("https://developer.microsoft.com/de-de/microsoft-edge/webview2/consumer/");
      return;
    }
    MessageBox.Show("Lernstern konnte nicht starten.\n\n" + e, "Lernstern", MessageBoxButtons.OK, MessageBoxIcon.Error);
  }
}

class Fenster : Form {
  // Feste Adresse: daran hängt der gespeicherte Spielstand (localStorage). Nie ändern!
  const string Adresse = "https://lernstern.example/";
  static readonly Dictionary<string, string> Typ = new Dictionary<string, string> {
    { ".html", "text/html; charset=utf-8" }, { ".js", "text/javascript; charset=utf-8" }, { ".jpg", "image/jpeg" },
    { ".woff2", "font/woff2" }, { ".txt", "text/plain; charset=utf-8" } };
  readonly WebView2 web = new WebView2 { Dock = DockStyle.Fill };
  readonly RegisteredWaitHandle warte;
  bool ende, schliesst;
  FormWindowState vorher;

  public Fenster(EventWaitHandle zeigen) {
    Text = "Lernstern";
    Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
    AutoScaleMode = AutoScaleMode.Dpi;
    ClientSize = new Size(1100, 800); MinimumSize = new Size(420, 500);
    StartPosition = FormStartPosition.CenterScreen; WindowState = FormWindowState.Maximized;
    Controls.Add(web);
    Load += async (o, e) => { try { await Laden(); } catch (Exception x) { Program.Fehler(x); ende = true; Close(); } };
    // Verkleinert gilt die App als verlassen: Ton aus, Rest hochladen
    Resize += (o, e) => { if (!schliesst) web.Visible = WindowState != FormWindowState.Minimized; };
    var h = Handle; // Fenster-Handle anlegen, bevor der zweite Start hierher meldet
    warte = ThreadPool.RegisterWaitForSingleObject(zeigen, (s, t) => { try { BeginInvoke((Action)Zeigen); } catch (InvalidOperationException) { } }, null, -1, false);
  }

  async Task Laden() {
    var port = Environment.GetEnvironmentVariable("LERNSTERN_TEST_PORT"); int nr; // nur für windows/test.mjs
    var test = int.TryParse(port, out nr);
    var opt = new CoreWebView2EnvironmentOptions(test ? "--remote-debugging-port=" + nr : "");
    var env = await CoreWebView2Environment.CreateAsync(null, Program.Daten, opt);
    await web.EnsureCoreWebView2Async(env);
    var c = web.CoreWebView2; var s = c.Settings;
    s.AreDefaultContextMenusEnabled = false; s.AreDevToolsEnabled = false; s.AreBrowserAcceleratorKeysEnabled = false;
    s.IsStatusBarEnabled = false; s.IsZoomControlEnabled = false; s.IsSwipeNavigationEnabled = false;
    s.IsPasswordAutosaveEnabled = false; s.IsGeneralAutofillEnabled = false;
    c.AddWebResourceRequestedFilter(Adresse + "*", CoreWebView2WebResourceContext.All);
    c.WebResourceRequested += (o, e) => {
      var pfad = new Uri(e.Request.Uri).AbsolutePath.TrimStart('/'); if (pfad == "") pfad = "index.html";
      var b = Program.Res("web/" + pfad); string typ;
      // Im Test nie den echten Sync-Server ansprechen
      if (test && pfad == "config.js") b = System.Text.Encoding.UTF8.GetBytes("window.SYNC_URL='" + Adresse + "test-sync';");
      if (!Typ.TryGetValue(Path.GetExtension(pfad), out typ)) typ = "application/octet-stream";
      e.Response = b == null ? env.CreateWebResourceResponse(null, 404, "Not Found", "")
        : env.CreateWebResourceResponse(new MemoryStream(b), 200, "OK", "Content-Type: " + typ + "\r\nCache-Control: no-store");
    };
    // Die App bleibt bei sich: keine fremden Seiten, keine neuen Fenster
    c.NavigationStarting += (o, e) => { if (!e.Uri.StartsWith(Adresse, StringComparison.Ordinal)) e.Cancel = true; };
    c.NewWindowRequested += (o, e) => e.Handled = true;
    // BeginInvoke: ein Datei-Fenster darf nicht mitten in der Meldung aufgehen
    c.WebMessageReceived += (o, e) => { var m = e.TryGetWebMessageAsString().Split(new[] { '\n' }, 3); BeginInvoke((Action)(() => Meldung(m))); };
    c.ProcessFailed += (o, e) => { if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) c.Reload(); };
    await c.AddScriptToExecuteOnDocumentCreatedAsync(System.Text.Encoding.UTF8.GetString(Program.Res("windows.js")));
    c.Navigate(Adresse + "index.html");
    web.Focus();
  }

  void Meldung(string[] m) {
    if (m[0] == "vollbild") Vollbild();
    else if (m[0] == "speichern" && m.Length == 3) Datei(new SaveFileDialog { FileName = m[1] }, d => { File.WriteAllText(d, m[2]); return ""; });
    else if (m[0] == "oeffnen") Datei(new OpenFileDialog(), d => {
      if (new FileInfo(d).Length > 8000000) throw new IOException("zu groß");
      return File.ReadAllText(d);
    });
  }

  // Datensicherung. Antwort an windows.js: 1 fertig, 0 Fehler, -1 abgebrochen; danach der Inhalt der Datei
  void Datei(FileDialog f, Func<string, string> tun) {
    string antwort;
    using (f) {
      f.Filter = "Lernstern-Sicherung (*.json)|*.json"; f.DefaultExt = "json";
      if (f.ShowDialog(this) != DialogResult.OK) antwort = "-1\n";
      else try { antwort = "1\n" + tun(f.FileName); } catch (Exception x) when (x is IOException || x is UnauthorizedAccessException) { antwort = "0\n"; }
    }
    web.CoreWebView2.PostWebMessageAsString(antwort);
  }

  void Vollbild() {
    if (FormBorderStyle == FormBorderStyle.None) { FormBorderStyle = FormBorderStyle.Sizable; WindowState = vorher; return; }
    vorher = WindowState; WindowState = FormWindowState.Normal; // sonst bleibt die Taskleiste sichtbar
    FormBorderStyle = FormBorderStyle.None; WindowState = FormWindowState.Maximized;
  }

  void Zeigen() {
    schliesst = false; Show(); web.Visible = true;
    if (WindowState == FormWindowState.Minimized) WindowState = FormWindowState.Maximized;
    Activate();
  }

  // Beim Schließen verschwindet das Fenster sofort; die App bekommt noch 4 Sekunden, um den Rest hochzuladen
  protected override async void OnFormClosing(FormClosingEventArgs e) {
    base.OnFormClosing(e);
    if (ende || e.CloseReason == CloseReason.WindowsShutDown || web.CoreWebView2 == null) return;
    e.Cancel = true; if (schliesst) return;
    schliesst = true; web.Visible = false; Hide();
    await Task.Delay(4000);
    if (schliesst) { ende = true; Close(); }
  }

  protected override void OnFormClosed(FormClosedEventArgs e) { warte.Unregister(null); base.OnFormClosed(e); }
}
