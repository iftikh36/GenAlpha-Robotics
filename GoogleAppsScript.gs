/** GenAlpha Robotics — Google Sheets form receiver
 * Spreadsheet: 1X8xtOT3JP255jAe4tqVA_aGh0GB_98hIiC7-dCWecMM
 * Deploy as Web app: Execute as Me; access Anyone.
 */
const SPREADSHEET_ID = '1X8xtOT3JP255jAe4tqVA_aGh0GB_98hIiC7-dCWecMM';

function setupSheets() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const tabs = {
    'Subscribers': ['Timestamp', 'Email', 'Source'],
    'Website Enquiries': ['Timestamp', 'Enquiry Type', 'Name', 'Email', 'Role', 'Message']
  };
  Object.entries(tabs).forEach(([name, headers]) => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(headers);
      sh.setFrozenRows(1);
    }
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const p = (e && e.parameter) ? e.parameter : {};
    const type = String(p.type || '').trim();
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    if (type === 'subscribe') {
      const email = clean(p.email);
      if (!isValidEmail(email)) throw new Error('A valid email is required.');
      const sh = ss.getSheetByName('Subscribers');
      if (!sh) throw new Error('Subscribers tab missing. Run setupSheets first.');
      sh.appendRow([new Date(), safeCell(email), 'Website newsletter']);
      return output('Subscription received.');
    }

    if (type === 'contact' || type === 'school_enquiry') {
      const name = clean(p.name);
      const email = clean(p.email);
      if (!name || !isValidEmail(email)) throw new Error('Name and valid email are required.');
      const sh = ss.getSheetByName('Website Enquiries');
      if (!sh) throw new Error('Website Enquiries tab missing. Run setupSheets first.');
      sh.appendRow([
        new Date(),
        type === 'school_enquiry' ? 'School enquiry' : 'Contact message',
        safeCell(name), safeCell(email), safeCell(clean(p.role)), safeCell(clean(p.msg))
      ]);
      return output('Enquiry received.');
    }
    throw new Error('Unknown form type.');
  } catch (err) {
    console.error(err);
    return output('Submission failed: ' + err.message);
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function clean(value) {
  return String(value || '').trim().slice(0, 3000);
}
function safeCell(value) {
  const s = clean(value);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function output(message) {
  return ContentService.createTextOutput(message).setMimeType(ContentService.MimeType.TEXT);
}
