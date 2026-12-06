# Changelog Fork — maam-agung

Format: versi fork mengikuti upstream + suffix `-agung.N`.

## [v0.5.1-agung.1] — 2026-12-06

Fork dari upstream **v0.5.1** (commit `34a2769`). Status: **fork lokal,
belum di-push ke GitHub.**

### Keamanan

- **Relay default dihapus.** `OFFICIAL_RELAY_URL` default menjadi string
  kosong; alamat relay upstream lama (`sync.ldjx7.qzz.io` — dicatat di
  sini hanya sebagai catatan penghapusan) tidak lagi muncul di kode,
  `relay-worker/wrangler.toml` (diganti placeholder
  `sync.YOUR-DOMAIN.example`), README, maupun UI. Alamat relay kosong
  ditolak dengan pesan Indonesia + Inggris; relay hanya jalan bila
  pengguna mengisi alamat self-hosted sendiri.
- **`accounts.json` owner-only (0600, Unix)** saat ditulis, + warning
  startup bila permission longgar. Format file tidak berubah.
  Belum terenkripsi at-rest — lihat `SECURITY.md`.
- **Audit log approval** (`approvals.log`, append-only, JSON per baris):
  setiap keputusan auto-approve / manual / manual-required dicatat
  tanpa isi pesan, cookie, token, atau secret. `MAX_PROTOCOL_AUTO_APPROVALS`
  tetap 6, default `auto_approve` tetap `false`.
- **Setting baru `require_approval_for_distribution`** (default true):
  ekspor `.maam` dan berbagi sync tidak pernah di-auto-approve;
  pemanggilan dari UI dicatat sebagai approval manual.

### Fitur

- **Diskusi maks 3 ronde** (Review / A2A): field baru `maxRounds`
  (default 3, 1–5), `currentRound`, `lastConclusion` di `GroupChatRecord`;
  ronde ke-4 ditolak dengan pesan
  "Diskusi dihentikan di ronde 3 — butuh persetujuan Agung untuk lanjut."
  + kesimpulan ronde terakhir disimpan. Command baru
  `reset_group_discussion_rounds` untuk lanjut setelah persetujuan Agung
  (tombol UI belum ada — TODO Fase 2).
- **Preset "Tim Agung — One Piece"**: Luffy (Admin 1), Zorro, Nami,
  Usopp, Robin (Admin 2), Brook, Jinbei; jobdesk Editor FB Pro /
  Editor Drama AI; mode Review, maks 3 ronde, approval gate menyala.
  Template saja — tombol di modal buat grup mengisi nama grup; anggota
  tetap dipilih dari akun yang sudah login.
- **`update_group_workflow`** kini menerima `maxRounds` (frontend +
  command Tauri diperbarui).

### Dokumen & CI

- Baru: `NOTICE-FORK.md`, `SECURITY.md`, `FORK.md`, `CHANGELOG-FORK.md`
  (file ini).
- Baru: `.github/workflows/ci.yml` (tsc, cargo check, cargo audit bila
  tersedia, CodeQL) + `.github/dependabot.yml`.
- **Status CI: belum dijalankan di GitHub Actions** (butuh push fork).

### Verifikasi

_Hasil nyata per 2026-12-06 (setelah Agung bilang "ya, lanjut" 16:55 WIB)._

- Commit pertama: `d27f05b` (root commit, 268 file, 104.587 insertions) —
  pesan "Kang-Muse v0.5.1-agung.1: fork ldjx7 dengan relay default
  dihapus, accounts.json 0600, audit approvals.log, max 3 ronde diskusi,
  preset Tim Agung One Piece". Author: Agung Indra Oktoverianto
  <aindranto@gmail.com>. Remote: hanya `upstream` (ldjx7, read-only);
  belum ada `origin`, **belum di-push** — push nunggu Agung konekin API
  GitHub sendiri ke aindranto/Kang-Muse.
- `git log -1` sumber: `34a2769` — terverifikasi.
- `grep -r "sync.ldjx7.qzz.io"` di fork: 0 hasil (kecuali dokumen fork
  sebagai catatan penghapusan).
- `cargo check --lib`: **LOLOS** (exit 0, Rust stable 1.100.1, selesai
  3m 53s, 9 warning dead-code dari kode upstream, bukan dari patch fork).
  Riwayat jujur: gagal di Rust 1.85.1 (dependensi butuh rustc 1.86–1.90);
  lalu gagal karena library sistem `gdk-3.0` tidak ada di VM — diperbaiki
  dengan `apt-get install libgtk-3-dev libwebkit2gtk-4.1-dev
  libayatana-appindicator3-dev librsvg2-dev patchelf libssl-dev`; agar
  `libzstd-dev` bisa terpasang, `libzstd1` di-downgrade
  1.5.5+dfsg2-2build1.1+hatch2 → 1.5.5+dfsg2-2build1.1 (versi upstream
  sama, hanya suffix build image; simulasi apt menunjukkan hanya paket
  itu yang di-downgrade, 0 paket dihapus).
- `npx tsc --noEmit`: **LOLOS** (exit 0, dicek ulang 2026-12-06).
- `cargo test --lib`: **LOLOS — 84 passed, 0 failed** (3,04 detik),
  termasuk 3 test fork baru, semuanya `ok`:
  `sync_bundle::tests::fork_no_default_third_party_relay`,
  `storage::tests::fork_max_rounds_defaults_to_3_clamps_1_to_5_and_blocks_round_4`,
  `storage::tests::fork_save_store_atomic_sets_owner_only_permissions`.
  Riwayat jujur: test pertama kali **GAGAL compile** (11 error E0425/E0433
  — modul test `storage.rs` tidak mengimpor `default_max_rounds`,
  `clamp_max_rounds`, `discussion_round_allowed`, `save_store_atomic`,
  `accounts_json_permission_warning`, `AccountsStoreFile`, `Uuid`).
  Diperbaiki dengan menambahkan import `super::{...}` di modul test —
  commit `3c23813` (1 file, 4 insertions). Setelah itu test lolos penuh.
- Yang **belum** dijalankan: `cargo test` paket lain / workspace penuh,
  `cargo build` release, dan CI GitHub Actions (butuh push dulu).

### Yang belum dikerjakan

Lihat `FORK.md` bagian "Yang TIDAK dikerjakan (Fase 2)": enkripsi
at-rest penuh, Drive read-only, distribusi Telegram/FB/IG/Threads,
tombol UI lanjut-ronde, dan perubahan jalur protokol Muse.
