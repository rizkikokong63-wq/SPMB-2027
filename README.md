# SPMB

Formulir pendataan SPMB yang di-host di GitHub Pages. Pengiriman data memakai
Apps Script Web App sebagai konektor ke Google Spreadsheet.

## Integrasi spreadsheet

Halaman mengirim data dengan `POST` ke URL `/exec` yang diberikan pemilik
spreadsheet. Konektor Apps Script harus menerima `doPost(e)` dan menambahkan
field formulir ke tab `Rekap_SPMB_2026` pada spreadsheet tujuan. Pastikan
deployment Web App dapat diakses oleh calon pengisi formulir.

Field yang dikirim: Waktu, Nama Lengkap, NISN, Kelas, No WA, Rencana, Jalur,
Pilihan 1, Pilihan 2, Swasta Cadangan, Berkas Siap, Status Data, dan
Detail Masalah.

## Deploy

Workflow GitHub Actions di `.github/workflows/pages.yml` menerbitkan folder
`docs/` ke GitHub Pages setiap kali ada perubahan di branch `main`. Aktifkan
**Settings → Pages → Build and deployment → GitHub Actions** pada repository.
