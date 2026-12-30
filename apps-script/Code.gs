const SPREADSHEET_ID = "1S6eaEUvQtTOAfpJ-I_90KBmHgcPdYoipP-tkxliRdMI";
const SHEET_NAME = "Rekap_SPMB_2026";
const HEADERS = [
  "Waktu",
  "Nama Lengkap",
  "NISN",
  "Kelas",
  "No WA",
  "Rencana",
  "Jalur",
  "Pilihan 1",
  "Pilihan 2",
  "Swasta Cadangan",
  "Berkas Siap",
  "Status Data",
  "Detail Masalah"
];

const FIELD_KEYS = {
  "Waktu": ["Waktu", "waktu", "timestamp", "tanggal"],
  "Nama Lengkap": ["Nama Lengkap", "namaLengkap", "nama"],
  "NISN": ["NISN", "nisn"],
  "Kelas": ["Kelas", "kelas"],
  "No WA": ["No WA", "noWa", "wa"],
  "Rencana": ["Rencana", "rencana"],
  "Jalur": ["Jalur", "jalur"],
  "Pilihan 1": ["Pilihan 1", "pilihan1"],
  "Pilihan 2": ["Pilihan 2", "pilihan2"],
  "Swasta Cadangan": ["Swasta Cadangan", "swastaCadangan"],
  "Berkas Siap": ["Berkas Siap", "berkas"],
  "Status Data": ["Status Data", "statusData"],
  "Detail Masalah": ["Detail Masalah", "detailMasalah", "masalahData"]
};

function doPost(e) {
  let lock;

  try {
    lock = LockService.getScriptLock();
    lock.waitLock(10000);

    const data = parseRequest_(e);
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    ensureHeaders_(sheet);
    sheet.appendRow(HEADERS.map(header => valueFor_(data, header)));

    return jsonResponse_({
      success: true,
      sheet: SHEET_NAME,
      row: sheet.getLastRow()
    });
  } catch (error) {
    console.error(error);
    return jsonResponse_({
      success: false,
      error: String(error)
    });
  } finally {
    if (lock && lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function doGet() {
  return jsonResponse_({
    success: true,
    message: "SPMB spreadsheet connector is running"
  });
}

function authorizeSpreadsheetAccess() {
  SpreadsheetApp.openById(SPREADSHEET_ID).getSheets();
}

function parseRequest_(e) {
  const data = {};
  const body = e && e.postData && e.postData.contents;

  if (body) {
    try {
      Object.assign(data, JSON.parse(body));
    } catch (error) {
      const parameters = e.parameter || {};
      if (Object.keys(parameters).length === 0) {
        throw new Error("Request body must be valid JSON or form-encoded data.");
      }
    }
  }

  Object.assign(data, e && e.parameter ? e.parameter : {});
  return data;
}

function ensureHeaders_(sheet) {
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  const existing = headerRange.getDisplayValues()[0];

  if (existing.every(value => value === "")) {
    headerRange.setValues([HEADERS]);
    return;
  }

  const mismatch = HEADERS.findIndex((header, index) => existing[index] !== header);
  if (mismatch !== -1) {
    throw new Error(
      `Header kolom ${mismatch + 1} harus "${HEADERS[mismatch]}", tetapi berisi "${existing[mismatch]}".`
    );
  }
}

function valueFor_(data, header) {
  const acceptedKeys = FIELD_KEYS[header].map(normalize_);
  const key = Object.keys(data).find(candidate => acceptedKeys.includes(normalize_(candidate)));

  if (key === undefined) {
    return header === "Waktu" ? new Date() : "-";
  }

  const value = data[key];
  if (Array.isArray(value)) {
    return value.join(", ");
  }
  if (value === null || value === undefined || String(value).trim() === "") {
    return "-";
  }

  return value;
}

function normalize_(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function jsonResponse_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
