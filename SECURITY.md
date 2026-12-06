# SECURITY — maam-agung (fork v0.5.1-agung.1)

> Dokumen ini menjelaskan threat model fork ini. Ini BUKAN janji keamanan
> mutlak — baca bagian "Yang TIDAK dilindungi" sampai habis sebelum memakai
> fork ini dengan akun utama.

## Threat model singkat

**Yang dilindungi:**

- **Isolasi antar akun.** Tiap akun Muse/Hark/Cue/dll. memakai penyimpanan
  WebView terpisah (WKWebsiteDataStore / WebView2 UserDataFolder /
  WebView MULTI_PROFILE). Satu akun logout / kena limit tidak otomatis
  membocorkan sesi akun lain.
- **Sync E2E.** Isi sync dienkripsi AES-256-GCM dengan kunci sekali pakai
  (PBKDF2 120.000 iterasi untuk `.maam`); server relay hanya menyimpan
  ciphertext sementara (maks 3 menit / 3x unduh).
- **Tidak ada relay default.** Fork ini menghapus relay pihak ketiga
  bawaan upstream. Sync lewat relay HANYA berjalan bila pengguna mengisi
  alamat relay self-hosted sendiri. Tidak ada data yang dikirim ke server
  penulis fork maupun penulis upstream secara default.
- **Approval.** Auto-approve protokol default **mati** (`auto_approve: false`,
  tidak diubah fork ini), dibatasi maks 6 keputusan otomatis per alur
  (`MAX_PROTOCOL_AUTO_APPROVALS`), dan aksi berbahaya (hapus, logout,
  bayar, ganti password, dsb.) selalu dikembalikan ke manual.
  Setiap keputusan auto/manual dicatat append-only di `approvals.log`
  (direktori data app) — tanpa isi pesan, cookie, token, atau secret.
- **Distribusi.** Setting baru `require_approval_for_distribution`
  (default **true**): ekspor `.maam` / berbagi sync TIDAK PERNAH
  di-auto-approve; pemanggilan dari UI dicatat sebagai approval manual.
- **File lokal.** `accounts.json` ditulis dengan permission owner-only
  (0600, Unix). Bila file terbaca oleh grup/lain, startup menampilkan
  warning dan menyarankan `chmod 600`.

**Yang TIDAK dilindungi / keterbatasan yang diketahui:**

1. **Protokol reverse-engineering bisa berubah kapan saja.** Jalur Muse
   memakai protokol internal Meta (GraphQL gateway + Noise WebSocket +
   Protobuf) yang dibongkar dari bundle web — bukan API resmi. Meta bisa
   mengubah gateway, sub-action id, atau format Protobuf tanpa warning,
   dan fitur bisa mati mendadak.
2. **Cookie/token bisa kena ban atau limit.** Login via cookie / sesi web
   yang dipakai 7 akun sekaligus dari satu IP adalah pola yang paling
   rawan kena limit atau penangguhan akun. Jangan pakai akun utama untuk
   eksperimen; pakai akun tes dan proxy per akun bila memungkinkan.
3. **`accounts.json` BELUM terenkripsi at-rest.** File ini masih JSON
   biasa di disk (format tidak diubah supaya data lama tetap bisa dibaca).
   Yang sudah dilakukan: permission 0600 + warning. Yang belum: enkripsi
   dengan passphrase atau OS keychain — direncanakan di fase berikutnya
   (lihat "Rencana" di bawah). Siapa pun yang bisa membaca file ini
   sebagai user yang sama bisa membaca cookie/token di dalamnya.
4. **Relay pihak ketiga tidak dipercaya.** Sekalipun isi sync terenkripsi
   E2E, jangan memakai relay yang tidak kamu kendalikan. Fork ini tidak
   menyediakan relay; self-host `relay-worker/` sendiri.
5. **Binary tidak ditandatangani.** Release dari fork ini (bila dibuat)
   tidak memakai sertifikat code-signing berbayar; macOS Gatekeeper /
   Windows SmartScreen akan memberi warning. Verifikasi hash (SHA-256)
   sebelum menjalankan.
6. **Audit log bukan bukti forensik penuh.** `approvals.log` bersifat
   append-only di file lokal dan bisa dihapus bersama data app; ini alat
   transparansi, bukan sistem deteksi intrusi.

## Rencana keamanan berikutnya (belum dikerjakan)

- Enkripsi at-rest `accounts.json` dengan passphrase pengguna (atau
  OS keychain: macOS Keychain / Windows DPAPI / Linux Secret Service).
- Dialog konfirmasi kedua di UI sebelum ekspor `.maam` dan sebelum
  distribusi ke Telegram/FB/IG/Threads (saat fitur distribusi ada).
- Rotasi / pencabutan token otomatis saat terdeteksi anomali login.
- `cargo audit` + Dependabot di CI (sudah ditambahkan di `.github/`,
  belum pernah jalan di GitHub Actions — lihat `FORK.md`).

## Melaporkan kerentanan

Fork ini adalah proyek pribadi, bukan proyek upstream. Jangan laporkan
masalah keamanan fork ini ke ldjx7 — laporkan ke pemilik fork (Agung)
secara privat, jangan lewat issue publik. Kerentanan yang berasal dari
kode upstream sebaiknya juga dilaporkan ke upstream secara terpisah.
Jangan sertakan cookie, token, atau credential apa pun dalam laporan.
