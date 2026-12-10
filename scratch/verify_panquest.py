import subprocess, tempfile, os, re

with open("PanQuest.html", "r", encoding="utf-8") as f:
    html = f.read()

test_html = re.sub(r'<link[^>]+href="https://[^"]+"[^>]*>', '', html)
test_html = re.sub(r'<script[^>]+src="https://[^"]+"[^>]*></script>', '', test_html)

inject = '<script>window.__errs=[];window.addEventListener("error",function(e){window.__errs.push(e.message+"@"+e.lineno);});</script>'
out_script = '''<pre id="__err_out"></pre><script>
try {
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  var viewErrs = [];
  ["courses", "curriculum", "flashcards", "reading", "tracing", "dictionary", "settings"].forEach(function(v){
    try { STATE.view = v; renderCurrentView(); } catch (ve) { viewErrs.push(v + ": " + ve.message); }
  });

  var emptyMeaningCount = DICTIONARY_ENTRIES.filter(function(d){ return !d.coreMeanings || !d.coreMeanings.length || !d.coreMeanings[0]; }).length;
  var first3 = DICTIONARY_ENTRIES.slice(0, 3).map(function(d){ return { ch: d.displayChar, py: d.pinyin, m: d.coreMeanings.join("; "), ex: d.examples[0] ? d.examples[0].zh : "" }; });
  var last1 = DICTIONARY_ENTRIES[DICTIONARY_ENTRIES.length - 1];

  // Check flipped Flashcard
  STATE.view = "flashcards";
  STATE.fcFilter = "All";
  buildFlashcardDeck();
  STATE.fcIndex = 0;
  STATE.fcFlipped = true;
  renderCurrentView();
  var app = document.getElementById("appShell");
  var fcBackText = app.querySelector(".fc-back-center") ? app.querySelector(".fc-back-center").textContent.trim().replace(/\s+/g, " ") : "";
  var fcHasExample = !!app.querySelector(".fc-back-example");

  // Check Tracing presets
  var traceSample = TRACE_PRESETS.slice(0, 3).map(function(t){ return { ch: t.ch, py: t.py, en: t.en }; });

  document.getElementById("__err_out").textContent = JSON.stringify({
    errs: window.__errs,
    viewErrs: viewErrs,
    dictCount: DICTIONARY_ENTRIES.length,
    emptyMeaningCount: emptyMeaningCount,
    traceCount: TRACE_PRESETS.length,
    coursesCount: TOCFL_COURSES.length,
    first3: first3,
    last1: { ch: last1.displayChar, py: last1.pinyin, m: last1.coreMeanings.join("; ") },
    fcBackText: fcBackText,
    fcHasExample: fcHasExample,
    traceSample: traceSample
  });
} catch (e) {
  document.getElementById("__err_out").textContent = "OUTER_ERR: " + e.message;
}
</script>'''

test_html = test_html.replace("</head>", inject + "</head>").replace("</body>", out_script + "</body>")
with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as tf:
    tf.write(test_html)
    tpath = tf.name

url = "file:///" + tpath.replace("\\", "/")
with tempfile.TemporaryDirectory() as ud:
    res = subprocess.run(
        [r"C:\Program Files\Google\Chrome\Application\chrome.exe", "--headless=new", "--disable-gpu", "--no-sandbox", "--window-size=1280,800", f"--user-data-dir={ud}", "--virtual-time-budget=3000", "--dump-dom", url],
        capture_output=True, text=True, encoding="utf-8", timeout=25
    )
os.unlink(tpath)
m = re.search(r'<pre id="__err_out">(.*?)</pre>', res.stdout, re.S)
print("VERIFY_RESULT:", m.group(1) if m else "NOT_FOUND")
