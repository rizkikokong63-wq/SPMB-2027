# SPMB

Formulir pendataan SPMB yang di-host di GitHub Pages. Pengiriman data memakai
Apps Script Web App sebagai konektor ke Google Spreadsheet.

## Integrasi spreadsheet

Halaman mengirim JSON dengan `POST` ke URL `/exec` yang diberikan pemilik
spreadsheet. Untuk menghindari preflight lintas-domain dari browser, request
dikirim sebagai teks biasa; `doPost(e)` perlu membaca dan mem-parse
`e.postData.contents` sebagai JSON, bukan hanya membaca `e.parameter`.
Konektor Apps Script harus menambahkan field ke tab `Rekap_SPMB_2026` pada
spreadsheet tujuan. Pastikan deployment Web App dapat diakses oleh calon
pengisi formulir.

Field yang dikirim: Waktu, Nama Lengkap, NISN, Kelas, No WA, Rencana, Jalur,
Pilihan 1, Pilihan 2, Swasta Cadangan, Berkas Siap, Status Data, dan
Detail Masalah. Nama field lama dari formulir sumber (misalnya `nama`, `wa`,
`pilihan1`, `berkas`) juga disertakan untuk kompatibilitas.

## Deploy

Workflow GitHub Actions di `.github/workflows/pages.yml` menerbitkan folder
`docs/` ke GitHub Pages setiap kali ada perubahan di branch `main`. Aktifkan
**Settings → Pages → Build and deployment → GitHub Actions** pada repository.
