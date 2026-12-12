/**
 * SmartHome Dashboard · Google Apps Script Cloud-Sync
 * Speichert alle Sprachbefehle & Fernbedienungen als eine Datei in deinem Google Drive.
 *
 * Einrichtung (1 Minute):
 * 1. https://script.google.com öffnen → "Neues Projekt"
 * 2. Diesen Code komplett einfügen & speichern
 * 3. Oben rechts: "Bereitstellen" → "Neue Bereitstellung" → Typ: "Web-App"
 *    - Ausführen als: Ich
 *    - Zugriff: Jeder
 * 4. Die erzeugte Web-App-URL (.../exec) kopieren und im SmartHome Dashboard eintragen (oder mir schicken).
 */

const SYNC_TOKEN = 'SH-2026-VJBACKHAUS';
const FILE_NAME = 'smarthome-dashboard-sync.json';

function getOrCreateFile() {
  const files = DriveApp.getFilesByName(FILE_NAME);
  if (files.hasNext()) return files.next();
  return DriveApp.createFile(
    FILE_NAME,
    JSON.stringify({ updatedAt: 0, commands: null, remotes: null }),
    MimeType.PLAIN_TEXT
  );
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  if (!e || e.parameter.token !== SYNC_TOKEN) {
    return jsonOut({ ok: false, error: 'unauthorized' });
  }
  const file = getOrCreateFile();
  try {
    const data = JSON.parse(file.getBlob().getDataAsString() || '{}');
    return jsonOut({ ok: true, ...data });
  } catch (err) {
    return jsonOut({ ok: true, updatedAt: 0, commands: null, remotes: null });
  }
}

function doPost(e) {
  if (!e || e.parameter.token !== SYNC_TOKEN) {
    return jsonOut({ ok: false, error: 'unauthorized' });
  }
  try {
    const body = JSON.parse(e.postData.contents);
    const payload = {
      updatedAt: Number(body.updatedAt) || Date.now(),
      commands: body.commands || [],
      remotes: body.remotes || []
    };
    const file = getOrCreateFile();
    file.setContent(JSON.stringify(payload));
    return jsonOut({ ok: true, updatedAt: payload.updatedAt });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
