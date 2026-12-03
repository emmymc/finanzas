package com.emmymc.finanzas;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.MimeTypeMap;
import android.widget.Toast;

import androidx.core.content.FileProvider;

import java.io.File;
import java.io.FileOutputStream;
import java.util.Locale;

/**
 * Finanzas para Android: abre la app publicada en su propia ventana.
 * Cada cambio que se sube a la web llega solo; no hace falta reinstalar.
 */
public class MainActivity extends Activity {
  private static final String URL_APP = "https://emmymc.github.io/finanzas/";
  private static final int ELEGIR_ARCHIVO = 1;

  private WebView web;
  private ValueCallback<Uri[]> archivosPendientes;

  /* Lo que la app web necesita y un WebView no trae: descargas (Excel, PDF, respaldo) y abrir facturas. */
  private static final String PUENTE_JS =
      "(function(){if(window.__nativo)return;window.__nativo=1;" +
      "window.__enviar=function(url,nombre,modo){return fetch(url).then(function(r){return r.blob()}).then(function(b){" +
      " var f=new FileReader();f.onload=function(){FinanzasApp.archivo(String(f.result).split(',')[1]||'',b.type||'application/octet-stream',nombre||'',modo)};f.readAsDataURL(b)})};" +
      "var clic=HTMLAnchorElement.prototype.click;" +
      "HTMLAnchorElement.prototype.click=function(){if(this.href&&this.href.indexOf('blob:')===0){__enviar(this.href,this.download,'compartir');return}return clic.call(this)};" +
      "var abrir=window.open;" +
      "window.open=function(u){if(u&&/^https?:/i.test(u)){FinanzasApp.externo(String(u));return null}" +
      " if(!u||u==='about:blank'){var v={close:function(){}},loc={};Object.defineProperty(loc,'href',{set:function(x){if(String(x).indexOf('blob:')===0)__enviar(String(x),'','ver');else FinanzasApp.externo(String(x))}});v.location=loc;return v}" +
      " return abrir.apply(window,arguments)};" +
      "})();";

