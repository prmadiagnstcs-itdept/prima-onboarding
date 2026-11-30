/**
 * Prima onboarding → Google Sheet
 * Create this from the Sheet: Extensions › Apps Script, paste this file, then
 * Deploy › New deployment › Web app (Execute as: Me, Who has access: Anyone).
 * Copy the /exec URL into web/config.js (ENDPOINT).
 */
const SHEET_NAME = 'Responses';
const BASE_HEADERS = ['Response ID', 'Started', 'Last saved', 'Status'];
const NOTIFY_ON_SUBMIT = true;   // emails the Sheet owner when the client taps Send
const NOTIFY_EMAIL = '';         // who gets that email; leave empty to email the Sheet owner
const MAX_FIELDS = 120, MAX_KEY = 200, MAX_VALUE = 5000;

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (body.ping === true) { sheet_(); return json_({ ok: true, ping: true }); }   // setup check: touches the sheet, writes nothing
    const id = String(body.id || '');
    if (!/^P-[a-f0-9]{18}$/.test(id)) return json_({ ok: false, error: 'bad id' });
    const fields = (body.fields && typeof body.fields === 'object') ? body.fields : {};
    const keys = Object.keys(fields).slice(0, MAX_FIELDS).map(k => String(k).slice(0, MAX_KEY));

    const sh = sheet_();
    // add any new question columns, in the order the page sends them
    const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    keys.forEach(k => { if (headers.indexOf(k) < 0) { headers.push(k); sh.getRange(1, headers.length).setValue(k); } });

    // find this respondent's row, or add a new one
    const last = sh.getLastRow();
    const ids = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0])) : [];
    const found = ids.indexOf(id);
    const row = found < 0 ? last + 1 : found + 2;
    const values = found < 0 ? new Array(headers.length).fill('') : sh.getRange(row, 1, 1, headers.length).getValues()[0];

    const now = new Date();
    const wasSubmitted = String(values[3]).indexOf('Submitted') === 0;
    values[0] = id;
    if (!values[1]) values[1] = body.started ? new Date(body.started) : now;
    values[2] = now;
    values[3] = body.submitted ? (wasSubmitted ? 'Submitted (edited after)' : 'Submitted') : (wasSubmitted ? 'Submitted (edited after)' : 'In progress');
    Object.keys(fields).slice(0, MAX_FIELDS).forEach(k => { values[headers.indexOf(String(k).slice(0, MAX_KEY))] = clean_(fields[k]); });
    sh.getRange(row, 1, 1, headers.length).setValues([values]);

    if (body.submitted && !wasSubmitted && NOTIFY_ON_SUBMIT) notify_(sh, row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

/** Run this once from the editor (select "setup", click Run) to approve permissions and prepare the tab. */
function setup() {
  const sh = sheet_();
  MailApp.getRemainingDailyQuota();   // asks for email permission now, so Send notifications work
  SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(sh);
  SpreadsheetApp.getActiveSpreadsheet().toast('Prima onboarding is ready. Now deploy it as a web app.');
}

function doGet() { return json_({ ok: true, service: 'Prima onboarding' }); }

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    const sheets = ss.getSheets();
    // reuse the blank first tab of a new spreadsheet instead of leaving an empty "Sheet1"
    sh = (sheets.length === 1 && sheets[0].getLastRow() === 0) ? sheets[0].setName(SHEET_NAME) : ss.insertSheet(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, BASE_HEADERS.length).setValues([BASE_HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1); sh.setFrozenColumns(1);
  }
  return sh;
}

// Plain text only; stops answers starting with = + - @ from running as formulas.
function clean_(v) {
  let s = Array.isArray(v) ? v.join(', ') : String(v == null ? '' : v);
  s = s.slice(0, MAX_VALUE);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function notify_(sh, row) {
  try {
    const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
    if (!to) return;
    MailApp.sendEmail(to, 'Prima sent their onboarding answers',
      'Prima just tapped Send on the onboarding page.\nOpen the sheet: ' + sh.getParent().getUrl() + '#gid=' + sh.getSheetId() + '&range=A' + row);
  } catch (e) {}
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
