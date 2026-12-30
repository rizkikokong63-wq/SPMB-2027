# SPMB

Formulir pendataan SPMB yang di-host di GitHub Pages. Pengiriman data memakai
Apps Script Web App sebagai konektor ke Google Spreadsheet.

## Integrasi spreadsheet

Salin `apps-script/Code.gs` ke project Apps Script yang URL `/exec`-nya
digunakan oleh halaman. Jalankan `authorizeSpreadsheetAccess()` sekali dari
editor Apps Script untuk memberi izin akses spreadsheet, lalu deploy ulang
sebagai Web App (**Execute as: Me**, akses sesuai kebutuhan form). Script
membuat tab `Rekap_SPMB_2026` beserta header jika belum ada, dan akan
melaporkan error jika header yang sudah ada tidak cocok.

Halaman mengirim JSON dengan `POST`. Untuk menghindari preflight lintas-domain
dari browser, body dikirim sebagai teks biasa; handler membaca JSON dari
`e.postData.contents` dan juga menerima form-encoded data.

Field yang dikirim: Waktu, Nama Lengkap, NISN, Kelas, No WA, Rencana, Jalur,
Pilihan 1, Pilihan 2, Swasta Cadangan, Berkas Siap, Status Data, dan
Detail Masalah. Nama field lama dari formulir sumber (misalnya `nama`, `wa`,
`pilihan1`, `berkas`) juga disertakan untuk kompatibilitas.

## Deploy

Workflow GitHub Actions di `.github/workflows/pages.yml` menerbitkan folder
`docs/` ke GitHub Pages setiap kali ada perubahan di branch `main`. Aktifkan
**Settings → Pages → Build and deployment → GitHub Actions** pada repository.
