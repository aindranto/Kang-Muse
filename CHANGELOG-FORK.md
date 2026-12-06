# Changelog Fork — maam-agung

Format: versi fork mengikuti upstream + suffix `-agung.N`.

## [v0.5.1-agung.2] — 2026-12-06

Atas permintaan Agung 17:46 WIB: fork ini untuk pengguna Indonesia —
bahasa UI diadaptasi ke Bahasa Indonesia saja, plus perbaikan tampilan.
Commit lokal saja, belum di-push.

### Bahasa Indonesia saja

- **Baru: `src/locales/id.ts` (1.047 string).** Seluruh string UI
  Mandarin → Bahasa Indonesia, diterjemahkan dari `en.ts` (bukan mesin
  mentah): "群聊" → "Grup diskusi", "设置" → "Pengaturan",
  "新增 {0} 账号" → "Tambah akun {0}", "额度与登录态总览看板" →
  "Dasbor kuota dan status masuk", "创建群聊" → "Buat grup diskusi",
  "智能切到 {0} 最高额度账号" → "Beralih otomatis ke akun {0} dengan
  sisa kuota terbanyak". Istilah produk dipertahankan: Muse, ChatGPT,
  Hark, Cue, Xiaodou, API, WebView, Cookie, Cloudflare, WebDAV, GitHub.
  Placeholder `{0}`/`{1}` dan peringatan dipertahankan.
- **`src/i18n.ts`: `AppLanguage` kini hanya `"id"`** — default selalu
  `"id"` (pilihan bahasa lama di perangkat ditimpa), `document.title`
  = "Kang-Muse · Manajer Akun AI", `documentElement.lang = "id"`,
  jalur zh-CN/en dihapus. Peta pesan backend (`BACKEND_EXACT_ID` +
  pola `tBackend`) juga diterjemahkan: "Quota depleted" → "Kuota
  habis", "Syncing quota…" → "Menyinkronkan kuota…", "Muse is not
  signed in" → "Muse belum masuk".
- **Pemilih bahasa dihapus** dari modal Pengaturan (`src/main.ts`):
  diganti label statis "Bahasa Indonesia". Judul/logo "叠号" /
  "AI Account Manager" → "Kang-Muse" (termasuk `aria-label` logo,
  judul jendela Rust `APP_TITLE`, teks tray, dan halaman kembali
  otorisasi Hark).
- **Kata kunci @all berbahasa Indonesia:** `@semua` kini dikenali
  sebagai @all (frontend `ALL_MENTION_KEYWORDS` + parser Rust
  `parse_at_mentions`/`strip_routing_mentions`); composer grup
  menyisipkan "semua". Test baru: `parse_at_mentions("@semua rangkum")`
  → all.
- **Preset skill grup di-Indonesia-kan isinya** (sebelumnya preset
  pertama memerintah anggota AI menjawab dalam Bahasa Mandarin):
  "Ringkas & Langsung", "Tinjauan Arsitektur dan Risiko",
  "Pemeriksaan Silang Fakta" — instruksi ke anggota kini Bahasa
  Indonesia. Label suara notifikasi: "Kristal Jernih",
  "Gelembung Ceria", "Marimba", "Piano Lembut".

### Perbaikan UI (terukur, tanpa rewrite layout)

- Target sentuh ramah HP Android (`src/styles.css`, bagian akhir):
  tombol `.btn` min-height 44px di layar sentuh (42px di layar ≤640px),
  `.modal-input` min-height 44px, `.wx-pill-btn` / `.group-target-chip`
  min-height 40px, plus class baru `.setting-value` untuk nilai statis
  baris pengaturan. Layout tidak diubah.
- Preset Tim Agung + jobdesk Editor FB Pro / Drama AI tidak diubah
  isinya; tampil dengan label Indonesia yang benar lewat `id.ts`.

### Yang TIDAK berubah (logika)

- Relay default tetap kosong, `accounts.json` 0600, `approvals.log`,
  `max_rounds` default 3, `require_approval_for_distribution=true`,
  `auto_approve=false`, WebView-only. Jalur protokol Muse tidak disentuh.
  Tidak ada fitur baru di luar lokalisasi + UI ini.

### Verifikasi (2026-12-06)

- `npx tsc --noEmit`: **LOLOS** (exit 0).
- `cargo check --lib`: **LOLOS** (exit 0, Rust stable 1.100.1,
  9 warning dead-code upstream — sama seperti agung.1).
- `cargo test --lib`: **LOLOS — 84 passed, 0 failed**, termasuk test
  `@semua` baru (di dalam test `parse_at_mentions_...` yang sudah ada)
  dan 3 test fork agung.1.
- **Sisa Mandarin (jujur, belum 100% Indonesia):**
  - Nilai `id.ts` (1.047 string) dan nilai backend `i18n.ts`: **0 karakter
    Mandarin**. Semua string yang lewat `t()`/`tBackend()` tampil
    Indonesia.
  - `src/main.ts`: ±255 baris masih mengandung Mandarin di luar
    `t()`/`tHtml()` — sebagian besar adalah *key* string itu sendiri
    (yang diterjemahkan via `id.ts`), regex deteksi error, dan data
    preset yang memang dirender lewat `t()`. Bukan teks tampil.
  - **Backend Rust: 2.094 baris mengandung Mandarin** (terbanyak
    `session_manager.rs` 914, `sync_bundle.rs` 189, `platform.rs` 145)
    — pesan error/validasi dari Rust (mis. "外部成员 ID 格式非法",
    "成员名称不能为空", "API Base URL 格式无效") yang dikembalikan ke
    frontend dan belum masuk peta `tBackend()`. Ini gelombang
    berikutnya, bukan bagian commit ini.
  - Nama relay helper macOS (bukan Android) diubah jadi `Kang-Muse.app`;
    bundle id `com.ldjx.accountmanager` tidak diubah.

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