  @SuppressLint("SetJavaScriptEnabled")
  @Override
  protected void onCreate(Bundle estado) {
    super.onCreate(estado);
    web = new WebView(this);
    web.setBackgroundColor(0xFF141619);
    setContentView(web);

    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(true);
    s.setUserAgentString(s.getUserAgentString() + " FinanzasAndroid");

    web.addJavascriptInterface(new Puente(), "FinanzasApp");

    web.setWebViewClient(new WebViewClient() {
      @Override
      public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        String u = r.getUrl().toString();
        if (u.startsWith(URL_APP)) return false;
        if (u.startsWith("blob:")) { v.evaluateJavascript("window.__enviar&&__enviar(" + js(u) + ",'','ver')", null); return true; }
        abrirFuera(u);
        return true;
      }

      @Override
      public void onPageFinished(WebView v, String url) { v.evaluateJavascript(PUENTE_JS, null); }

      @Override
      public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (r.isForMainFrame()) v.loadDataWithBaseURL(null, paginaSinConexion(), "text/html", "utf-8", null);
      }
    });

    web.setWebChromeClient(new WebChromeClient() {
      @Override
      public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (archivosPendientes != null) archivosPendientes.onReceiveValue(null);
        archivosPendientes = cb;
        try {
          Intent i = p.createIntent();
          String[] tipos = p.getAcceptTypes();
          if (tipos != null && tipos.length > 0 && tipos[0].contains(",")) tipos = tipos[0].split(",");
          if (tipos != null && tipos.length > 1) { i.setType("*/*"); i.putExtra(Intent.EXTRA_MIME_TYPES, mimes(tipos)); }
          startActivityForResult(i, ELEGIR_ARCHIVO);
        } catch (ActivityNotFoundException e) {
          archivosPendientes = null;
          return false;
        }
        return true;
      }
    });

    web.setDownloadListener((url, agente, disposicion, mime, largo) -> {
      if (url.startsWith("blob:")) web.evaluateJavascript("window.__enviar&&__enviar(" + js(url) + ",'','ver')", null);
      else abrirFuera(url);
    });

    if (estado != null) web.restoreState(estado);
    else web.loadUrl(URL_APP);
  }

  @Override
  protected void onSaveInstanceState(Bundle estado) {
    super.onSaveInstanceState(estado);
    web.saveState(estado);
  }

  @Override
  protected void onActivityResult(int codigo, int resultado, Intent datos) {
    if (codigo == ELEGIR_ARCHIVO && archivosPendientes != null) {
      archivosPendientes.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultado, datos));
      archivosPendientes = null;
      return;
    }
    super.onActivityResult(codigo, resultado, datos);
  }

  @Override
  public void onBackPressed() {
    if (web.canGoBack()) web.goBack();
    else super.onBackPressed();
  }

  private static String[] mimes(String[] tipos) {
    java.util.ArrayList<String> out = new java.util.ArrayList<>();
    for (String t : tipos) {
      t = t.trim();
      if (t.startsWith(".")) {
        String m = MimeTypeMap.getSingleton().getMimeTypeFromExtension(t.substring(1));
        if (m != null) out.add(m);
        if (t.equals(".json")) out.add("application/octet-stream");
      } else if (!t.isEmpty()) out.add(t);
    }
    return out.toArray(new String[0]);
  }

  private static String js(String s) {
    return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'";
  }

  private boolean espanol() { return Locale.getDefault().getLanguage().equals("es"); }

  private void abrirFuera(String u) {
    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u))); }
    catch (ActivityNotFoundException e) { Toast.makeText(this, u, Toast.LENGTH_LONG).show(); }
  }

  private String paginaSinConexion() {
    boolean es = espanol();
    return "<!DOCTYPE html><html><head><meta name='viewport' content='width=device-width,initial-scale=1'><style>" +
        "body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#141619;color:#E6ECF0;font:16px/1.5 sans-serif;text-align:center;padding:24px;box-sizing:border-box}" +
        "h1{font-weight:300;font-size:28px;margin:0 0 8px}p{color:#9AA5AE;margin:0 0 24px}" +
        "a{display:inline-block;border-radius:999px;background:#E6ECF0;color:#141619;padding:12px 26px;text-decoration:none;font-weight:500}</style></head><body><div>" +
        "<h1>" + (es ? "Sin conexión" : "No connection") + "</h1>" +
        "<p>" + (es ? "La primera vez, Finanzas necesita internet para abrir. Revisa tu conexión y vuelve a intentarlo."
                    : "The first time, Finanzas needs internet to open. Check your connection and try again.") + "</p>" +
        "<a href='" + URL_APP + "'>" + (es ? "Reintentar" : "Try again") + "</a></div></body></html>";
  }

  /** Recibe archivos de la página: los guarda y los comparte (exportar) o los abre (facturas). */
  private class Puente {
    @JavascriptInterface
    public void archivo(String base64, String mime, String nombre, String modo) {
      runOnUiThread(() -> entregar(base64, mime, nombre, modo));
    }

    @JavascriptInterface
    public void externo(String url) {
      if (url != null && url.matches("(?i)^(https?|mailto):.*")) runOnUiThread(() -> abrirFuera(url));
    }
  }

  private void entregar(String base64, String mime, String nombre, String modo) {
    try {
      byte[] datos = Base64.decode(base64, Base64.DEFAULT);
      String ext = MimeTypeMap.getSingleton().getExtensionFromMimeType(mime);
      String n = (nombre == null || nombre.isEmpty()) ? (espanol() ? "Factura" : "Receipt") : nombre;
      n = n.replaceAll("[\\\\/:*?\"<>|]", "_");
      if (ext != null && !n.toLowerCase(Locale.ROOT).endsWith("." + ext)) n = n + "." + ext;
      File dir = new File(getCacheDir(), "compartidos");
      if (!dir.exists() && !dir.mkdirs()) throw new Exception("dir");
      File f = new File(dir, n);
      try (FileOutputStream o = new FileOutputStream(f)) { o.write(datos); }
      Uri uri = FileProvider.getUriForFile(this, getPackageName() + ".archivos", f);
      Intent i;
      if ("ver".equals(modo)) {
        i = new Intent(Intent.ACTION_VIEW);
        i.setDataAndType(uri, mime);
      } else {
        i = new Intent(Intent.ACTION_SEND);
        i.setType(mime);
        i.putExtra(Intent.EXTRA_STREAM, uri);
        i.putExtra(Intent.EXTRA_TITLE, n);
      }
      i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
      startActivity(Intent.createChooser(i, n));
    } catch (Exception e) {
      Toast.makeText(this, espanol() ? "No se pudo abrir el archivo" : "Couldn’t open the file", Toast.LENGTH_LONG).show();
    }
  }
}
