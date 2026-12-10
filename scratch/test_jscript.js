function mapSheetToTocflLevel(sheetName) {
  var s = String(sheetName || '').replace(/^\s+|\s+$/g, '');
  if (/Novice\s*1|準備.*1/i.test(s)) return { level: 'Novice 1', band: 'Band A' };
  if (/Novice\s*2|準備.*2/i.test(s)) return { level: 'Novice 2', band: 'Band A' };
  if (/Level\s*1|入門/i.test(s)) return { level: 'Level 1', band: 'Band A' };
  if (/Level\s*2|基礎/i.test(s)) return { level: 'Level 2', band: 'Band A' };
  if (/Level\s*3|進階/i.test(s)) return { level: 'Level 3', band: 'Band B' };
  if (/Level\s*4|高階/i.test(s)) return { level: 'Level 4', band: 'Band B' };
  if (/Level\s*5|流利/i.test(s)) return { level: 'Level 5', band: 'Band C' };
  return null;
}

var testSheets = [
  "準備級一級(Novice 1)",
  "準備級二級(Novice 2)",
  "入門級(Level 1)",
  "基礎級(Level 2)",
  "進階級(Level 3)",
  "高階級(Level 4)",
  "流利級(Level 5)",
  "各等詞條數(Entry Number)",
  "Sheet1",
  "兩岸常用詞語差異表"
];

for (var i = 0; i < testSheets.length; i++) {
  var res = mapSheetToTocflLevel(testSheets[i]);
  WScript.Echo(testSheets[i] + " -> " + (res ? (res.level + " (" + res.band + ")") : "IGNORED"));
}
