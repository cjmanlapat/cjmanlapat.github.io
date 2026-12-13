/**
 * DATA HUNT LEADERBOARD — Google Apps Script web app
 * Separate from the contact-form script.
 *
 * Deploy > New deployment > Web app
 *   Execute as: Me    |    Who has access: Anyone
 * Then paste the /exec URL into assets/js/content.js -> game.leaderboardEndpoint
 *
 * The script creates its own Google Sheet ("Data Hunt Leaderboard") on first use
 * and seeds it with CJ's record (10/10 in 00:14.24).
 */
var SHEET_NAME = "Scores";
var SEED = [["CJ Manlapat", 10, 14240, 1]];
var NAME_MAX = 20;

function getSheet_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("SHEET_ID");
  var ss = null;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create("Data Hunt Leaderboard");
    props.setProperty("SHEET_ID", ss.getId());
  }
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName(SHEET_NAME);
    sh.getRange(1, 1, 1, 5).setValues([["Timestamp", "Name", "Found", "TimeMs", "Set"]]).setFontWeight("bold");
    sh.setFrozenRows(1);
    SEED.forEach(function (r) { sh.appendRow([new Date(), r[0], r[1], r[2], r[3]]); });
  }
  return sh;
}

function cleanName_(v) {
  return String(v || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, NAME_MAX);
}

function board_(name) {
  var sh = getSheet_();
  var last = sh.getLastRow();
  var rows = last > 1 ? sh.getRange(2, 1, last - 1, 5).getValues() : [];
  var best = {};
  rows.forEach(function (r) {
    var rec = { name: String(r[1]), found: Number(r[2]), timeMs: Number(r[3]), at: new Date(r[0]).getTime() || 0 };
    if (!rec.name) return;
    var k = rec.name.toLowerCase();
    if (!best[k] || cmp_(rec, best[k]) < 0) best[k] = rec;
  });
  var all = Object.keys(best).map(function (k) { return best[k]; }).sort(cmp_);
  var me = null, key = cleanName_(name).toLowerCase();
  if (key) all.forEach(function (r, i) { if (r.name.toLowerCase() === key) me = { rank: i + 1, name: r.name, found: r.found, timeMs: r.timeMs }; });
  return {
    ok: true,
    top: all.slice(0, 10).map(function (r) { return { name: r.name, found: r.found, timeMs: r.timeMs }; }),
    me: me,
    players: all.length
  };
}

function cmp_(a, b) { return (b.found - a.found) || (a.timeMs - b.timeMs) || (a.at - b.at); }

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  return json_(board_(p.name));
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  var name = cleanName_(p.name);
  var found = parseInt(p.found, 10);
  var timeMs = parseInt(p.timeMs, 10);
  var set = parseInt(p.set, 10);
  if (!name || !(found >= 0 && found <= 10) || !(timeMs >= 0 && timeMs <= 3600000) || (found === 10 && timeMs < 3000) || !(set >= 1 && set <= 5)) {
    return json_({ ok: false, error: "invalid" });
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet_().appendRow([new Date(), name, found, timeMs, set]);
  } finally {
    lock.releaseLock();
  }
  return json_(board_(name));
}

/** Run once from the editor to create the sheet and see the seeded board in the log. */
function setup() {
  Logger.log(JSON.stringify(board_("CJ Manlapat")));
  Logger.log("Sheet: " + SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID")).getUrl());
}

/** Maintenance: removes test rows named __test__ (run from the editor). */
function removeTestRows() {
  var sh = getSheet_();
  for (var r = sh.getLastRow(); r >= 2; r--) { if (String(sh.getRange(r, 2).getValue()) === "__test__") sh.deleteRow(r); }
}
