// يتحط في Google Sheet: Extensions > Apps Script
const SIX = 182 * 864e5, CHANCE = 0.05;
const WEIGHTS = [0, 3, 2, 2, 20, 8, 50, 15]; // بنفس ترتيب خانات العجلة
const NAMES = ['الجايزة الكبرى','خصم ٥٠٪','٢ ساندوتش هدية','وجبة مجانية','خصم ٢٠٪','ساندوتش هدية','خصم ١٠٪','هدية مفاجئة'];

function sheet(name) {
  const ss = SpreadsheetApp.getActive();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const q = JSON.parse(e.postData.contents);
    const p = PropertiesService.getScriptProperties();
    const out = {};
    const okPhone = /^01[0125]\d{8}$/.test(q.phone || '');
    if (q.action === 'visit') p.setProperty('visits', String(+p.getProperty('visits') + 1));
    if (q.action === 'order' && okPhone && q.text) {
      sheet('الطلبات').appendRow([new Date(), "'" + q.phone, "'" + String(q.text).slice(0, 300)]);
      out.ok = true;
    }
    if (q.action === 'spin' && okPhone) {
      const today = Utilities.formatDate(new Date(), 'Africa/Cairo', 'yyyy-MM-dd');
      const key = today + ':' + q.phone;
      const cache = sheet('اللفات');
      const played = cache.getDataRange().getValues().some(r => r[3] === key);
      if (played) out.played = true;
      else {
        let after = +p.getProperty('after');
        if (!after) after = Date.now() + Math.random() * SIX;
        let i = 0;
        if (Date.now() >= after && Math.random() < CHANCE) after = Date.now() + SIX;
        else {
          let v = Math.random() * WEIGHTS.reduce((a, b) => a + b);
          i = WEIGHTS.findIndex(w => (v -= w) < 0);
        }
        p.setProperty('after', String(after));
        cache.appendRow([new Date(), "'" + q.phone, NAMES[i], key]);
        out.prize = i;
      }
    }
    out.visits = +p.getProperty('visits');
    out.orders = Math.max(sheet('الطلبات').getLastRow(), 0);
    return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
